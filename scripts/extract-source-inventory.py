#!/usr/bin/env python3
"""Extract historical Chromium URL indexes from a pinned source checkout."""

import argparse
import json
import re
from pathlib import Path

CONSTANTS = (
    'chrome/common/webui_url_constants.cc',
    'chrome/common/url_constants.cc',
    'chrome/browser/browser_about_handler.cc',
    'content/public/common/url_constants.cc',
    'third_party/blink/public/common/chrome_debug_urls.h',
    'third_party/blink/common/chrome_debug_urls.cc',
)
ARRAYS = {
    'kAllAboutPaths': ('aboutPaths', 'about:'),
    'kChromePaths': ('hosts', 'chrome://'),
    'kDebugChromePaths': ('commands', 'chrome://'),
    'kPaths': ('hosts', 'chrome://'),
    'kChromeHostURLs': ('hosts', 'chrome://'),
    'kChromeInternalsPathURLs': ('internalsSubpages', 'chrome://internals/'),
    'kChromeDebugURLs': ('commands', ''),
}
SYMBOL = r'(?:\w+::)*k\w+'
LITERAL = r'"([^"\\]*)"'
DEFINITION = re.compile(r'\b(k\w+)\s*\[\s*\]\s*=\s*' + LITERAL + r'\s*;')
ARRAY = re.compile(r'\b(k\w+)\s*\[\s*\]\s*=\s*\{(.*?)\};', re.S)
ROUTE = re.compile(r'\bpath\s*==\s*(' + SYMBOL + r')\b')


def read_source(checkout):
    sources = {name: (checkout / name).read_text(encoding='utf-8')
               for name in CONSTANTS if (checkout / name).is_file()}
    includes = {header for contents in sources.values()
                for header in re.findall(r'^#include "(components/[^"]+constants[^"]*\.h)"', contents, re.M)}
    for header in sorted(includes):
        for name in (header, header[:-2] + '.cc'):
            if (checkout / name).is_file():
                sources[name] = (checkout / name).read_text(encoding='utf-8')
    return sources


def definition_lookup(sources, array_file, token):
    namespace, _, symbol = token.rpartition('::')
    if namespace.endswith('blink'):
        preferred = [name for name in sources if '/blink/' in name]
    elif namespace.endswith('content'):
        preferred = [name for name in sources if name.startswith('content/')]
    else:
        preferred = [array_file]
    matches = [(name, sources[name][symbol]) for name in sources if symbol in sources[name]]
    for name, value in matches:
        if name in preferred:
            return name, value
    if matches and len({value for _, value in matches}) == 1:
        return matches[0]
    raise ValueError(f'Unresolved or ambiguous constant {token} in {array_file}')


def build_guard(line, branches):
    kind, _, condition = line[1:].strip().partition(' ')
    condition = condition.strip()
    if kind in ('if', 'ifdef', 'ifndef'):
        if kind != 'if':
            condition = ('!' if kind == 'ifndef' else '') + f'defined({condition})'
        branches.append([condition])
    elif kind in ('elif', 'else'):
        branches[-1].append(condition if kind == 'elif' else 'true')
    elif kind == 'endif':
        branches.pop()
    else:
        raise ValueError(f'Unexpected preprocessor directive {line}')


def active_condition(branches):
    conditions = []
    for previous in branches:
        earlier = [f'!({value})' for value in previous[:-1]]
        current = [previous[-1]] if previous[-1] != 'true' else []
        terms = earlier + current
        if terms:
            conditions.append(' && '.join(f'({term})' for term in terms) if len(terms) > 1 else terms[0])
    return ' && '.join(f'({term})' for term in conditions) if len(conditions) > 1 else ''.join(conditions)


def parse_array(text, kind, path, definitions):
    prefix = ARRAYS[kind][1]
    entries = []
    branches = []
    definition_files = set()
    # Join continued preprocessor expressions while preserving item order.
    for raw_line in re.sub(r'\\\s*\n\s*', ' ', text).splitlines():
        line = re.sub(LITERAL + r'|//.*$', lambda match: match[0] if match[1] is not None else '', raw_line).strip()
        if not line:
            continue
        if line.startswith('#'):
            build_guard(line, branches)
            continue
        tokens = list(re.finditer(LITERAL + r'|\b(' + SYMBOL + r')\b', line))
        if not tokens:
            raise ValueError(f'Unexpected entry in {path} {kind}: {line}')
        for literal, token in (match.groups() for match in tokens):
            if token:
                name, value = definition_lookup(definitions, path, token)
                definition_files.add(name)
            else:
                value = literal
            url = (prefix + value.lstrip('/')).rstrip('/') if not value.startswith(('chrome://', 'chrome-untrusted://', 'about:')) else value.rstrip('/')
            if not url.startswith(('chrome://', 'chrome-untrusted://', 'about:')):
                raise ValueError(f'Unexpected URL in {path} {kind}: {url}')
            entry = {'url': url}
            if token:
                entry['symbol'] = token
            if branches:
                entry['condition'] = active_condition(branches)
            entries.append(entry)
    if branches:
        raise ValueError(f'Unclosed build guards in {path} {kind}')
    return entries, definition_files


def extract(sources):
    definitions = {name: dict(DEFINITION.findall(contents)) for name, contents in sources.items()}
    groups = {}
    for path, contents in sources.items():
        for match in ARRAY.finditer(contents):
            symbol, body = match.groups()
            if symbol not in ARRAYS:
                continue
            group, _ = ARRAYS[symbol]
            if group in groups:
                raise ValueError(f'Duplicate inventory group {group}')
            entries, files = parse_array(body, symbol, path, definitions)
            groups[group] = {
                'file': path,
                'line': contents.count('\n', 0, match.start()) + 1,
                'symbol': symbol,
                'definitionFiles': sorted(files - {path}),
                'entries': entries,
            }
    if not ('hosts' in groups or 'aboutPaths' in groups):
        path = 'chrome/browser/browser_about_handler.cc'
        handler = sources.get(path, '')
        # The early handler predates a public URL index. Extract the paths
        # compared by its response dispatcher, limited to declared strings.
        start = re.search(r'\bStartDataRequest\([^;{}]*\)\s*\{', handler)
        if not start:
            raise ValueError('No historical URL index or AboutHandler dispatcher found')
        dispatcher = handler[start.end():].split('\n}', 1)[0]
        entries = []
        branches = []
        seen = set()
        for line in dispatcher.splitlines():
            stripped = line.split('//', 1)[0].strip()
            if stripped.startswith('#'):
                build_guard(stripped, branches)
                continue
            for match in ROUTE.finditer(stripped):
                symbol = match[1]
                if symbol in seen or symbol not in definitions[path]:
                    continue
                seen.add(symbol)
                entry = {'url': 'about:' + definitions[path][symbol], 'symbol': symbol}
                if branches:
                    entry['condition'] = active_condition(branches)
                entries.append(entry)
        if not entries:
            raise ValueError('No AboutHandler route comparisons found')
        groups['aboutHandlerRoutes'] = {
            'file': path,
            'line': handler.count('\n', 0, start.start()) + 1,
            'symbol': 'StartDataRequest',
            'definitionFiles': [],
            'entries': entries,
        }
    return groups


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('checkout', type=Path, help='directory containing the pinned Chromium source files')
    parser.add_argument('version', help='representative Chrome Stable version')
    parser.add_argument('ref', help='Chromium tag ref or commit SHA')
    parser.add_argument('--contemporaneous', action='store_true', help='source is from the same era but is unlinked to the exact Stable build')
    args = parser.parse_args()
    if not re.fullmatch(r'\d+\.\d+\.\d+\.\d+', args.version):
        parser.error('version must have four numeric components')
    if not re.fullmatch(r'refs/tags/\d+\.\d+\.\d+\.\d+|[a-f0-9]{40}', args.ref):
        parser.error('ref must be a full version tag ref or a 40-character commit SHA')
    groups = extract(read_source(args.checkout))
    result = {
        'schemaVersion': 1,
        'version': args.version,
        'sourceRef': args.ref,
        'correspondence': 'contemporaneous' if args.contemporaneous else 'release',
        'groups': groups,
    }
    print(json.dumps(result, indent=2))


if __name__ == '__main__':
    main()

#!/usr/bin/env python3

import argparse
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

from PIL import Image, ImageDraw


def main():
    parser = argparse.ArgumentParser(description='Render crops and callouts from original screenshot files.')
    parser.add_argument('--skill-scripts', type=Path,
                        default=Path.home() / '.codex/skills/image-annotations/scripts')
    args = parser.parse_args()
    sys.path.insert(0, str(args.skill_scripts))

    repo = Path(__file__).resolve().parents[1]
    archive = repo / 'docs/screenshots'
    views = json.loads((repo / 'data/screenshots/views.json').read_text())['views']
    destination = archive / 'views'
    destination.mkdir(exist_ok=True)

    with TemporaryDirectory() as scratch:
        for view in views:
            sha = view['image']
            crop = view['crop']
            left, top = crop[:2]
            with Image.open(archive / 'images' / sha[:2] / f'{sha}.webp') as original:
                picture = original.convert('RGB').crop(crop)

            if callout := view.get('callout'):
                from annotate import annotate_image

                cropped = Path(scratch) / 'crop.png'
                picture.save(cropped)
                x1, y1, x2, y2 = callout['elem']
                target = (x1 - left, y1 - top, x2 - left, y2 - top)
                picture = annotate_image(cropped, [{'elem': target, 'label': callout['label']}], font_size=17)

            draw = ImageDraw.Draw(picture)
            for x1, y1, x2, y2 in view.get('boxes', []):
                draw.rounded_rectangle((x1 - left, y1 - top, x2 - left, y2 - top),
                                       radius=5, outline='#FF9F1C', width=3)
            picture.save(destination / f"{view['id']}.webp", lossless=True, method=6)


if __name__ == '__main__':
    main()

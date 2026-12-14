// Local lookup only. No search terms leave the page.
const input = document.querySelector('#lookup');
const matches = document.querySelector('#matches');
const lookup = input.closest('.lookup');
const help = document.querySelector('#search-status');
let items;
let selected = -1;
const normalize = str => str.toLowerCase().replace(/^chrome:\/\//, '').replace(/[^\p{L}\d]+/gu, ' ').trim();
function hide() {
  matches.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
  selected = -1;
}
function update() {
  hide();
  const query = normalize(input.value);
  if (!query || !items) return;
  const words = query.split(' ').filter(word => !['a','do','did','is','my','the','to','i','why','how','where'].includes(word));
  if (!words.length) return;
  const list = items.filter(item => words.every(w => item.text.includes(w)));
  const score = item => item.key === query ? 0 : item.section === 'Command record' ? 5 : item.key.startsWith(query) ? 1 :
    item.key.includes(query) ? 2 : item.text.includes(query) ? 3 : 4;
  list.sort((a,b) => score(a) - score(b));
  matches.replaceChildren();
  for (const {label, section, href} of list.slice(0, 8)) {
    const option = document.createElement('a');
    option.href = href;
    option.role = 'option';
    option.id = 'hit-' + matches.childElementCount;
    option.tabIndex = -1;
    const kind = document.createElement('small');
    kind.textContent = section;
    option.append(label, kind);
    matches.append(option);
  }
  if (!list.length) matches.textContent = 'No matches. Try a shorter address, a version or a symptom.';
  help.textContent = list.length ? matches.childElementCount + ' results shown' : matches.textContent;
  matches.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}
input.addEventListener('focus', async () => {
  if (!items) {
    help.classList.remove('error');
    try {
      const response = await fetch(input.dataset.index);
      if (!response.ok) throw new Error();
      items = (await response.json()).map(item => ({
        ...item, key: normalize(item.label), text: normalize(item.label + ' ' + item.terms),
      }));
    } catch {
      help.classList.add('error');
      help.textContent = 'Search unavailable. Use the master list or URL history.';
      return;
    }
  }
  if (document.activeElement === input) update();
});
input.addEventListener('input', update);
input.addEventListener('click', update);
document.addEventListener('focusin', event => { if (!lookup.contains(event.target)) hide(); });
document.addEventListener('click', event => {
  if (event.target !== input) { hide(); help.classList.remove('error'); }
});
document.addEventListener('keydown', event => {
  if ((event.key === '/' && event.target !== input && !event.ctrlKey && !event.metaKey && !event.altKey)
      || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
    event.preventDefault();
    input.focus();
    input.select();
    return;
  }
  if (event.target !== input || matches.hidden) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    hide();
    return;
  }
  const options = [...matches.children];
  if (!options.length) return;
  if (event.key === 'Enter') {
    event.preventDefault();
    options[Math.max(0, selected)].click();
    input.blur();
  } else if (['ArrowDown','ArrowUp'].includes(event.key)) {
    event.preventDefault();
    selected = (selected + (event.key === 'ArrowDown' ? 1 : selected < 0 ? 0 : -1) + options.length) % options.length;
    options.forEach((el,i) => el.setAttribute('aria-selected', String(i === selected)));
    input.setAttribute('aria-activedescendant', options[selected].id);
    options[selected].scrollIntoView({block: 'nearest'});
  }
});
lookup.hidden = false;

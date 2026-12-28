import { site } from '../data/site';
import { shortlist } from '../stores/shortlist';
import { carriedSearch, parsePitchName } from './pitch';
import { parseShortlist } from './shortlist';

const name = parsePitchName(location.search);
shortlist.set(parseShortlist(location.search));

// Set just before a link is used, so links drawn later by React are covered too.
const carry = (event: Event) => {
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (!link || link.origin !== location.origin) return;
  // A jump within this page must keep the current query, or the browser would reload.
  const samePage = link.hash !== '' && link.pathname === location.pathname;
  link.search = samePage ? location.search : carriedSearch(shortlist.get(), name);
};
document.addEventListener('pointerdown', carry, true);
document.addEventListener('click', carry, true);

if (name) {
  const swap = (selector: string, text: string) =>
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = text;
    });
  swap('[data-brand]', name);
  swap('[data-clinician]', site.pitch.clinician);
  swap('[data-ribbon]', site.pitch.ribbon.replace('{name}', () => name));
  document.querySelector('[data-ask]')?.remove();
  document.title = document.title.replace(site.name, () => name);
}
document.documentElement.classList.remove('swapping');

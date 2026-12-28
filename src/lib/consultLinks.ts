import { shortlist } from '../stores/shortlist';
import { parseShortlist, shortlistQuery } from './shortlist';

// Picks up a shortlist from the address, then keeps every consultation link carrying the current one.
shortlist.set(parseShortlist(location.search));
shortlist.subscribe((slugs) => {
  document.querySelectorAll<HTMLAnchorElement>('a[data-consult]').forEach((link) => {
    link.search = shortlistQuery([...slugs]);
  });
});

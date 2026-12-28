import { useState } from 'react';
import { useStore } from '@nanostores/react';
import { guide } from '../data/guide';
import type { Treatment } from '../data/treatments';
import { toggleSlug } from '../lib/shortlist';
import { shortlist } from '../stores/shortlist';
import styles from './ShortlistButton.module.css';

interface Props {
  treatment: Pick<Treatment, 'slug' | 'name'>;
  /** Receives a sentence for the parent's live region. */
  onChange?: (message: string) => void;
}

export function ShortlistButton({ treatment: { slug, name }, onChange }: Props) {
  const chosen = useStore(shortlist, { ssr: 'initial' });
  const [refused, setRefused] = useState(false);
  const added = chosen.includes(slug);
  const label = added ? 'On your shortlist' : 'Add to shortlist';

  const toggle = () => {
    const next = toggleSlug([...chosen], slug);
    const full = next.length === chosen.length;
    shortlist.set(next);
    setRefused(full);
    onChange?.(full ? guide.shortlistFull : `${name} ${added ? 'removed' : 'added'}. ${next.length} on your shortlist.`);
  };

  return (
    <div>
      <button type="button" className={styles.add} aria-pressed={added} aria-label={`${label}: ${name}`} onClick={toggle}>
        {label}
      </button>
      {refused && !added && <p className={styles.full} role={onChange ? undefined : 'status'}>{guide.shortlistFull}</p>}
    </div>
  );
}

import { useState } from 'react';
import { results } from '../data/home';
import styles from './CompareSlider.module.css';

/** Works like a photo comparison, but only ever shows labelled, abstract placeholders. */
export default function CompareSlider() {
  const [split, setSplit] = useState(50);
  return (
    <div className={styles.compare}>
      <div className={styles.second}><span>{results.after}</span></div>
      <div className={styles.first} style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}><span>{results.before}</span></div>
      <div className={styles.handle} style={{ left: `${split}%` }} aria-hidden="true" />
      <input
        type="range"
        min="0"
        max="100"
        step="5"
        value={split}
        aria-label={results.control}
        aria-valuetext={`${split}% ${results.before.toLowerCase()}`}
        onChange={(e) => setSplit(Number(e.target.value))}
      />
    </div>
  );
}

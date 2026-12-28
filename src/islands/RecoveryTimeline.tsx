import { useState } from 'react';
import { guide } from '../data/guide';
import { recovery } from '../data/home';
import { treatments } from '../data/treatments';
import { withBase } from '../lib/withBase';
import styles from './RecoveryTimeline.module.css';

const LINES = 15;
const WAVE = `M-20 0 q20 -26 40 0${' t40 0'.repeat(16)}`;
/** How rippled the surface is at each step. A mood, not a measure of anyone's skin. */
const RIPPLE = [1, 0.72, 0.42, 0.18, 0.04];

export default function RecoveryTimeline() {
  const [slug, setSlug] = useState(recovery.start.slug);
  const [step, setStep] = useState(recovery.start.step);
  const treatment = treatments.find((t) => t.slug === slug);
  const stop = treatment?.timeline[step];
  if (!treatment || !stop) return null;

  return (
    <div className={styles.timeline}>
      <svg className={styles.surface} viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: LINES }, (_, i) => (
          <g key={i} transform={`translate(${i % 2 ? -22 : 0} ${20 + i * 26})`}>
            <path className={styles.wave} d={WAVE} style={{ transform: `scaleY(${RIPPLE[step] ?? 0})`, transitionDelay: `${i * 18}ms` }} />
          </g>
        ))}
      </svg>

      <div className={styles.controls}>
        <label className={styles.choose}>
          <span>{recovery.treatmentLabel}</span>
          <select value={slug} onChange={(e) => setSlug(e.target.value)}>
            {treatments.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
          </select>
        </label>

        <div className={styles.days}>
          <label htmlFor="recovery-day">{recovery.dayLabel}</label>
          <input
            id="recovery-day"
            type="range"
            min="0"
            max={treatment.timeline.length - 1}
            step="1"
            value={step}
            aria-valuetext={`Day ${stop.day}: ${stop.title}`}
            onChange={(e) => setStep(Number(e.target.value))}
          />
          <div className={styles.ticks} aria-hidden="true">
            {treatment.timeline.map(({ day }, i) => <span key={day} data-now={i === step}>{day}</span>)}
          </div>
        </div>

        <div className={styles.stop} aria-live="polite">
          <h3>Day {stop.day}. {stop.title}</h3>
          <p>{stop.text}</p>
        </div>

        <p className={styles.care}>{recovery.care}</p>
        <p className={styles.sample}>{guide.sample}</p>
        <p><a href={withBase(`/treatments/${slug}/`)}>{recovery.more} {treatment.name.toLowerCase()}</a></p>
      </div>
    </div>
  );
}

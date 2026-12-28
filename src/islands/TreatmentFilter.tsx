import { useState } from 'react';
import { concerns } from '../data/concerns';
import { treatmentPages as copy } from '../data/home';
import { treatments, type Recovery } from '../data/treatments';
import { filterTreatments, type TreatmentFilter as Filter } from '../lib/filter';
import { formatMoney } from '../lib/money';
import { withBase } from '../lib/withBase';
import { ShortlistButton } from './ShortlistButton';
import styles from './TreatmentFilter.module.css';

const recoveries: Recovery[] = ['none', 'a day or so', 'several days'];
const usedConcerns = concerns.filter((c) => treatments.some((t) => t.concerns.includes(c.id)));

interface SelectProps {
  label: string;
  value: string | number | undefined;
  options: { value: string | number; label: string }[];
  onChange: (value: string | undefined) => void;
}

const Select = ({ label, value, options, onChange }: SelectProps) => (
  <label>
    <span>{label}</span>
    <select value={value ?? ''} onChange={(e) => onChange(e.target.value || undefined)}>
      <option value="">{copy.any}</option>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </label>
);

export default function TreatmentFilter() {
  const [concern, setConcern] = useState<string>();
  const [recovery, setRecovery] = useState<Recovery>();
  const [maxPrice, setMaxPrice] = useState<number>();

  const filter: Filter = {
    ...(concern && { concern }),
    ...(recovery && { recovery }),
    ...(maxPrice && { maxPrice }),
  };
  const shown = filterTreatments(treatments, filter);
  const clear = () => {
    setConcern(undefined);
    setRecovery(undefined);
    setMaxPrice(undefined);
  };

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter treatments">
        <Select label="I want to ask about" value={concern} onChange={setConcern} options={usedConcerns.map((c) => ({ value: c.id, label: c.label }))} />
        <Select label="Recovery" value={recovery} onChange={(v) => setRecovery(recoveries.find((r) => r === v))} options={recoveries.map((r) => ({ value: r, label: r[0]?.toUpperCase() + r.slice(1) }))} />
        <Select label="Starting price" value={maxPrice} onChange={(v) => setMaxPrice(v ? Number(v) : undefined)} options={copy.maxPrices.map((p) => ({ value: p, label: `Up to ${formatMoney(p)}` }))} />
        <p role="status">{shown.length} of {treatments.length} treatments</p>
      </div>

      {shown.length === 0 ? (
        <div className={styles.none}>
          <p>{copy.none}</p>
          <button type="button" className="button" onClick={clear}>{copy.clear}</button>
        </div>
      ) : (
        <ul className={styles.list}>
          {shown.map((t) => (
            <li key={t.slug}>
              <div className={styles.what}>
                <h2><a href={withBase(`/treatments/${t.slug}/`)}>{t.name}</a></h2>
                <p>{t.summary}</p>
              </div>
              <dl>
                <div><dt>Visit</dt><dd>{t.visitMinutes[0]}&ndash;{t.visitMinutes[1]} min</dd></div>
                <div><dt>Recovery</dt><dd>{t.recovery}</dd></div>
                <div><dt>From</dt><dd>{formatMoney(t.fromPrice)}</dd></div>
              </dl>
              <ShortlistButton treatment={t} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

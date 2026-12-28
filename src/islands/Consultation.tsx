import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { useStore } from '@nanostores/react';
import { consultation as copy } from '../data/home';
import { site } from '../data/site';
import { treatments } from '../data/treatments';
import { availableDays, formatDay, localToday } from '../lib/dates';
import { carriedSearch, parsePitchName } from '../lib/pitch';
import { toggleSlug } from '../lib/shortlist';
import { withBase } from '../lib/withBase';
import { shortlist } from '../stores/shortlist';
import styles from './Consultation.module.css';

const LAST = copy.steps.length - 1;

/** Everything typed stays in this component. The text field has no `name`, so no form submission could include it. */
export default function Consultation() {
  const chosen = useStore(shortlist);
  const [step, setStep] = useState(0);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [days] = useState(() => availableDays(localToday(), site.hours));
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step, done]);

  const go = (next: number) => {
    moved.current = true;
    setError('');
    setStep(next);
  };

  const submit = (event: SubmitEvent) => {
    event.preventDefault();
    if (step === LAST) {
      moved.current = true;
      setDone(true);
      return;
    }
    const filled = [day, time, name.trim()][step];
    if (filled) go(step + 1);
    else setError(copy.missing[step] ?? '');
  };

  const restart = () => {
    setDay('');
    setTime('');
    setName('');
    setDone(false);
    go(0);
  };

  const remove = (slug: string) => {
    const next = toggleSlug([...chosen], slug);
    shortlist.set(next);
    // Keep the address in step, so a refresh does not bring it back.
    history.replaceState(null, '', location.pathname + carriedSearch(next, parsePitchName(location.search)));
  };

  const list = treatments.filter((t) => chosen.includes(t.slug));
  const summary = [
    { label: 'Day', value: day && formatDay(day), step: 0 },
    { label: 'Time', value: time, step: 1 },
    { label: 'Name', value: name.trim(), step: 2 },
  ];
  const describedBy = error ? 'step-error' : undefined;

  return (
    <div className={styles.layout}>
      <section className={styles.shortlist} aria-labelledby="shortlist-title">
        <h2 id="shortlist-title">{list.length > 0 ? copy.withList : 'Your shortlist'}</h2>
        {list.length === 0 ? (
          <p>{copy.empty}</p>
        ) : (
          <ul>
            {list.map((t) => (
              <li key={t.slug}>
                <span>{t.name}</span>
                {!done && <button type="button" aria-label={`Remove ${t.name}`} onClick={() => remove(t.slug)}>Remove</button>}
              </li>
            ))}
          </ul>
        )}
        {!done && <p><a href={withBase('/#guide')}>{copy.change}</a></p>}
      </section>

      {done ? (
        <section className={styles.form}>
          <h2 ref={heading} tabIndex={-1}>{copy.doneTitle}</h2>
          <p className={styles.done}>{copy.done}</p>
          <p>{name.trim()}, you asked for {formatDay(day)}, in the {time.toLowerCase()}.</p>
          <button type="button" className="button" onClick={restart}>{copy.again}</button>
        </section>
      ) : (
        <form className={styles.form} onSubmit={submit} noValidate autoComplete="off">
          <p className={styles.progress}>Step {step + 1} of {copy.steps.length}</p>
          <h2 id="step-title" ref={heading} tabIndex={-1}>{copy.steps[step]}</h2>

          {step === 0 && (
            <div className={styles.options} role="radiogroup" aria-labelledby="step-title" aria-describedby={describedBy}>
              {days.map((d) => (
                <label key={d}>
                  <input type="radio" name="day" checked={day === d} onChange={() => setDay(d)} value={d} />
                  <span>{formatDay(d)}</span>
                </label>
              ))}
            </div>
          )}
          {step === 1 && (
            <div className={styles.options} role="radiogroup" aria-labelledby="step-title" aria-describedby={describedBy}>
              {copy.times.map((t) => (
                <label key={t}>
                  <input type="radio" name="time" checked={time === t} onChange={() => setTime(t)} value={t} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          )}
          {step === 2 && (
            <label className={styles.name}>
              <span>{copy.nameLabel}</span>
              <input type="text" maxLength={40} value={name} aria-invalid={error !== ''} aria-describedby={describedBy} onChange={(e) => setName(e.target.value)} />
            </label>
          )}
          {step === LAST && (
            <dl className={styles.review}>
              {summary.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                  <button type="button" aria-label={`Change ${row.label.toLowerCase()}`} onClick={() => go(row.step)}>Change</button>
                </div>
              ))}
            </dl>
          )}

          <p id="step-error" className={styles.error} role="alert">{error}</p>
          <div className={styles.actions}>
            {step > 0 && <button type="button" className={styles.back} onClick={() => go(step - 1)}>Back</button>}
            <button type="submit" className="button">{step === LAST ? copy.finish : 'Continue'}</button>
          </div>
          <p className={styles.note}>{copy.note}</p>
        </form>
      )}
    </div>
  );
}

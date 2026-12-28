import { useEffect, useRef, useState } from 'react';
import { useStore } from '@nanostores/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Face } from '../art/Face';
import { areas, DRAWING, type AreaId } from '../data/areas';
import { concerns } from '../data/concerns';
import { guide } from '../data/guide';
import { treatments, type Treatment } from '../data/treatments';
import { matchTreatments } from '../lib/match';
import { formatMoney } from '../lib/money';
import { MAX_SHORTLIST, shortlistQuery, toggleSlug } from '../lib/shortlist';
import { withBase } from '../lib/withBase';
import { shortlist } from '../stores/shortlist';
import styles from './FaceGuide.module.css';

gsap.registerPlugin(useGSAP);

const SHELL_EASE = 'power3.out';

/** Two glows (the second mirrored) that travel from area to area. */
const Lights = () => (
  <>
    <circle className="light" r="1" fill="url(#light)" />
    <g transform="matrix(-1 0 0 1 400 0)">
      <circle className="light" r="1" fill="url(#light)" />
    </g>
  </>
);

export default function FaceGuide() {
  const [areaId, setAreaId] = useState<AreaId | null>(null);
  const [concernId, setConcernId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const chosen = useStore(shortlist, { ssr: 'initial' });
  const root = useRef<HTMLDivElement>(null);
  const lit = useRef(false);
  const questions = useRef<HTMLFieldSetElement>(null);
  const answer = useRef<HTMLHeadingElement>(null);

  const area = areas.find((a) => a.id === areaId);
  const areaConcerns = area ? concerns.filter((c) => c.areas.includes(area.id)) : [];
  const concern = areaConcerns.find((c) => c.id === concernId);
  const results = area && concern ? matchTreatments(treatments, area.id, concern.id) : [];
  const consultation = withBase(`/consultation/${shortlistQuery([...chosen])}`);

  useGSAP(
    () => {
      if (!area) return;
      const { x, y, rx, ry, mirror } = area.light;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      // A centred area is lit by both glows at once, so they meet in the middle.
      const place = { x: mirror ? x : 200, y, scaleX: rx, scaleY: ry, transformOrigin: '50% 50%' };
      if (reduced || !lit.current) gsap.set('.light', place);
      else gsap.to('.light', { ...place, duration: 0.8, ease: SHELL_EASE });
      const fade = { duration: reduced ? 0 : 0.6, ease: SHELL_EASE };
      gsap.to('.lit', { opacity: 1, ...fade });
      gsap.to('.rest', { opacity: 0.45, ...fade });
      lit.current = true;
    },
    { dependencies: [areaId], scope: root },
  );

  useGSAP(
    () => {
      if (!concernId || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.reveal', { opacity: 0, y: 14, duration: 0.6, stagger: 0.07, ease: SHELL_EASE, clearProps: 'all' });
    },
    { dependencies: [areaId, concernId], scope: root, revertOnUpdate: true },
  );

  // On a phone the next step opens below the screen. Bring it in only as far as needed.
  // Braces matter: newer browsers return a promise here, which React would take for a cleanup function.
  useEffect(() => {
    questions.current?.scrollIntoView({ block: 'nearest' });
  }, [areaId]);
  useEffect(() => {
    answer.current?.scrollIntoView({ block: 'nearest' });
  }, [concernId]);

  const chooseArea = (id: AreaId, label: string) => {
    setAreaId(id);
    setConcernId(null);
    setMessage(`${label}. ${concerns.filter((c) => c.areas.includes(id)).length} questions to choose from.`);
  };

  const chooseConcern = (id: string, label: string) => {
    setConcernId(id);
    const count = area ? matchTreatments(treatments, area.id, id).length : 0;
    setMessage(count > 0 ? `${label}: ${count} often considered.` : `${label}: ${guide.noMatchTitle}.`);
  };

  const toggle = ({ slug, name }: Treatment) => {
    const next = toggleSlug([...chosen], slug);
    shortlist.set(next);
    if (next.length === chosen.length) setMessage(guide.shortlistFull);
    else setMessage(`${name} ${next.includes(slug) ? 'added' : 'removed'}. ${next.length} on your shortlist.`);
  };

  return (
    <div ref={root} className={styles.guide}>
      <div className={styles.drawing}>
        <svg viewBox={`${DRAWING.x} ${DRAWING.y} ${DRAWING.width} ${DRAWING.height}`} aria-hidden="true">
          <defs>
            <radialGradient id="light">
              <stop offset="0.3" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="lit-area" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="540">
              <Lights />
            </mask>
          </defs>
          <g className="lit" opacity="0">
            <g opacity="0.8">
              <Lights />
            </g>
          </g>
          <g className="rest">
            <Face id="face" />
          </g>
          <g className="lit" opacity="0">
            <use href="#face" mask="url(#lit-area)" />
          </g>
        </svg>
        {areas.map(
          ({ id, label, point }) =>
            point && (
              <button
                key={id}
                type="button"
                className={styles.point}
                style={{
                  left: `${((point.x - DRAWING.x) / DRAWING.width) * 100}%`,
                  top: `${((point.y - DRAWING.y) / DRAWING.height) * 100}%`,
                }}
                aria-pressed={id === areaId}
                aria-label={`${label}, on the drawing`}
                onClick={() => chooseArea(id, label)}
              >
                <span className={styles.pointLabel} aria-hidden="true">{label}</span>
              </button>
            ),
        )}
      </div>

      <fieldset className={styles.areas}>
        <legend>{guide.areaLegend}</legend>
        {areas.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={id === areaId} onClick={() => chooseArea(id, label)}>
            {label}
          </button>
        ))}
      </fieldset>

      <div className={styles.panel}>
        {area && (
          <fieldset ref={questions} className={styles.concerns} key={area.id}>
            <legend>{guide.concernLegend}</legend>
            {areaConcerns.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={id === concernId} onClick={() => chooseConcern(id, label)}>
                {label}
              </button>
            ))}
          </fieldset>
        )}

        {concern && (
          <div className={styles.results}>
            <h3 ref={answer}>{results.length > 0 ? guide.resultsTitle : guide.noMatchTitle}</h3>
            {results.length > 0 ? (
              <ul>
                {results.map((t) => (
                  <li key={t.slug} className="reveal">
                    <h4>{t.name}</h4>
                    <p>{t.summary}</p>
                    <dl>
                      <div><dt>Visit</dt><dd>{t.visitMinutes[0]}&ndash;{t.visitMinutes[1]} min</dd></div>
                      <div><dt>Recovery</dt><dd>{t.recovery}</dd></div>
                      <div><dt>From</dt><dd>{formatMoney(t.fromPrice)}</dd></div>
                    </dl>
                    <p className={styles.notFor}>{t.notFor}</p>
                    <button
                      type="button"
                      className={styles.add}
                      aria-pressed={chosen.includes(t.slug)}
                      aria-label={`${chosen.includes(t.slug) ? 'On your shortlist' : 'Add to shortlist'}: ${t.name}`}
                      onClick={() => toggle(t)}
                    >
                      {chosen.includes(t.slug) ? 'On your shortlist' : 'Add to shortlist'}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="reveal">{guide.noMatch}</p>
            )}
            {results.length > 0 && <p className={styles.sample}>{guide.sample}</p>}
            <p><a href={consultation}>{guide.notSure}</a></p>
          </div>
        )}

        {chosen.length > 0 && (
          <div className={styles.shortlist}>
            <p>
              {chosen.length} on your shortlist
              {chosen.length === MAX_SHORTLIST && <small>{guide.shortlistFull}</small>}
            </p>
            <a className="button" href={consultation}>Take it to a consultation</a>
          </div>
        )}
      </div>

      <p className="visually-hidden" role="status">{message}</p>
    </div>
  );
}

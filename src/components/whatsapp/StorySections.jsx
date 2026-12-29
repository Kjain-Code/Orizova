import React, { useMemo, useRef } from 'react';
import {
  FiCheck, FiClock, FiCornerUpLeft, FiCreditCard, FiHome, FiMessageCircle, FiShoppingBag, FiShoppingCart, FiVolume2, FiX, FiZap,
} from 'react-icons/fi';
import { SectionHead, Inline } from '../content/ContentBlocks';
import { enterClass, inr, useEnter, useTween } from './motion';

const Head = ({ tag, h2, intro }) => (
  <>
    <SectionHead tag={tag} h2={h2} />
    {intro && <p className="loc-text cb-intro"><Inline text={intro} /></p>}
  </>
);
const delay = (i) => ({ '--i': i });

export const BeforeAfter = ({ tag, h2, rows }) => {
  const ref = useRef(null);
  const phase = useEnter(ref);
  const side = (key, title, Icon) => (
    <div className={`ba-side ba-side--${key}`}>
      <h3><span className="ba-ico" aria-hidden="true"><Icon /></span>{title}</h3>
      <ul>
        {rows.map((r, i) => (
          <li key={r.when} className="we" style={delay(i + (key === 'with' ? 3 : 0))}><strong>{r.when}</strong><span>{r[key]}</span></li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="loc-block">
      <Head tag={tag} h2={h2} />
      <div className={`ba${enterClass(phase)}`} ref={ref}>
        {side('without', 'Without follow-up', FiX)}
        {side('with', 'With WhatsApp', FiCheck)}
      </div>
    </div>
  );
};

export const StatsBand = ({ tag, h2, items, note }) => {
  const ref = useRef(null);
  const phase = useEnter(ref);
  const target = useMemo(() => items.map((x) => x.value), [items]);
  const v = useTween(target, phase, { seconds: 1.6 });
  return (
    <div className="loc-block">
      <div className={`sb${enterClass(phase)}`} ref={ref}>
        <Head tag={tag} h2={h2} />
        <dl>
          {items.map((x, i) => (
            <div key={x.label} className="we" style={delay(i)}>
              <dt>{x.label}</dt>
              <dd className="sb-n">{x.prefix}{inr(v[i], x.decimals)}</dd>
              <dd>{x.text}</dd>
            </div>
          ))}
        </dl>
        <p className="sb-note"><Inline text={note} /></p>
      </div>
    </div>
  );
};

const JOURNEY_ICONS = [FiVolume2, FiHome, FiShoppingBag, FiShoppingCart, FiCreditCard];
export const Journey = ({ tag, h2, intro, steps, lost, won }) => {
  const ref = useRef(null);
  const phase = useEnter(ref);
  return (
    <div className="loc-block">
      <Head tag={tag} h2={h2} intro={intro} />
      <div className={`jr${enterClass(phase)}`} ref={ref}>
        <ol className="jr-steps">
          {steps.map((s, i) => {
            const Icon = JOURNEY_ICONS[i];
            return (
              <li key={s.title} className="we" style={delay(i)}>
                <span className="jr-ico" aria-hidden="true"><Icon /></span>
                <span><strong>{s.title}</strong><small>{s.text}</small></span>
              </li>
            );
          })}
        </ol>
        <svg className="jr-fork" viewBox="0 0 100 240" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120C60 120 40 58 100 58" className="jr-line jr-line--lost" pathLength="1" />
          <path d="M0 120C60 120 40 182 100 182" className="jr-line jr-line--won" pathLength="1" />
        </svg>
        <div className="jr-ends">
          <div className="jr-end jr-end--lost we" style={delay(7)}><h3><FiX aria-hidden="true" /> {lost.title}</h3><p>{lost.text}</p></div>
          <div className="jr-end jr-end--won we" style={delay(9)}><h3><FiCheck aria-hidden="true" /> {won.title}</h3><p>{won.text}</p></div>
        </div>
      </div>
      <p className="wv-label"><strong>Illustration.</strong> A made-up shopper, to show the steps.</p>
    </div>
  );
};

/** Cards that stack on top of each other while scrolling (CSS position: sticky). */
export const StackSteps = ({ tag, h2, steps }) => (
  <div className="loc-block st">
    <div className="st-head"><SectionHead tag={tag} h2={h2} /></div>
    <ol>
      {steps.map((s, i) => (
        <li key={s.title} style={delay(i)}>
          <span className="st-n" aria-hidden="true">{i + 1}</span>
          <div><h3>{s.title}</h3><p><Inline text={s.desc} /></p></div>
        </li>
      ))}
    </ol>
  </div>
);

const FLOW_ICONS = [FiZap, FiClock, FiMessageCircle, FiCornerUpLeft];
export const FlowBuilder = ({ tag, h2, intro, nodes, ends }) => {
  const ref = useRef(null);
  const phase = useEnter(ref);
  return (
    <div className="loc-block">
      <Head tag={tag} h2={h2} intro={intro} />
      <div className={`fb${enterClass(phase)}`} ref={ref}>
        <ol>
          {nodes.map((n, i) => {
            const Icon = FLOW_ICONS[i];
            return (
              <li key={n.kind} className="we" style={delay(i)}>
                <div className="fb-node">
                  <p><Icon aria-hidden="true" /> {n.kind}</p>
                  <strong>{n.title}</strong>
                  <small>{n.text}</small>
                </div>
                {i < nodes.length - 1 && <span className="fb-wire" aria-hidden="true"><i /></span>}
              </li>
            );
          })}
        </ol>
        <ul className="fb-ends" aria-label="What happens next">
          {ends.map((e, i) => <li key={e} className="we" style={delay(5 + i)}><FiCheck aria-hidden="true" /> {e}</li>)}
        </ul>
        <p className="fb-note"><strong>Illustration.</strong> A sample flow. The platform’s own builder will look different.</p>
      </div>
    </div>
  );
};

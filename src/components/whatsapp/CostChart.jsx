import React, { useId, useMemo, useRef, useState } from 'react';
import { SectionHead } from '../content/ContentBlocks';
import { FREE_SERVICE, META_PRICING_URL, META_RATES } from '../../data/site/whatsappApi';
import { messageCost } from '../../utils/messageCost';
import { enterClass, inr, useEnter, useTween } from './motion';

/* Meta's monthly message charge for the visitor's own volumes. The bars show
   rupees, so it is easy to see that marketing messages make up most of the bill. */
const ROWS = [
  { key: 'marketing', label: 'Marketing messages', hint: `₹${META_RATES.marketing} each: offers, cart reminders, winback`, max: 20000, step: 50 },
  { key: 'utility', label: 'Utility messages', hint: `₹${META_RATES.utility} each: COD confirmation, order updates`, max: 20000, step: 50 },
  { key: 'service', label: 'Service replies', hint: `First ${inr(FREE_SERVICE)} a month free, then ₹${META_RATES.service} each`, max: 20000, step: 50 },
];

const CostChart = ({ tag, h2, intro, start }) => {
  const id = useId();
  const ref = useRef(null);
  const phase = useEnter(ref);
  const [count, setCount] = useState(start);
  const cost = messageCost(count);
  const total = cost.marketing + cost.utility + cost.service;
  const target = useMemo(() => {
    const c = messageCost(count);
    const parts = ROWS.map((r) => c[r.key]);
    const top = Math.max(...parts, 1);
    return [...parts, parts.reduce((a, b) => a + b, 0), ...parts.map((p) => (p / top) * 100)];
  }, [count]);
  const v = useTween(target, phase, { seconds: 0.7 });

  return (
    <div className="loc-block" id="message-costs">
      <SectionHead tag={tag} h2={h2} />
      <p className="loc-text cb-intro">{intro}</p>
      <div className={`mc${enterClass(phase)}`} ref={ref}>
        <div className="mc-in">
          {ROWS.map((r) => (
            <div key={r.key} className="mc-row">
              <label htmlFor={`${id}-${r.key}`}>{r.label} <output htmlFor={`${id}-${r.key}`}>{inr(count[r.key])}</output></label>
              <input
                id={`${id}-${r.key}`} type="range" min="0" max={r.max} step={r.step} value={count[r.key]}
                style={{ '--at': `${(count[r.key] / r.max) * 100}%` }}
                onChange={(e) => setCount({ ...count, [r.key]: Number(e.target.value) })}
              />
              <small>{r.hint}</small>
            </div>
          ))}
        </div>
        <div className="mc-out">
          <p className="mc-label">Meta’s charge for the month</p>
          <p className="mc-total" aria-hidden="true">₹{inr(v[3])}</p>
          <p className="sr-only" role="status">{`About ₹${inr(total)} before GST`}</p>
          <p className="mc-gst">before GST</p>
          <ul>
            {ROWS.map((r, i) => (
              <li key={r.key} className={`mc-bar mc-bar--${r.key}`}>
                <span>{r.label}<b>₹{inr(v[i])}</b></span>
                <i aria-hidden="true"><i style={{ transform: `scaleX(${v[4 + i] / 100})` }} /></i>
              </li>
            ))}
          </ul>
          <p className="mc-note">Uses <a href={META_PRICING_URL} target="_blank" rel="noopener noreferrer">Meta’s India rates</a>, checked on 29 December 2026. The starting volumes are an example. Replies in a free window opened by a click-to-WhatsApp ad are not counted.</p>
        </div>
      </div>
    </div>
  );
};

export default CostChart;

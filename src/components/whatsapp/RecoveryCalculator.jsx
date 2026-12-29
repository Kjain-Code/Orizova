import React, { useId, useMemo, useRef, useState } from 'react';
import { SectionHead } from '../content/ContentBlocks';
import { recoveryEstimate } from '../../utils/recoveryEstimate';
import { inr, useEnter, useTween } from './motion';

/* Cart recovery calculator. Every input is editable and the result is always
   labelled as an estimate. The starting values are placeholders. */

const FIELDS = [
  { key: 'orders', label: 'Completed orders per month', min: 0, max: 1000000, step: 1 },
  { key: 'value', label: 'Average order value (₹)', min: 0, max: 1000000, step: 1 },
  { key: 'abandon', label: 'Checkouts abandoned (%)', min: 0, max: 95, step: 0.1 },
  { key: 'recover', label: 'Abandoned checkouts recovered (%)', min: 0, max: 100, step: 0.1 },
];
const START = { orders: '500', value: '1000', abandon: '60', recover: '5' };

const RecoveryCalculator = ({ tag, h2, intro, note }) => {
  const id = useId();
  const [form, setForm] = useState(START);
  const r = recoveryEstimate(form);
  const box = useRef(null);
  const phase = useEnter(box);
  const target = useMemo(() => { const x = recoveryEstimate(form); return [x.abandoned, x.recovered, x.sales]; }, [form]);
  const v = useTween(target, phase, { seconds: 0.8 });
  return (
    <div className="loc-block" id="calculator">
      <SectionHead tag={tag} h2={h2} />
      {intro && <p className="loc-text cb-intro">{intro}</p>}
      <div className="wa-calc" ref={box}>
        <div className="wa-calc-in">
          {FIELDS.map((f) => (
            <div className="form-group" key={f.key}>
              <label htmlFor={`${id}-${f.key}`}>{f.label}</label>
              <input
                id={`${id}-${f.key}`} type="number" inputMode="decimal" min={f.min} max={f.max} step={f.step}
                value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              />
            </div>
          ))}
          <p className="wa-calc-hint">These starting numbers are placeholders, not benchmarks. Replace them with figures from your store admin.</p>
        </div>
        <div className="wa-calc-out">
          <p className="wa-calc-label">Estimated extra sales a month</p>
          <p className="wa-calc-big" aria-hidden="true">₹{inr(v[2])}</p>
          <p className="sr-only" role="status">{`₹${inr(r.sales)} from ${inr(r.recovered)} recovered orders`}</p>
          <div className="rc" aria-hidden="true">
            <span><i style={{ transform: `scaleX(${v[0] ? 1 : 0})` }} /></span>
            <span><i style={{ transform: `scaleX(${v[0] ? Math.min(1, v[1] / v[0]) : 0})` }} /></span>
          </div>
          <dl>
            <div><dt>Abandoned checkouts</dt><dd>{inr(r.abandoned)}</dd></div>
            <div><dt>Orders recovered</dt><dd>{inr(r.recovered)}</dd></div>
            <div><dt>Meta charge, one reminder each</dt><dd>₹{inr(r.metaCost)} + GST</dd></div>
          </dl>
          <p className="wa-calc-note">{note}</p>
        </div>
      </div>
    </div>
  );
};

export default RecoveryCalculator;

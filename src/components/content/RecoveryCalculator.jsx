import React, { useId, useState } from 'react';
import { SectionHead } from './ContentBlocks';
import { recoveryEstimate } from '../../utils/recoveryEstimate';
import './WhatsApp.css';

/* Cart recovery calculator. Every input is editable and the result is always
   labelled as an estimate. The starting values are placeholders. */

const FIELDS = [
  { key: 'orders', label: 'Completed orders per month', min: 0, max: 1000000, step: 1 },
  { key: 'value', label: 'Average order value (₹)', min: 0, max: 1000000, step: 1 },
  { key: 'abandon', label: 'Checkouts abandoned (%)', min: 0, max: 95, step: 0.1 },
  { key: 'recover', label: 'Abandoned checkouts recovered (%)', min: 0, max: 100, step: 0.1 },
];
const START = { orders: '500', value: '1000', abandon: '60', recover: '5' };
const num = (n) => Math.round(n).toLocaleString('en-IN');

const RecoveryCalculator = ({ tag, h2, intro, note }) => {
  const id = useId();
  const [form, setForm] = useState(START);
  const r = recoveryEstimate(form);
  return (
    <div className="loc-block" id="calculator">
      <SectionHead tag={tag} h2={h2} />
      {intro && <p className="loc-text cb-intro">{intro}</p>}
      <div className="wa-calc">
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
        <div className="wa-calc-out" role="status" aria-live="polite">
          <p className="wa-calc-label">Estimated extra sales a month</p>
          <p className="wa-calc-big">₹{num(r.sales)}</p>
          <dl>
            <div><dt>Abandoned checkouts</dt><dd>{num(r.abandoned)}</dd></div>
            <div><dt>Orders recovered</dt><dd>{num(r.recovered)}</dd></div>
            <div><dt>Meta charge, one reminder each</dt><dd>₹{num(r.metaCost)} + GST</dd></div>
          </dl>
          <p className="wa-calc-note">{note}</p>
        </div>
      </div>
    </div>
  );
};

export default RecoveryCalculator;

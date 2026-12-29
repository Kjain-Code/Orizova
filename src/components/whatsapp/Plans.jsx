import React, { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCheck, FiChevronDown, FiX } from 'react-icons/fi';
import { SectionHead } from '../content/ContentBlocks';
import { WA_API_CTA, WA_API_FORM_ID } from '../../data/site/whatsappApi';
import { enterClass, useEnter } from './motion';

/* Two plan cards and the limits under them. Each card plays once when it is
   reached (so the second one also plays on phones); its rows follow one by one. */
const PlanCard = ({ plan, order }) => {
  const ref = useRef(null);
  const phase = useEnter(ref);
  return (
    <div className={`pl-slot${enterClass(phase)}`} ref={ref}>
      <article className={`pl-card pl-card--${plan.key} we`} style={{ '--i': order * 2 }}>
        <span className="pl-label">{plan.label}</span>
        <h3>{plan.name}</h3>
        <p className="pl-text">{plan.text}</p>
        <ul>
          {plan.features.map((f, i) => (
            <li key={f.text} className={`we${f.no ? ' is-no' : ''}`} style={{ '--i': order * 2 + 4 + i }}>
              <span className="pl-ico" aria-hidden="true">{f.no ? <FiX /> : <FiCheck />}</span>
              <span>
                <span className="sr-only">{f.no ? 'Not included: ' : 'Included: '}</span>
                {f.text}
                {f.detail && <small>{f.detail}</small>}
              </span>
            </li>
          ))}
        </ul>
        <Link to={`#${WA_API_FORM_ID}`} className="pl-btn" data-cta={`wa_plan_${plan.key}`}>
          {WA_API_CTA}<span className="sr-only">{` for ${plan.label}, ${plan.name}`}</span>
        </Link>
      </article>
    </div>
  );
};

const Plans = ({ id, tag, h2, intro, plans, note, limitsTitle, limits }) => {
  const [open, setOpen] = useState(false);
  const panel = useId();
  return (
    <div className="loc-block" id={id}>
      <SectionHead tag={tag} h2={h2} />
      <p className="loc-text cb-intro">{intro}</p>
      <div className="pl">
        {plans.map((p, i) => <PlanCard key={p.key} plan={p} order={i} />)}
      </div>
      {note && <p className="pl-note">{note}</p>}
      <div className={`pl-more${open ? ' is-open' : ''}`}>
        <h3>
          <button type="button" aria-expanded={open} aria-controls={panel} onClick={() => setOpen((v) => !v)}>
            {limitsTitle}<FiChevronDown aria-hidden="true" />
          </button>
        </h3>
        <div className="pl-panel" id={panel}>
          <div><ul>{limits.map((l) => <li key={l}>{l}</li>)}</ul></div>
        </div>
      </div>
    </div>
  );
};

export default Plans;

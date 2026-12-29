import React, { useMemo, useRef, useState } from 'react';
import { DAYS, FLOWS, FUNNEL, delivered, sum } from '../../data/site/waDashboard';
import { SectionHead } from '../content/ContentBlocks';
import { enterClass, inr, useEnter, useTween } from './motion';

/* The dashboard illustration: tabs, funnel, line, bars and donut. One tween
   drives every mark, so they always move together. The finished state is in
   the pre-rendered HTML. */

const COLORS = ['#C98500', '#8B5CF6', '#E4572E', 'rgba(255,255,255,.26)']; // checked for colour-blind separation on the dark panel
const W = 600;
const H = 170;

const smooth = (pts) => pts.reduce((d, [x, y], i) => {
  if (!i) return `M${x},${y}`;
  const [px, py] = pts[i - 1];
  const mid = (px + x) / 2;
  return `${d}C${mid},${py} ${mid},${y} ${x},${y}`;
}, '');
const LAG = [...DAYS.map((_, i) => i / 7), ...DAYS.map((_, i) => i / 14), 0, 0, 0, 0, 0, 0.15, 0.3, 0.45, 0, 0.2, 0.4, 0.6, 0.8];

const DashboardCharts = ({ tag, h2, intro }) => {
  const [tab, setTab] = useState(0);
  const [day, setDay] = useState(null);
  const box = useRef(null);
  const tabs = useRef([]);
  const phase = useEnter(box);
  const f = FLOWS[tab];

  const target = useMemo(() => {
    const total = sum(f.sent);
    const top = Math.max(...f.sent);
    const topR = Math.max(...f.replies);
    return [
      ...f.sent.map((n) => (n / top) * 100),
      ...f.replies.map((n) => (n / topR) * 100),
      ...f.outcomes.map(([, n]) => (n / total) * 100),
      total, sum(f.replies), f.key[1], delivered(f) * f.rate,
      ...f.funnel,
    ];
  }, [f]);
  const v = useTween(target, phase, { lag: LAG, seconds: tab === 0 ? 1.9 : 1.2 });
  const bars = v.slice(0, 7);
  const parts = v.slice(14, 18);
  const kpis = v.slice(18, 22);
  const funnel = v.slice(22);
  const half = (n) => (n / (f.funnel[0] || 1)) * 62; // half height of the funnel at a stage

  const pts = v.slice(7, 14).map((n, i) => [((i + 0.5) / 7) * W, H - 14 - (n / 100) * (H - 34)]);
  const line = smooth(pts);
  const kpiLabels = ['Messages sent', 'Replies', f.key[0], 'Meta charge, before GST'];

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (tab + step + FLOWS.length) % FLOWS.length;
    setTab(n);
    tabs.current[n].focus();
  };
  const pick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setDay(Math.min(6, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 7))));
  };
  const hover = { onPointerMove: pick, onPointerDown: pick, onPointerLeave: () => setDay(null) };

  let start = 0;
  return (
    <div className="loc-block">
    <SectionHead tag={tag} h2={h2} />
    {intro && <p className="loc-text cb-intro">{intro}</p>}
    <div className={`wd${enterClass(phase)}`} ref={box}>
      <div className="wd-top">
        <div className="wd-tabs" role="tablist" aria-label="Choose a flow">
          <span className="wd-pill" style={{ transform: `translateX(${tab * 100}%)` }} />
          {FLOWS.map((x, i) => (
            <button key={x.id} type="button" role="tab" id={`wd-t-${x.id}`} aria-controls="wd-panel" aria-selected={i === tab} tabIndex={i === tab ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => { setTab(i); setDay(null); }} onKeyDown={onKey}>{x.tab}</button>
          ))}
        </div>
        <p className="wd-note"><strong>Illustration.</strong> Sample numbers, not client results.</p>
      </div>

      <div id="wd-panel" role="tabpanel" aria-labelledby={`wd-t-${f.id}`}>
        <div className="wd-kpis" aria-hidden="true">
          {kpis.map((n, i) => (
            <div className="wd-glass" key={i} style={{ '--i': i }}><b>{i === 3 && '₹'}{inr(n)}</b><span>{kpiLabels[i]}</span></div>
          ))}
        </div>

        <div className="wd-glass wd-funnel" style={{ '--i': 4 }}>
          <p className="wd-h">From sent to ordered</p>
          <svg viewBox="0 0 500 130" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="wd-fun" x1="0" x2="1"><stop offset="0" stopColor="#8B5CF6" /><stop offset="1" stopColor="#F5A623" /></linearGradient></defs>
            <g fill="url(#wd-fun)">
              <path d={FUNNEL.map((_, i) => {
                const a = half(funnel[i]);
                const b = half(i < 4 ? funnel[i + 1] : funnel[i]);
                const x = i * 100;
                return `M${x},${65 - a}C${x + 55},${65 - a} ${x + 45},${65 - b} ${x + 100},${65 - b}V${65 + b}C${x + 45},${65 + b} ${x + 55},${65 + a} ${x},${65 + a}Z`;
              }).join('')} />
            </g>
            {[1, 2, 3, 4].map((i) => <line key={i} x1={i * 100} x2={i * 100} y1="0" y2="130" className="wd-cut" />)}
          </svg>
          <ol>
            {FUNNEL.map((label, i) => <li key={label}><b>{inr(funnel[i])}</b><span>{label}</span></li>)}
          </ol>
        </div>

        <div className="wd-grid" aria-hidden="true">
          <div className="wd-glass wd-line" style={{ '--i': 5 }}>
            <p className="wd-h">Replies by day <em>{day === null ? 'This week' : `${DAYS[day]}: ${f.replies[day]}`}</em></p>
            <div className="wd-plot" {...hover}>
              <svg viewBox={`0 0 ${W} ${H}`}>
                <defs>
                  <linearGradient id="wd-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F5A623" stopOpacity=".42" /><stop offset="1" stopColor="#F5A623" stopOpacity="0" /></linearGradient>
                </defs>
                <path className="wd-area" d={`${line}L${pts[6][0]},${H}L${pts[0][0]},${H}Z`} fill="url(#wd-fill)" />
                <path className="wd-glow" d={line} pathLength="1" />
                <path className="wd-stroke" d={line} pathLength="1" />
                {day !== null && <line x1={pts[day][0]} x2={pts[day][0]} y1="0" y2={H} className="wd-cross" />}
                <circle className="wd-dot" cx={pts[day === null ? 6 : day][0]} cy={pts[day === null ? 6 : day][1]} r="7" />
              </svg>
            </div>
          </div>

          <div className="wd-glass wd-bars" style={{ '--i': 6 }}>
            <p className="wd-h">Sent by day <em>{day === null ? 'This week' : `${DAYS[day]}: ${f.sent[day]}`}</em></p>
            <div className="wd-cols" {...hover}>
              {bars.map((n, i) => (
                <div className={`wd-col ${day === i ? 'is-on' : ''}`} key={DAYS[i]}><span className="wd-slot"><i style={{ transform: `translateY(${100 - n}%)` }} /></span><small>{DAYS[i]}</small></div>
              ))}
            </div>
          </div>

          <div className="wd-glass wd-donut" style={{ '--i': 7 }}>
            <p className="wd-h">What people did</p>
            <div className="wd-ring">
              <svg viewBox="0 0 40 40">{/* r is 100 / 2π, so lengths are percentages */}
                <circle cx="20" cy="20" r="15.9155" className="wd-track" />
                {parts.map((n, i) => {
                  const at = start;
                  start += n;
                  const len = Math.max(0, n - 1);
                  return <circle key={i} cx="20" cy="20" r="15.9155" stroke={COLORS[i]} strokeDasharray={`${len} ${100 - len}`} strokeDashoffset={-at} style={{ opacity: n > 0.5 ? 1 : 0 }} />;
                })}
              </svg>
              <p><b>{inr(kpis[0])}</b> sent</p>
            </div>
            <ul>
              {f.outcomes.map(([label, n], i) => <li key={label}><i style={{ background: COLORS[i] }} />{label}<b>{n}</b></li>)}
            </ul>
          </div>
        </div>

        <details className="wd-table">
          <summary>Show these numbers as a table</summary>
          <div className="wd-tables">
            <table>
              <caption>{f.tab}: sample messages and replies</caption>
              <thead><tr><th scope="col">Day</th><th scope="col">Sent</th><th scope="col">Replies</th></tr></thead>
              <tbody>{DAYS.map((d, i) => <tr key={d}><th scope="row">{d}</th><td>{f.sent[i]}</td><td>{f.replies[i]}</td></tr>)}</tbody>
            </table>
            <table>
              <caption>{f.tab}: what people did (sample)</caption>
              <thead><tr><th scope="col">Outcome</th><th scope="col">People</th></tr></thead>
              <tbody>{f.outcomes.map(([l, n]) => <tr key={l}><th scope="row">{l}</th><td>{n}</td></tr>)}</tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
    </div>
  );
};

export default DashboardCharts;

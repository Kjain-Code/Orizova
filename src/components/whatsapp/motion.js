import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Entrance state of a section. The HTML always holds the finished state:
 *  'done'  finished (server, reduced motion, or already on screen when the code arrives)
 *  'wait'  below the screen: go back to the start
 *  'in'    reached: play */
export const useEnter = (ref) => {
  const [phase, setPhase] = useState('done');
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) return undefined; // on screen or already passed
    setPhase('wait');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); setPhase('in'); }
    }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return phase;
};
export const enterClass = (phase) => (phase === 'done' ? '' : ` is-${phase}`);

const ZERO = [];
/** Moves an array of numbers to `target` (keep the array stable between renders).
 *  `lag` (0..1 per value) starts some values later, for one-by-one growth. */
export const useTween = (target, phase, { lag = ZERO, seconds = 1.2 } = {}) => {
  const [values, setValues] = useState(target);
  const now = useRef(target);
  const mounted = useRef(false);
  useEffect(() => {
    const set = (v) => { now.current = v; setValues(v); };
    if (!mounted.current) { mounted.current = true; if (phase === 'done') return undefined; }
    if (phase === 'wait') { set(target.map(() => 0)); return undefined; }
    if (reducedMotion()) { set(target); return undefined; }
    const from = now.current;
    const span = lag.length ? 0.5 : 1;
    const anim = animate(0, 1, {
      duration: seconds,
      ease: 'linear',
      onUpdate: (t) => set(target.map((to, i) => {
        const p = Math.min(1, Math.max(0, (t - (lag[i] || 0) * (1 - span)) / span));
        const start = from[i] || 0;
        return p === 1 ? to : start + (to - start) * (1 - (1 - p) ** 4);
      })),
    });
    return () => anim.stop();
  }, [target, phase, lag, seconds]);
  return values;
};

export const inr = (n, decimals = 0) => Number(n).toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

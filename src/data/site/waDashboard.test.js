import { FLOWS, DAYS, sum } from './waDashboard';

test.each(FLOWS.map((f) => [f.id, f]))('%s sample figures agree with each other', (id, f) => {
  const count = (re) => sum(f.outcomes.filter(([l]) => re.test(l)).map(([, n]) => n));
  expect(f.sent).toHaveLength(DAYS.length);
  expect(f.replies).toHaveLength(DAYS.length);
  expect(sum(f.outcomes.map(([, n]) => n))).toBe(sum(f.sent));
  const replied = { cart: /question|Opted/, cod: /Confirmed|address|Cancelled/, broadcast: /Replied/ }[id];
  expect(sum(f.replies)).toBe(count(replied));
  expect(f.outcomes.map(([, n]) => n)).toContain(f.key[1]);
  // funnel: starts at the number sent and never grows; clicks match the outcomes
  expect(f.funnel[0]).toBe(sum(f.sent));
  f.funnel.slice(1).forEach((n, i) => expect(n).toBeLessThanOrEqual(f.funnel[i]));
  const clicked = { cart: /Opened/, cod: /Confirmed|address|Cancelled/, broadcast: /Clicked/ }[id];
  expect(f.funnel[3]).toBe(count(clicked));
});

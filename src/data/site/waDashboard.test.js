import { FLOWS, DAYS, sum } from './waDashboard';

test.each(FLOWS.map((f) => [f.id, f]))('%s sample figures agree with each other', (id, f) => {
  const count = (re) => sum(f.outcomes.filter(([l]) => re.test(l)).map(([, n]) => n));
  expect(f.sent).toHaveLength(DAYS.length);
  expect(f.replies).toHaveLength(DAYS.length);
  expect(sum(f.outcomes.map(([, n]) => n))).toBe(sum(f.sent));
  const replied = { cart: /question|Opted/, cod: /Confirmed|address|Cancelled/, broadcast: /Replied/ }[id];
  expect(sum(f.replies)).toBe(count(replied));
  expect(f.outcomes.map(([, n]) => n)).toContain(f.key[1]);
});

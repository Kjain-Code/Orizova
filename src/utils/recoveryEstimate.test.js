import { recoveryEstimate } from './recoveryEstimate';

test('works out abandoned and recovered orders from completed orders', () => {
  const r = recoveryEstimate({ orders: '500', value: '1000', abandon: '60', recover: '5' });
  expect(r.abandoned).toBeCloseTo(750);
  expect(r.recovered).toBe(38);
  expect(r.sales).toBe(38000);
  expect(r.metaCost).toBeCloseTo(647.325);
});

test('empty, negative and extreme inputs never give NaN or Infinity', () => {
  [{}, { orders: '', value: 'x', abandon: '-5', recover: '' }, { orders: 1e12, value: 1e12, abandon: 100, recover: 500 }]
    .forEach((input) => Object.values(recoveryEstimate(input)).forEach((n) => {
      expect(Number.isFinite(n)).toBe(true);
      expect(n).toBeGreaterThanOrEqual(0);
    }));
});

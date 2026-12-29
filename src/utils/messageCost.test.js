import { messageCost } from './messageCost';

test('uses Meta rates and charges service replies only after the free 1,000', () => {
  const c = messageCost({ marketing: 1000, utility: 1000, service: 1500 });
  expect(c.marketing).toBeCloseTo(863.1);
  expect(c.utility).toBeCloseTo(115);
  expect(c.service).toBeCloseTo(57.5);
  expect(messageCost({ service: 1000 }).service).toBe(0);
  expect(messageCost({ service: 0 }).service).toBe(0);
});

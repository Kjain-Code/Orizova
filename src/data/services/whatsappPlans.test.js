import plans from './whatsappPlans';

const copy = JSON.stringify(plans);

test('the plans section makes no price, guarantee, refund, unlimited or 24x7 claim', () => {
  expect(copy).not.toMatch(/₹|\bRs\b|\bINR\b|guarantee|refund|money.?back|unlimited|24\s?[x×/]\s?7/i);
});

test('both plans and all seven limits are listed', () => {
  expect(plans.plans.map((p) => p.name)).toEqual(['Bulk Messaging Only', 'Full Automation + Shopify']);
  expect(plans.limits).toHaveLength(7);
});

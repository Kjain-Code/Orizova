import plans from './whatsappPlans';

const copy = JSON.stringify(plans);

test('the plans section makes no price, guarantee, refund, unlimited or 24x7 claim', () => {
  expect(copy).not.toMatch(/₹|\bRs\b|\bINR\b|guarantee|refund|money.?back|unlimited|24\s?[x×/]\s?7/i);
});

test('both plans and all seven limits are listed', () => {
  expect(plans.plans.map((p) => p.name)).toEqual(['Bulk Messaging Only', 'Full Automation + Shopify or WooCommerce']);
  expect(plans.limits).toHaveLength(7);
});

test('Plan B lists every integration and the inbox is shown as an add-on without a price', () => {
  const full = plans.plans[1].features.map((f) => f.text);
  expect(full).toEqual(expect.arrayContaining(['Shopify integration', 'WooCommerce integration', 'Custom webhook integration']));
  const notInA = plans.plans[0].features.filter((f) => f.no).map((f) => f.text);
  expect(notInA).toEqual(expect.arrayContaining(['Shopify integration', 'WooCommerce integration', 'Custom webhook integration']));
  expect(plans.note).toBe('Shared team inbox available (per-user add-on).');
});

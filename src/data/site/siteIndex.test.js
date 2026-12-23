import { INDUSTRY_COUNT, industriesIndex, focusIndustries } from './siteIndex';

test('the industry count in the navbar matches the real list', () => {
  expect(INDUSTRY_COUNT).toBe(industriesIndex.length);
});

test('every focus industry has a page', () => {
  const slugs = industriesIndex.map((i) => i.slug);
  expect(focusIndustries.filter((f) => !slugs.includes(f.slug))).toEqual([]);
});

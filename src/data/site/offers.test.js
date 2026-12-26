import fs from 'fs';
import path from 'path';
import { offerFor } from './offers';
import { AI_VIDEO_PRICE_TEXT } from './aiVideo';
import seo from './seo.json';
import creativeWork from '../work/creativeWork';
import projects from '../work/projects';
import { caseStudiesWithStats } from '../work/caseStudies';

const pages = seo.routes.map((r) => [r.path, offerFor(r.path)]).filter(([, o]) => o);

test('every offer has a line, a WhatsApp message and real work that exists', () => {
  expect(pages.length).toBeGreaterThan(70);
  pages.forEach(([, o]) => {
    expect(o.line).toBeTruthy();
    expect(o.message).toMatch(/^Hi Orizova, I saw your .+ My business is: $/);
    if (!o.proof) return;
    (o.proof.ids || []).forEach((id) => expect(creativeWork.some((v) => v.id === id && v.video)).toBe(true));
    (o.proof.slugs || []).forEach((s) => expect(projects.some((p) => p.slug === s)).toBe(true));
    expect(o.proof.kind !== 'case' || caseStudiesWithStats.some((c) => c.slug === o.proof.slug)).toBe(true);
  });
});

test('the ₹1,299 price is offered only on AI video pages', () => {
  pages.forEach(([p, o]) => expect([p, o.priceText]).toEqual([p, /ai-(video|ugc|avatar)/.test(p) ? AI_VIDEO_PRICE_TEXT : null]));
});

test('every line of page data that shows ₹1,299 is about AI ads', () => {
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  const bad = walk(path.join(__dirname, '..')).filter((f) => /\.js$/.test(f) && !/\.test\.js$/.test(f))
    .flatMap((f) => fs.readFileSync(f, 'utf8').split('\n').filter((l) => l.includes('₹1,299') && !/AI/.test(l)));
  expect(bad).toEqual([]);
});

// Every image built from these data files must ship with real alt text.
import creativeWork from './creativeWork';
import caseStudies from './caseStudies';
import projects from './projects';

const ok = (t) => typeof t === 'string' && t.trim().length > 0 && t.length <= 125;

test('every creative-work video/poster has a short alt text', () => {
  const bad = creativeWork.filter((c) => !ok(c.alt)).map((c) => c.id);
  expect(bad).toEqual([]);
});

test('every case-study proof screenshot has a caption/alt', () => {
  const bad = caseStudies.flatMap((cs) => (cs.proof || []).filter((p) => !ok(p.alt || p.caption)).map(() => cs.slug));
  expect(bad).toEqual([]);
});

test('every portfolio project has a title (used to build its alt text)', () => {
  const bad = projects.filter((p) => p.image && !(p.title || '').trim()).map((p) => p.slug);
  expect(bad).toEqual([]);
});

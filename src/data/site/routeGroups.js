// Which route-meta file a path belongs to. Shared by scripts/split-seo.js
// (Node, CommonJS) and src/data/site/routeMeta.js (browser) so both agree.
const SECTIONS = ['services', 'industries', 'blog', 'portfolio', 'locations'];

function groupOf(pathname) {
  const parts = String(pathname || '/').split(/[?#]/)[0].split('/').filter(Boolean);
  if (!parts.length || !SECTIONS.includes(parts[0])) return 'core';
  if (parts[0] === 'locations' && parts[1]) return `locations-${parts[1].replace(/[^a-z0-9-]/gi, '')}`;
  return parts[0];
}

module.exports = { groupOf };

// Static site generator: src/ (data + templates) → docs/ (deployable site).
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { state } from '../src/lib/core.mjs';
import { SITE, COURSE_META, INSTRUCTOR_UA } from '../src/lib/site.mjs';
import { setCourses, page } from '../src/lib/layout.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, process.env.OUT || 'docs');
const read = (f) => JSON.parse(readFileSync(join(ROOT, 'src/data', f), 'utf8'));

// ---------------------------------------------------------------- data
const C = read('courses.json');
const B = read('branches.json');
const K = read('content.json');
const BLOG = read('blog.json');
const TODAY = process.env.TODAY || new Date().toISOString().slice(0, 10);

const courses = C.courses.map((c) => {
  const m = COURSE_META[c.slug] || {};
  const durationShort = c.duration ? c.duration.split(/[;(]/)[0].trim() : '';
  return { ...c, ...m, menu: m.short || c.title, priceShort: c.price || '', durationShort: durationShort.length > 42 ? '' : durationShort };
}).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
const bySlug = Object.fromEntries(courses.map((c) => [c.slug, c]));

const isUa = (t) => /[іїєґ]/i.test(t) && !/[ыэъё]/i.test(t);
const reviews = K.reviews.filter((r) => isUa(r.text) && r.text.length > 60)
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

const branches = B.branches.map((b) => ({ ...b, pageUrl: b.pageSlug ? `filii/${b.newSlug}/` : null }));

const toIso = (d) => { const m = /(\d{2})\.(\d{2})\.(\d{4})/.exec(d || ''); return m ? `${m[3]}-${m[2]}-${m[1]}` : ''; };
const groups = C.groups.filter((g) => g.number && toIso(g.start) >= TODAY)
  .map((g) => ({ ...g, branchShort: (/Філія №\d+/.exec(g.branch) || [g.branch])[0] }))
  .sort((a, b) => toIso(a.start).localeCompare(toIso(b.start)) || (parseInt(a.branchShort.replace(/\D/g, '')) - parseInt(b.branchShort.replace(/\D/g, ''))));
// de-duplicate identical rows
const seen = new Set();
const groupsU = groups.filter((g) => { const k = g.number + g.start + g.branch; if (seen.has(k)) return false; seen.add(k); return true; });

const instructors = K.instructors.map((i) => ({ ...i, nameUa: INSTRUCTOR_UA[i.name] || i.name }));

const blogImg = (p) => (p.image ? (/\/(blog\d)-\d/.exec(p.image) || [])[1] || null : null);
const posts = (BLOG.order || BLOG.posts.map((p) => p.slug)).map((s) => BLOG.posts.find((p) => p.slug === s)).filter(Boolean)
  .map((p) => ({ ...p, img: blogImg(p), url: `blog/${p.slug}/` }))
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

const D = { C, B, K, courses, bySlug, reviews, branches, groups: groupsU, instructors, posts, TODAY };
setCourses(courses);

// ---------------------------------------------------------------- pages
// Page bodies are generated up-front, before each page's depth is known, so
// links are emitted against a placeholder root that is resolved per page.
const ROOT_MARK = '\u0001R\u0001';
state.root = ROOT_MARK;
const modules = ['home', 'courses', 'prices', 'branches', 'schedule', 'about', 'reviews', 'offers', 'useful', 'faq', 'contacts', 'misc'];
const pages = [];
for (const m of modules) {
  const mod = await import(`../src/pages/${m}.mjs`);
  const r = mod.default(D);
  pages.push(...(Array.isArray(r) ? r : [r]));
}

if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
const urls = [];
for (const p of pages) {
  state.path = p.path;
  const depth = p.file ? p.file.split('/').length - 1 : p.path.split('/').filter(Boolean).length;
  // 404.html is served at arbitrary depths, so it needs root-absolute links.
  state.root = p.absolute ? (process.env.BASE_PATH || SITE.basePath) : ('../'.repeat(depth) || './');
  const html = page({ ...p, body: typeof p.body === 'function' ? p.body() : p.body }).split(ROOT_MARK).join(state.root).split('\\u0001R\\u0001').join(state.root);
  const file = join(OUT, p.file || join(p.path, 'index.html'));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (!p.noindex) urls.push(p.path);
}

// ---------------------------------------------------------------- assets
mkdirSync(join(OUT, 'assets'), { recursive: true });
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });
cpSync(join(ROOT, 'src/css'), join(OUT, 'assets/css'), { recursive: true });
cpSync(join(ROOT, 'src/js'), join(OUT, 'assets/js'), { recursive: true });
const base = `${SITE.domain}${SITE.basePath}`;
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`);
writeFileSync(join(OUT, '.nojekyll'), '');
console.log(`Built ${pages.length} pages → ${OUT}`);

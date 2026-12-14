import { u, asset, esc, icon, fmtDate, blocks } from '../lib/core.mjs';
import { SITE, courseUrl } from '../lib/site.mjs';
import { leadForm } from '../lib/layout.mjs';
import { pageHero, sectionHead, crumbsLd, ctaBand, postCard } from '../lib/ui.mjs';

const GUIDES = [
  { href: 'korysne/ispyt/', icon: 'award', t: 'Іспит у сервісному центрі МВС', p: 'Як проходить теорія та практика, які документи потрібні і скільки коштує.' },
  { href: 'korysne/medkomisiia/', icon: 'doc', t: 'Медкомісія', p: 'Медична довідка водія: де пройти, яких лікарів і які документи взяти з собою.' },
  { href: 'blog/pdr-2-26/', icon: 'shield', t: 'Правила дорожнього руху', p: 'Зміни ПДР 2025–2026: штрафи, швидкісні обмеження, оновлені екзаменаційні тести.' },
  { href: 'blog/testu-pdr-ukrainu-online/', icon: 'monitor', t: 'Тести ПДР онлайн', p: 'Застосунок «ПДР Тести України»: теорія та тести для підготовки до іспиту.' },
  { href: 'pytannia/', icon: 'info', t: 'Часті питання', p: 'Запис, документи, тривалість навчання, оплата та іспит.' },
  { href: 'oplata/', icon: 'card', t: 'Оплата онлайн', p: 'Покрокова інструкція оплати навчання карткою через LiqPay.' },
];

const ARTICLES = ['top-1--voditelskix-oshibok', 'sistemyi-bezopasnostipodushkiremni-i-td'];
const articleUrl = (slug) => `korysne/statti/${slug.replace(/--/g, '-').replace(/-+$/, '')}/`;

/** Sticky aside used on every reading page: a lead form + phone. */
const readAside = (id, source) => `<aside class="aside-sticky">
  <div class="card form-card" style="position:static">${leadForm({ id, title: 'Хочете за кермо?', text: 'Залиште номер — підберемо курс, філію та найближчу групу.', source, button: 'Записатися' })}</div>
  <a class="card card--paper aside-link" href="${u('kursy/')}"><span class="course-card__icon">${icon('car')}</span><span><b>Курси водіння</b><small>Теорія від 3 500 грн, урок 1 100 грн</small></span></a>
</aside>`;

function hub(D) {
  const cr = [['Корисне', 'korysne/']];
  const articles = D.K.articles.filter((a) => ARTICLES.includes(a.slug));
  const video = D.K.videos[0];
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Корисне',
    title: 'Усе, що треба знати майбутньому водію',
    lead: 'Гайди про іспит і медкомісію, правила дорожнього руху, статті про безпечне водіння та відповіді на часті питання.',
  })}
<section class="section section--tight">
  <div class="container">
    <div class="guides">${GUIDES.map((g) => `<a class="guide" href="${u(g.href)}"><span class="course-card__icon">${icon(g.icon)}</span><span class="guide__t">${esc(g.t)}</span><span class="guide__p">${esc(g.p)}</span><span class="course-card__go">${icon('arrow-ur')}</span></a>`).join('')}</div>
  </div>
</section>
<section class="section section--tight section--paper" id="blog">
  <div class="container">
    ${sectionHead({ eyebrow: 'Блог', title: 'Статті для майбутніх і нових водіїв' })}
    <div class="posts">${D.posts.map(postCard).join('')}</div>
  </div>
</section>
<section class="section section--tight">
  <div class="container split split--top">
    <div>
      <p class="eyebrow">Відео</p>
      <h2 class="h2 mt-2">Як проходить іспит з водіння</h2>
      <p class="lead mt-3">Більше відео — поради інструкторів і розбори дорожніх ситуацій — на YouTube-каналі автошколи.</p>
      <p class="mt-4"><a class="btn btn--dark" href="${SITE.youtube}" target="_blank" rel="noopener">${icon('youtube')} YouTube-канал «Карату»</a></p>
      ${articles.length ? `<h3 class="h3 mt-5 mb-2" style="font-size:1.125rem">Статті з архіву</h3><div class="rows">${articles.map((a) => `<a class="row-link" href="${u(articleUrl(a.slug))}"><div><div class="row-link__title" style="font-size:1.0625rem">${esc(a.title)}</div></div><span></span><span class="course-card__go">${icon('arrow-ur')}</span></a>`).join('')}</div>` : ''}
    </div>
    ${video ? `<div class="video"><img src="https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg" alt="Відео: іспит з водіння" loading="lazy" width="480" height="360"><button type="button" data-yt="${video.youtubeId}" aria-label="Відтворити відео про іспит з водіння"><span class="video__play">${icon('play')}</span></button></div>` : ''}
  </div>
</section>
${ctaBand({ id: 'useful-cta', source: 'Корисне' })}`;
  return {
    path: 'korysne/', title: 'Корисне для водіїв — іспит, медкомісія, ПДР, блог | Автошкола «Карат»',
    description: 'Корисні матеріали від автошколи «Карат»: як скласти іспит у сервісному центрі МВС, як пройти медкомісію, ПДР України, статті та відео про безпечне водіння.',
    body, jsonld: [crumbsLd(cr)],
  };
}

function post(p, D) {
  const cr = [['Корисне', 'korysne/'], [p.title.length > 48 ? `${p.title.slice(0, 46).replace(/\s+\S*$/, '')}…` : p.title, p.url]];
  const more = D.posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const body = `${pageHero({ crumbs: cr, eyebrow: 'Блог', title: esc(p.title), meta: `<span class="chip chip--lg">${icon('calendar')} ${esc(fmtDate(p.date))}</span>${p.readMinutes ? `<span class="chip chip--lg">${icon('clock')} ${p.readMinutes} хв читання</span>` : ''}` })}
<section class="section section--tight">
  <div class="container article">
    <article>
      ${p.img ? `<figure class="article__cover"><img src="${asset(`img/blog/${p.img}.webp`)}" alt="${esc(p.title)}" width="1200" height="675"></figure>` : ''}
      <div class="prose">${blocks(p.blocks)}</div>
      <div class="article-cta mt-5"><div><b>Готові почати навчання?</b><span>Запишіться на курс — консультант підбере філію та графік.</span></div><button class="btn btn--primary" type="button" data-lead="Блог: ${esc(p.title)}">Записатися ${icon('arrow', 'btn__arrow')}</button></div>
    </article>
    ${readAside(`post-${p.slug}`, `Блог: ${p.title}`)}
  </div>
</section>
<section class="section section--tight section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Читайте також', title: 'Інші статті', side: `<a class="link-arrow" href="${u('korysne/#blog')}">Усі статті ${icon('arrow')}</a>` })}
    <div class="posts">${more.map(postCard).join('')}</div>
  </div>
</section>`;
  return {
    path: p.url, title: `${p.title} | Блог автошколи «Карат»`, description: p.description || p.title,
    image: p.img ? `assets/img/blog/${p.img}.webp` : undefined,
    body,
    jsonld: [crumbsLd(cr), {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, datePublished: p.date, inLanguage: 'uk',
      publisher: { '@type': 'Organization', name: SITE.name },
    }],
  };
}

function readingPage({ path, cr, eyebrow, title, lead, content, id, source, seoTitle, description }) {
  const body = `${pageHero({ crumbs: cr, eyebrow, title, lead })}
<section class="section section--tight">
  <div class="container article">
    <div class="prose">${content}</div>
    ${readAside(id, source)}
  </div>
</section>
${ctaBand({ id: `${id}-cta`, source })}`;
  return { path, title: seoTitle, description, body, jsonld: [crumbsLd(cr)] };
}

function examGuide(D) {
  const am = D.bySlug['auto-moto'].extraSections.find((s) => /Іспит/.test(s.title));
  const ex = D.C.prices.exam;
  const video = D.K.videos[0];
  const content = `
<h2>Внутрішній іспит в автошколі</h2>
<p>Перед іспитом у сервісному центрі в автошколі проводять інструктаж: пояснюють особливості складання, дають рекомендації щодо практичного іспиту на майданчику та схему міського маршруту з поясненнями. Після такого тренінгу ви готові і практично, і психологічно.</p>
<p>Для кращої підготовки внутрішні іспити в автошколі проводяться:</p>
<ul><li>з теоретичного курсу;</li><li>з водіння.</li></ul>
<h2>Іспит у сервісному центрі МВС</h2>
<p>${esc(ex.text)}</p>
${am ? `<h3>Як проходить іспит</h3><p>${esc(am.text)}</p><h3>Документи для іспиту</h3><ul>${am.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
<h3>Що автошкола передає до сервісного центру</h3>
<ul>${D.C.prices.documentsPackage.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
<p>${esc(D.C.prices.documentsPackageNote)}</p>
${video ? `<h2>Відео: іспит з водіння</h2><div class="video"><img src="https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg" alt="Відео: іспит з водіння" loading="lazy" width="480" height="360"><button type="button" data-yt="${video.youtubeId}" aria-label="Відтворити відео"><span class="video__play">${icon('play')}</span></button></div>` : ''}`;
  return readingPage({
    path: 'korysne/ispyt/', cr: [['Корисне', 'korysne/'], ['Іспит у ТСЦ МВС', 'korysne/ispyt/']],
    eyebrow: 'Гайд', title: 'Іспит у сервісному центрі МВС: як скласти з першого разу',
    lead: `«Карат» організовує складання іспиту в сервісних центрах МВС №${ex.centers.join(', ')} на автомобілях школи — тих, на яких ви навчалися.`,
    content, id: 'exam', source: 'Гайд: іспит у ТСЦ МВС',
    seoTitle: 'Іспит на права в сервісному центрі МВС — як проходить | Автошкола «Карат»',
    description: `Як проходить іспит на водійські права в ТСЦ МВС: внутрішні іспити в автошколі, теорія 20 питань за 20 хвилин, практичний іспит, документи, вартість ${ex.fee}.`,
  });
}

function medGuide(D) {
  const g = D.K.guides.find((x) => x.slug === 'medical');
  const docs = g.sections[0].blocks.find((b) => b.ul)?.ul || [];
  const content = `
<p>Усі кандидати у водії перед початком занять з водіння мають пройти водійську медичну комісію й отримати медичну довідку встановленого зразка (форма 083/о). Довідку можна донести до початку занять з водіння.</p>
<h2>Де пройти медкомісію</h2>
<p>Пройти медкомісію можна в будь-якому медичному закладі, що видає водійські довідки. Перелік найближчих до вашої філії медкомісій підкажуть у філії автошколи. Вартість довідки залежить від обраного медичного закладу.</p>
<h2>Як отримати довідку</h2>
<p>Потрібно пройти обстеження в усіх лікарів, зазначених у спеціальній карті, — її видає медичний заклад, у якому ви оформлюєте довідку. Деякі медкомісії не мають нарколога та психіатра: тоді довідки від цих лікарів доведеться взяти окремо у відповідному медичному закладі вашого району.</p>
<h2>Які документи взяти з собою</h2>
<ul>${docs.map((d) => `<li>${esc(d.replace(/;$/, ''))}</li>`).join('')}</ul>`;
  return readingPage({
    path: 'korysne/medkomisiia/', cr: [['Корисне', 'korysne/'], ['Медкомісія', 'korysne/medkomisiia/']],
    eyebrow: 'Гайд', title: 'Медкомісія для водіїв: як отримати довідку',
    lead: 'Медична довідка водія потрібна до початку занять з водіння. Розповідаємо, як її оформити.',
    content, id: 'med', source: 'Гайд: медкомісія',
    seoTitle: 'Медкомісія для водіїв у Києві — довідка 083/о | Автошкола «Карат»',
    description: 'Як пройти водійську медкомісію та отримати медичну довідку для навчання в автошколі: лікарі, документи, поради.',
  });
}

function oldArticle(a) {
  const url = articleUrl(a.slug);
  const cr = [['Корисне', 'korysne/'], [a.title, url]];
  const content = a.sections.map((s) => `${s.h ? `<h2>${esc(s.h)}</h2>` : ''}${blocks(s.blocks)}`).join('') + (a.author ? `<p><em>Автор: ${esc(a.author)}</em></p>` : '');
  return readingPage({
    path: url, cr, eyebrow: 'Стаття', title: esc(a.title), lead: '',
    content, id: `art-${a.slug.slice(0, 12)}`, source: `Стаття: ${a.title}`,
    seoTitle: `${a.title} | Автошкола «Карат»`, description: (a.excerpt || a.title).slice(0, 220),
  });
}

export default function (D) {
  return [
    hub(D), ...D.posts.map((p) => post(p, D)), examGuide(D), medGuide(D),
    ...D.K.articles.filter((a) => ARTICLES.includes(a.slug)).map(oldArticle),
  ];
}

import { u, asset, esc, icon, initials, fmtDate, plural } from './core.mjs';
import { SITE, courseUrl, FLEET_PHOTOS } from './site.mjs';
import { leadForm } from './layout.mjs';

export const crumbs = (items) => `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs">${[['Головна', ''], ...items]
  .map(([t, h], i, a) => `<li>${i < a.length - 1 ? `<a href="${u(h)}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join('')}</ol></nav>`;

export const crumbsLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [['Головна', ''], ...items].map(([t, h], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: `${SITE.domain}${SITE.basePath}${h}` })),
});

export function pageHero({ crumbs: cr, eyebrow, title, lead, meta = '', ctas = '', dark = false, extra = '' }) {
  return `<section class="page-hero${dark ? ' page-hero--dark' : ''}">
  <div class="container">
    ${cr ? crumbs(cr) : ''}
    ${eyebrow ? `<p class="eyebrow mt-4">${esc(eyebrow)}</p>` : ''}
    <h1 class="page-hero__title">${title}</h1>
    ${lead ? `<p class="lead page-hero__lead">${lead}</p>` : ''}
    ${meta ? `<div class="page-hero__meta">${meta}</div>` : ''}
    ${ctas ? `<div class="page-hero__ctas">${ctas}</div>` : ''}
    ${extra}
  </div>
</section>`;
}

export const sectionHead = ({ eyebrow, title, lead, side = '', center = false, tag = 'h2' }) =>
  `<div class="section-head${side ? ' section-head--row' : ''}${center ? ' section-head--center' : ''}">
    <div class="grid" style="gap:18px">${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}<${tag} class="h2">${title}</${tag}>${lead ? `<p class="lead">${lead}</p>` : ''}</div>
    ${side ? `<div>${side}</div>` : ''}
  </div>`;

export const leadBtn = (label = 'Записатися', ctx = '', cls = 'btn--primary') =>
  `<button class="btn ${cls}" type="button" data-lead="${esc(ctx)}">${esc(label)} ${icon('arrow', 'btn__arrow')}</button>`;
export const callBtn = (cls = 'btn--ghost') => `<a class="btn ${cls}" href="tel:${SITE.phone.tel}" data-track="call">${icon('phone')} ${SITE.phone.label}</a>`;

export function courseCard(c) {
  return `<a class="card course-card" href="${u(courseUrl(c.slug))}">
    <div class="course-card__top"><span class="course-card__icon">${icon(c.icon)}</span>${c.badge ? `<span class="chip chip--red">${esc(c.badge)}</span>` : ''}</div>
    <h3 class="course-card__title">${esc(c.title)}</h3>
    <p class="course-card__text">${esc(c.tagline)}</p>
    <div class="course-card__foot"><div class="course-card__price">${c.price ? esc(c.price) : 'Ціна — за запитом'}${c.durationShort ? `<small>${esc(c.durationShort)}</small>` : ''}</div><span class="course-card__go">${icon('arrow-ur')}</span></div>
  </a>`;
}

export function rowLink(c) {
  return `<a class="row-link" href="${u(courseUrl(c.slug))}">
    <div><div class="row-link__title">${esc(c.title)}</div><p class="row-link__text">${esc(c.tagline)}</p></div>
    <div class="row-link__price">${c.price ? esc(c.price) : 'За запитом'}${c.durationShort ? `<small>${esc(c.durationShort)}</small>` : ''}</div>
    <span class="course-card__go">${icon('arrow-ur')}</span>
  </a>`;
}

/** The four theory formats for category B — the core purchase decision. */
export function formats(list) {
  return `<div class="formats">${list.map((f) => `<div class="format${f.hl ? ' format--hl' : ''}">
      ${f.badge ? `<span class="format__badge tag-slant"><span>${esc(f.badge)}</span></span>` : ''}
      <h3 class="format__name">${esc(f.name)}</h3>
      <div class="format__price">${esc(f.price)} <small>${esc(f.unit || 'теорія')}</small></div>
      <ul class="format__list">${f.items.map((i) => `<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}</ul>
      <a class="link-arrow" href="${u(courseUrl(f.slug))}">Детальніше ${icon('arrow')}</a>
    </div>`).join('')}</div>`;
}

export function priceCards(cards) {
  return `<div class="pricing">${cards.map((c) => `<article class="price-card${c.hl ? ' price-card--hl' : ''}">
      ${c.badge ? `<span class="price-card__badge tag-slant"><span>${esc(c.badge)}</span></span>` : ''}
      <h3 class="price-card__name">${esc(c.name)}</h3>
      <div class="price-card__price">${c.price}</div>
      <div class="price-card__unit">${esc(c.unit)}</div>
      <ul class="price-card__list">${c.items.map((i) => `<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}</ul>
      ${c.note ? `<p class="price-card__note">${icon('clock')}${esc(c.note)}</p>` : ''}
      <button class="btn ${c.hl ? 'btn--primary' : 'btn--dark'} btn--block" type="button" data-lead="${esc(c.ctx)}">${esc(c.cta || 'Записатися')} ${icon('arrow', 'btn__arrow')}</button>
    </article>`).join('')}</div>`;
}

export function stepsRoad(steps, { eyebrow = 'Як отримати права', title = 'Шість кроків від заявки до посвідчення водія', lead = '', cta = true } = {}) {
  return `<section class="section road on-dark" id="kroky">
  <div class="container" style="position:relative">
    ${sectionHead({ eyebrow, title, lead, side: cta ? leadBtn('Зробити перший крок', 'Запис: 6 кроків', 'btn--primary') : '' })}
    <ol class="steps steps--6">${steps.map((s, i) => `<li class="step reveal${i % 3 ? ` reveal-d${i % 3}` : ''}" style="list-style:none"><div class="step__n"><span>${String(i + 1).padStart(2, '0')}</span></div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>
  </div>
</section>`;
}

export function reviewCard(r, { clamp = true } = {}) {
  return `<article class="review${clamp ? '' : ' is-open'}">
    ${icon('quote', 'review__q')}
    <p class="review__text">${esc(r.text)}</p>
    ${clamp && r.text.length > 330 ? '<button class="review__more" type="button" data-review-more>Читати повністю</button>' : ''}
    <footer class="review__author"><span class="review__ava" aria-hidden="true">${esc(initials(r.name))}</span><div><div class="review__name">${esc(r.name)}</div>${r.date ? `<div class="review__meta">${esc(fmtDate(r.date))}</div>` : ''}</div></footer>
  </article>`;
}

export function reviewsSlider(list, { title = 'Що кажуть випускники', eyebrow = 'Відгуки', all = true } = {}) {
  return `<section class="section section--paper" id="vidguky">
  <div class="container">
    ${sectionHead({ eyebrow, title, lead: 'Реальні відгуки учнів автошколи — про викладачів теорії, інструкторів і графік навчання.', side: `<div class="flex gap-2 items-center wrap">${all ? `<a class="link-arrow" href="${u('vidguky/')}">Усі відгуки ${icon('arrow')}</a>` : ''}<div class="slider-nav"><button type="button" aria-label="Попередні відгуки" data-slide="-1">${icon('arrow-left')}</button><button type="button" aria-label="Наступні відгуки" data-slide="1">${icon('arrow')}</button></div></div>` })}
    <div class="reviews" data-slider tabindex="0" aria-label="Відгуки учнів">${list.map((r) => reviewCard(r)).join('')}</div>
  </div>
</section>`;
}

const seatsHtml = (s) => {
  const n = parseInt(s, 10);
  const low = s === 'Мало' || (!Number.isNaN(n) && n <= 4);
  const label = Number.isNaN(n) ? s : `${n} ${plural(n, ['місце', 'місця', 'місць'])}`;
  return `<span class="seats${low ? ' seats--low' : ''}"><i></i>${esc(label)}</span>`;
};

export function groupsList(groups, { filter = false } = {}) {
  const branches = [...new Set(groups.map((g) => g.branchShort))];
  return `${filter ? `<div class="groups__filter" role="group" aria-label="Фільтр за філією"><button class="pill" type="button" aria-pressed="true" data-gfilter="">Усі філії</button>${branches.map((b) => `<button class="pill" type="button" aria-pressed="false" data-gfilter="${esc(b)}">${esc(b)}</button>`).join('')}</div>` : ''}
  <div class="groups">${groups.map((g) => `<div class="group" data-gbranch="${esc(g.branchShort)}">
      <div class="group__num"><small>Група</small>№ ${esc(g.number)}</div>
      <div class="group__place"><span class="chip chip--red" style="margin-bottom:6px">${esc(g.format)}</span><br>${esc(g.branch)}</div>
      <div class="group__date"><small>Старт</small>${esc(fmtDate(g.start))}</div>
      <div class="group__seats"><small>Вільні місця</small>${seatsHtml(g.seats)}</div>
      <button class="btn btn--dark btn--sm" type="button" data-lead="Група № ${esc(g.number)}, старт ${esc(g.start)}, ${esc(g.branch)}">Записатися в групу</button>
    </div>`).join('')}</div>`;
}

export const mapsLink = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery || `${b.address}, Київ`)}`;
export const mapsEmbed = (b) => `https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery || `${b.address}, Київ`)}&z=16&output=embed`;
export const FMT_CLASS = { 'Преміум': 'premium', 'Стандарт': 'standard', 'Онлайн': 'online' };
export function branchCard(b) {
  const maps = mapsLink(b);
  return `<article class="branch" data-format="${esc(b.format)}" data-search="${esc([b.district, b.address, ...(b.metro || []), ...(b.nearby || []), b.area || ''].join(' ').toLowerCase())}">
    <div class="branch__top"><span class="branch__num">Філія №${b.num}</span><span class="fmt fmt--${FMT_CLASS[b.format] || 'premium'}">${esc(b.format)}</span></div>
    <h3 class="branch__district">${b.pageUrl ? `<a href="${u(b.pageUrl)}">${esc(b.district)}</a>` : esc(b.district)}</h3>
    <p class="branch__addr">${icon('pin')}<span>${esc(b.address)}</span></p>
    ${b.metro?.length ? `<p class="branch__metro">М. ${b.metro.map(esc).join(', ')}</p>` : ''}
    <div class="branch__links">${b.pageUrl ? `<a href="${u(b.pageUrl)}">Про філію</a>` : ''}<a href="${maps}" target="_blank" rel="noopener">Маршрут ↗</a><button type="button" class="accent" style="font-weight:700" data-lead="Філія №${b.num}, ${esc(b.address)}">Записатися</button></div>
  </article>`;
}

export function faqList(items, { open = -1 } = {}) {
  return `<div class="faq">${items.map((f, i) => `<details${i === open ? ' open' : ''}>
      <summary>${esc(f.q)}<span class="faq__icon">${icon('plus')}</span></summary>
      <div class="faq__body">${f.short ? `<p class="faq__short">${esc(f.short)}</p>` : ''}${(f.long || []).map((b) => (b.ul ? `<ul>${b.ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(b.p)}</p>`)).join('')}</div>
    </details>`).join('')}</div>`;
}

export const faqLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: [f.short, ...(f.long || []).map((b) => b.p || (b.ul || []).join('; '))].filter(Boolean).join(' ') } })),
});

export function ctaBand({ title = 'Запишіться на перше заняття вже зараз', text = 'Підберемо інструктора, філію й зручний графік за кілька хвилин дзвінка. Перший крок — залишити заявку.', id = 'cta', source = 'Заявка з блоку CTA', dark = false } = {}) {
  return `<section class="section section--tight" id="zapys">
  <div class="container">
    <div class="cta-band${dark ? ' cta-band--dark' : ''}">
      <div>
        <h2 class="h2">${title}</h2>
        <p class="cta-band__text">${esc(text)}</p>
        <div class="cta-band__contacts">
          <a class="btn btn--white" href="tel:${SITE.phone.tel}" data-track="call">${icon('phone')} ${SITE.phone.label}</a>
          <a class="btn btn--outline-white" href="${SITE.telegram}" target="_blank" rel="noopener">${icon('telegram')} Telegram</a>
        </div>
        <p class="mt-3 small" style="color:rgba(255,255,255,.75)">${SITE.hours.map((h) => `${h.d} ${h.t}`).join(' · ')}</p>
      </div>
      <div class="cta-band__card">${leadForm({ id, title: 'Залиште заявку', source, titleTag: 'h3' })}</div>
    </div>
  </div>
</section>`;
}

export function postCard(p) {
  const img = p.img ? `<img src="${asset(`img/blog/${p.img}-sm.webp`)}" alt="${esc(p.title)}" loading="lazy" width="640" height="400">` : `<div class="post__ph">${icon('triangle')}</div>`;
  return `<a class="post" href="${u(p.url)}"><div class="post__img">${img}</div><div class="post__meta"><span>${esc(fmtDate(p.date))}</span>${p.readMinutes ? `<span>${p.readMinutes} хв читання</span>` : ''}</div><h3 class="post__title">${esc(p.title)}</h3></a>`;
}

export function fleetGallery(n = 6) {
  return `<div class="fleet__gallery${n === 9 ? ' fleet__gallery--9' : ''}">${FLEET_PHOTOS.slice(0, n).map((f, i) => `<figure><img src="${asset(`img/fleet/${f.f}.webp`)}" alt="Навчальний автомобіль ${esc(f.name)} автошколи «Карат»" loading="lazy" width="480" height="383"><figcaption>${esc(f.name)}</figcaption></figure>`).join('')}</div>`;
}

/** Learner-driver sign «У» — the shape the logo's triangle «А» is built on. */
export const learnerSign = (cls = '') => `<svg class="${cls}" viewBox="0 0 120 106" aria-hidden="true"><path d="M60 4 116 102H4z" fill="#fff" stroke="#E5252A" stroke-width="9" stroke-linejoin="round"/><text x="60" y="88" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-weight="800" font-size="48" fill="#151314">У</text></svg>`;

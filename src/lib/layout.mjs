import { state, u, asset, esc, icon, SPRITE } from './core.mjs';
import { SITE, GROUPS, courseUrl } from './site.mjs';

// Logos are referenced as cacheable files rather than inlined on every page.
const LOGO = () => `<img src="${asset('img/logo.svg')}" alt="Автошкола «Карат» — мережа автошкіл" width="200" height="52">`;
const LOGO_W = () => `<img src="${asset('img/logo-white.svg')}" alt="Автошкола «Карат» — мережа автошкіл" width="200" height="52" loading="lazy">`;

let COURSES = [];
export const setCourses = (c) => { COURSES = c; };

function navActive(prefixes) {
  return prefixes.some((p) => (p === '' ? state.path === '' : state.path.startsWith(p)));
}

function megaCourses() {
  const part = (g) => `<h4>${esc(g.title)}</h4>${COURSES.filter((c) => c.group === g.id)
    .map((c) => `<a href="${u(courseUrl(c.slug))}">${esc(c.menu)}${c.priceShort ? `<small>${esc(c.priceShort)}</small>` : ''}</a>`).join('')}`;
  return `<div class="dropdown mega">
    <div class="mega__col">${part(GROUPS[0])}</div>
    <div class="mega__col">${part(GROUPS[1])}${part(GROUPS[3])}</div>
    <div class="mega__col">${part(GROUPS[2])}</div>
    <div class="mega__promo">
      <span class="tag-slant"><span>Не знаєте, що обрати?</span></span>
      <strong>Підберемо курс за 30 секунд</strong>
      <p>Відповідайте на 3 питання — і отримайте рекомендацію з цінами.</p>
      <a class="btn btn--primary btn--sm" href="${u('')}#pidbir">Підібрати курс ${icon('arrow', 'btn__arrow')}</a>
    </div>
  </div>`;
}

const NAV = () => [
  { t: 'Курси', href: 'kursy/', mega: true, act: ['kursy/'] },
  { t: 'Ціни', href: 'tsiny/', act: ['tsiny/'] },
  { t: 'Філії', href: 'filii/', act: ['filii/'] },
  { t: 'Розклад', href: 'rozklad/', act: ['rozklad/'] },
  {
    t: 'Про нас', href: 'pro-nas/', act: ['pro-nas/', 'avtopark/', 'vidguky/', 'vakansii/'],
    sub: [['Про автошколу', 'pro-nas/'], ['Інструктори та автопарк', 'avtopark/'], ['Відгуки учнів', 'vidguky/'], ['Вакансії', 'vakansii/']],
  },
  {
    t: 'Корисне', href: 'korysne/', act: ['korysne/', 'blog/', 'pytannia/', 'aktsii/', 'oplata/'],
    sub: [['Блог і поради', 'korysne/'], ['Питання та відповіді', 'pytannia/'], ['Акції та сертифікати', 'aktsii/'], ['Онлайн-оплата', 'oplata/']],
  },
  { t: 'Контакти', href: 'kontakty/', act: ['kontakty/'] },
];

function header() {
  const items = NAV().map((n) => {
    const cur = navActive(n.act);
    const link = `<a class="nav__link${cur ? ' is-active' : ''}" href="${u(n.href)}"${cur && state.path === n.href ? ' aria-current="page"' : ''}>${esc(n.t)}${n.mega || n.sub ? icon('chevron') : ''}</a>`;
    if (n.mega) return `<li class="nav__item">${link}${megaCourses()}</li>`;
    if (n.sub) return `<li class="nav__item">${link}<div class="dropdown">${n.sub.map(([t, h]) => `<a href="${u(h)}">${esc(t)}</a>`).join('')}</div></li>`;
    return `<li class="nav__item">${link}</li>`;
  }).join('');
  return `<header class="header" id="header">
  <div class="container header__in">
    <a class="logo" href="${u('')}" aria-label="Автошкола «Карат» — на головну">${LOGO()}</a>
    <nav class="nav" aria-label="Головне меню"><ul class="nav__list">${items}</ul></nav>
    <div class="header__actions">
      <div class="header__phone"><a href="tel:${SITE.phone.tel}" data-track="call">${SITE.phone.label}</a><span>${SITE.hoursShort}</span></div>
      <a class="header__call" href="tel:${SITE.phone.tel}" aria-label="Зателефонувати">${icon('phone')}</a>
      <button class="btn btn--primary btn--sm header__cta" type="button" data-lead="Запис з шапки сайту">Записатися</button>
      <button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="drawer" data-drawer-open>${icon('menu')}</button>
    </div>
  </div>
</header>`;
}

function drawer() {
  const groups = GROUPS.map((g) => `<h5>${esc(g.title)}</h5>${COURSES.filter((c) => c.group === g.id).map((c) => `<a href="${u(courseUrl(c.slug))}">${esc(c.menu)}</a>`).join('')}`).join('');
  const nav = NAV().map((n) => {
    if (n.mega) return `<li><details><summary>${esc(n.t)}${icon('chevron')}</summary><div class="drawer__sub"><a href="${u(n.href)}"><b>Усі курси й послуги</b></a>${groups}</div></details></li>`;
    if (n.sub) return `<li><details><summary>${esc(n.t)}${icon('chevron')}</summary><div class="drawer__sub">${n.sub.map(([t, h]) => `<a href="${u(h)}">${esc(t)}</a>`).join('')}</div></details></li>`;
    return `<li><a href="${u(n.href)}">${esc(n.t)}${icon('arrow')}</a></li>`;
  }).join('');
  return `<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer__overlay" data-drawer-close></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Меню">
    <div class="drawer__top"><a class="logo" href="${u('')}" aria-label="На головну">${LOGO()}</a><button class="burger" style="display:grid" type="button" aria-label="Закрити меню" data-drawer-close>${icon('close')}</button></div>
    <div class="drawer__body"><ul class="drawer__nav">${nav}</ul></div>
    <div class="drawer__foot">
      <button class="btn btn--primary" type="button" data-lead="Запис з мобільного меню">Записатися на навчання</button>
      <div class="flex gap-1"><a class="btn btn--ghost" style="flex:1" href="tel:${SITE.phone.tel}">${icon('phone')} Подзвонити</a><a class="btn btn--tg" style="flex:1" href="${SITE.telegram}" target="_blank" rel="noopener">${icon('telegram')} Telegram</a></div>
      <p class="drawer__hours">${SITE.phone.label} · ${SITE.hours.map((h) => `${h.d} ${h.t}`).join(', ')}</p>
    </div>
  </div>
</div>`;
}

function footer() {
  const coursesCol = COURSES.filter((c) => ['category-b', 'premium', 'standard', 'online', 'category-a', 'moped-a1', 'extra-lessons', 'recall'].includes(c.slug))
    .map((c) => `<li><a href="${u(courseUrl(c.slug))}">${esc(c.menu)}</a></li>`).join('');
  return `<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div class="footer__brand">
        <a class="footer__logo logo" href="${u('')}" aria-label="На головну">${LOGO_W()}</a>
        <p class="footer__about">Мережа автошкіл у Києві з ${SITE.since} року. Навчаємо водінню на категорії B, A та A1 — до нас ідуть за знаннями, а не за правами.</p>
        <div class="footer__socials">
          <a href="${SITE.telegram}" target="_blank" rel="noopener" aria-label="Telegram">${icon('telegram')}</a>
          <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
          <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
          <a href="${SITE.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${icon('youtube')}</a>
        </div>
      </div>
      <div><h3>Навчання</h3><ul>${coursesCol}<li><a href="${u('kursy/')}">Усі курси →</a></li></ul></div>
      <div><h3>Автошкола</h3><ul>
        <li><a href="${u('tsiny/')}">Ціни</a></li><li><a href="${u('filii/')}">Філії</a></li><li><a href="${u('rozklad/')}">Розклад груп</a></li>
        <li><a href="${u('pro-nas/')}">Про нас</a></li><li><a href="${u('avtopark/')}">Інструктори та авто</a></li><li><a href="${u('vidguky/')}">Відгуки</a></li><li><a href="${u('vakansii/')}">Вакансії</a></li></ul></div>
      <div><h3>Корисне</h3><ul>
        <li><a href="${u('aktsii/')}">Акції та сертифікати</a></li><li><a href="${u('pytannia/')}">Питання та відповіді</a></li><li><a href="${u('korysne/')}">Блог і поради</a></li>
        <li><a href="${u('korysne/ispyt/')}">Іспит у сервісному центрі</a></li><li><a href="${u('korysne/medkomisiia/')}">Медкомісія</a></li><li><a href="${u('oplata/')}">Онлайн-оплата</a></li><li><a href="${u('kontakty/')}">Контакти</a></li></ul></div>
      <div class="footer__contacts"><h3>Зв'язок</h3>
        <a class="footer__phone" href="tel:${SITE.phone.tel}" data-track="call">${SITE.phone.label}</a>
        <ul class="mt-2">${SITE.hours.map((h) => `<li>${h.d}: ${h.t}</li>`).join('')}
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li>Директор: <a href="tel:${SITE.director.tel}">${SITE.director.label}</a></li></ul>
        <h3 class="mt-4">Застосунок «Карат»</h3>
        <div class="app-badges">
          <a class="app-badge" href="${SITE.googlePlay}" target="_blank" rel="noopener">${icon('gplay')}<span><small>Завантажити з</small>Google Play</span></a>
          <a class="app-badge" href="${SITE.appStore}" target="_blank" rel="noopener">${icon('apple')}<span><small>Завантажити з</small>App Store</span></a>
        </div>
      </div>
    </div>
    <div class="footer__bottom"><span>© Автошкола «Карат», Київ, ${SITE.since}–2026</span><span>Навчання водінню категорій A, A1, B · Підготовка до іспиту в ТСЦ МВС</span></div>
  </div>
  <div class="footer__big" aria-hidden="true">КАРАТ · КАРАТ</div>
</footer>`;
}

function modal() {
  return `<div class="modal" id="lead-modal" aria-hidden="true">
  <div class="modal__overlay" data-modal-close></div>
  <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="lead-modal-title">
    <button class="modal__close" type="button" aria-label="Закрити" data-modal-close>${icon('close')}</button>
    ${leadForm({ id: 'modal', title: 'Запис в автошколу', text: 'Залиште контакти — консультант передзвонить протягом робочого дня, допоможе обрати курс, філію та зручний графік.', titleTag: 'h2', titleId: 'lead-modal-title', context: true, alt: true })}
  </div>
</div>`;
}

/** Lead form used everywhere (hero, modal, CTA blocks, course pages). */
export function leadForm({ id, title, text, titleTag = 'h3', titleId = '', source = '', button = 'Записатися', context = false, alt = false, course = false, courses = [] } = {}) {
  const fid = `f-${id}`;
  const select = course ? `<label class="field"><select class="field__input" name="course" id="${fid}-course">
      <option value="">Ще не визначився(-лась)</option>${courses.map((c) => `<option>${esc(c)}</option>`).join('')}</select><span class="field__label">Курс</span></label>` : '';
  return `<form class="lead-form" data-lead-form data-source="${esc(source)}" novalidate>
    ${title ? `<${titleTag} class="modal__title"${titleId ? ` id="${titleId}"` : ''}>${esc(title)}</${titleTag}>` : ''}
    ${text ? `<p class="modal__text">${esc(text)}</p>` : ''}
    ${context ? '<p class="modal__context" data-lead-context></p>' : ''}
    <div class="lead-form__fields">
      <label class="field"><input class="field__input" type="text" name="name" id="${fid}-name" placeholder=" " autocomplete="given-name" required maxlength="60"><span class="field__label">Ваше ім'я</span><span class="field__err">Вкажіть, будь ласка, ім'я</span></label>
      <label class="field"><input class="field__input" type="tel" name="phone" id="${fid}-phone" placeholder=" " autocomplete="tel" inputmode="tel" required data-phone><span class="field__label">Телефон</span><span class="field__err">Перевірте номер: +38 (0XX) XXX-XX-XX</span></label>
      ${select}
      <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn btn--primary btn--block btn--lg" type="submit">${esc(button)} ${icon('arrow', 'btn__arrow')}</button>
      <p class="form-legal">Натискаючи кнопку, ви погоджуєтеся на обробку контактних даних для зворотного дзвінка.</p>
      <p class="form-fail" role="alert">Не вдалося надіслати заявку. Зателефонуйте нам: <a href="tel:${SITE.phone.tel}">${SITE.phone.label}</a> або напишіть у <a href="${SITE.telegram}" target="_blank" rel="noopener">Telegram</a>.</p>
    </div>
    <div class="form-ok" role="status" aria-live="polite">
      <div class="form-ok__icon">${icon('check')}</div>
      <h3>Дякуємо! Заявку прийнято</h3>
      <p>Консультант «Карату» зателефонує вам протягом робочого дня. Якщо питання термінове — дзвоніть: <a href="tel:${SITE.phone.tel}"><b>${SITE.phone.label}</b></a></p>
      <p class="form-ok__demo" data-demo-note hidden>Демо-режим: сайт відкрито не на домені autoshkola.com.ua, тому заявку не було надіслано.</p>
    </div>
    ${alt ? `<div class="modal__alt lead-form__fields">Або одразу: <a href="tel:${SITE.phone.tel}">${icon('phone', 'sr-only')}${SITE.phone.label}</a> · <a href="${SITE.telegram}" target="_blank" rel="noopener">Telegram</a></div>` : ''}
  </form>`;
}

function mbar() {
  return `<div class="mbar" id="mbar">
    <a class="btn btn--ghost btn--icon" href="tel:${SITE.phone.tel}" aria-label="Зателефонувати" data-track="call">${icon('phone')}</a>
    <a class="btn btn--tg btn--icon" href="${SITE.telegram}" target="_blank" rel="noopener" aria-label="Написати в Telegram">${icon('telegram')}</a>
    <button class="btn btn--primary" type="button" data-lead="Запис з мобільної панелі">Записатися на навчання</button>
  </div>`;
}

function promoBar() {
  return `<div class="promo-bar" id="promo-bar" hidden>
    <div class="container promo-bar__in">
      <div class="promo-bar__text"><span class="promo-bar__badge" aria-hidden="true"></span><span><span class="promo-bar__long">${esc(SITE.promo.text)}</span><span class="promo-bar__short">${esc(SITE.promo.short)} — до ${esc(SITE.promo.until)}.</span> <a href="${u('aktsii/')}">Умови акції</a></span></div>
      <button class="promo-bar__close" type="button" aria-label="Закрити оголошення" data-promo-close>${icon('close')}</button>
    </div>
  </div>`;
}

/** Full HTML document. */
export function page({ title, description, body, canonical, jsonld = [], image, noindex = false }) {
  const canon = canonical ?? `${SITE.domain}${SITE.basePath}${state.path}`;
  const ogImg = `${SITE.domain}${SITE.basePath}assets/img/og.jpg`;
  const ld = [{
    '@context': 'https://schema.org', '@type': 'DrivingSchool', name: SITE.name, url: `${SITE.domain}${SITE.basePath}`,
    telephone: SITE.phone.tel, email: SITE.email, foundingDate: String(SITE.since), image: ogImg,
    address: { '@type': 'PostalAddress', addressLocality: 'Київ', addressCountry: 'UA' },
    openingHours: ['Mo-Fr 10:00-20:00', 'Sa-Su 10:00-18:00'],
    sameAs: [SITE.instagram, SITE.facebook, SITE.youtube, SITE.telegram],
  }, ...jsonld];
  return `<!DOCTYPE html>
<html lang="uk" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canon)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#151314">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canon)}">
<meta property="og:image" content="${esc(image ? `${SITE.domain}${SITE.basePath}${image}` : ogImg)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('img/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${asset('img/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${asset('img/apple-touch-icon.png')}">
<link rel="preload" href="${asset('fonts/manrope-cyrillic-800-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/manrope-cyrillic-500-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/main.css')}?v=${BUILD_ID}">
<script>document.documentElement.classList.replace('no-js','js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
${SPRITE}
<a class="skip-link" href="#main">Перейти до змісту</a>
${promoBar()}
${header()}
<main id="main">
${body}
</main>
${footer()}
${drawer()}
${modal()}
${mbar()}
<script src="${asset('js/main.js')}?v=${BUILD_ID}" defer data-endpoint="${esc(SITE.lead.endpoint)}" data-hosts="${esc(SITE.lead.hosts.join(','))}" data-mailto="${esc(SITE.lead.mailto)}"></script>
</body>
</html>`;
}

export const BUILD_ID = Date.now().toString(36);

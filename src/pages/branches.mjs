import { u, esc, icon } from '../lib/core.mjs';
import { SITE } from '../lib/site.mjs';
import {
  pageHero, sectionHead, crumbsLd, ctaBand, leadBtn, callBtn, branchCard, groupsList, stepsRoad, formats,
  mapsLink, mapsEmbed, FMT_CLASS,
} from '../lib/ui.mjs';
import { FORMATS } from './home.mjs';

const FMT_ORDER = ['Преміум', 'Стандарт', 'Онлайн'];

function listing(D) {
  const list = D.branches;
  const counts = Object.fromEntries(FMT_ORDER.map((f) => [f, list.filter((b) => b.format === f).length]));
  const cr = [['Філії', 'filii/']];
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Філії автошколи',
    title: `${list.length} філій у Києві — оберіть найближчу`,
    lead: `Класи теорії біля метро та в спальних районах: ${D.B.districtsServed.join(', ')}. Знайдіть філію за районом, вулицею або станцією метро.`,
    meta: `<span class="chip chip--lg">${icon('clock')} ${esc(SITE.hoursShort)}</span><span class="chip chip--lg">${icon('phone')} ${esc(SITE.phone.label)}</span>`,
    ctas: `${leadBtn('Підібрати філію', 'Філії: підбір найближчої')} ${callBtn()}`,
  })}
<section class="section section--tight" data-branches>
  <div class="container">
    <div class="toolbar">
      <label class="search">${icon('search')}<span class="sr-only">Пошук філії</span><input type="search" placeholder="Район, вулиця або метро" data-bsearch autocomplete="off"></label>
      <div class="groups__filter" style="margin:0" role="group" aria-label="Формат філії">
        <button class="pill" type="button" aria-pressed="true" data-bfilter="">Усі · ${list.length}</button>
        ${FMT_ORDER.map((f) => `<button class="pill" type="button" aria-pressed="false" data-bfilter="${f}">${f} · ${counts[f]}</button>`).join('')}
      </div>
    </div>
    <div class="branches">${list.map(branchCard).join('')}</div>
    <div class="notice notice--neutral mt-3" data-bempty hidden>${icon('info')}<span>Нічого не знайдено. Спробуйте інший запит або зателефонуйте: <a href="tel:${SITE.phone.tel}"><b>${SITE.phone.label}</b></a> — підкажемо найближчу філію.</span></div>
  </div>
</section>
<section class="section section--tight section--paper">
  <div class="container split split--top">
    <div>
      <p class="eyebrow">Райони та метро</p>
      <h2 class="h2 mt-2">Автошкола поруч із домом або роботою</h2>
      <p class="lead mt-3">Теорію можна слухати в класі найближчої філії або онлайн, а практику — почати на автодромі й продовжити на маршрутах вашого району.</p>
    </div>
    <div class="grid" style="gap:24px">
      <div><h3 class="h3" style="font-size:1.125rem">Масиви</h3><p class="muted mt-1">${D.B.massifs.map(esc).join(' · ')}</p></div>
      <div><h3 class="h3" style="font-size:1.125rem">Станції метро</h3><p class="muted mt-1">${D.B.metroServed.map(esc).join(' · ')}</p></div>
    </div>
  </div>
</section>
${ctaBand({ id: 'branches-cta', source: 'Список філій', title: 'Не знаєте, яка філія зручніша?', text: 'Назвіть район або станцію метро — консультант підкаже найближчу філію та групу, що стартує найближчим часом.' })}`;

  return {
    path: 'filii/', title: `Філії автошколи «Карат» у Києві — ${list.length} адрес біля метро`,
    description: `Адреси ${list.length} філій автошколи «Карат» у Києві: Троєщина, Оболонь, Позняки, Святошин, Печерськ, Харківський, Голосіїв, Дарниця, Березняки та інші. Пошук за районом і метро.`,
    body, jsonld: [crumbsLd(cr)],
  };
}

function infoCard(b) {
  return `<div class="card branch-info">
    <div class="branch__top"><span class="branch__num">Філія №${b.num}</span><span class="fmt fmt--${FMT_CLASS[b.format] || 'premium'}">${esc(b.format)}</span></div>
    <dl class="branch-info__list">
      <div><dt>${icon('pin')} Адреса</dt><dd>${esc(b.address)}</dd></div>
      ${b.metro?.length ? `<div><dt>${icon('route')} Метро</dt><dd>${b.metro.map(esc).join(', ')}</dd></div>` : ''}
      <div><dt>${icon('clock')} Графік</dt><dd>${esc(b.schedule || SITE.hoursShort)}</dd></div>
      <div><dt>${icon('phone')} Телефон</dt><dd><a href="tel:${SITE.phone.tel}" data-track="call">${SITE.phone.label}</a></dd></div>
    </dl>
    <div class="flex wrap gap-1 mt-3">
      <button class="btn btn--primary" type="button" data-lead="Філія №${b.num}, ${esc(b.address)}">Записатися у філію ${icon('arrow', 'btn__arrow')}</button>
      <a class="btn btn--ghost" href="${mapsLink(b)}" target="_blank" rel="noopener">${icon('route')} Маршрут</a>
    </div>
  </div>`;
}

const mapBox = (b) => `<div class="map-embed">
  <div class="map-embed__ph">
    <span class="map-embed__pin">${icon('pin')}</span>
    <b>${esc(b.address)}</b>
    <button class="btn btn--dark btn--sm" type="button" data-map="${esc(mapsEmbed(b))}">Показати на мапі</button>
    <small class="muted">Мапа Google завантажиться після натискання</small>
  </div>
</div>`;

function branchPage(b, D) {
  const siblings = D.branches.filter((x) => x.num !== b.num && (b.sharedPageWith || []).includes(x.num));
  const nums = [b.num, ...siblings.map((x) => x.num)];
  // Group rows name the branch by number and address; the old site's tables
  // sometimes pair a number with another address, so require both to match.
  const streetKey = (x) => (x.address.replace(/^(вул\.|пр\.|просп\.|бульв\.)\s*/i, '').split(/[\s,]/)[0] || '').toLowerCase();
  const groups = D.groups.filter((g) => [b, ...siblings].some((x) => g.branchShort === `Філія №${x.num}` && g.branch.toLowerCase().includes(streetKey(x)))).slice(0, 6);
  const near = D.branches.filter((x) => x.area === b.area && !nums.includes(x.num)).slice(0, 3);
  const nearFill = near.length ? near : D.branches.filter((x) => x.format === 'Преміум' && !nums.includes(x.num)).slice(0, 3);
  const steps = D.K.homeFacts.steps.map((s) => ({ ...s, title: s.title.replace('Найцікаіше', 'Найцікавіше') }));
  const cr = [['Філії', 'filii/'], [b.district, b.pageUrl]];
  const title = b.pageTitle || `Автошкола: ${b.district}`;

  const body = `${pageHero({
    crumbs: cr,
    eyebrow: `Філія №${nums.join(' і №')} · ${b.area ? `${b.area} район` : 'Київ'}`,
    title: esc(title),
    lead: esc(b.intro || ''),
    meta: `<span class="chip chip--lg">${icon('pin')} ${esc(b.address)}</span>${b.metro?.length ? `<span class="chip chip--lg">${icon('route')} м. ${b.metro.map(esc).join(', ')}</span>` : ''}`,
    ctas: `${leadBtn('Записатися у філію', `Філія №${b.num}, ${b.address}`)} ${callBtn()}`,
  })}
<section class="section section--tight">
  <div class="container split split--top">
    <div class="grid" style="gap:16px">${[b, ...siblings].map(infoCard).join('')}
      ${b.nearby?.length ? `<div class="card card--paper"><h2 class="h3" style="font-size:1.125rem">Зручно для мешканців</h2><ul class="tags mt-2">${b.nearby.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div>` : ''}
    </div>
    ${mapBox(b)}
  </div>
</section>
${groups.length ? `<section class="section section--tight section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Найближчі групи', title: 'Старти груп у цій філії', side: `<a class="link-arrow" href="${u('rozklad/')}">Розклад усіх філій ${icon('arrow')}</a>` })}
    ${groupsList(groups)}
  </div>
</section>` : ''}
<section class="section section--tight">
  <div class="container">
    ${sectionHead({ eyebrow: 'Вартість навчання', title: 'Формати теорії та ціни', lead: `Практика — 1 100 грн за 60 хвилин для учнів після теорії в «Караті», оплата по факту кожного заняття. Базовий курс водіння за вимогами МВС — 40 занять. ${esc(SITE.promo.text)}`, side: `<a class="link-arrow" href="${u('tsiny/')}">Усі ціни ${icon('arrow')}</a>` })}
    ${formats(FORMATS(D.bySlug))}
  </div>
</section>
${stepsRoad(steps)}
<section class="section section--tight">
  <div class="container">
    ${sectionHead({ eyebrow: 'Поруч', title: 'Інші філії неподалік', side: `<a class="link-arrow" href="${u('filii/')}">Усі ${D.branches.length} філій ${icon('arrow')}</a>` })}
    <div class="branches">${nearFill.map(branchCard).join('')}</div>
  </div>
</section>
${ctaBand({ id: `br-${b.newSlug}`, source: `Філія №${b.num} (${b.district})`, title: `Запишіться у філію №${b.num}`, text: 'Залиште номер — підберемо групу, інструктора й зручний час занять.' })}`;

  return {
    path: b.pageUrl,
    title: `${title} — Філія №${b.num}, ${b.address} | Автошкола «Карат»`,
    description: `${title}: філія №${b.num} автошколи «Карат», ${b.address}${b.metro?.length ? `, метро ${b.metro.join(', ')}` : ''}. Курси водіння категорії B, теорія від 3 500 грн, практика 1 100 грн/год.`,
    body,
    jsonld: [crumbsLd(cr), {
      '@context': 'https://schema.org', '@type': 'DrivingSchool', name: `${SITE.name} — філія №${b.num}`,
      telephone: SITE.phone.tel, url: `${SITE.domain}${SITE.basePath}${b.pageUrl}`,
      address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: 'Київ', addressCountry: 'UA' },
    }],
  };
}

export default function (D) {
  return [listing(D), ...D.branches.filter((b) => b.pageUrl).map((b) => branchPage(b, D))];
}

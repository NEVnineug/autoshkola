import { u, esc, icon } from '../lib/core.mjs';
import { SITE, GROUPS, courseUrl } from '../lib/site.mjs';
import { leadForm } from '../lib/layout.mjs';
import {
  pageHero, sectionHead, courseCard, formats, crumbsLd, ctaBand, reviewsSlider, leadBtn, callBtn,
} from '../lib/ui.mjs';
import { FORMATS } from './home.mjs';

const GROUP_LEAD = {
  b: 'Чотири формати теорії — від онлайн-лекцій до вільного графіка в міні-групах — і практика на авто з механічною або автоматичною коробкою.',
  moto: 'Мотоцикл, мопед або одразу дві категорії: теорія, практика на майданчиках мотошколи та підготовка до іспиту в сервісному центрі МВС.',
  skills: 'Уже маєте посвідчення, але за кермом некомфортно? Індивідуальні уроки, механіка чи автомат, зимове, контраварійне та спортивне водіння.',
  pro: 'Підготовка інструкторів, навчання водіїв компаній та перепідготовка на іншу категорію.',
};

const isB = (c) => c.group === 'b';

/** Course list as a compact "jump" nav for the catalogue hero. */
const groupJump = () => GROUPS.map((g) => `<a class="chip chip--lg" href="#${g.id}">${icon(g.icon)} ${esc(g.title)}</a>`).join('');

function catalogue(D) {
  const byGroup = (id) => D.courses.filter((c) => c.group === id);
  const sections = GROUPS.map((g, gi) => {
    const list = byGroup(g.id);
    const featured = g.id === 'b' ? list.filter((c) => c.featured) : [];
    const rest = list.filter((c) => !featured.includes(c));
    return `<section class="section${gi % 2 ? ' section--paper' : ''}" id="${g.id}">
  <div class="container">
    ${sectionHead({ eyebrow: g.sub, title: esc(g.title), lead: GROUP_LEAD[g.id] })}
    ${featured.length ? `<h3 class="h3 mb-3">Оберіть формат теорії</h3>${formats(FORMATS(D.bySlug))}<h3 class="h3 mt-6 mb-3">Інші програми категорії B</h3>` : ''}
    <div class="grid grid-3">${rest.map(courseCard).join('')}</div>
  </div>
</section>`;
  }).join('');

  const body = `${pageHero({
    crumbs: [['Курси', 'kursy/']],
    eyebrow: 'Курси водіння в Києві',
    title: '21 програма — від першого уроку до спортивного водіння',
    lead: 'Категорії B, A, A1 та A + B, уроки для водіїв з правами й професійне навчання. Ціни вказані без прихованих доплат, оплата — поетапна.',
    meta: groupJump(),
    ctas: `${leadBtn('Отримати консультацію', 'Каталог курсів: консультація')} <a class="btn btn--ghost" href="${u('')}#pidbir">Підібрати курс за 30 секунд</a>`,
  })}
${sections}
${ctaBand({ id: 'courses-cta', source: 'Каталог курсів', title: 'Не впевнені, який курс підходить?', text: 'Розкажіть, що хочете отримати — права з нуля, впевненість за кермом чи іншу категорію. Консультант підбере програму, філію та графік.' })}`;

  return {
    path: 'kursy/',
    title: 'Курси водіння в Києві — категорії B, A, A1, уроки для водіїв | Автошкола «Карат»',
    description: 'Усі курси автошколи «Карат»: права категорії B (онлайн, Стандарт, Преміум Лайт, Преміум, VIP), мотошкола A, A1, A + B, додаткові уроки, зимове й екстремальне водіння, курси інструкторів.',
    body,
    jsonld: [crumbsLd([['Курси', 'kursy/']])],
  };
}

function list(items, cls = 'checklist') {
  return `<ul class="${cls}">${items.map((i) => `<li>${icon('check-circle')}<span>${esc(i)}</span></li>`).join('')}</ul>`;
}

function coursePage(c, D, i) {
  const group = GROUPS.find((g) => g.id === c.group);
  const related = D.courses.filter((x) => x.group === c.group && x.slug !== c.slug).slice(0, 3);
  const factsMain = (c.facts || []).slice(0, 6);
  const crumbsArr = [['Курси', 'kursy/'], [c.menu || c.title, courseUrl(c.slug)]];
  const promo = isB(c) && c.slug !== 'english';

  const blocks = [];
  if (c.intro) blocks.push(`<div class="block"><div class="prose"><p>${esc(c.intro)}</p></div></div>`);
  if (factsMain.length) blocks.push(`<div class="block"><div class="facts-grid">${factsMain.map((f) => `<div class="fact${f.value.length > 24 ? ' fact--long' : ''}"><b>${esc(f.value)}</b><span>${esc(f.label)}</span></div>`).join('')}</div></div>`);
  if (promo) blocks.push(`<div class="block"><a class="notice" href="${u('aktsii/')}">${icon('gift')}<span>${esc(SITE.promo.text)} <u>Умови акції</u></span></a></div>`);
  if (c.includes?.length) blocks.push(`<div class="block"><h2 class="h3">Що входить у курс</h2>${list(c.includes)}</div>`);
  if (c.forWhom?.length) blocks.push(`<div class="block"><h2 class="h3">Кому підходить</h2>${list(c.forWhom)}</div>`);
  if (c.schedule) blocks.push(`<div class="block"><h2 class="h3">Графік занять</h2><div class="prose"><p>${esc(c.schedule)}</p></div></div>`);
  if (c.program?.length) {
    blocks.push(`<div class="block"><h2 class="h3">Програма навчання</h2><div class="program">${c.program.map((p, k) => `<details${k === 0 ? ' open' : ''}><summary>${esc(p.title)}<span class="faq__icon">${icon('plus')}</span></summary><ul>${p.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</div></div>`);
  }
  (c.extraSections || []).forEach((s) => {
    blocks.push(`<div class="block"><h2 class="h3">${esc(s.title)}</h2>${s.text ? `<div class="prose"><p>${esc(s.text)}</p></div>` : ''}${s.items?.length ? `<div${s.text ? ' class="mt-3"' : ''}>${list(s.items)}</div>` : ''}</div>`);
  });
  if (isB(c)) {
    blocks.push(`<div class="block"><h2 class="h3">Іспит у сервісному центрі МВС</h2><div class="prose"><p>${esc(D.C.prices.exam.text)}</p></div><p class="mt-3"><a class="link-arrow" href="${u('korysne/ispyt/')}">Як проходить іспит ${icon('arrow')}</a></p></div>`);
  }

  const buy = `<aside class="aside-sticky">
    <div class="buy-box">
      <p class="eyebrow">${esc(group?.title || '')}</p>
      <div class="buy-box__price mt-2">${c.price ? esc(c.price) : 'Ціна — за запитом'}</div>
      ${c.priceNote ? `<p class="buy-box__note">${esc(c.priceNote)}</p>` : ''}
      <ul class="buy-box__facts">
        ${c.durationShort ? `<li><span>Тривалість</span><b>${esc(c.durationShort.replace(/\s*\(.*$/, ''))}</b></li>` : ''}
        ${isB(c) ? '<li><span>Оплата</span><b>поетапна</b></li><li><span>Коробка передач</span><b>МКПП або АКПП</b></li>' : ''}
      </ul>
      ${leadForm({ id: `c-${c.slug}`, source: `Курс: ${c.title}`, button: 'Записатися на курс' })}
      <div class="buy-box__alt"><a class="btn btn--ghost" href="tel:${SITE.phone.tel}" data-track="call">${icon('phone')} Подзвонити</a><a class="btn btn--tg" href="${SITE.telegram}" target="_blank" rel="noopener">${icon('telegram')} Telegram</a></div>
    </div>
  </aside>`;

  const reviews = D.reviews.length ? D.reviews.slice((i * 3) % Math.max(1, D.reviews.length - 8)).slice(0, 8) : [];

  const body = `${pageHero({
    crumbs: crumbsArr,
    eyebrow: group ? `${group.title} · ${group.sub}` : '',
    title: esc(c.title),
    lead: esc(c.tagline),
    meta: [c.price ? `<span class="chip chip--lg">${icon('wallet')} ${esc(c.price)}</span>` : '', c.durationShort ? `<span class="chip chip--lg">${icon('calendar')} ${esc(c.durationShort)}</span>` : ''].join(''),
  })}
<section class="section section--tight">
  <div class="container course-layout">
    <div>${blocks.join('')}</div>
    ${buy}
  </div>
</section>
${related.length ? `<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Схожі програми', title: `Інші курси: ${esc(group.title.toLowerCase())}`, side: `<a class="link-arrow" href="${u('kursy/')}">Усі курси ${icon('arrow')}</a>` })}
    <div class="grid grid-3">${related.map(courseCard).join('')}</div>
  </div>
</section>` : ''}
${reviews.length >= 3 ? reviewsSlider(reviews) : ''}
${ctaBand({ id: `cc-${c.slug}`, source: `Курс: ${c.title} (нижній блок)`, title: 'Запишіться на курс — розкажемо про найближчі групи', text: 'Консультант підбере філію, зручний час занять та відповість на всі запитання щодо курсу й оплати.' })}`;

  return {
    path: courseUrl(c.slug),
    title: `${c.title} — ${c.price ? `${c.price}, ` : ''}автошкола «Карат», Київ`,
    description: `${c.tagline} ${c.price ? `Вартість: ${c.price}. ` : ''}Запис онлайн або за телефоном ${SITE.phone.label}.`.slice(0, 300),
    body,
    jsonld: [crumbsLd(crumbsArr), {
      '@context': 'https://schema.org', '@type': 'Course', name: c.title, description: c.tagline, inLanguage: 'uk',
      provider: { '@type': 'Organization', name: SITE.name, sameAs: `${SITE.domain}${SITE.basePath}` },
    }],
  };
}

export default function (D) {
  return [catalogue(D), ...D.courses.map((c, i) => coursePage(c, D, i))];
}

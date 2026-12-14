import { u, asset, esc, icon, plural } from '../lib/core.mjs';
import { SITE } from '../lib/site.mjs';
import { pageHero, sectionHead, crumbsLd, ctaBand, leadBtn, callBtn, fleetGallery } from '../lib/ui.mjs';

const stats = () => `<div class="stats stats--page"><div class="stats__grid">${SITE.stats.map((s) => `<div class="stat"><div class="stat__n">${esc(s.n)}${s.s ? `<small>${esc(s.s)}</small>` : ''}</div><p class="stat__l">${esc(s.l)}</p></div>`).join('')}</div></div>`;

// «Чому ми» — from the original «Про нас / Переваги» page, with outdated
// figures (old graduate and car counts) left out in favour of the current ones.
const PRINCIPLES = [
  { icon: 'calendar', t: 'Зручний графік', p: 'Ранкові, денні, вечірні групи та групи вихідного дня. Термін навчання — від 2 до 3 місяців, а у форматі «Преміум» лекції можна відвідувати у вільному графіку.' },
  { icon: 'refresh', t: 'Безкоштовні повторні заняття', p: 'Будь-яку лекцію можна безкоштовно відвідати ще раз. Якщо після курсу теорії якась тема засвоєна не до кінця — проведемо додаткові заняття безкоштовно.' },
  { icon: 'doc', t: 'Актуальна програма', p: 'Програма враховує лише чинні положення ПДР. Після кожної лекції — тестування за такою ж програмою, як на іспиті в сервісному центрі МВС.' },
  { icon: 'route', t: 'Спочатку автодром', p: 'Повороти, гальмування, паркування та задній хід відпрацьовуємо на автодромі — без інших машин і з достатнім простором для маневрів.' },
  { icon: 'shield', t: 'Безпека на першому місці', p: 'Усі навчальні авто мають подвійне керування, регулярно проходять техобслуговування, а взимку їздять на шипованій гумі.' },
  { icon: 'wheel', t: 'Навчаємо водити, а не здавати', p: 'Ваш результат — впевнене водіння в різних умовах: у хорошу й погану погоду, з ранку до вечора, на складних ділянках і в щільному русі.' },
];

function aboutPage(D) {
  const cr = [['Про нас', 'pro-nas/']];
  const awards = D.K.awards.items.filter((i) => /\d{4}/.test(i) && !/за 2011-2014/.test(i));
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: `Про автошколу · з ${SITE.since} року`,
    title: `${SITE.years} років навчаємо водити Київ`,
    lead: '«Карат» — мережа автошкіл у Києві. До нас ідуть за знаннями, а не за правами: ми готуємо водіїв, які впевнено почуваються за кермом і після іспиту.',
    ctas: `${leadBtn('Записатися на навчання', 'Про нас: запис')} <a class="btn btn--ghost" href="${u('kursy/')}">Курси та ціни</a>`,
  })}
<section class="section section--tight">
  <div class="container">${stats()}</div>
</section>
<section class="section section--flush">
  <div class="container">
    ${sectionHead({ eyebrow: 'Як ми навчаємо', title: 'Шість принципів «Карату»' })}
    <div class="principles">${PRINCIPLES.map((x, i) => `<article class="principle reveal${i % 3 ? ` reveal-d${i % 3}` : ''}"><span class="principle__n">${String(i + 1).padStart(2, '0')}</span><span class="why__icon">${icon(x.icon)}</span><h3>${esc(x.t)}</h3><p>${esc(x.p)}</p></article>`).join('')}</div>
  </div>
</section>
<section class="section">
  <div class="container split">
    <div>
      <p class="eyebrow">Нагороди</p>
      <h2 class="h2 mt-2">Відзнаки автошколи</h2>
      <p class="lead mt-3">Грамоти, подяки та нагороди «Карату» за 2011–2014 роки.</p>
    </div>
    <ul class="awards">${awards.map((a) => `<li>${icon('award')}<span>${esc(a.replace(/ р$/, ' р.'))}</span></li>`).join('')}</ul>
  </div>
</section>
<section class="section section--tight section--paper">
  <div class="container grid grid-3">
    <a class="card course-card" href="${u('avtopark/')}"><span class="course-card__icon">${icon('car')}</span><h2 class="course-card__title">Автопарк та інструктори</h2><p class="course-card__text">Навчальні авто з механічною та автоматичною коробкою, інструктори з досвідом від 7 років.</p><div class="course-card__foot"><b>Детальніше</b><span class="course-card__go">${icon('arrow-ur')}</span></div></a>
    <a class="card course-card" href="${u('vidguky/')}"><span class="course-card__icon">${icon('quote')}</span><h2 class="course-card__title">Відгуки учнів</h2><p class="course-card__text">Що кажуть випускники про теорію, інструкторів і складання іспиту.</p><div class="course-card__foot"><b>Читати</b><span class="course-card__go">${icon('arrow-ur')}</span></div></a>
    <a class="card course-card" href="${u('vakansii/')}"><span class="course-card__icon">${icon('briefcase')}</span><h2 class="course-card__title">Вакансії</h2><p class="course-card__text">Шукаємо викладачів ПДР і менеджерів з продажу.</p><div class="course-card__foot"><b>Переглянути</b><span class="course-card__go">${icon('arrow-ur')}</span></div></a>
  </div>
</section>
${ctaBand({ id: 'about-cta', source: 'Про нас' })}`;
  return {
    path: 'pro-nas/', title: `Про автошколу «Карат» — ${SITE.years} років у Києві, ${SITE.stats[2].n} філій`,
    description: `Автошкола «Карат» працює в Києві з ${SITE.since} року: ${SITE.stats[0].n} навчальних авто, ${SITE.stats[1].n} інструктори, ${SITE.stats[2].n} філій, понад 29 400 випускників. Принципи навчання та нагороди.`,
    body, jsonld: [crumbsLd(cr)],
  };
}

const teamFile = (slug) => slug.replace(/і/g, 'i').replace(/’/g, '');

function fleetPage(D) {
  const cr = [['Про нас', 'pro-nas/'], ['Автопарк та інструктори', 'avtopark/']];
  const ap = D.B.branchPageCommon.other.autopark;
  const b = D.bySlug['category-b'];
  const mech = b.extraSections.find((s) => /механічною/.test(s.title));
  const auto = b.extraSections.find((s) => /автоматичною/.test(s.title));
  const prem = D.bySlug.premium.extraSections.find((s) => /преміум-класу/.test(s.title));
  const instructors = D.instructors;
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Автопарк та інструктори',
    title: 'Навчальні авто з дублюючими педалями й інструктори, які не кричать',
    lead: 'Обирайте автомобіль і коробку передач — механіку чи автомат — та інструктора, з яким комфортно. Якщо з інструктором не склалося — його можна змінити.',
    meta: `<span class="chip chip--lg">${icon('car')} ${SITE.stats[0].n} навчальних авто</span><span class="chip chip--lg">${icon('users')} ${SITE.stats[1].n} інструктори</span>`,
    ctas: leadBtn('Записатися на практику', 'Автопарк: запис на практику'),
  })}
<section class="section section--tight">
  <div class="container fleet">
    <div>
      <p class="eyebrow">Автопарк</p>
      <h2 class="h2 mt-2">Седани, хетчбеки й кросовери</h2>
      <p class="lead mt-3">Кожне авто обладнане для навчання, позначене спеціальними знаками й регулярно проходить техобслуговування.</p>
      <div class="fleet__nums">
        <div class="fleet__num"><b>${ap.manual}</b><span>авто з механічною коробкою передач</span></div>
        <div class="fleet__num"><b>${ap.automatic}</b><span>авто з автоматичною коробкою передач</span></div>
        <div class="fleet__num"><b>${ap.total}</b><span>нових автомобілів ${esc(ap.years)} р.в.</span></div>
      </div>
    </div>
    ${fleetGallery(9)}
  </div>
</section>
<section class="section section--tight section--paper">
  <div class="container grid grid-3">
    ${[mech, auto, prem].filter(Boolean).map((s, i) => `<div class="card"><span class="course-card__icon">${icon(['gear', 'auto', 'star'][i])}</span><h3 class="h3 mt-3" style="font-size:1.25rem">${esc(s.title)}</h3><ul class="models mt-3">${s.items.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>${i === 2 ? `<p class="mt-3"><a class="link-arrow" href="${u('kursy/premium/')}">Формат «Преміум» ${icon('arrow')}</a></p>` : ''}</div>`).join('')}
  </div>
</section>
<section class="section" id="instruktory">
  <div class="container">
    ${sectionHead({ eyebrow: 'Інструктори', title: 'Навчать без нервів і зайвих повчань', lead: 'Мінімальний стаж навчання водінню наших інструкторів — 7 років. Їхнє завдання — не відпрацювати час, а навчити вас водити.' })}
    <div class="instructors">${instructors.map((p) => `<article class="instructor">
      <div class="instructor__photo"><img src="${asset(`img/team/${teamFile(p.slug)}.webp`)}" alt="Інструктор ${esc(p.nameUa)}" loading="lazy" width="165" height="206"></div>
      <div><div class="instructor__name">${esc(p.nameUa)}</div><p class="instructor__meta">${icon('car', 'instructor__ico')} ${esc(p.car.replace(/\b([A-Z]{3,})\b/g, (m) => m[0] + m.slice(1).toLowerCase()))}${p.branch ? `<br>${esc(p.branch.replace('Філія автошколи Карат ', 'Філія '))}` : ''}${p.reviewCount ? `<br>${p.reviewCount} ${plural(p.reviewCount, ['відгук', 'відгуки', 'відгуків'])} учнів` : ''}</p></div>
    </article>`).join('')}</div>
    <p class="small muted mt-3">На сайті представлено частину команди — всього в «Караті» ${SITE.stats[1].n} інструктори.</p>
  </div>
</section>
${ctaBand({ id: 'fleet-cta', source: 'Автопарк та інструктори', title: 'Оберіть авто та інструктора', text: 'Скажіть, на чому хочете вчитися — механіка чи автомат, седан чи кросовер, — і ми підберемо інструктора у найближчій філії.' })}`;
  return {
    path: 'avtopark/', title: 'Автопарк та інструктори автошколи «Карат» — механіка й автомат',
    description: `Навчальні авто автошколи «Карат»: ${ap.manual} з механікою, ${ap.automatic} з автоматом, моделі Hyundai, Skoda, Volkswagen, Nissan та інші. Інструктори зі стажем від 7 років.`,
    body, jsonld: [crumbsLd(cr)],
  };
}

function jobsPage(D) {
  const V = D.K.vacancies;
  const cr = [['Про нас', 'pro-nas/'], ['Вакансії', 'vakansii/']];
  const email = (/[\w.]+@[\w.]+\.\w+/.exec(V.contact) || [])[0];
  const phone = (/\(\d+\)\s*[\d-]+/.exec(V.contact) || [])[0];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1).replace(/[;.,]$/, '');
  const fixes = { 'консультування приходять клієнтів': 'консультування клієнтів, які звертаються до автошколи', 'інформувати про внутрішні акціях': 'інформування про внутрішні акції', 'освіта вища': 'вища освіта', 'вищу освіту (бажано з автомобільної спеціалізацією)': 'вища освіта (бажано за автомобільною спеціалізацією)' };
  const fx = (s) => cap(fixes[s] || s);
  const block = (t, arr) => (arr?.length ? `<h3 class="job__h">${t}</h3><ul class="checklist checklist--1">${arr.map((x) => `<li>${icon('check-circle')}<span>${esc(fx(x))}</span></li>`).join('')}</ul>` : '');
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Кар’єра в «Караті»',
    title: 'Вакансії автошколи',
    lead: `Приєднуйтесь до команди, яка вже ${SITE.years} років навчає водіїв Києва.`,
  })}
<section class="section section--tight">
  <div class="container grid grid-2">
    ${V.positions.map((p) => `<article class="card job">
      <span class="course-card__icon">${icon(/Викладач/.test(p.title) ? 'cap' : 'briefcase')}</span>
      <h2 class="h3 mt-3">${esc(p.title)}</h2>
      ${p.description ? `<p class="muted mt-2">${esc(p.description)}</p>` : ''}
      ${block('Обов’язки', p.duties)}${block('Вимоги', p.requirements)}${block('Пропонуємо', p.offer)}
    </article>`).join('')}
  </div>
  <div class="container mt-4">
    <div class="notice notice--neutral">${icon('mail')}<span>Резюме надсилайте на ${email ? `<a href="mailto:${email}"><b>${email}</b></a>` : 'e-mail автошколи'}${phone ? `. Контактний телефон: <a href="tel:+38044${phone.replace(/\D/g, '').slice(-7)}"><b>${esc(phone)}</b></a>` : ''}.</span></div>
  </div>
</section>`;
  return {
    path: 'vakansii/', title: 'Вакансії автошколи «Карат» — викладач ПДР, менеджер з продажу',
    description: 'Робота в автошколі «Карат» у Києві: вакансії викладача ПДР, ОБДД і ТО та менеджера з продажу. Вимоги, умови та контакти для резюме.',
    body, jsonld: [crumbsLd(cr)],
  };
}

export default function (D) {
  return [aboutPage(D), fleetPage(D), jobsPage(D)];
}

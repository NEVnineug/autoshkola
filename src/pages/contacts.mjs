import { u, esc, icon } from '../lib/core.mjs';
import { SITE } from '../lib/site.mjs';
import { leadForm } from '../lib/layout.mjs';
import { pageHero, crumbsLd, sectionHead, branchCard } from '../lib/ui.mjs';

export default function contacts(D) {
  const cr = [['Контакти', 'kontakty/']];
  const card = (href, ic, label, value, ext = false, cls = '') => `<a class="contact-card${cls}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}><span class="contact-card__ico">${icon(ic)}</span><span>${esc(label)}</span><b>${esc(value)}</b></a>`;
  const premium = D.branches.filter((b) => b.format === 'Преміум');
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Контакти',
    title: 'Зв’яжіться з нами зручним способом',
    lead: `Один номер для всіх філій і мотошколи. Консультанти на зв’язку: ${SITE.hours.map((h) => `${h.d} ${h.t}`).join(', ')}.`,
  })}
<section class="section section--tight">
  <div class="container split split--top">
    <div>
      <div class="contact-cards contact-cards--2">
        ${card(`tel:${SITE.phone.tel}`, 'phone', 'Запис і консультації', SITE.phone.label)}
        ${card(SITE.telegram, 'telegram', 'Telegram', '@AvtoshkolaKarat', true)}
        ${card(`tel:${SITE.director.tel}`, 'briefcase', 'Директор', SITE.director.label)}
        ${card(SITE.instagram, 'instagram', 'Instagram', '@avtoshkolakarat', true)}
        ${card(SITE.facebook, 'facebook', 'Facebook', 'avtoshkolakiev', true)}
        ${card(SITE.youtube, 'youtube', 'YouTube', 'avtoshkolakarat', true)}
        ${card(`mailto:${SITE.email}`, 'mail', 'Електронна пошта', SITE.email, false, ' contact-card--wide')}
      </div>
      <div class="card card--paper mt-3">
        <h2 class="h3" style="font-size:1.125rem">Графік роботи</h2>
        <dl class="branch-info__list">${SITE.hours.map((h) => `<div><dt>${icon('clock')} ${esc(h.d)}</dt><dd>${esc(h.t)}</dd></div>`).join('')}<div><dt>${icon('car')} Уроки водіння</dt><dd>початок з ${D.C.prices.lessonTimes[0]} до ${D.C.prices.lessonTimes.at(-1)}</dd></div></dl>
      </div>
      <div class="mt-4">
        <p class="eyebrow">Застосунок «Карат»</p>
        <p class="muted mt-2 mb-2">Запис до інструктора та розклад занять — у смартфоні.</p>
        <div class="app-badges"><a class="app-badge" href="${SITE.googlePlay}" target="_blank" rel="noopener">${icon('gplay')}<span><small>Завантажити з</small>Google Play</span></a><a class="app-badge" href="${SITE.appStore}" target="_blank" rel="noopener">${icon('apple')}<span><small>Завантажити з</small>App Store</span></a></div>
      </div>
    </div>
    <div class="card form-card">
      ${leadForm({ id: 'contacts', title: 'Передзвонимо й усе розповімо', text: 'Залиште ім’я та телефон — консультант відповість на запитання про курси, ціни та найближчі групи.', titleTag: 'h2', source: 'Сторінка контактів', button: 'Чекаю дзвінка' })}
    </div>
  </div>
</section>
<section class="section section--tight section--paper">
  <div class="container">
    ${sectionHead({ eyebrow: 'Адреси', title: 'Філії «Преміум»', lead: `Працюють щодня. Ще ${D.branches.length - premium.length} філій форматів «Стандарт» і «Онлайн» — у повному списку.`, side: `<a class="btn btn--dark" href="${u('filii/')}">Усі ${D.branches.length} філій ${icon('arrow', 'btn__arrow')}</a>` })}
    <div class="branches">${premium.map(branchCard).join('')}</div>
  </div>
</section>`;
  return {
    path: 'kontakty/', title: `Контакти автошколи «Карат», Київ — ${SITE.phone.label}`,
    description: `Телефон автошколи «Карат»: ${SITE.phone.label}, директор ${SITE.director.label}, email ${SITE.email}, Telegram. Графік: ${SITE.hoursShort}. Адреси філій у Києві.`,
    body, jsonld: [crumbsLd(cr)],
  };
}

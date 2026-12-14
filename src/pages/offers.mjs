import { u, esc, icon } from '../lib/core.mjs';
import { SITE, courseUrl } from '../lib/site.mjs';
import { pageHero, sectionHead, crumbsLd, ctaBand, leadBtn, learnerSign } from '../lib/ui.mjs';

export default function offers(D) {
  const C = D.C;
  const cr = [['Акції', 'aktsii/']];
  const giftIcons = ['car', 'moto', 'shield'];
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Акції та подарунки',
    title: 'Спеціальні пропозиції «Карату»',
    lead: 'Чинні акції автошколи та подарункові сертифікати на навчання водінню.',
  })}
<section class="section section--tight">
  <div class="container">
    <article class="offer">
      <div class="offer__body">
        <span class="tag-slant"><span>До ${esc(SITE.promo.until)} 2026 р.</span></span>
        <h2 class="h2 mt-3">Нам 27 років — вам 5 уроків водіння в подарунок</h2>
        <p class="lead mt-3">На честь дня народження автошколи «Карат» — 5 додаткових занять до базового практичного курсу категорії B.</p>
        <ul class="checklist checklist--1 mt-4">
          <li>${icon('check-circle')}<span>Акція діє на всіх філіях автошколи.</span></li>
          <li>${icon('check-circle')}<span>Дійсна лише при записі на повний курс навчання або повний практичний курс категорії B.</span></li>
          <li>${icon('check-circle')}<span>Повні умови — за телефоном <a href="tel:${SITE.phone.tel}"><b>${SITE.phone.label}</b></a>.</span></li>
        </ul>
        <div class="flex wrap gap-2 mt-4">${leadBtn('Записатися за акцією', 'Акція: 5 уроків у подарунок')} <a class="btn btn--ghost" href="${u(courseUrl('category-b'))}">Курс категорії B</a></div>
      </div>
      <div class="offer__visual" aria-hidden="true"><b>+5</b><span>уроків<br>водіння</span>${learnerSign('offer__sign')}</div>
    </article>
    <div class="notice mt-3">${icon('star')}<span>${esc(C.prices.discount)} <a href="${u(courseUrl('premium'))}"><u>Про формат «Преміум»</u></a></span></div>
  </div>
</section>
<section class="section section--paper" id="sertyfikaty">
  <div class="container">
    ${sectionHead({ eyebrow: 'Подарункові сертифікати', title: 'Подаруйте впевненість за кермом', lead: esc(C.giftIntro) })}
    <div class="grid grid-3">${C.gifts.map((g, i) => `<article class="card gift">
      <span class="course-card__icon">${icon(giftIcons[i] || 'gift')}</span>
      <h3 class="course-card__title mt-2">${esc(g.title)}</h3>
      <p class="course-card__text">${esc(g.text)}</p>
      ${g.items?.length ? `<ul class="gift__list">${g.items.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>` : ''}
      ${g.forWhom?.length ? `<p class="small muted"><b>Кому:</b> ${g.forWhom.map(esc).join('; ')}.</p>` : ''}
      <div class="gift__foot"><span class="small muted">Діє до ${esc(g.until)}</span><button class="btn btn--dark btn--sm" type="button" data-lead="Подарунковий сертифікат: ${esc(g.title)}">Замовити</button></div>
    </article>`).join('')}</div>
    <p class="small muted mt-3">Придбати сертифікат можна в будь-якій філії. Остаточна вартість обговорюється під час укладання договору. Телефон: <a href="tel:${SITE.director.tel}">${SITE.director.label}</a> або <a href="tel:${SITE.phone.tel}">${SITE.phone.label}</a>.</p>
  </div>
</section>
${ctaBand({ id: 'offers-cta', source: 'Сторінка акцій', title: 'Встигніть скористатися акцією', text: 'Залиште заявку — консультант пояснить умови акції, підбере філію та найближчу групу.' })}`;
  return {
    path: 'aktsii/', title: 'Акції автошколи «Карат» — 5 уроків водіння в подарунок, сертифікати',
    description: `${SITE.promo.text} Подарункові сертифікати на навчання в автошколі та мотошколі «Карат».`,
    body, jsonld: [crumbsLd(cr)],
  };
}

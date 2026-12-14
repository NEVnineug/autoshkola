import { u, icon } from '../lib/core.mjs';
import { SITE } from '../lib/site.mjs';
import { pageHero, crumbsLd, ctaBand, leadBtn, reviewCard } from '../lib/ui.mjs';

export default function reviews(D) {
  const cr = [['Відгуки', 'vidguky/']];
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Відгуки учнів',
    title: 'Що кажуть ті, хто вже за кермом',
    lead: 'Відгуки випускників про викладачів теорії, інструкторів, графік і складання іспиту — без редагування.',
    ctas: `${leadBtn('Записатися на навчання', 'Відгуки: запис')} <a class="btn btn--ghost" href="${u('avtopark/#instruktory')}">${icon('users')} Наші інструктори</a>`,
  })}
<section class="section section--tight">
  <div class="container">
    <div class="reviews-masonry">${D.reviews.map((r) => reviewCard(r, { clamp: false })).join('')}</div>
  </div>
</section>
${ctaBand({ id: 'reviews-cta', source: 'Сторінка відгуків', title: 'Станьте наступним випускником «Карату»', text: `Понад 29 400 водіїв уже навчилися з нами. Залиште заявку — підберемо філію, формат і графік. Або телефонуйте: ${SITE.phone.label}.` })}`;
  return {
    path: 'vidguky/', title: 'Відгуки про автошколу «Карат» — випускники про навчання та інструкторів',
    description: 'Реальні відгуки учнів автошколи «Карат» у Києві: про теорію, інструкторів, практику водіння та складання іспиту в сервісному центрі МВС.',
    body, jsonld: [crumbsLd(cr)],
  };
}

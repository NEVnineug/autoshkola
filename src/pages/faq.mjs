import { u, esc, icon } from '../lib/core.mjs';
import { SITE } from '../lib/site.mjs';
import { pageHero, crumbsLd, faqList, faqLd, ctaBand, callBtn } from '../lib/ui.mjs';

// The old FAQ page mixes current answers with ones from the ДАІ/МРЕВ era
// (abolished in 2015) and prices from 10+ years ago. Answers are taken from
// the original; outdated institution names are updated, and answers whose
// facts are obsolete (old prices, old phones, state fee) are left out.
const FIX = (t = '') => t
  .replace(/в МРЕВ ДАІ/g, 'у сервісному центрі МВС')
  .replace(/МРЕВ ДАІ/g, 'сервісного центру МВС')
  .replace(/іспит(и?) в ДАІ/g, 'іспит$1 у сервісному центрі МВС')
  .replace(/в ДАІ/g, 'у сервісному центрі МВС')
  .replace(/вимог ДАІ/g, 'встановлених вимог')
  .replace(/Майст(е|р)/g, 'майст$1')
  .replace(/(?<!\p{L})Вас(?!\p{L})/gu, 'вас').replace(/(?<!\p{L})Ви(?!\p{L})/gu, 'ви').replace(/(?<!\p{L})Вам(?!\p{L})/gu, 'вам').replace(/(?<!\p{L})Ваш/gu, 'ваш')
  .replace(/(?<=\s)Автошкол/g, 'автошкол');

const OVERRIDE = {
  13: { q: 'Скільки коштує навчання?', short: 'Вартість складається з курсу теорії (від 3 500 до 7 000 грн залежно від формату) та уроків водіння — 1 100 грн за 60 хвилин для учнів, які пройшли теорію в «Караті». Базовий курс практики за вимогами МВС — 40 занять. Пальне та подача авто на іспит уже входять у вартість.', long: [] },
  20: { q: 'Я не маю київської реєстрації. Чи можу я навчатися у вас?', short: 'Так. Слухач без київської реєстрації проходить навчання в автошколі й до дня внутрішніх іспитів отримує:', long: [{ ul: ['свідоцтво про закінчення автошколи;', 'відкріпний талон;', 'екзаменаційну картку;', 'медичну довідку.'] }, { p: 'З цими документами можна скласти іспити в сервісному центрі МВС за місцем реєстрації.' }] },
  21: { q: 'На яких автомобілях складають іспит у сервісному центрі МВС?' },
  23: { q: 'В деяких автошколах спочатку місяць вивчають теорію, а водіння починають за 2 тижні до іспиту. А у вас?' },
  24: { q: 'Що робити, якщо не встигаю підготуватися до іспиту разом із групою?' },
  19: { short: 'Навчатися можна з 16 років. Записатися в автошколу на категорію B можна, якщо вам через 3 місяці виповниться 18. Щойно виповниться 18 років — складаєте іспит у сервісному центрі МВС і отримуєте посвідчення водія.' },
  26: { q: 'Яке посвідчення водія видають після іспиту?' },
  10: { q: 'Що взяти з собою, щоб записатися?', short: 'Паспорт (і копії сторінок з даними та реєстрацією) та ідентифікаційний код. Медичну довідку форми 083/о можна донести пізніше — до початку занять з водіння.' },
};

const GROUPS = [
  { id: 'zapys', title: 'Запис і документи', icon: 'doc', items: [5, 10, 6, 19, 20, 14] },
  { id: 'navchannia', title: 'Навчання', icon: 'cap', items: [0, 1, 2, 23, 28, 30, 31, 27, 24] },
  { id: 'instruktory', title: 'Інструктори та авто', icon: 'car', items: [4, 29, 3] },
  { id: 'oplata', title: 'Вартість і оплата', icon: 'wallet', items: [13, 8, 9] },
  { id: 'ispyt', title: 'Іспит і посвідчення', icon: 'award', items: [21, 15, 26] },
];

export default function faq(D) {
  const item = (i) => {
    const f = D.K.faq[i]; const o = OVERRIDE[i] || {};
    return {
      q: FIX(o.q || f.q).trim(),
      short: FIX(o.short ?? f.short).trim(),
      long: (o.long ?? f.long ?? []).map((b) => (b.ul ? { ul: b.ul.map(FIX) } : { p: FIX(b.p) })),
    };
  };
  const groups = GROUPS.map((g) => ({ ...g, list: g.items.map(item) }));
  const all = groups.flatMap((g) => g.list);
  const cr = [['Часті питання', 'pytannia/']];

  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Часті питання',
    title: 'Відповіді на питання майбутніх водіїв',
    lead: 'Про запис і документи, тривалість навчання, інструкторів, оплату та іспит у сервісному центрі МВС.',
    meta: groups.map((g) => `<a class="chip chip--lg" href="#${g.id}">${icon(g.icon)} ${esc(g.title)}</a>`).join(''),
  })}
<section class="section section--tight">
  <div class="container faq-page">
    <aside class="faq-page__aside">
      <div class="card card--paper">
        <h2 class="h3" style="font-size:1.25rem">Не знайшли відповіді?</h2>
        <p class="muted mt-2">Консультанти на зв’язку ${SITE.hoursShort}.</p>
        <div class="grid mt-3" style="gap:8px">${callBtn('btn--dark btn--block')}<a class="btn btn--tg btn--block" href="${SITE.telegram}" target="_blank" rel="noopener">${icon('telegram')} Написати в Telegram</a><button class="btn btn--ghost btn--block" type="button" data-lead="FAQ: питання консультанту">Замовити дзвінок</button></div>
      </div>
    </aside>
    <div>${groups.map((g) => `<div class="faq-group" id="${g.id}"><h2 class="h3 mb-2">${esc(g.title)}</h2>${faqList(g.list)}</div>`).join('')}</div>
  </div>
</section>
${ctaBand({ id: 'faq-cta', source: 'Сторінка FAQ', title: 'Залишились питання? Передзвонимо', text: 'Залиште номер — консультант відповість на ваші запитання та допоможе обрати курс і філію.' })}`;

  return {
    path: 'pytannia/', title: 'Часті питання про навчання в автошколі «Карат» — документи, ціни, іспит',
    description: 'Відповіді на часті питання: які документи потрібні для запису в автошколу, з якого віку можна навчатися, скільки триває навчання, як проходить іспит у сервісному центрі МВС.',
    body, jsonld: [crumbsLd(cr), faqLd(all)],
  };
}

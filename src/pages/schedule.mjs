import { u, esc, icon } from '../lib/core.mjs';
import { SITE } from '../lib/site.mjs';
import { pageHero, sectionHead, crumbsLd, ctaBand, leadBtn, callBtn, groupsList } from '../lib/ui.mjs';

export default function schedule(D) {
  const P = D.C.prices;
  const cr = [['Розклад груп', 'rozklad/']];
  const g = D.groups;
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Розклад груп',
    title: 'Найближчі старти груп теорії',
    lead: 'Набір триває постійно. Оберіть філію та дату старту — або залиште заявку, і консультант підбере групу під ваш графік.',
    meta: `<span class="chip chip--lg">${icon('users')} Міні-групи 2–7 осіб</span><span class="chip chip--lg">${icon('calendar')} Ранок, день, вечір, вихідні</span>`,
    ctas: `${leadBtn('Підібрати групу', 'Розклад: підбір групи')} ${callBtn()}`,
  })}
<section class="section section--tight">
  <div class="container">
    ${g.length ? groupsList(g, { filter: true }) : `<div class="notice notice--neutral">${icon('info')}<span>Розклад нових груп формується. Залиште заявку або зателефонуйте — ми повідомимо дату найближчого старту.</span></div>`}
    <div class="notice notice--neutral mt-4">${icon('info')}<span>Не знайшли зручну дату? У форматі <a href="${u('kursy/premium/')}"><b>«Преміум»</b></a> теорію можна відвідувати у вільному графіку, а в форматі <a href="${u('kursy/online/')}"><b>«Онлайн»</b></a> — слухати живі лекції з дому вранці, вдень, увечері чи у вихідні.</span></div>
  </div>
</section>
<section class="section section--tight section--paper">
  <div class="container split split--top">
    <div>
      <p class="eyebrow">Практика</p>
      <h2 class="h2 mt-2">Уроки водіння — у зручний для вас час</h2>
      <p class="lead mt-3">${esc(D.B.branchPageCommon.other.lessonSlotsText)}. ${esc(P.lessonTimesNote)}</p>
      <p class="mt-4"><a class="link-arrow" href="${u('tsiny/#praktyka')}">Вартість уроків ${icon('arrow')}</a></p>
    </div>
    <div class="card">
      <h3 class="h3">Початок уроків водіння</h3>
      <div class="slots mt-3">${P.lessonTimes.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      <p class="small muted mt-3">Тривалість заняття — 60 хвилин. Інструктора та автомобіль (механіка чи автомат) ви обираєте самі.</p>
    </div>
  </div>
</section>
${ctaBand({ id: 'schedule-cta', source: 'Розклад груп', title: 'Забронюйте місце в групі', text: 'Місця в міні-групах обмежені. Залиште номер — консультант підтвердить дату старту й допоможе з документами.' })}`;

  return {
    path: 'rozklad/', title: 'Розклад груп автошколи «Карат» — найближчі старти в Києві',
    description: `Найближчі старти груп теорії автошколи «Карат» у Києві: ${g.length} груп у філіях «Преміум». Ранкові, денні, вечірні групи та групи вихідного дня. ${SITE.phone.label}.`,
    body, jsonld: [crumbsLd(cr)],
  };
}

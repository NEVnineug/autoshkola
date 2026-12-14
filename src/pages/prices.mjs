import { u, esc, icon } from '../lib/core.mjs';
import { SITE, GROUPS, courseUrl } from '../lib/site.mjs';
import { pageHero, sectionHead, crumbsLd, ctaBand, leadBtn, callBtn, faqList, faqLd } from '../lib/ui.mjs';

const THEORY_SLUG = { 'Стандарт': 'standard', 'Преміум-лайт + Онлайн': 'premium-light', 'Преміум-формат + Онлайн': 'premium', 'Онлайн-підготовка': 'online' };

export default function prices(D) {
  const P = D.C.prices;
  const theoryRows = [...P.theory].sort((a, b) => parseInt(a.price.replace(/\D/g, ''), 10) - parseInt(b.price.replace(/\D/g, ''), 10));
  const otherCourses = D.courses.filter((c) => !['premium', 'premium-light', 'standard', 'online'].includes(c.slug));
  const priceFaq = [
    { q: 'Чи потрібно платити всю суму відразу?', short: 'Ні. Оплата поетапна: перша частина — під час вступу, друга — не пізніше ніж через місяць від початку курсів. За уроки водіння ви платите по факту, в кінці кожного заняття, без передоплати.' },
    { q: 'Чи можна оплатити навчання карткою?', short: 'Так. У філіях можна розрахуватися карткою будь-якого українського банку, а дистанційно — через сервіс LiqPay без комісії.', long: [{ p: 'Інструкція з онлайн-оплати — на сторінці «Оплата онлайн».' }] },
    { q: 'Чи зростає ціна уроку водіння, якщо взяти більше занять?', short: 'Ні. Ціна заняття не змінюється від їх кількості: 1 100 грн за 60 хвилин для учнів, які пройшли теорію в «Караті».' },
    { q: 'Скільки коштує іспит у сервісному центрі МВС?', short: `Вартість іспиту — ${P.exam.fee}. Її оплачують у день іспиту в касі банку, що розташована в одній будівлі з сервісним центром.` },
    { q: 'Чи можна навчатися в розстрочку?', short: 'Так, навчання водінню доступне в розстрочку. Умови уточнюйте в консультанта під час запису.' },
  ];
  const cr = [['Ціни', 'tsiny/']];

  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Ціни на навчання',
    title: 'Скільки коштує отримати права в «Караті»',
    lead: 'Вартість складається з двох частин: курсу теорії та уроків практичного водіння. Пальне, подача авто на іспит і оформлення документів уже входять у ціну — без доплат.',
    meta: `<span class="chip chip--lg">${icon('calendar')} Ціни актуальні з 01.07.2026</span><span class="chip chip--lg">${icon('wallet')} Поетапна оплата</span><span class="chip chip--lg">${icon('card')} Картка або LiqPay</span>`,
    ctas: `${leadBtn('Розрахувати вартість', 'Ціни: розрахунок вартості')} ${callBtn()}`,
  })}

<section class="section section--tight" id="teoriia">
  <div class="container">
    ${sectionHead({ eyebrow: 'Крок 1', title: 'Курс теорії', lead: 'Чотири формати — однакова програма 63 години, різниця у графіку, розмірі групи та онлайн-доступі.' })}
    <table class="ptable ptable--stack">
      <thead><tr><th scope="col">Формат</th><th scope="col">Вартість</th><th scope="col">Графік</th></tr></thead>
      <tbody>${theoryRows.map((r) => `<tr><td><a class="ptable__link" href="${u(courseUrl(THEORY_SLUG[r.name] || 'category-b'))}"><b>${esc(r.name)}</b> ${icon('arrow-ur')}</a></td><td class="price">${esc(r.price)}</td><td class="muted">${esc(r.schedule)}</td></tr>`).join('')}</tbody>
    </table>
    <p class="small muted mt-2">Теоретичний курс «Преміум» без практики в «Караті» — 8 500 грн. Онлайн-підготовка за 3 500 грн — за умови проходження базового курсу теорії та практики.</p>
    <a class="notice mt-3" href="${u('aktsii/')}">${icon('gift')}<span>${esc(P.discount)}</span></a>
  </div>
</section>

<section class="section section--tight section--paper" id="praktyka">
  <div class="container">
    ${sectionHead({ eyebrow: 'Крок 2', title: 'Уроки практичного водіння', lead: 'Ви самі обираєте час, інструктора та автомобіль — з механічною або автоматичною коробкою. Оплата — по факту, в кінці кожного заняття.' })}
    <table class="ptable ptable--stack">
      <thead><tr><th scope="col">Послуга</th><th scope="col">Вартість</th><th scope="col">Умови</th></tr></thead>
      <tbody>${P.practice.map((r) => `<tr><td><b>${esc(r.name)}</b></td><td class="price">${esc(r.price)}</td><td class="muted">${esc((r.note || '—').replace(/\s*\(ціна зі сторінок курсів\)/, ''))}</td></tr>`).join('')}</tbody>
    </table>
    <div class="grid grid-2 mt-5">
      <div class="card">
        <h3 class="h3">Час уроків водіння</h3>
        <div class="flex wrap gap-1 mt-3">${P.lessonTimes.map((t) => `<span class="chip chip--lg">${icon('clock')} ${esc(t)}</span>`).join('')}</div>
        <p class="muted mt-3">${esc(P.lessonTimesNote)}</p>
      </div>
      <div class="card">
        <h3 class="h3">Що входить у вартість</h3>
        <ul class="checklist checklist--1 mt-3">${P.programIncludes.map((i) => `<li>${icon('check-circle')}<span>${esc(i)}</span></li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight" id="etapy">
  <div class="container">
    ${sectionHead({ eyebrow: 'Як іде практика', title: '40 занять — від першого повороту ключа до впевненості', lead: 'Мінімальний курс практики за вимогою МВС — 40 занять по 60 хвилин. Ось як змінюється роль інструктора.' })}
    <ol class="stages">${P.stages.map((s, i) => `<li class="stage"><span class="stage__n">${String(i + 1).padStart(2, '0')}</span><b class="stage__range">${esc(s.range)}</b><p>${esc(s.text)}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="section section--tight section--paper" id="oplata">
  <div class="container split split--top">
    <div>
      <p class="eyebrow">Умови оплати</p>
      <h2 class="h2 mt-2">Платите поетапно — без передоплати за практику</h2>
      <ul class="checklist checklist--1 mt-4">${P.paymentTerms.map((t) => `<li>${icon('check-circle')}<span>${esc(t)}</span></li>`).join('')}</ul>
      <p class="mt-4"><a class="link-arrow" href="${u('oplata/')}">Як оплатити онлайн через LiqPay ${icon('arrow')}</a></p>
    </div>
    <div class="card">
      <p class="eyebrow">Іспит у ТСЦ МВС</p>
      <div class="price-card__price mt-2">${esc(P.exam.fee)}</div>
      <p class="price-card__unit">держмито, сплачується в день іспиту</p>
      <p class="muted mt-3">${esc(P.exam.text)}</p>
      <h3 class="h3 mt-4" style="font-size:1.125rem">Пакет документів для іспиту</h3>
      <ul class="checklist checklist--1 mt-2">${P.documentsPackage.map((t) => `<li>${icon('doc')}<span>${esc(t)}</span></li>`).join('')}</ul>
      <p class="small muted mt-2">${esc(P.documentsPackageNote)}</p>
    </div>
  </div>
</section>

<section class="section section--tight" id="inshi">
  <div class="container">
    ${sectionHead({ eyebrow: 'Усі програми', title: 'Ціни на інші курси', side: `<a class="link-arrow" href="${u('kursy/')}">Каталог курсів ${icon('arrow')}</a>` })}
    ${GROUPS.map((g) => {
      const list = otherCourses.filter((c) => c.group === g.id);
      return list.length ? `<h3 class="h3 mt-4 mb-2">${esc(g.title)}</h3><div class="rows">${list.map((c) => `<a class="row-link" href="${u(courseUrl(c.slug))}"><div><div class="row-link__title">${esc(c.title)}</div><p class="row-link__text">${esc(c.tagline)}</p></div><div class="row-link__price">${c.price ? esc(c.price) : 'За запитом'}</div><span class="course-card__go">${icon('arrow-ur')}</span></a>`).join('')}</div>` : '';
    }).join('')}
  </div>
</section>

<section class="section section--tight section--paper" id="pytannia">
  <div class="container split split--top">
    <div>
      <p class="eyebrow">Питання про оплату</p>
      <h2 class="h2 mt-2">Коротко про гроші</h2>
      <p class="lead mt-3">Не знайшли відповіді? Консультант розрахує вартість саме для вашого випадку.</p>
      <div class="flex wrap gap-2 mt-4">${callBtn('btn--dark')}</div>
    </div>
    ${faqList(priceFaq)}
  </div>
</section>

${ctaBand({ id: 'prices-cta', source: 'Сторінка цін', title: 'Розрахуємо вартість під ваш графік', text: 'Залиште номер — консультант пояснить, з чого складається ціна, підбере формат теорії, філію та найближчу групу.' })}`;

  return [{
    path: 'tsiny/',
    title: 'Ціни на навчання в автошколі «Карат», Київ — теорія від 3 500 грн, урок 1 100 грн',
    description: 'Вартість навчання в автошколі «Карат»: теорія від 3 500 до 7 000 грн, урок водіння 1 100 грн/60 хв, 40 занять — 44 000 грн. Поетапна оплата, розстрочка, без доплат за пальне.',
    body,
    jsonld: [crumbsLd(cr), faqLd(priceFaq)],
  }];
}

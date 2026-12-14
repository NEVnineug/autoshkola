import { u, esc, icon } from '../lib/core.mjs';
import { SITE } from '../lib/site.mjs';
import { pageHero, crumbsLd, sectionHead, callBtn, learnerSign } from '../lib/ui.mjs';

function payment(D) {
  const P = D.C.payment;
  const cr = [['Оплата онлайн', 'oplata/']];
  const body = `${pageHero({
    crumbs: cr,
    eyebrow: 'Оплата онлайн',
    title: 'Оплата навчання карткою через LiqPay',
    lead: 'Оплатити послуги автошколи можна, не виходячи з дому чи офісу, — карткою VISA або MasterCard будь-якого банку України.',
    meta: `<span class="chip chip--lg">${icon('card')} VISA / MasterCard</span><span class="chip chip--lg">${icon('wallet')} Комісія — ${esc(P.commission)}</span><span class="chip chip--lg">${icon('shield')} 3-D Secure, OTP</span>`,
  })}
<section class="section section--tight">
  <div class="container split split--top">
    <div>
      <h2 class="h3">Як оплатити — 6 кроків</h2>
      <ol class="pay-steps mt-3">${P.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      <div class="notice mt-4">${icon('info')}<span>У коментарі до платежу обов’язково вкажіть повне ПІБ, номер договору в автошколі та за які послуги оплата. Номер договору можна уточнити в консультанта.</span></div>
    </div>
    <div class="grid" style="gap:16px">
      <div class="card card--paper">
        <h2 class="h3" style="font-size:1.125rem">Що знадобиться</h2>
        <ul class="checklist checklist--1 mt-2">${P.requirements.map((r) => `<li>${icon('check-circle')}<span>${esc(r)}</span></li>`).join('')}</ul>
      </div>
      <div class="card">
        <h2 class="h3" style="font-size:1.125rem">Безпека платежу</h2>
        <p class="muted mt-2">Платежі захищені технологією OTP (одноразовий пароль у SMS), Verified by Visa та MasterCard SecureCode.</p>
        <div class="flex wrap gap-2 mt-3">${callBtn('btn--dark')}<a class="btn btn--ghost" href="${u('tsiny/')}">Ціни на навчання</a></div>
      </div>
    </div>
  </div>
</section>`;
  return {
    path: 'oplata/', title: 'Оплата навчання онлайн через LiqPay — автошкола «Карат»',
    description: 'Як оплатити навчання в автошколі «Карат» карткою VISA або MasterCard через LiqPay без комісії: покрокова інструкція.',
    body, jsonld: [crumbsLd(cr)],
  };
}

function notFound() {
  const body = `<section class="section nf">
  <div class="container nf__in">
    ${learnerSign('nf__sign')}
    <p class="eyebrow mt-4">Помилка 404</p>
    <h1 class="h1 mt-2">Схоже, ви звернули не туди</h1>
    <p class="lead mt-3">Такої сторінки немає або її перенесли. Спробуйте почати з головної чи оберіть потрібний розділ.</p>
    <div class="flex wrap gap-2 mt-4" style="justify-content:center">
      <a class="btn btn--primary" href="${u('')}">На головну ${icon('arrow', 'btn__arrow')}</a>
      <a class="btn btn--ghost" href="${u('kursy/')}">Курси</a>
      <a class="btn btn--ghost" href="${u('tsiny/')}">Ціни</a>
      <a class="btn btn--ghost" href="${u('filii/')}">Філії</a>
      <a class="btn btn--ghost" href="tel:${SITE.phone.tel}">${icon('phone')} ${SITE.phone.label}</a>
    </div>
  </div>
</section>`;
  return { path: '404.html', file: '404.html', title: 'Сторінку не знайдено — автошкола «Карат»', description: 'Сторінку не знайдено.', body, noindex: true, absolute: true };
}

export default function (D) {
  return [payment(D), notFound()];
}

import { u, asset, esc, icon } from '../lib/core.mjs';
import { SITE, GROUPS, courseUrl } from '../lib/site.mjs';
import { leadForm } from '../lib/layout.mjs';
import {
  sectionHead, leadBtn, callBtn, courseCard, rowLink, formats, priceCards, stepsRoad, reviewsSlider,
  groupsList, branchCard, faqList, faqLd, ctaBand, postCard, fleetGallery, learnerSign,
} from '../lib/ui.mjs';

export const FORMATS = (bySlug) => [
  { slug: 'online', name: 'Онлайн', price: 'від 3 500 грн', items: ['Живі лекції з викладачем онлайн', 'Доступ до навчального порталу', 'Курс теорії — 63 години', 'Ранок, день, вечір, вихідні'] },
  { slug: 'standard', name: 'Стандарт', price: '5 000 грн', items: ['Теорія з викладачем у класі', 'Ранкові, денні, вечірні групи', '3 рази на тиждень', 'Групи вихідного дня'] },
  { slug: 'premium-light', name: 'Преміум Лайт', price: '6 000 грн', items: ['Клас + онлайн-доступ', 'Ранок з 10:00, день з 14:00, вечір з 18:30', '2–3 рази на тиждень', 'Група вихідного дня'], badge: 'Оптимальний' },
  { slug: 'premium', name: 'Преміум', price: '7 000 грн', items: ['Вільний графік відвідування', 'Міні-групи 2–7 осіб', 'Клас + онлайн-доступ', 'Будні 10–21, вихідні 9–18'], hl: true, badge: 'Максимум гнучкості' },
];

export function quiz(D) {
  // Recommendation table for the course picker (all values from the course pages).
  const pick = (s) => { const c = D.bySlug[s]; return { t: c.title, p: c.price || '', u: u(courseUrl(c.slug)) }; };
  const data = {
    b: { online: ['online', 'category-b'], class: ['standard', 'premium-light', 'category-b'], free: ['premium', 'premium-light'], any: ['category-b', 'premium-light', 'online'] },
    ab: ['auto-moto', 'category-a'], a: ['category-a', 'auto-moto'], a1: ['moped-a1'],
    skills: { recall: ['recall', 'individual'], extra: ['extra-lessons', 'individual'], safe: ['winter', 'extreme'], sport: ['sport', 'extreme'] },
    gear: { mech: 'mechanic', auto: 'automatic' },
  };
  const all = {};
  D.courses.forEach((c) => { all[c.slug] = pick(c.slug); });
  const opt = (q, v, label, sub, ic) => `<button class="quiz__opt" type="button" aria-pressed="false" data-q="${q}" data-v="${v}"><span class="ico">${icon(ic)}</span><span>${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ''}</span></button>`;
  return `<section class="section" id="pidbir">
  <div class="container quiz">
    <div class="quiz__aside">
      <p class="eyebrow">Підбір курсу</p>
      <h2 class="h2 mt-2">Не знаєте, з чого почати? Підберемо курс за 30 секунд</h2>
      <p class="lead mt-3">Три короткі питання — і ви побачите відповідні курси з цінами. Консультант уточнить деталі, філію та графік.</p>
      <ul>
        <li>${icon('check-circle')}<span>21 програма: від першого уроку до спортивного водіння</span></li>
        <li>${icon('check-circle')}<span>Теорія онлайн або в класі — як вам зручніше</span></li>
        <li>${icon('check-circle')}<span>Механіка чи автомат — обираєте самі</span></li>
      </ul>
    </div>
    <div class="quiz__box" data-quiz>
      <div class="quiz__progress" aria-hidden="true"><i class="is-done"></i><i></i><i></i><i></i></div>
      <div class="quiz__step" data-step="1">
        <p class="quiz__hint">Крок 1 з 3</p>
        <h3 class="quiz__q">Що плануєте?</h3>
        <div class="quiz__opts">
          ${opt('cat', 'b', 'Права категорії B', 'Легковий автомобіль', 'car')}
          ${opt('cat', 'a', 'Категорія A', 'Мотоцикл', 'moto')}
          ${opt('cat', 'a1', 'Категорія A1', 'Мопед, скутер', 'moto')}
          ${opt('cat', 'ab', 'A + B одночасно', 'Авто й мотоцикл', 'zap')}
          ${opt('cat', 'skills', 'Вже маю права', 'Хочу впевненості за кермом', 'wheel')}
          ${opt('cat', 'pro', 'Професійне навчання', 'Інструктор, компанія, перепідготовка', 'briefcase')}
        </div>
      </div>
      <div class="quiz__step" data-step="2" hidden>
        <p class="quiz__hint">Крок 2 з 3</p>
        <div data-branch="b">
          <h3 class="quiz__q">Як зручніше вивчати теорію?</h3>
          <div class="quiz__opts">
            ${opt('theory', 'online', 'Онлайн', 'Живі лекції з дому', 'monitor')}
            ${opt('theory', 'class', 'У класі з викладачем', 'Групи за розкладом', 'users')}
            ${opt('theory', 'free', 'Вільний графік', 'Приходжу, коли зручно', 'clock')}
            ${opt('theory', 'any', 'Ще не знаю', 'Допоможіть обрати', 'info')}
          </div>
        </div>
        <div data-branch="skills" hidden>
          <h3 class="quiz__q">Що хочете покращити?</h3>
          <div class="quiz__opts">
            ${opt('goal', 'recall', 'Відновити навички', 'Після перерви у водінні', 'refresh')}
            ${opt('goal', 'extra', 'Більше практики', 'Місто, паркування, маршрути', 'route')}
            ${opt('goal', 'safe', 'Безпека на дорозі', 'Зимове, контраварійне водіння', 'shield')}
            ${opt('goal', 'sport', 'Спортивне водіння', 'Техніка швидкісного водіння', 'flag')}
          </div>
        </div>
        <div data-branch="moto" hidden>
          <h3 class="quiz__q">Чи є у вас досвід керування?</h3>
          <div class="quiz__opts">
            ${opt('exp', 'none', 'Немає досвіду', 'Почну з нуля', 'steps')}
            ${opt('exp', 'some', 'Трохи їздив(-ла)', 'Хочу оформити права', 'moto')}
          </div>
        </div>
      </div>
      <div class="quiz__step" data-step="3" hidden>
        <p class="quiz__hint">Крок 3 з 3</p>
        <h3 class="quiz__q">Яка коробка передач?</h3>
        <div class="quiz__opts">
          ${opt('gear', 'mech', 'Механіка', 'Права без обмежень', 'gear')}
          ${opt('gear', 'auto', 'Автомат', 'Простіше в місті', 'auto')}
          ${opt('gear', 'any', 'Ще не вирішив(-ла)', 'Порадимо на консультації', 'info')}
        </div>
      </div>
      <div class="quiz__step" data-step="4" hidden>
        <p class="quiz__hint">Готово — ось що вам підходить</p>
        <div class="quiz__result" data-quiz-result></div>
        ${leadForm({ id: 'quiz', source: 'Підбір курсу (квіз)', button: 'Отримати консультацію' })}
      </div>
      <div class="quiz__nav"><button class="quiz__back" type="button" data-quiz-back hidden>${icon('arrow-left')} Назад</button><span></span></div>
      <script type="application/json" data-quiz-data>${JSON.stringify({ map: data, courses: all }).replace(/</g, '\\u003c')}</script>
    </div>
  </div>
</section>`;
}

export default function home(D) {
  const { bySlug, courses, K } = D;
  const steps = K.homeFacts.steps.map((s) => ({ ...s, title: s.title.replace('Найцікаіше', 'Найцікавіше') }));
  const homeFaq = K.faq.filter((f) => f.source === 'home');
  const featuredReviews = [...K.reviews.filter((r) => r.source === 'home'), ...D.reviews.filter((r) => r.source !== 'home')]
    .filter((r, i, a) => a.findIndex((x) => x.text === r.text) === i).slice(0, 10);

  const chooserPanels = GROUPS.map((g, i) => {
    const list = courses.filter((c) => c.group === g.id);
    let inner;
    if (g.id === 'b') {
      inner = `${formats(FORMATS(bySlug))}
        <p class="small muted mt-3">Ціна — за теоретичний курс за умови проходження практики в «Караті». Практика: 1 100 грн / 60 хв, базовий курс — 40 занять (вимога МВС).</p>
        <div class="rows mt-4">${list.filter((c) => !c.featured).map(rowLink).join('')}</div>`;
    } else {
      inner = `<div class="grid grid-2">${list.map(courseCard).join('')}</div>`;
    }
    return `<div class="chooser__panel" role="tabpanel" id="panel-${g.id}" aria-labelledby="tab-${g.id}"${i ? ' hidden' : ''}>${inner}</div>`;
  }).join('');

  const body = `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__text">
      <div class="hero__eyebrow"><span class="tag-slant"><span>З ${SITE.since} року</span></span><span class="chip">${icon('pin')} 25 філій у Києві</span></div>
      <h1><span class="hero__h1" style="display:block">Автошкола «Карат» — курси водіння в Києві</span>
        <span class="hero__title" style="display:block">До нас ідуть за <em>знаннями</em>, а&nbsp;не&nbsp;за&nbsp;правами</span></h1>
      <p class="hero__sub">Категорії B, A та A1. Теорія онлайн або в класі, практика на автодромі й у місті, іспит у сервісному центрі МВС — на авто, на якому ви навчалися.</p>
      <div class="hero__ctas">
        ${leadBtn('Записатися на навчання', 'Головна: перший екран', 'btn--primary btn--lg')}
        <a class="btn btn--ghost btn--lg" href="#pidbir">Підібрати курс</a>
      </div>
      <ul class="hero__trust">
        <li>${icon('check-circle')}Без доплат і прихованих платежів</li>
        <li>${icon('check-circle')}Поетапна оплата</li>
        <li>${icon('check-circle')}Механіка й автомат</li>
      </ul>
    </div>
    <div class="hero__visual">
      <div class="hero__photo"><img src="${asset('img/student-driving.webp')}" alt="Учениця автошколи за кермом навчального автомобіля" width="800" height="533" fetchpriority="high"></div>
      ${learnerSign('hero__sign')}
      <div class="hero__card">
        ${leadForm({ id: 'hero', title: 'Запишіться на перше заняття', text: 'Підберемо інструктора і зручний графік за кілька хвилин дзвінка.', source: 'Головна: форма на першому екрані', button: 'Чекаю дзвінка' })}
      </div>
    </div>
  </div>
  <div class="container">
    <div class="stats"><div class="stats__grid">${SITE.stats.map((s) => `<div class="stat"><div class="stat__n">${esc(s.n)}${s.s ? `<small>${esc(s.s)}</small>` : ''}</div><p class="stat__l">${esc(s.l)}</p></div>`).join('')}</div></div>
  </div>
</section>

<section class="section" id="kursy">
  <div class="container">
    ${sectionHead({ eyebrow: 'Курси і послуги', title: 'Оберіть свій шлях за кермо', lead: 'Від першого уроку до контраварійної підготовки: 21 програма для новачків і водіїв з досвідом.', side: `<a class="link-arrow" href="${u('kursy/')}">Усі курси ${icon('arrow')}</a>` })}
    <div class="chooser" data-tabs>
      <div class="chooser__tabs" role="tablist" aria-label="Напрями навчання">${GROUPS.map((g, i) => `<button class="chooser__tab" role="tab" id="tab-${g.id}" aria-controls="panel-${g.id}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span>${esc(g.title)}<small>${esc(g.sub)}</small></span></button>`).join('')}</div>
      <div>${chooserPanels}</div>
    </div>
  </div>
</section>

<section class="section section--paper" id="tsiny">
  <div class="container">
    ${sectionHead({ eyebrow: 'Тарифи', title: 'Прозорі ціни без доплат', lead: 'Оплата поетапна: перший внесок — за теорію, за практику — по факту кожного заняття. Ціна заняття не змінюється від їх кількості.', side: `<a class="link-arrow" href="${u('tsiny/')}">Усі ціни ${icon('arrow')}</a>` })}
    ${priceCards([
      { name: 'Теорія', price: 'від 3 500 <small>грн</small>', unit: 'онлайн; у класі — 5 000–7 000 грн', items: ['Курс теорії 63 години', 'Живі лекції з викладачем', 'Доступ до навчального порталу автошколи', 'Навчання від 2 тижнів'], note: 'Лекції: ранок, вечір, вихідні', ctx: 'Тариф: теорія', cta: 'Записатися на теорію' },
      { name: 'Практика водіння', price: '1 100 <small>грн / 60 хв</small>', unit: 'для учнів «Карату» після курсу теорії', items: ['40 занять — базовий курс (вимога МВС), до 60 — максимальний', 'Бензин і паливно-мастильні матеріали включено', 'Подача автомобіля на іспит', 'Оплата по факту проведеного заняття'], note: 'Щоденно з 8:00 до 19:00', ctx: 'Тариф: практика', hl: true, badge: '5 уроків у подарунок*', cta: 'Записатися на практику' },
      { name: 'Мотошкола', price: 'від 11 000 <small>грн</small>', unit: 'A1 — мопед; A — мотоцикл від 28 500 грн', items: ['Навчання з 14 років', 'Теорія та практика на майданчику', 'Організоване складання іспиту в ТСЦ МВС', 'Можна вчитися одночасно на A і B'], note: 'Можна подарувати сертифікат у мотошколу', ctx: 'Тариф: мотошкола', cta: 'Записатися в мотошколу' },
    ])}
    <p class="small muted mt-3">* ${esc(SITE.promo.text)} Для учнів після самопідготовки або інших автошкіл заняття з водіння — 1 200 грн / 60 хв.</p>
  </div>
</section>

${quiz(D)}

<section class="section section--flush" id="chomu">
  <div class="container">
    ${sectionHead({ eyebrow: 'Чому «Карат»', title: 'Навчаємо водити, а не «проходити» автошколу' })}
    <div class="why">
      <div class="why__item why__item--wide why__item--dark reveal">
        <div class="why__icon">${icon('users')}</div>
        <h3>Міні-групи, де вам приділяють час</h3>
        <p>Склад груп — до 2–7 осіб. У невеликій групі кожен учень отримує значно більше уваги викладача, ніж у звичних класах.</p>
        <div class="why__compare"><div class="is-us"><b>2–7</b><span>осіб у групі «Карату»</span></div><div><b>20–30</b><span>осіб — звичайний клас в інших автошколах</span></div></div>
      </div>
      <div class="why__item why__item--red reveal reveal-d1">
        <div class="why__icon">${icon('wallet')}</div>
        <h3>Без доплат і прихованих платежів</h3>
        <p>Поетапна оплата: внесок за теорію на старті, практика — після кожного заняття. Доступна розстрочка.</p>
      </div>
      <div class="why__item reveal">
        <div class="why__icon">${icon('car')}</div>
        <h3>Іспит на «своєму» авто</h3>
        <p>Організовуємо складання в сервісних центрах МВС №8041, 8042, 8045 на автомобілі, на якому ви навчалися. Документи готуємо й передаємо самі.</p>
      </div>
      <div class="why__item reveal reveal-d1">
        <div class="why__icon">${icon('route')}</div>
        <h3>Спочатку автодром, потім місто</h3>
        <p>Перші вправи — на закритому майданчику без інших машин, далі — реальні маршрути Києва з інструктором.</p>
      </div>
      <div class="why__item reveal reveal-d2">
        <div class="why__icon">${icon('wheel')}</div>
        <h3>Ви обираєте інструктора й авто</h3>
        <p>Зручний час, інструктор та автомобіль з механічною або автоматичною коробкою — на ваш вибір.</p>
      </div>
      <div class="why__item why__item--wide reveal">
        <div class="why__icon">${icon('phone-app')}</div>
        <h3>Запис на практику — у застосунку «Карат»</h3>
        <p>Розклад занять і запис до інструктора — у смартфоні. Учні окремо відзначають у відгуках, як це зручно.</p>
        <div class="app-badges mt-2">
          <a class="app-badge" href="${SITE.googlePlay}" target="_blank" rel="noopener">${icon('gplay')}<span><small>Завантажити з</small>Google Play</span></a>
          <a class="app-badge" href="${SITE.appStore}" target="_blank" rel="noopener">${icon('apple')}<span><small>Завантажити з</small>App Store</span></a>
        </div>
      </div>
      <div class="why__item reveal reveal-d1">
        <div class="why__icon">${icon('clock')}</div>
        <h3>Графік під вас</h3>
        <p>Ранкові, денні, вечірні групи та групи вихідного дня. Уроки водіння — з 8:30 до 19:30.</p>
      </div>
    </div>
  </div>
</section>

${stepsRoad(steps)}

<section class="section" id="avtopark">
  <div class="container fleet">
    <div>
      <p class="eyebrow">Автопарк</p>
      <h2 class="h2 mt-2">Навчальні авто з дублюючими педалями</h2>
      <p class="lead mt-3">Седани, хетчбеки й кросовери з механічною та автоматичною коробкою. Кожне авто обладнане для навчання й позначене спеціальними знаками.</p>
      <div class="fleet__nums">
        <div class="fleet__num"><b>24</b><span>авто з механічною коробкою передач</span></div>
        <div class="fleet__num"><b>22</b><span>авто з автоматичною коробкою передач</span></div>
        <div class="fleet__num"><b>46</b><span>нових автомобілів 2016–2020 р.в.</span></div>
      </div>
      <a class="link-arrow mt-4" href="${u('avtopark/')}">Інструктори та автопарк ${icon('arrow')}</a>
    </div>
    ${fleetGallery(6)}
  </div>
</section>

${D.groups.length ? `<section class="section section--tight section--paper" id="hrupy">
  <div class="container">
    ${sectionHead({ eyebrow: 'Найближчі старти', title: 'Встигніть у групу, що стартує найближчим часом', lead: 'Набір триває постійно. Місця в міні-групах обмежені — бронюйте заздалегідь.', side: `<a class="link-arrow" href="${u('rozklad/')}">Усі групи ${icon('arrow')}</a>` })}
    ${groupsList(D.groups.slice(0, 5))}
  </div>
</section>` : ''}

${reviewsSlider(featuredReviews)}

<section class="section" id="filii">
  <div class="container">
    ${sectionHead({ eyebrow: 'Філії', title: 'Автошкола поруч із домом', lead: `25 філій у районах Києва: ${D.B.districtsServed.join(', ')}. Філії «Преміум» працюють щодня.`, side: `<a class="btn btn--dark" href="${u('filii/')}">Усі філії на мапі ${icon('arrow', 'btn__arrow')}</a>` })}
    <div class="branches">${D.branches.filter((b) => b.format === 'Преміум').slice(0, 9).map(branchCard).join('')}</div>
    <p class="mt-3 muted small">А також філії формату «Стандарт» та «Онлайн» — на Воскресенці, Солом'янці, Борщагівці, Виноградарі, Нивках, Теремках, Подолі та в центрі. <a class="accent" style="font-weight:700" href="${u('filii/')}">Переглянути всі →</a></p>
  </div>
</section>

<section class="section section--paper" id="faq">
  <div class="container split split--top">
    <div>
      <p class="eyebrow">Часті питання</p>
      <h2 class="h2 mt-2">Відповідаємо до того, як ви спитаєте</h2>
      <p class="lead mt-3">Не знайшли відповіді? Зателефонуйте — чесно розповімо про вартість і умови навчання.</p>
      <div class="flex wrap gap-1 mt-4">${callBtn('btn--dark')}<a class="btn btn--ghost" href="${u('pytannia/')}">Усі питання</a></div>
    </div>
    ${faqList(homeFaq, { open: 0 })}
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Блог', title: 'Корисне для майбутніх водіїв', side: `<a class="link-arrow" href="${u('korysne/')}">Усі статті ${icon('arrow')}</a>` })}
    <div class="posts">${D.posts.filter((p) => p.img).slice(0, 3).map(postCard).join('')}</div>
  </div>
</section>

${ctaBand({ id: 'home-cta', source: 'Головна: фінальний блок' })}

<section class="section section--tight section--paper">
  <div class="container container--narrow">
    <h2 class="h3">Про автошколу «Карат» у Києві</h2>
    <div class="seo-text prose mt-3" data-seo>
      <p>Отримати права можна лише після повного курсу навчання в акредитованому закладі та складання іспитів з теорії й практичного водіння. Автошкола «Карат» працює в Києві з ${SITE.since} року і вже навчила понад 29 400 водіїв.</p>
      <p>Набір на курси водіїв здійснюється постійно. Групи невеликі — до 2–7 осіб, тож кожному учневі приділяється значно більше уваги й часу. Курси автоводіння використовують мультимедійні технології: відеоматеріали з розбором складних дорожніх ситуацій і перехресть, тестування для перевірки готовності до іспиту. Теорію можна вивчати в класі або дистанційно.</p>
      <h3>Як проходить практика</h3>
      <p>Водіння з нуля починається на підготовлених майданчиках-автодромах, а потім продовжується на дорогах Києва. Навчальним планом для категорії B рекомендовано 40 занять по 60 хвилин. Якщо після курсу хочеться більше впевненості — можна взяти додаткові уроки за доступною ціною.</p>
      <h3>Способи оплати</h3>
      <ul><li>повна оплата одразу;</li><li>навчання в розстрочку;</li><li>оплата практики за фактом проведеного уроку.</li></ul>
      <h3>Райони, де працює автошкола</h3>
      <p>Філії «Карату» є в Деснянському, Дарницькому, Оболонському, Солом'янському, Святошинському, Печерському, Голосіївському та Шевченківському районах — автошкола зручна для мешканців масивів ${D.B.massifs.join(', ')}, а також біля станцій метро ${D.B.metroServed.join(', ')}.</p>
    </div>
    <button class="link-arrow seo-toggle" type="button" data-seo-toggle aria-expanded="false">Читати повністю ${icon('chevron')}</button>
  </div>
</section>`;

  return [{
    path: '',
    title: 'Автошкола «Карат» Київ — курси водіння категорій B, A, A1 | 25 філій',
    description: 'Автошкола «Карат» у Києві з 1999 року: курси водіння на категорії B, A, A1. Теорія онлайн від 3 500 грн, практика 1 100 грн/год, 25 філій, 103 навчальних авто. Запис онлайн.',
    body,
    jsonld: [faqLd(homeFaq)],
  }];
}

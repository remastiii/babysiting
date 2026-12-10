/* Seasonal enhancement. Original home-page HTML is the permanent/no-JS fallback. */
(function () {
  'use strict';

  // Explicit Belgrade winter offsets: these deadlines are independent of visitor timezone.
  var CAMPAIGN = Object.freeze({
    enabled: true,
    startsAt: '2026-12-01T00:00:00+01:00',
    newYearAt: '2027-01-01T00:00:00+01:00',
    endsAt: '2027-01-15T00:00:00+01:00',
    phone: '381613166770'
  });

  var COPY = {
    sr: {
      badge: 'PRAZNIČNI TERMINI · BEOGRAD · LIMITED',
      headline: 'Vi slavite.<br>Mi brinemo o<br><span>vašim mališanima.</span>',
      december: 'Uživajte u proslavi Nove godine dok su vaši mališani uz pažljivo odabranu dadilju.',
      january: 'Uživajte u praznicima dok su vaši mališani uz pažljivo odabranu dadilju.',
      availability: 'Još malo slobodnih prazničnih termina.',
      cta: 'Rezerviši dadilju za praznike',
      note: 'Dostupnost i rezervaciju potvrđujemo nakon dogovora.',
      services: 'Pogledajte sve usluge',
      countdown: 'Do Nove godine još…',
      deadline: '1. januar 2027, u ponoć po beogradskom vremenu',
      units: ['dana', 'sati', 'minuta', 'sekundi'],
      trust: ['Pažljivo birane dadilje', 'Fleksibilni termini', 'Beograd, 24/7'],
      photo: 'Dadilja BabyGuard sa dvoje dece slaže kocke pored jelke i novogodišnjeg poklona.',
      message: 'Pozdrav! Želimo da proverimo dostupnost čuvanja dece za praznike. Datum: ___. Vreme od–do: ___. Lokacija: ___. Broj i uzrast dece: ___.'
    },
    en: {
      badge: 'HOLIDAY BOOKINGS · BELGRADE · LIMITED',
      headline: 'You celebrate.<br>We care for<br><span>your little ones.</span>',
      december: 'Enjoy your New Year’s celebration while your little ones are with a carefully selected babysitter.',
      january: 'Enjoy the holidays while your little ones are with a carefully selected babysitter.',
      availability: 'Only a few holiday slots left.',
      cta: 'Book a holiday babysitter',
      note: 'Availability and booking are confirmed after we discuss the details.',
      services: 'View all services',
      countdown: 'Until the New Year…',
      deadline: '1 January 2027, at midnight Belgrade time',
      units: ['days', 'hours', 'minutes', 'seconds'],
      trust: ['Carefully selected sitters', 'Flexible scheduling', 'Belgrade, 24/7'],
      photo: 'A BabyGuard babysitter and two children play with blocks beside a Christmas tree and a holiday gift.',
      message: 'Hello! We would like to check holiday childcare availability. Date: ___. Time from–to: ___. Location: ___. Number and ages of children: ___.'
    },
    ru: {
      badge: 'ПРАЗДНИЧНЫЕ ДАТЫ · БЕЛГРАД · LIMITED',
      headline: 'Вы празднуете.<br>Мы заботимся<br><span>о ваших малышах.</span>',
      december: 'Наслаждайтесь встречей Нового года, пока ваши малыши с тщательно отобранной няней.',
      january: 'Наслаждайтесь праздниками, пока ваши малыши с тщательно отобранной няней.',
      availability: 'Осталось мало свободных праздничных дат.',
      cta: 'Забронировать няню на праздники',
      note: 'Доступность и бронирование подтверждаем после согласования деталей.',
      services: 'Все услуги',
      countdown: 'До Нового года…',
      deadline: '1 января 2027 года, полночь по времени Белграда',
      units: ['дней', 'часов', 'минут', 'секунд'],
      trust: ['Тщательно отобранные няни', 'Гибкий график', 'Белград, 24/7'],
      photo: 'Няня BabyGuard и двое детей играют с кубиками рядом с ёлкой и новогодним подарком.',
      message: 'Здравствуйте! Хотим узнать о доступности няни на праздники. Дата: ___. Время с–до: ___. Адрес: ___. Количество и возраст детей: ___.'
    }
  };

  function getState(now) {
    if (!CAMPAIGN.enabled || now < Date.parse(CAMPAIGN.startsAt) || now >= Date.parse(CAMPAIGN.endsAt)) return 'inactive';
    return now < Date.parse(CAMPAIGN.newYearAt) ? 'december' : 'january';
  }

  function getCountdown(now) {
    var minutes = Math.max(0, Math.floor((Date.parse(CAMPAIGN.newYearAt) - now) / 60000));
    var seconds = Math.max(0, Math.floor((Date.parse(CAMPAIGN.newYearAt) - now) / 1000));
    return [Math.floor(minutes / 1440), Math.floor(minutes % 1440 / 60), minutes % 60, seconds % 60];
  }

  function bookingUrl(language) {
    return 'https://wa.me/' + CAMPAIGN.phone + '?text=' + encodeURIComponent((COPY[language] || COPY.sr).message);
  }

  // Node's test runner uses the same boundary calculations as the browser.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CAMPAIGN: CAMPAIGN, COPY: COPY, getState: getState, getCountdown: getCountdown, bookingUrl: bookingUrl };
    return;
  }

  var hero = document.querySelector('.hero-section');
  if (!hero) return;
  var language = document.documentElement.lang.split('-')[0];
  var copy = COPY[language] || COPY.sr;
  var original = null;
  var state = 'inactive';
  var timer;
  var logo = document.querySelector('.site-header .site-logo__image');
  var logoSource = logo && logo.getAttribute('src');
  var iconsOriginal = Array.from(document.querySelectorAll('link[rel="icon"]')).map(function (link) { return [link, link.getAttribute('href'), link.getAttribute('type')]; });
  function brand(active) {
    if (logo) logo.setAttribute('src', active ? '/brand/babyguard-holiday-horizontal.png' : logoSource);
    iconsOriginal.forEach(function (item) {
      item[0].setAttribute('href', active ? '/brand/holiday-favicon.png?v=20261210' : item[1]);
      if (active) item[0].setAttribute('type', 'image/png');
      else if (item[2]) item[0].setAttribute('type', item[2]);
      else item[0].removeAttribute('type');
    });
  }

  function icon(paths) {
    return '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var icons = [
    icon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/>'),
    icon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>'),
    icon('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>')
  ];
  var star = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 1 3.3 6.7 7.4 1.1-5.3 5.2 1.2 7.4L12 18l-6.6 3.4 1.2-7.4L1.3 8.8l7.4-1.1Z"/></svg>';

  function render(nextState) {
    brand(true);
    if (original === null) original = hero.innerHTML;
    hero.classList.add('holiday-hero');
    document.documentElement.classList.add('holiday-campaign-active');
    hero.innerHTML =
      '<div class="holiday-grid">' +
        '<div class="holiday-copy">' +
          '<p class="holiday-badge">' + copy.badge + '</p>' +
          '<h1>' + copy.headline + '</h1>' +
          '<p class="holiday-description">' + copy[nextState] + '</p>' +
          '<p class="holiday-availability"><span aria-hidden="true"></span>' + copy.availability + '</p>' +
          '<div class="holiday-actions">' +
            '<a class="btn-primary btn-lg holiday-booking" href="' + bookingUrl(language) + '" target="_blank" rel="noopener noreferrer">' + copy.cta + '</a>' +
            '<p class="holiday-note">' + copy.note + '</p>' +
            '<a class="holiday-services" href="#usluge">' + copy.services + ' <span aria-hidden="true">→</span></a>' +
          '</div>' +
          '<div class="holiday-countdown" role="group" aria-label="' + copy.countdown + '"' + (nextState === 'january' ? ' hidden' : '') + '>' +
            '<p class="holiday-countdown__title">' + copy.countdown + '<span class="holiday-sr-only"> ' + copy.deadline + '</span></p>' +
            '<div class="holiday-countdown__values">' + copy.units.map(function (unit, index) {
              return '<div class="holiday-countdown__unit"><span class="holiday-countdown__number" data-countdown="' + index + '">00</span><span>' + unit + '</span></div>';
            }).join('') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="holiday-visual">' +
          '<img class="holiday-photo" src="/brand/holiday-childcare-1200.webp" srcset="/brand/holiday-childcare-640.webp 640w, /brand/holiday-childcare-1200.webp 1200w" sizes="(max-width: 768px) calc(100vw - 48px), (max-width: 1280px) 50vw, 640px" width="1200" height="1200" fetchpriority="high" alt="' + copy.photo + '">' +
          '<span class="holiday-star holiday-star--one">' + star + '</span>' +
          '<span class="holiday-star holiday-star--two">' + star + '</span>' +
          '<span class="holiday-star holiday-star--three">' + star + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="holiday-trust">' + copy.trust.map(function (text, index) {
        return '<span>' + icons[index] + '<span>' + text + '</span></span>';
      }).join('') + '</div>';

    hero.querySelector('.holiday-booking').addEventListener('click', function () {
      // The native link still opens if analytics is blocked or unavailable.
      if (typeof window.gtag !== 'function') return;
      try {
        window.gtag('event', 'conversion', { send_to: 'AW-18274328782/hWxfCJHN_cYcEM7B8IlE' });
        window.gtag('event', 'holiday_booking_click', { campaign: 'holidays_2026', language: language });
      } catch (_) { /* Booking must never depend on analytics. */ }
    });
  }

  function restore() {
    brand(false);
    hero.innerHTML = original;
    hero.classList.remove('holiday-hero');
    document.documentElement.classList.remove('holiday-campaign-active');
    // The main script may already have observed the seasonal page, not these restored nodes.
    hero.querySelectorAll('.reveal').forEach(function (element) { element.classList.add('reveal-in'); });
    original = null;
  }

  function tick() {
    window.clearTimeout(timer);
    var now = Date.now();
    var nextState = getState(now);
    if (nextState !== state) {
      if (nextState === 'inactive') restore();
      else if (state === 'inactive') render(nextState);
      else {
        hero.querySelector('.holiday-description').textContent = copy[nextState];
        hero.querySelector('.holiday-countdown').hidden = nextState === 'january';
      }
      state = nextState;
    }
    if (state === 'december') {
      getCountdown(now).forEach(function (value, index) {
        hero.querySelector('[data-countdown="' + index + '"]').textContent = String(value).padStart(2, '0');
      });
    }
    // Minute boundaries also include both midnight transitions; no reload is required.
    if (state !== 'inactive' || now < Date.parse(CAMPAIGN.startsAt)) {
      timer = window.setTimeout(tick, state === 'december' ? 1000 - now % 1000 : 60000 - now % 60000);
    }
  }

  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
  window.addEventListener('pageshow', tick);
  tick();
})();

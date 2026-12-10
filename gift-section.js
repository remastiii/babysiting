(function () {
  'use strict';
  var hero = document.querySelector('.hero-section');
  if (!hero) return;
  var lang = document.documentElement.lang;
  var copy = lang === 'en' ? ['A GIFT THAT MAKES A DIFFERENCE', 'Another mug? Give her a little free time.', 'For new and soon-to-be mums: a gift that frees up time instead of gathering dust. Give her time for a quiet coffee, a night out or simply a break, while we care for the little ones.', 'Choose your gift voucher', 'Example: 4 hours of childcare. Hours, price and terms are agreed before purchase.', 'Hello! I would like to buy a BabyGuard gift voucher. Please send me the available hours, prices and terms.'] : lang === 'ru' ? ['ПОДАРОК, КОТОРЫЙ ПОМОГАЕТ', 'Ещё одна кружка? Подарите ей свободное время.', 'Для будущих и нынешних мам: подарок, который освобождает время. На кофе в тишине, вечер вне дома или просто отдых, пока мы заботимся о малышах.', 'Выбрать подарочный сертификат', 'Пример: 4 часа присмотра. Часы, цену и условия согласуем до покупки.', 'Здравствуйте! Хочу купить подарочный сертификат BabyGuard. Пришлите варианты часов, цены и условия.'] : ['POKLON KOJI STVARNO ZNAČI', 'Još jedna šolja? Poklonite joj malo slobodnog vremena.', 'Za buduće i sadašnje mame: poklon koji ne skuplja prašinu, već oslobađa vreme. Za kafu na miru, izlazak ili predah bez „mamaaa!“ — dok mi brinemo o mališanima.', 'Želim da poklonim vreme', 'Primer: 4 sata čuvanja. Broj sati, cenu i uslove dogovaramo pre kupovine.', 'Pozdrav! Želim da kupim BabyGuard poklon vaučer. Molim vas pošaljite mi opcije broja sati, cene i uslove kupovine.'];
  var section = document.createElement('section');
  section.className = 'gift-promo';
  section.id = 'poklon-vauceri';
  section.innerHTML = '<div class="container gift-promo__grid"><div><p class="eyebrow">' + copy[0] + '</p><h2>' + copy[1] + '</h2><p class="gift-promo__description">' + copy[2] + '</p><a class="btn-primary btn-lg" target="_blank" rel="noopener noreferrer" href="https://wa.me/381613166770?text=' + encodeURIComponent(copy[5]) + '">' + copy[3] + '</a><p class="holiday-note">' + copy[4] + '</p></div><img src="/brand/gift-voucher-example.svg" width="800" height="500" loading="lazy" alt="BabyGuard — primer poklon vaučera za 4 sata čuvanja dece"></div>';
  hero.after(section);
})();

/**
 * SCA26 Safranbolu — Single-page, bilingual
 */

const translations = {
  en: {
    'nav.discover': 'Discover',
    'nav.travel': 'Travel',
    'nav.accommodation': 'Stay',
    'nav.practical': 'Practical',
    'footer.rights': '© 2026 SCA26 Safranbolu',
    'footer.email': 'info@sca26-safranbolu.org',

    'intro.conf': 'SMART CITY APPLICATIONS International Conference',
    'intro.title': 'Welcome to Safranbolu',
    'intro.lead': 'UNESCO World Heritage City · Karabük, Turkey',
    'intro.text': 'A guide for international attendees — travel, stay, and explore one of Turkey\'s best-preserved Ottoman towns.',
    'intro.detail': 'Safranbolu brings together centuries-old architecture and smart urban innovation. Whether you arrive before the conference or stay afterward, this page covers everything you need for a smooth visit.',

    'discover.label': 'Heritage',
    'discover.title': 'Discover Safranbolu',
    'discover.subtitle': 'History, sights, and local food',
    'discover.history.title': 'History & UNESCO',
    'discover.history.text1': 'Inscribed on the UNESCO World Heritage List in 1994, Safranbolu preserves an exceptionally intact Ottoman-era urban fabric. Over 1,000 registered historical buildings reflect its past as a key caravan-route trading post between Istanbul and Sinop.',
    'discover.history.text2': 'The old town (Çarşı) and the vineyard district (Bağlar) together form a complete Ottoman townscape — merchant houses, mosques, baths, fountains, and guild halls.',
    'discover.places.label': 'Must-see',
    'discover.places.title': 'Places to visit',
    'discover.gastro.label': 'Gastronomy',
    'discover.dest.carsi.title': 'Historic Bazaar & Houses',
    'discover.dest.carsi.desc': 'Timber-and-stone mansions and artisan shops in narrow cobblestone streets.',
    'discover.dest.cinci.title': 'Cinci Han & Hamam',
    'discover.dest.cinci.desc': 'Magnificent 17th-century caravanserai and bath complex.',
    'discover.dest.hidirlik.title': 'Hıdırlık Hill',
    'discover.dest.hidirlik.desc': 'Panoramic views over the old town — best at sunset.',
    'discover.dest.kanyon.title': 'Crystal Terrace & Canyon',
    'discover.dest.kanyon.desc': 'Glass terrace suspended over Tokatlı Canyon.',
    'discover.dest.magarasi.title': 'Bulak (Mencilis) Cave',
    'discover.dest.magarasi.desc': 'One of Turkey\'s largest caves, with guided tours.',
    'discover.dest.yoruk.title': 'Yörük Village',
    'discover.dest.yoruk.desc': 'Traditional village preserving rural Ottoman life.',
    'discover.gastro.title': 'Local food',
    'discover.gastro.lokum': 'Safranbolu Turkish delight (lokum)',
    'discover.gastro.saffron': 'Saffron tea',
    'discover.gastro.kebab': 'Kuyu kebab — underground pit-roasted lamb',
    'discover.gastro.perohi': 'Perohi and regional pastries',

    'travel.label': 'Getting here',
    'travel.title': 'Travel & Transportation',
    'travel.subtitle': 'Step-by-step guidance for international and domestic travelers',
    'travel.ankara.title': 'Via Ankara (ESB) — nearest',
    'travel.ankara.text': 'Esenboğa Airport ~230 km (~3 h). Shuttle or taxi to AŞTİ, then coach to Safranbolu.',
    'travel.istanbul.title': 'Via Istanbul (IST / SAW) — most flights',
    'travel.istanbul.text': 'More international connections. Frequent coaches to Karabük/Safranbolu (~6–7 h).',
    'travel.tip': 'Ankara is closer; Istanbul has more frequent bus departures.',
    'travel.bus.title': 'Intercity bus',
    'travel.bus.text': 'Metro Turizm, Kamil Koç, and Pamukkale Turizm serve Karabük daily. From the otogar, Safranbolu is ~15 min by dolmuş.',
    'travel.step1.title': 'Book a ticket',
    'travel.step1.text': 'Online at obilet.com or at the terminal counter.',
    'travel.step2.title': 'Karabük otogar → Safranbolu',
    'travel.step2.text': 'Shared minibuses depart regularly from the forecourt.',
    'travel.step3.title': 'Reach your hotel',
    'travel.step3.text': 'Most historic-district hotels are walkable from the town center.',
    'travel.local.title': 'Getting around',
    'travel.local.text': 'The venue and Çarşı bazaar are compact — most sites within 15–20 min on foot.',
    'travel.local.taxi': 'Taxis — short rides are inexpensive',
    'travel.local.dolmus': 'Dolmuş connects neighborhoods',
    'travel.local.walk': 'Walking is the best way to explore',
    'travel.visa.title': 'Visa',
    'travel.visa.text': 'Many nationalities can apply for a Turkish e-Visa online before travel.',
    'travel.visa.link': 'Apply at evisa.gov.tr →',

    'accom.label': 'Where to stay',
    'accom.title': 'Accommodation',
    'accom.subtitle': 'Partner hotels and alternatives',
    'accom.note': 'Use booking code SCA26 for the conference discount.',
    'accom.hotel1.name': 'Hilton Garden Inn Safranbolu',
    'accom.hotel1.desc': 'Modern hotel near the conference venue.',
    'accom.hotel2.name': 'Sadabad Hotel Safranbolu',
    'accom.hotel2.desc': 'Boutique hotel in the historic district.',
    'accom.hotel3.name': 'Gürleyen Safranbolu Hotel',
    'accom.hotel3.desc': 'Central location, easy access to the bazaar.',
    'accom.hotel4.name': 'Safranbolu Grand Hotel',
    'accom.hotel4.desc': 'Full-service hotel with conference facilities.',
    'accom.btn': 'Book',
    'accom.historic.title': 'Historic konaks',
    'accom.historic.text': 'Restored Ottoman mansions — Gülevi, Kadioglu Konak, Ebrulu Konak.',
    'accom.modern.title': 'Modern hotels',
    'accom.modern.text': 'Standard business hotels in the city center.',
    'accom.map.title': 'Map',

    'practical.label': 'Essentials',
    'practical.title': 'Practical Information',
    'practical.subtitle': 'Weather, money, and contacts',
    'practical.weather.title': 'Weather',
    'practical.weather.text': 'Autumn — mild days, cool evenings. Pack layers and walking shoes.',
    'practical.weather.high': '~18°C',
    'practical.weather.low': '~8°C',
    'practical.money.title': 'Payments',
    'practical.money.text1': 'Turkish Lira (TRY). Cards widely accepted; carry cash for small purchases.',
    'practical.money.text2': 'Carry some cash for bazaar purchases and dolmuş. Exchange offices in town center and bus terminals.',
    'practical.emergency.title': 'Emergency',
    'practical.emergency.112': '112 — ambulance, police, fire',
    'practical.emergency.support': 'Conference support',
    'practical.emergency.email': 'local-support@sca26-safranbolu.org',
    'practical.tips.title': 'Good to know',
    'practical.tips.wifi': 'Free Wi-Fi at hotels & cafés',
    'practical.tips.time': 'TRT (UTC+3)',
    'practical.tips.plug': 'Type C/F, 220V',
    'practical.tips.water': 'Bottled water recommended',
  },

  tr: {
    'nav.discover': 'Keşfet',
    'nav.travel': 'Ulaşım',
    'nav.accommodation': 'Konaklama',
    'nav.practical': 'Pratik',
    'footer.rights': '© 2026 SCA26 Safranbolu',
    'footer.email': 'info@sca26-safranbolu.org',

    'intro.conf': 'SMART CITY APPLICATIONS Uluslararası Konferansı',
    'intro.title': 'Safranbolu\'ya Hoş Geldiniz',
    'intro.lead': 'UNESCO Dünya Mirası · Karabük, Türkiye',
    'intro.text': 'Uluslararası katılımcılar için rehber — ulaşım, konaklama ve Türkiye\'nin en iyi korunmuş Osmanlı kasabalarından birini keşfedin.',
    'intro.detail': 'Safranbolu, yüzyıllık mimariyi akıllı kent inovasyonuyla buluşturur. Konferans öncesi veya sonrası geliyorsanız, sorunsuz bir ziyaret için ihtiyacınız olan her şey bu sayfada.',

    'discover.label': 'Miras',
    'discover.title': 'Safranbolu\'yu Keşfet',
    'discover.subtitle': 'Tarih, gezilecek yerler ve yerel lezzetler',
    'discover.history.title': 'Tarihçe ve UNESCO',
    'discover.history.text1': '1994\'te UNESCO Dünya Mirası Listesi\'ne alınan Safranbolu, olağanüstü iyi korunmuş bir Osmanlı kent dokusuna sahiptir. 1.000\'den fazla tescilli yapı, İstanbul–Sinop kervan yolu üzerindeki ticaret geçmişini yansıtır.',
    'discover.history.text2': 'Eski şehir (Çarşı) ve Bağlar semti birlikte tüccar evleri, camiler, hamamlar ve çeşmelerden oluşan eksiksiz bir Osmanlı kent manzarası sunar.',
    'discover.places.label': 'Görülmesi gerek',
    'discover.places.title': 'Gezilecek yerler',
    'discover.gastro.label': 'Gastronomi',
    'discover.dest.carsi.title': 'Tarihi Çarşı ve Evler',
    'discover.dest.carsi.desc': 'Arnavut kaldırımlı dar sokaklarda ahşap-taş konaklar ve zanaat dükkanları.',
    'discover.dest.cinci.title': 'Cinci Han ve Hamamı',
    'discover.dest.cinci.desc': '17. yüzyıl kervansaray ve hamam kompleksi.',
    'discover.dest.hidirlik.title': 'Hıdırlık Tepesi',
    'discover.dest.hidirlik.desc': 'Eski şehrin panoramik manzarası, özellikle gün batımında.',
    'discover.dest.kanyon.title': 'Kristal Teras ve Kanyon',
    'discover.dest.kanyon.desc': 'Tokatlı Kanyonu üzerinde cam teras.',
    'discover.dest.magarasi.title': 'Bulak (Mencilis) Mağarası',
    'discover.dest.magarasi.desc': 'Türkiye\'nin en büyük mağaralarından biri, rehberli turlar.',
    'discover.dest.yoruk.title': 'Yörük Köyü',
    'discover.dest.yoruk.desc': 'Kırsal Osmanlı yaşamını koruyan geleneksel köy.',
    'discover.gastro.title': 'Yerel lezzetler',
    'discover.gastro.lokum': 'Safranbolu lokumu',
    'discover.gastro.saffron': 'Safran çayı',
    'discover.gastro.kebab': 'Kuyu kebabı — yer altı fırınında pişirilen kuzu',
    'discover.gastro.perohi': 'Perohi ve yöresel hamur işleri',

    'travel.label': 'Nasıl gelinir',
    'travel.title': 'Ulaşım',
    'travel.subtitle': 'Uluslararası ve yurt içi katılımcılar için adım adım rehber',
    'travel.ankara.title': 'Ankara (ESB) üzerinden — en yakın',
    'travel.ankara.text': 'Esenboğa ~230 km (~3 saat). AŞTİ\'ye shuttle veya taksi, ardından Safranbolu otobüsü.',
    'travel.istanbul.title': 'İstanbul (IST / SAW) üzerinden — en fazla uçuş',
    'travel.istanbul.text': 'Daha fazla uluslararası bağlantı. Karabük/Safranbolu\'ya sık otobüs (~6–7 saat).',
    'travel.tip': 'Ankara daha yakın; İstanbul\'dan otobüs seferleri çok daha sıktır.',
    'travel.bus.title': 'Şehirlerarası otobüs',
    'travel.bus.text': 'Metro Turizm, Kamil Koç ve Pamukkale Turizm Karabük\'e günlük sefer yapar. Otogardan Safranbolu ~15 dk dolmuş.',
    'travel.step1.title': 'Bilet alın',
    'travel.step1.text': 'obilet.com veya otogar gişesinden bilet alın.',
    'travel.step2.title': 'Karabük otogar → Safranbolu',
    'travel.step2.text': 'Terminal önünden düzenli dolmuş seferleri.',
    'travel.step3.title': 'Otelinize ulaşın',
    'travel.step3.text': 'Tarihi bölgedeki otellerin çoğu merkeze yürüme mesafesinde.',
    'travel.local.title': 'Şehir içi',
    'travel.local.text': 'Konferans alanı ile Çarşı kompakt — çoğu nokta 15–20 dk yürüyüş mesafesinde.',
    'travel.local.taxi': 'Taksi — kısa mesafeler uygun',
    'travel.local.dolmus': 'Dolmuş mahalleleri bağlar',
    'travel.local.walk': 'Keşfetmek için yürümek en iyisi',
    'travel.visa.title': 'Vize',
    'travel.visa.text': 'Birçok uyruk seyahat öncesinde e-Vize başvurusu yapabilir.',
    'travel.visa.link': 'evisa.gov.tr →',

    'accom.label': 'Nerede kalınır',
    'accom.title': 'Konaklama',
    'accom.subtitle': 'Anlaşmalı oteller ve alternatifler',
    'accom.note': 'Konferans indirimi için SCA26 kodunu kullanın.',
    'accom.hotel1.name': 'Hilton Garden Inn Safranbolu',
    'accom.hotel1.desc': 'Konferans alanına yakın modern otel.',
    'accom.hotel2.name': 'Sadabad Hotel Safranbolu',
    'accom.hotel2.desc': 'Tarihi bölgede butik otel.',
    'accom.hotel3.name': 'Gürleyen Safranbolu Hotel',
    'accom.hotel3.desc': 'Merkezi konum, çarşıya kolay erişim.',
    'accom.hotel4.name': 'Safranbolu Grand Hotel',
    'accom.hotel4.desc': 'Konferans olanaklı tam hizmet oteli.',
    'accom.btn': 'Rezervasyon',
    'accom.historic.title': 'Tarihi konaklar',
    'accom.historic.text': 'Restore edilmiş Osmanlı konakları — Gülevi, Kadioglu Konak, Ebrulu Konak.',
    'accom.modern.title': 'Modern oteller',
    'accom.modern.text': 'Şehir merkezinde standart iş otelleri.',
    'accom.map.title': 'Harita',

    'practical.label': 'Temel bilgiler',
    'practical.title': 'Pratik Bilgiler',
    'practical.subtitle': 'Hava durumu, para birimi ve iletişim',
    'practical.weather.title': 'Hava durumu',
    'practical.weather.text': 'Sonbahar — ılıman gündüzler, serin akşamlar. Katmanlı giyinin, yürüyüş ayakkabısı getirin.',
    'practical.weather.high': '~18°C',
    'practical.weather.low': '~8°C',
    'practical.money.title': 'Ödeme',
    'practical.money.text1': 'Türk Lirası (TRY). Kartlar yaygın; küçük harcamalar için nakit bulundurun.',
    'practical.money.text2': 'Çarşı ve dolmuş için nakit bulundurun. Döviz büroları merkez ve otogarlarda.',
    'practical.emergency.title': 'Acil durum',
    'practical.emergency.112': '112 — ambulans, polis, itfaiye',
    'practical.emergency.support': 'Konferans desteği',
    'practical.emergency.email': 'local-support@sca26-safranbolu.org',
    'practical.tips.title': 'Bilmeniz gerekenler',
    'practical.tips.wifi': 'Oteller ve kafelerde ücretsiz Wi-Fi',
    'practical.tips.time': 'TRT (UTC+3)',
    'practical.tips.plug': 'C/F tipi, 220V',
    'practical.tips.water': 'Şişe su önerilir',
  }
};

let currentLang = localStorage.getItem('sca26-lang') || 'en';

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('sca26-lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = translations[lang][key];
    if (text !== undefined) el.textContent = text;
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function initNav() {
  const menuBtn = document.querySelector('.menu-btn');
  const navMobile = document.querySelector('.nav-mobile');

  if (menuBtn && navMobile) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      navMobile.classList.toggle('open');
      document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
    });
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a, .nav-mobile a');

  function highlightNav() {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 80) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();
}

function initLang() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  setLanguage(currentLang);
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initLang();
});

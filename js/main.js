/**
 * SCA26 Safranbolu — Single-page, bilingual
 */

const translations = {
  en: {
    'nav.discover': 'Discover',
    'nav.travel': 'Travel',
    'nav.visa': 'Visa & entry',
    'nav.accommodation': 'Stay',
    'nav.practical': 'Practical',
    'footer.rights': '© 2026 SCA26 Safranbolu',
    'footer.email': 'info@sca26-safranbolu.org',
    'footer.credits.photos': 'Photos:',
    'footer.credits.info': 'Info:',
    'footer.credits.sources': 'Sources:',
    'footer.credits.link': 'Official references',

    'intro.conf': 'SMART CITY APPLICATIONS International Conference',
    'intro.title': 'Welcome to Safranbolu',
    'intro.lead': 'UNESCO World Heritage City · Karabük, Turkey',
    'intro.text': 'A guide for international attendees — travel, stay, and explore one of Turkey\'s best-preserved Ottoman towns.',
    'intro.detail': 'Safranbolu is a living museum city where centuries-old timber houses meet smart urban innovation. Whether you arrive before the conference or stay afterward, this page covers everything you need for a smooth visit.',

    'discover.label': 'Heritage',
    'discover.title': 'Discover Safranbolu',
    'discover.subtitle': 'History, sights, and local food',
    'discover.history.title': 'History & UNESCO',
    'discover.history.text1': 'Inscribed on the UNESCO World Heritage List in 1994, Safranbolu is a historic district of Karabük in Turkey\'s western Black Sea region. Protected as an urban heritage site since 1976, it preserves roughly 2,000 traditional Turkish houses — about 800 under legal protection — alongside mosques, caravanserais, baths, and guild bazaars.',
    'discover.history.text2': 'Known history reaches back to around 3000 BC, when the area was part of ancient Paphlagonia. Hitites, Phrygians, Persians, Romans, Seljuks, and Ottomans all shaped the town. Silk Road trade and landmarks such as Cinci Han enriched its crafts economy for centuries.',
    'discover.history.text3': 'The town divides into two complementary quarters: Şehir (Çarşı), the lower winter district for daily life and trade, and Bağlar, the higher summer retreat about 2 km away — a layout shaped by climate and Ottoman family culture.',
    'discover.places.label': 'Must-see',
    'discover.places.title': 'Places to visit',
    'discover.gastro.label': 'Gastronomy',
    'discover.dest.oldtown.title': 'Old Town',
    'discover.dest.oldtown.desc': 'Safranbolu\'s historic centre — among Karabük\'s most visited sites; allow at least a full day. Start at Kazdağlı Square, pause at the old town cafés, and don\'t miss the panoramic view from Cinci Han\'s terrace.',
    'discover.dest.carsi.title': 'Safranbolu Museum',
    'discover.dest.carsi.desc': 'Government House on the castle hill (1904–1906); restored and opened in 2006. Now operated by the Ministry of Culture and Tourism — free admission until 31 December 2026.',
    'discover.dest.cinci.title': 'Historic Cinci Han & Hamam',
    'discover.dest.cinci.desc': 'Built mid-17th century by Cinci Hoca (Kazasker Hüseyin Efendi). The restored two-storey caravanserai has 63 rooms around a courtyard pool; its iron door, lock and key are fine examples of Turkish metalwork. The 1645 hamam in Çarşı still operates with separate men\'s and women\'s sections.',
    'discover.dest.hidirlik.title': 'Historic Clock Tower',
    'discover.dest.hidirlik.desc': 'Built in 1794–1797 on the castle hill — one of Turkey\'s oldest enterable clock towers.',
    'discover.dest.kanyon.title': 'Tokatlı Canyon & Crystal Terrace',
    'discover.dest.kanyon.desc': 'A limestone canyon with the Incekaya Aqueduct and an 80 m-high glass viewing terrace; ~9 km hiking trail.',
    'discover.dest.magarasi.title': 'Bulak (Mencilis) Cave',
    'discover.dest.magarasi.desc': '~8 km from the centre; 6 km long with the first 400 m open to visitors — Turkey\'s fourth-largest cave.',
    'discover.dest.yoruk.title': 'Kaymakamlar Museum House',
    'discover.dest.yoruk.desc': 'A restored 19th-century Safranbolu mansion showcasing traditional Ottoman family life and architecture.',
    'discover.dest.yorukvillage.title': 'Yörük Village',
    'discover.dest.yorukvillage.desc': 'A protected "museum village" 11 km from Safranbolu — 93 registered historic buildings, mansions, and the village laundry house.',
    'discover.dest.lokummuseum.title': 'Lokum & Saffron Museum',
    'discover.dest.lokummuseum.desc': 'Interactive museum dedicated to Safranbolu lokum and saffron — the town\'s signature flavours and craft traditions.',
    'discover.dest.kahve.title': 'Turkish Coffee Museum',
    'discover.dest.kahve.desc': 'Centuries of Turkish coffee culture — grinders, heirloom cups, and artefacts from Safranbolu\'s UNESCO-listed coffee heritage (2013).',
    'discover.dest.tabakhane.title': 'Tabakhane Museum',
    'discover.dest.tabakhane.desc': 'Turkey\'s first and only visitable tannery — the sole survivor among ~200 historic tanneries, with an 800-year craft tradition.',
    'discover.gastro.title': 'Local food',
    'discover.gastro.lokum': 'Safranbolu lokum — known across Anatolia since the 15th century, famous in Europe as Turkish Delight since the 19th century.',
    'discover.gastro.saffron': 'Saffron tea',
    'discover.gastro.kebab': 'Kuyu kebab — underground pit-roasted lamb',
    'discover.gastro.perohi': 'Perohi and regional pastries',
    'discover.guides.label': 'Guides',
    'discover.guides.title': 'Travel guides & maps',
    'discover.guides.subtitle': 'Official PDF guides from Safranbolu Tourism Information Office',
    'discover.guides.rehber.tr': 'Safranbolu guide (Turkish)',
    'discover.guides.rehber.en': 'Safranbolu guide (English)',
    'discover.guides.map.tr': 'City map (Turkish)',
    'discover.guides.map.en': 'City map (English)',
    'discover.guides.more': 'View all guides & itinerary on the official page →',

    'travel.label': 'Getting here',
    'travel.title': 'Travel & Transportation',
    'travel.subtitle': 'Official guidance from Safranbolu Tourism Information Office',
    'travel.intro': 'Safranbolu is reached by road. Many intercity bus companies serve the district at scheduled times throughout the day, and most services arriving in Karabük city centre also stop in Safranbolu.',
    'travel.air.title': 'By air',
    'travel.air.ankara.title': 'Ankara Esenboğa Airport',
    'travel.air.ankara.text': '234 km to Safranbolu (~2 h 30 min by road). After landing, allow 2–3 hours of onward travel by coach or car.',
    'travel.air.istanbul.title': 'Istanbul Atatürk & Sabiha Gökçen',
    'travel.air.istanbul.text': '441 km to Safranbolu (~5 h by road). After landing, allow 5–6 hours of onward travel by coach or car.',
    'travel.air.alt.title': 'Zonguldak & Kastamonu airports',
    'travel.air.alt.text': 'Alternative options — Zonguldak 110 km (~2 h 10 min), Kastamonu 111 km (~2 h) from Safranbolu.',
    'travel.distances.title': 'Distances & travel times',
    'travel.table.route': 'Route',
    'travel.table.distance': 'Distance',
    'travel.table.duration': 'Duration',
    'travel.table.village': 'Village',
    'travel.road.title': 'By road',
    'travel.road.text': 'Safranbolu can be reached from three directions. From the Ankara–Istanbul highway, turn off at Gerede; Karabük is 82 km ahead and Safranbolu is 8 km beyond Karabük. Bartın lies 74 km to the north and Kastamonu 105 km to the east.',
    'travel.bus.title': 'Intercity bus operators',
    'travel.bus.text': 'The following coach companies run scheduled services to Safranbolu:',
    'travel.villages.title': 'Nearby villages',
    'travel.dolmus.title': 'Safranbolu ↔ Yörük Köyü dolmuş',
    'travel.dolmus.from': 'From Safranbolu',
    'travel.dolmus.return': 'From Yörük Köyü',
    'travel.visa.title': 'Visa & entry requirements',
    'travel.visa.subtitle': 'Official guidance from the Ministry of Foreign Affairs of Türkiye',
    'travel.visa.intro': 'The Electronic Visa (e-Visa) system allows visitors to obtain a visa online at evisa.gov.tr in approximately three minutes, 24/7 from anywhere with an internet connection.',
    'travel.visa.evisa': 'e-Visa is valid for tourism and commercial travel only. For work, study, or other purposes, apply through a Turkish embassy or consulate.',
    'travel.visa.passport': 'Carry a passport valid for at least 6 months from your arrival date. It must also remain valid for at least 60 days beyond the duration of stay on your visa or e-Visa, unless your nationality is exempt.',
    'travel.visa.stay': 'With a valid visa or e-Visa, no separate residence permit is required for stays up to 90 days.',
    'travel.visa.check': 'Requirements vary by nationality — some countries are visa-exempt, others must apply for an e-Visa or sticker visa in advance.',
    'travel.visa.link': 'Apply at evisa.gov.tr →',
    'travel.visa.mfa': 'MFA visa information →',

    'accom.label': 'Where to stay',
    'accom.title': 'Accommodation',
    'accom.subtitle': 'Official registered facilities in Safranbolu and Karabük province',
    'accom.intro': 'Safranbolu offers a wide range of licensed hotels, guesthouses, and public guesthouses. Below are official lists from the Ministry of Culture and Tourism.',
    'accom.stats.title': 'Capacity overview',
    'accom.stats.subtitle': 'Karabük province accommodation statistics',
    'accom.stats.area': 'Area',
    'accom.stats.facilities': 'Facilities',
    'accom.stats.rooms': 'Rooms',
    'accom.stats.beds': 'Beds',
    'accom.stats.safranbolu': 'Safranbolu district',
    'accom.stats.merkez': 'Karabük city centre',
    'accom.stats.province': 'Karabük province total',
    'accom.licensed.title': 'Tourism business license',
    'accom.licensed.desc': '46 registered facilities across Karabük province',
    'accom.simple.title': 'Simple accommodation license',
    'accom.simple.desc': '60 registered facilities across Karabük province',
    'accom.public.title': 'Public guesthouses',
    'accom.public.desc': '9 public guesthouses across Karabük province',

    'sources.label': 'References',
    'sources.title': 'Official sources',
    'sources.subtitle': 'Information on this page is drawn from the following official websites',
    'sources.ktb.title': 'Safranbolu Tourism Information Office',
    'sources.ktb.transport': 'Transportation',
    'sources.ktb.accommodation': 'Accommodation facilities',
    'sources.ktb.licensed': 'Tourism business license list',
    'sources.ktb.simple': 'Simple accommodation license list',
    'sources.ktb.public': 'Public guesthouses',
    'sources.ktb.capacity': 'Province capacity statistics',
    'sources.ktb.guides': 'Travel guides & itinerary',
    'sources.other.title': 'Other official sources',
    'sources.other.photos': 'Safranbolu Municipality — photo gallery',
    'sources.other.cinci': 'Historic Cinci Han & Hamam',
    'sources.other.oldtown': 'Historic Old Town (Eski Çarşı)',
    'sources.other.gov': 'Safranbolu Governorate — district information',
    'sources.other.tokatli': 'Tokatlı Canyon',
    'sources.other.teras': 'Crystal Terrace',
    'sources.other.lokum': 'Safranbolu lokum',
    'sources.other.visa': 'Ministry of Foreign Affairs — visa information',
    'sources.other.evisa': 'e-Visa application system',
    'sources.other.museum': 'Museum city Safranbolu',
    'sources.other.sights': 'Tourist attractions',

    'practical.label': 'Essentials',
    'practical.title': 'Practical Information',
    'practical.subtitle': 'Weather, payments, health, local customs, and contacts',
    'practical.intro': 'Safranbolu\'s historic centre is compact and walkable, but cobblestone streets and hilly terrain reward comfortable footwear. Most venues and shops in the old town are within a short walk of Kazdağlı Square.',
    'practical.weather.title': 'Weather',
    'practical.weather.text': 'Conference season (autumn): mild days around 18°C, cool evenings near 8°C. Rain is possible — bring a light jacket, umbrella, and comfortable walking shoes.',
    'practical.weather.high': 'Day ~18°C',
    'practical.weather.low': 'Night ~8°C',
    'practical.money.title': 'Payments',
    'practical.money.text1': 'Currency is the Turkish Lira (TRY). Contactless cards are accepted at most hotels, restaurants, and larger shops.',
    'practical.money.text2': 'Keep some cash for çarşı stalls, lokum shops, dolmuş fares, and small vendors. ATMs and exchange offices are in the town centre and near the bus station.',
    'practical.emergency.title': 'Emergency',
    'practical.emergency.112': '112 — ambulance, police, and fire (single emergency number)',
    'practical.emergency.176': '176 — Tourism Information Line',
    'practical.emergency.support': 'Conference support',
    'practical.emergency.support.text': 'For on-site help during SCA26, contact the local organising team:',
    'practical.emergency.email': 'local-support@sca26-safranbolu.org',
    'practical.lang.title': 'Language',
    'practical.lang.text': 'Turkish is the official language. English is commonly understood in hotels, museums, and tourist-facing businesses; a few Turkish phrases are always appreciated.',
    'practical.transport.title': 'Getting around',
    'practical.transport.text': 'The old town (Eski Çarşı) is best explored on foot. Dolmuş minibuses connect Safranbolu to Yörük Köyü; intercity coaches depart from the bus station on the Karabük road.',
    'practical.health.title': 'Health',
    'practical.health.text': 'Pharmacies (eczane) are in the town centre; a duty pharmacy (nöbetçi eczane) operates outside regular hours. Travel insurance is recommended for international visitors.',
    'practical.culture.title': 'Etiquette',
    'practical.culture.text': 'Remove shoes when entering mosques and some museum houses; modest dress is appreciated in religious sites. Ask before photographing people in workshops or private homes.',
    'practical.tips.title': 'Good to know',
    'practical.tips.wifi': 'Free Wi-Fi at hotels & cafés',
    'practical.tips.time': 'TRT (UTC+3)',
    'practical.tips.plug': 'Type C/F, 220V',
    'practical.tips.water': 'Bottled water recommended',
    'practical.tips.taxi': 'Taxis available — use meter or agree fare',
    'practical.tips.tipping': 'Tipping ~5–10% in restaurants is customary',
    'practical.tips.mobile': 'Good mobile coverage — check roaming',
    'practical.tips.smoking': 'Smoking banned indoors',
  },

  tr: {
    'nav.discover': 'Keşfet',
    'nav.travel': 'Ulaşım',
    'nav.visa': 'Vize & giriş',
    'nav.accommodation': 'Konaklama',
    'nav.practical': 'Pratik',
    'footer.rights': '© 2026 SCA26 Safranbolu',
    'footer.email': 'info@sca26-safranbolu.org',
    'footer.credits.photos': 'Fotoğraflar:',
    'footer.credits.info': 'Bilgi:',
    'footer.credits.sources': 'Kaynaklar:',
    'footer.credits.link': 'Resmi kaynaklar',

    'intro.conf': 'SMART CITY APPLICATIONS Uluslararası Konferansı',
    'intro.title': 'Safranbolu\'ya Hoş Geldiniz',
    'intro.lead': 'UNESCO Dünya Mirası · Karabük, Türkiye',
    'intro.text': 'Uluslararası katılımcılar için rehber — ulaşım, konaklama ve Türkiye\'nin en iyi korunmuş Osmanlı kasabalarından birini keşfedin.',
    'intro.detail': 'Safranbolu, yüzyıllık ahşap evleriyle yaşayan bir müze kenttir; akıllı kent inovasyonuyla buluşur. Konferans öncesi veya sonrası geliyorsanız, sorunsuz bir ziyaret için ihtiyacınız olan her şey bu sayfada.',

    'discover.label': 'Miras',
    'discover.title': 'Safranbolu\'yu Keşfet',
    'discover.subtitle': 'Tarih, gezilecek yerler ve yerel lezzetler',
    'discover.history.title': 'Tarihçe ve UNESCO',
    'discover.history.text1': '1994\'te UNESCO Dünya Mirası Listesi\'ne alınan Safranbolu, Karabük\'e bağlı Batı Karadeniz\'deki tarihi bir ilçedir. 1976\'dan beri kentsel sit alanında korunan kentte yaklaşık 2.000 geleneksel Türk evi — bunların 800\'ü yasal koruma altında — camiler, hanlar, hamamlar ve lonca çarşılarıyla birlikte ayakta durmaktadır.',
    'discover.history.text2': 'Bilinen geçmişi MÖ 3000 yıllarına kadar uzanan Safranbolu, antik çağda Paflagonya olarak anılan bölgede yer alır. Hititler, Frigler, Persler, Romalılar, Selçuklular ve Osmanlılar kasabayı şekillendirmiştir. İpek Yolu ticareti ve Cinci Han gibi yapılar yüzyıllar boyunca zanaat ekonomisini zenginleştirmiştir.',
    'discover.history.text3': 'Kent iki tamamlayıcı bölgeye ayrılır: günlük yaşam ve ticaretin sürdüğü alt kışlık semt Şehir (Çarşı) ile yaklaşık 2 km uzaklıktaki yazlık Bağlar — iklim ve Osmanlı aile kültürünün şekillendirdiği bir yerleşim düzeni.',
    'discover.places.label': 'Görülmesi gerek',
    'discover.places.title': 'Gezilecek yerler',
    'discover.gastro.label': 'Gastronomi',
    'discover.dest.oldtown.title': 'Eski Çarşı',
    'discover.dest.oldtown.desc': 'Karabük\'ün en çok ziyaret edilen yerlerinden Safranbolu tarihi merkezi — en az bir gün ayırın. Geziye Kazdağlı Meydanı\'ndan başlayın, Eski Kent\'teki otantik kafelerde mola verin; Cinci Han terasından panoramik manzarayı kaçırmayın.',
    'discover.dest.carsi.title': 'Safranbolu Müzesi',
    'discover.dest.carsi.desc': 'Kale tepesindeki Hükümet Konağı (1904–1906); restore edilerek 2006\'da açıldı. Kültür ve Turizm Bakanlığı tarafından işletilmekte — 31 Aralık 2026\'ya kadar ücretsiz.',
    'discover.dest.cinci.title': 'Tarihi Cinci Hanı ve Hamamı',
    'discover.dest.cinci.desc': 'Sultan I. İbrahim dönemi Kazaskeri Cinci Hoca (Hüseyin Efendi) tarafından 17. yy. ortalarında yapılmış han; avlu havuzlu, iki katlı, 63 odalı restore yapı — giriş kapısı, kilit ve anahtarı Türk demir işçiliğinin ilginç örneklerindendir. 1645\'te yaptırılan Cinci Hamamı Çarşı içinde kadın ve erkek bölümleriyle hâlâ hizmet vermektedir.',
    'discover.dest.hidirlik.title': 'Tarihi Saat Kulesi',
    'discover.dest.hidirlik.desc': '1794–1797\'de inşa edildi; Türkiye\'de içine girilen en eski saat kulelerinden biri.',
    'discover.dest.kanyon.title': 'Tokatlı Kanyonu ve Cam Teras',
    'discover.dest.kanyon.desc': 'Kireçtaşı tabakalarının aşınmasıyla oluşmuş kanyon; İncekaya Su Kemeri ve 80 m yüksekliğinde cam teras; ~9 km yürüyüş parkuru.',
    'discover.dest.magarasi.title': 'Bulak (Mencilis) Mağarası',
    'discover.dest.magarasi.desc': 'Merkeze ~8 km; 6 km uzunluğunda, ilk 400 metresi ziyarete açık — Türkiye\'nin 4. büyük mağarası.',
    'discover.dest.yoruk.title': 'Kaymakamlar Gezi ve Müze Evi',
    'discover.dest.yoruk.desc': '18–19. yüzyıl Osmanlı aile yaşamını ve geleneksel Safranbolu ev mimarisini yansıtan restore edilmiş konak.',
    'discover.dest.yorukvillage.title': 'Yörük Köyü',
    'discover.dest.yorukvillage.desc': 'Safranbolu-Araç yolu üzerinde, merkeze 11 km — 1997\'den beri koruma altındaki "müze köy"; 93 tescilli eser, Muratoğlu Konağı, Sipahioğlu Konağı ve Çamaşırhane.',
    'discover.dest.lokummuseum.title': 'Lokum ve Safran Müzesi',
    'discover.dest.lokummuseum.desc': 'Safranbolu lokumu ve safranın üretim ve geleneklerini anlatan interaktif müze.',
    'discover.dest.kahve.title': 'Türk Kahve Müzesi',
    'discover.dest.kahve.desc': '2013\'te UNESCO kültürel mirası listesine alınan Türk kahvesinin asırlık ekipmanları, değirmenleri ve cezveleri.',
    'discover.dest.tabakhane.title': 'Tabakhane Müzesi',
    'discover.dest.tabakhane.desc': '800 yıllık geçmişe sahip Türkiye\'nin ilk ve tek gezilebilir tabakhanesi — yaklaşık 200 tabakhane arasından günümüze ulaşabilen tek örnek.',
    'discover.gastro.title': 'Yerel lezzetler',
    'discover.gastro.lokum': 'Safranbolu lokumu — 15. yüzyıldan beri Anadolu\'da bilinir; 19. yüzyıldan itibaren Avrupa\'da Turkish Delight adıyla tanınır.',
    'discover.gastro.saffron': 'Safran çayı',
    'discover.gastro.kebab': 'Kuyu kebabı — yer altı fırınında pişirilen kuzu',
    'discover.gastro.perohi': 'Perohi ve yöresel hamur işleri',
    'discover.guides.label': 'Rehberler',
    'discover.guides.title': 'Gezi rehberleri ve haritalar',
    'discover.guides.subtitle': 'Safranbolu Turizm Danışma Bürosu resmi PDF rehberleri',
    'discover.guides.rehber.tr': 'Safranbolu rehberi (Türkçe)',
    'discover.guides.rehber.en': 'Safranbolu rehberi (İngilizce)',
    'discover.guides.map.tr': 'Şehir haritası (Türkçe)',
    'discover.guides.map.en': 'Şehir haritası (İngilizce)',
    'discover.guides.more': 'Tüm rehberler ve gezi programı — resmi sayfa →',

    'travel.label': 'Nasıl gelinir',
    'travel.title': 'Ulaşım',
    'travel.subtitle': 'Safranbolu Turizm Danışma Bürosu resmi bilgileri',
    'travel.intro': 'Safranbolu ilçesine ulaşım karayolu ile mümkündür. İlçeye günün belirli saatlerinde birçok otobüs firması tarafından ulaşım imkânı sağlanmaktadır. Karabük il merkezine gelen araçların büyük bir kısmı Safranbolu\'ya da uğramaktadır.',
    'travel.air.title': 'Hava yolu ile',
    'travel.air.ankara.title': 'Ankara Esenboğa Havalimanı',
    'travel.air.ankara.text': 'Safranbolu\'ya 234 km (~2 saat 30 dk). İnişten sonra otobüs veya özel araçla 2–3 saatlik kara yolu yolculuğu gerekir.',
    'travel.air.istanbul.title': 'İstanbul Atatürk & Sabiha Gökçen',
    'travel.air.istanbul.text': 'Safranbolu\'ya 441 km (~5 saat). İnişten sonra otobüs veya özel araçla 5–6 saatlik kara yolu yolculuğu gerekir.',
    'travel.air.alt.title': 'Zonguldak & Kastamonu havalimanları',
    'travel.air.alt.text': 'Alternatif seçenekler — Zonguldak 110 km (~2 saat 10 dk), Kastamonu 111 km (~2 saat).',
    'travel.distances.title': 'Ulaşım mesafeleri ve süreleri',
    'travel.table.route': 'Güzergah',
    'travel.table.distance': 'Mesafe',
    'travel.table.duration': 'Süre',
    'travel.table.village': 'Köy',
    'travel.road.title': 'Karayolu ile ulaşım',
    'travel.road.text': 'Safranbolu\'ya karayolu ile üç ayrı yönden ulaşmak mümkündür. Ankara–İstanbul karayolunun Gerede kesiminden ayrılarak 82 km sonra Karabük\'e, Karabük\'ten 8 km sonra Safranbolu\'ya varılır. Kuzeyde Bartın 74 km, doğuda Kastamonu 105 km uzaklıktadır.',
    'travel.bus.title': 'Safranbolu\'ya seferi olan otobüs firmaları',
    'travel.bus.text': 'Aşağıdaki şehirlerarası otobüs firmaları Safranbolu\'ya düzenli sefer yapmaktadır:',
    'travel.villages.title': 'Çevredeki köylerin merkeze uzaklıkları',
    'travel.dolmus.title': 'Safranbolu ↔ Yörük Köyü dolmuş seferleri',
    'travel.dolmus.from': 'Safranbolu\'dan',
    'travel.dolmus.return': 'Yörük Köyü\'nden',
    'travel.visa.title': 'Vize ve giriş koşulları',
    'travel.visa.subtitle': 'T.C. Dışişleri Bakanlığı resmi bilgileri',
    'travel.visa.intro': 'Elektronik Vize (e-Vize) sistemi, ziyaretçilerin evisa.gov.tr üzerinden yaklaşık üç dakikada, internet bağlantısı olan her yerden 7/24 vize almasını sağlar.',
    'travel.visa.evisa': 'e-Vize yalnızca turizm ve ticari seyahatler için geçerlidir. Çalışma, eğitim ve diğer amaçlar için Türkiye büyükelçiliği veya konsolosluğuna başvurulmalıdır.',
    'travel.visa.passport': 'Pasaportunuzun Türkiye\'ye varış tarihinizden itibaren en az 6 ay geçerli olması gerekir. Ayrıca vize veya e-Vizedeki kalış süresinden en az 60 gün daha uzun geçerli olmalıdır (muaf uyruklar hariç).',
    'travel.visa.stay': 'Geçerli bir vize veya e-Vize ile 90 güne kadar ayrıca oturma izni gerekmez.',
    'travel.visa.check': 'Koşullar uyruğa göre değişir — bazı ülkeler vizeden muaf, diğerleri önceden e-Vize veya yapışkan vize almalıdır.',
    'travel.visa.link': 'evisa.gov.tr →',
    'travel.visa.mfa': 'Dışişleri vize bilgileri →',

    'accom.label': 'Nerede kalınır',
    'accom.title': 'Konaklama',
    'accom.subtitle': 'Safranbolu ve Karabük ilinde resmi kayıtlı tesisler',
    'accom.intro': 'Safranbolu\'da belgeli oteller, pansiyonlar ve kamu misafirhaneleri bulunmaktadır. Aşağıdaki listeler Kültür ve Turizm Bakanlığı resmi kayıtlarından alınmıştır.',
    'accom.stats.title': 'Kapasite özeti',
    'accom.stats.subtitle': 'Karabük ili konaklama istatistikleri',
    'accom.stats.area': 'Bölge',
    'accom.stats.facilities': 'Tesis sayısı',
    'accom.stats.rooms': 'Oda sayısı',
    'accom.stats.beds': 'Yatak sayısı',
    'accom.stats.safranbolu': 'Safranbolu ilçesi',
    'accom.stats.merkez': 'Karabük merkez',
    'accom.stats.province': 'Karabük il geneli',
    'accom.licensed.title': 'Turizm işletme belgeli tesisler',
    'accom.licensed.desc': 'Karabük ilinde 46 kayıtlı tesis',
    'accom.simple.title': 'Basit konaklama belgeli tesisler',
    'accom.simple.desc': 'Karabük ilinde 60 kayıtlı tesis',
    'accom.public.title': 'Kamu misafirhaneleri',
    'accom.public.desc': 'Karabük ilinde 9 kamu misafirhanesi',

    'sources.label': 'Kaynaklar',
    'sources.title': 'Resmi kaynaklar',
    'sources.subtitle': 'Bu sayfadaki bilgiler aşağıdaki resmi web sitelerinden alınmıştır',
    'sources.ktb.title': 'Safranbolu Turizm Danışma Bürosu',
    'sources.ktb.transport': 'Ulaşım',
    'sources.ktb.accommodation': 'Konaklama tesisleri',
    'sources.ktb.licensed': 'Turizm işletme belgeli tesisler listesi',
    'sources.ktb.simple': 'Basit konaklama belgeli tesisler listesi',
    'sources.ktb.public': 'Kamu misafirhaneleri',
    'sources.ktb.capacity': 'İl geneli kapasite istatistikleri',
    'sources.ktb.guides': 'Gezi rehberleri ve gezi programı',
    'sources.other.title': 'Diğer resmi kaynaklar',
    'sources.other.photos': 'Safranbolu Belediyesi — fotoğraf galerisi',
    'sources.other.cinci': 'Tarihi Cinci Hanı ve Hamamı',
    'sources.other.oldtown': 'Tarihi Çarşı (Eski Çarşı)',
    'sources.other.gov': 'Safranbolu Kaymakamlığı — ilçe bilgileri',
    'sources.other.tokatli': 'Tokatlı Kanyonu',
    'sources.other.teras': 'Cam Teras',
    'sources.other.lokum': 'Safranbolu lokumu',
    'sources.other.visa': 'Dışişleri Bakanlığı — vize bilgileri',
    'sources.other.evisa': 'e-Vize başvuru sistemi',
    'sources.other.museum': 'Müze kent Safranbolu',
    'sources.other.sights': 'Turistik ilgi noktaları',

    'practical.label': 'Temel bilgiler',
    'practical.title': 'Pratik Bilgiler',
    'practical.subtitle': 'Hava durumu, ödeme, sağlık, yerel adetler ve iletişim',
    'practical.intro': 'Safranbolu tarihi merkezi kompakt ve yürüyerek gezilebilir; ancak arnavut kaldırımlı sokaklar ve engebeli arazi rahat ayakkabı gerektirir. Eski Kent\'teki çoğu mekân Kazdağlı Meydanı\'na yürüme mesafesindedir.',
    'practical.weather.title': 'Hava durumu',
    'practical.weather.text': 'Konferans dönemi (sonbahar): gündüz ~18°C, akşamları ~8°C. Yağmur olası — hafif ceket, şemsiye ve rahat yürüyüş ayakkabısı getirin.',
    'practical.weather.high': 'Gündüz ~18°C',
    'practical.weather.low': 'Gece ~8°C',
    'practical.money.title': 'Ödeme',
    'practical.money.text1': 'Para birimi Türk Lirası\'dır (TRY). Temassız kartlar otellerde, restoranlarda ve büyük dükkanlarda geçerlidir.',
    'practical.money.text2': 'Çarşı tezgahları, lokumcular, dolmuş ücretleri ve küçük satıcılar için nakit bulundurun. ATM ve döviz büroları merkezde ve otogar yakınındadır.',
    'practical.emergency.title': 'Acil durum',
    'practical.emergency.112': '112 — ambulans, polis ve itfaiye (tek acil numara)',
    'practical.emergency.176': '176 — Turizm Bilgilendirme Hattı',
    'practical.emergency.support': 'Konferans desteği',
    'practical.emergency.support.text': 'SCA26 sırasında yerinde yardım için yerel organizasyon ekibiyle iletişime geçin:',
    'practical.emergency.email': 'local-support@sca26-safranbolu.org',
    'practical.lang.title': 'Dil',
    'practical.lang.text': 'Resmi dil Türkçedir. Otellerde, müzelerde ve turistik işletmelerde İngilizce genellikle anlaşılır; birkaç Türkçe ifade takdir edilir.',
    'practical.transport.title': 'Ulaşım',
    'practical.transport.text': 'Eski Çarşı en iyi yürüyerek gezilir. Dolmuşlar Safranbolu–Yörük Köyü arasında çalışır; şehirlerarası otobüsler Karabük yolu üzerindeki otogardan kalkar.',
    'practical.health.title': 'Sağlık',
    'practical.health.text': 'Eczaneler merkezdedir; mesai dışında nöbetçi eczane hizmeti vardır. Yurtdışından gelen ziyaretçiler için seyahat sigortası önerilir.',
    'practical.culture.title': 'Görgü kuralları',
    'practical.culture.text': 'Cami ve bazı müze evlerine girerken ayakkabı çıkarılır; dini mekânlarda mütevazı giyim takdir edilir. Atölye veya özel evlerde fotoğraf çekmeden önce izin isteyin.',
    'practical.tips.title': 'Bilmeniz gerekenler',
    'practical.tips.wifi': 'Oteller ve kafelerde ücretsiz Wi-Fi',
    'practical.tips.time': 'TRT (UTC+3)',
    'practical.tips.plug': 'C/F tipi, 220V',
    'practical.tips.water': 'Şişe su önerilir',
    'practical.tips.taxi': 'Taksi mevcut — taksimetre veya anlaşmalı ücret',
    'practical.tips.tipping': 'Restoranlarda ~%5–10 bahşiş yaygın',
    'practical.tips.mobile': 'Mobil kapsama iyi — roaming kontrol edin',
    'practical.tips.smoking': 'Kapalı alanlarda sigara yasak',
  }
};

const metaContent = {
  en: {
    title: 'SCA26 Safranbolu — Visitor Guide | SMART CITY APPLICATIONS Conference',
    description: 'Official visitor guide for SCA26 in Safranbolu, Turkey — a UNESCO World Heritage city. Travel routes, visa, accommodation, heritage sights, local food, and practical tips for international conference attendees.',
    ogLocale: 'en_US',
    imageAlt: 'Crystal Terrace overlooking Tokatlı Canyon, Safranbolu',
  },
  tr: {
    title: 'SCA26 Safranbolu — Ziyaretçi Rehberi | Akıllı Şehir Uygulamaları Konferansı',
    description: 'SCA26 konferansı için resmi Safranbolu ziyaretçi rehberi — UNESCO Dünya Mirası kenti. Ulaşım, vize, konaklama, tarihî mekânlar, yerel lezzetler ve pratik bilgiler.',
    ogLocale: 'tr_TR',
    imageAlt: 'Tokatlı Kanyonu manzaralı Cam Teras, Safranbolu',
  },
};

function setMetaContent(name, content, attr = 'name') {
  const el = document.querySelector(`meta[${attr}="${name}"]`);
  if (el) el.setAttribute('content', content);
}

function updatePageMeta(lang) {
  const meta = metaContent[lang];
  if (!meta) return;
  document.title = meta.title;
  setMetaContent('description', meta.description);
  setMetaContent('og:title', meta.title, 'property');
  setMetaContent('og:description', meta.description, 'property');
  setMetaContent('og:locale', meta.ogLocale, 'property');
  setMetaContent('twitter:title', meta.title);
  setMetaContent('twitter:description', meta.description);
  setMetaContent('twitter:image:alt', meta.imageAlt);
  setMetaContent('og:image:alt', meta.imageAlt, 'property');
}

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

  updatePageMeta(lang);

  if (typeof initAccommodation === 'function') initAccommodation();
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

  const scrollTargets = document.querySelectorAll('section[id], .scroll-target[id]');
  const navLinks = document.querySelectorAll('.nav a, .nav-mobile a');

  function highlightNav() {
    let current = '';
    scrollTargets.forEach(target => {
      if (window.scrollY >= target.offsetTop - 80) {
        current = target.id;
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

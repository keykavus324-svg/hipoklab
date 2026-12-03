/* ===========================================================================
   HipokLab — Genişletilmiş Ders Notları Kütüphanesi (Ek Paket 1)
   Not: "Solunum Fizyolojisi" konusu ana kütüphanede (RESPIRATORY) yer aldığı için
   bu pakette tekrarlanmaz.
   Anatomi, Fizyoloji, Biyokimya, Histoloji ve Patoloji derslerinden
   kapsamlı konu anlatımları. Her not; başlıklar, paragraflar, karşılaştırma
   tabloları, klinik korelasyon kutuları ve "Sınav Spotu" kutularından oluşur.
   Spot kutuları flashcard motoruna otomatik olarak kart üretir.
   =========================================================================== */

import type { ContentBlock, LibraryResource } from '../types/hipoklab';

/* ---------------------------------------------------------------------------
   Yerel yardımcılar (libraryData.ts ile döngüsel bağımlılığı önlemek için)
--------------------------------------------------------------------------- */

let slugCounter = 1000;

function slugify(text: string): string {
  slugCounter += 1;
  const base = text
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${base || 'bolum'}-${slugCounter}`;
}

const h = (text: string): ContentBlock => ({ id: slugify(text), type: 'heading', text });
const p = (text: string): ContentBlock => ({ type: 'paragraph', text });
const li = (...items: string[]): ContentBlock => ({ type: 'list', items });
const clinical = (text: string, title?: string): ContentBlock => ({ type: 'clinical', text, title });
const spot = (text: string): ContentBlock => ({ type: 'spot', text });
const table = (headers: string[], rows: string[][], caption?: string): ContentBlock => ({
  type: 'table',
  headers,
  rows,
  caption,
});

/* Kurul adları — libraryData.ts içindeki COMMITTEES ile birebir aynı olmalıdır. */
const K1 = '1. Kurul — Hücre, Doku ve Hareket Sistemi';
const K2 = '2. Kurul — Duyu Sistemleri ve Nörobilim';
const K3 = '3. Kurul — Kardiyovasküler ve Solunum Sistemleri';
const K4 = '4. Kurul — Gastrointestinal ve Üriner Sistemler';
const K5 = '5. Kurul — Endokrin, Üreme ve Bağışıklık';

const AUTHOR = 'HipokLab Akademik Kurul';
const UPDATED = '2026-11-24';

/* ===========================================================================
   EK NOT 1 — Brakiyal Pleksus ve Üst Ekstremite Sinir Yaralanmaları
   =========================================================================== */

export const BRAKIAL_PLEKSUS: LibraryResource = {
  id: 'brakiyal-pleksus',
  title: 'Brakiyal Pleksus ve Üst Ekstremite Sinir Yaralanmaları',
  subtitle: 'Kök-tronkus-kord organizasyonu, terminal dalların dağılımı, Erb ve Klumpke felçleri',
  term: 'Dönem 2',
  committee: K2,
  course: 'Anatomi',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 24,
  blocks: [
    h('Giriş: Brakiyal Pleksus Neden Önemlidir?'),
    p(
      'Brakiyal pleksus (plexus brachialis), C5-T1 spinal sinir köklerinin önde ve arkada oluşan rami ventralis ve ramus dorsalis dallarının karmaşık bir ağıdır. Üst ekstremitenin tüm duyu ve motor inervasyonunu sağlar; omuz, kol, ön kol ve elin kaslarını innerve eder. Üst ekstremitede görülen güç kaybı, uyuşma veya ağrı şikâyetlerinin büyük çoğunluğunun arkasında pleksusun ya da dallarının bir sorunu vardır.',),
    p(
      'Pleksusun klinik önemi üç başlıkta toplanır: (1) travmatik yaralanma desenleri (doğum travması, motosiklet kazası, çekiçleme), (2) radyal/median/ulnar sinir gibi tek sinir yaralanmalarının kökeni, (3) brakiyal pleksus blokları gibi anestezi uygulamalarının anatomik temeli. Sınavlarda en sık sorulan kısım yaralanma desenlerinin kök seviyesine göre ayrımıdır.',
    ),

    h('Pleksusun Organizasyonu: Kökten Dala'),
    p(
      'Pleksus beş aşamada organize olur: kökler (roots, C5-T1), trunklar (troncus superior C5-C6, troncus medius C7, troncus inferior C8-T1), divizyonlar (divisio anterior ve posterior — her trunktan iki divizyon), kordlar (fasciculus lateralis, posterior ve medialis — aksiller artere göre konumlanır) ve son olarak beş terminal dal.',),
    li(
      'Fasciculus lateralis: C5-C7 köklerinden gelir; musculocutaneus ve medianusun lateral kökünü verir.',
      'Fasciculus posterior: tüm köklerden (C5-T1) katkı alır; axillaris ve radialis sinirlerini verir.',
      'Fasciculus medialis: C8-T1 köklerinden gelir; ulnaris siniri ve medianusun medial kökünü verir.',
    ),
    table(
      ['Terminal Dal', 'Köken (Kord)', 'Motor İşlev', 'Duyu Alanı'],
      [
        ['N. musculocutaneus', 'Fasciculus lateralis (C5-C6)', 'Biceps brachii, brachialis, coracobrachialis', 'Ön kolun lateral yüzü (n. cutaneus antebrachii lateralis)'],
        ['N. medianus (C5-T1)', 'Lateral + medial kord', 'Ön kol fleksörleri (pronator teres hariç hepsi tam), tenar kaslar', 'El avuç içi lateral 3,5 parmak'],
        ['N. ulnaris (C8-T1)', 'Fasciculus medialis', 'FCU, FDP pars medialis, el içi kasların çoğu', 'El avuç içi medial 1,5 parmak, el dorsali medial'],
        ['N. radialis (C5-T1)', 'Fasciculus posterior', 'Tüm ekstansörler (brachioradialis dahil)', 'Kol/ön kol dorsali, el dorsali lateral (T1 hariç)'],
        ['N. axillaris (C5-C6)', 'Fasciculus posterior', 'Deltoideus, teres minor', 'Deltoid bölgesi (regio deltoidea)'],
      ],
      'Brakiyal pleksusun beş terminal dalının özet tablosu',
    ),
    spot(
      'Medianus siniri el yaralanmalarında kritiktir: tenar kasların felcinde "maymun eli" (ape hand) deformitesi oluşur; avuç içi lateral 3,5 parmakta duyu kaybı ve O pouce testi pozitiftir. Ön kolda FDP ve FDS paralizisi nedeniyle yumruk yapılamaz.',
    ),

    h('Klinik Yaralanma Desenleri: Erb ve Klumpke'),
    p(
      'Pleksus yaralanmaları kök seviyesine göre iki klasik desene ayrılır. Üst trunk yaralanması (Erb-Duchenne) C5-C6 köklerini; alt trunk yaralanması (Klumpke) C8-T1 köklerini etkiler. Doğum travmasında omuz distosikasyonu (shoulder dystocia) Erb; kolun aşırı gerilmesi (supraabduksiyon) Klumpke desenine yol açar.',),
    table(
      ['Özellik', 'Erb-Duchenne (C5-C6)', 'Klumpke (C8-T1)'],
      [
        ['Mekanizma', 'Başın karşı tarafa, omuzun aşağı itilmesi', 'Kolun aşırı abduksiyonla gerilmesi'],
        ['Tutulan kaslar', 'Deltoid, biceps, brachialis, brachioradialis, supraspinatus, infraspinatus', 'El içi kaslar, FDP ve FCU pars medialis'],
        ['Pozisyon', 'İnternal rotasyon, adduksiyon, dirsek ekstansiyonu — "bekçi pozisyonu / waiter\'s tip"', 'Klumpke pençesi — parmaklar fleksiyonda, el bileği nötr'],
        ['Duyu kaybı', 'Ön kol lateral yüzü', 'El medial yüzü ve medial 1,5 parmak'],
        ['Eşlik eden bulgu', '—', 'Horner sendromu (T1 sempatik lifleri etkilenirse)'],
      ],
      'Pleksusun üst ve alt trunk yaralanmalarının karşılaştırması',
    ),
    clinical(
      'Motosiklet kazasında kolun aşırı gerilmesi ile oluşan üst trunk yaralanmasında hasta kolu iç rotasyonda, dirsek ekstansiyonunda tutar ve biseps refleksi kaybolur. Aynı hastada akromioklaviküler çıkık eşlik ediyorsa pleksus yaralanması gözden kaçabilir; her zaman tam nörolojik muayene gerekir.',
      'Travma kliniği',
    ),
    spot(
      'Erb-Duchenne = C5-C6 → "waiter\'s tip" (garson eli) pozisyonu: kol adduksiyon, internal rotasyon, dirsek ekstansiyon, bilek fleksiyon. Klumpke = C8-T1 → klumpke pençesi + Horner sendromu riski.',
    ),

    h('Tek Sinir Yaralanmalarının Ayırıcı Tanısı'),
    p(
      'Kolun farklı bölgelerindeki travmalar farklı sinirleri hedef alır. Üst kol orta şaft kırıkları radialis (spiral oluğa baskı), medial epikondil kırıkları ulnaris, ön kol kırıkları anterior interosseus (medianus dalı) yaralanmasına yol açar. El bileği kesilerinde ulnaris ve medianus birlikte etkilenebilir.',),
    li(
      'N. radialis yaralanması: "bilek düşmesi" (wrist drop) — ekstansörler felç olur, duyu kaybı minimaldir (dorsal duyu dalları erken ayrılır).',
      'N. ulnaris yaralanması: "claw hand" (pençe el) — 4-5. parmaklarda interfalangeal ekstansiyon kaybı; Froment testi pozitif.',
      'N. medianus yaralanması: "ape hand" — tenar atrofi, opponens pollicis kaybı; uzun süre sonra "maymun eli" görünümü.',
      'N. axillaris yaralanması: deltoid atrofisi, abduksiyon güçsüzlüğü, omuz lateralinde duyu kaybı.',
    ),
    spot(
      'Bilek düşmesi = radialis; pençe el (claw hand) = ulnaris; maymun eli (ape hand) = medianus; abduksiyon kaybı + omuzda duyu kaybı = axillaris. Bu dört eşleşme sınavların değişmez sorusudur.',
    ),

    h('Özet ve Sınav İçin Kısa Hatırlatmalar'),
    li(
      'Pleksus C5-T1 köklerinden oluşur; trunklar → divizyonlar → kordlar → 5 terminal dal.',
      'Fasciculus posterior hem axillaris hem radialis sinirini verir — "arkadan çıkan iki sinir".',
      'Erb (üst trunk) bekçi pozisyonu; Klumpke (alt trunk) pençe el + Horner.',
      'Medianus elin "duyusal avucu", ulnaris elin "motor gücü" kabul edilir.',
    ),
    spot(
      'Brakiyal pleksusta fasciculuslar aksiller artere göre adlandırılır: lateralis (lateralde), medialis (medialde), posterior (arkada). "Lateral kord medial kordun lateralindedir" — klasik sınav tuzağıdır.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 2 — İnguinal Bölge ve Herniler
   =========================================================================== */

export const INGUINAL_BOLGE: LibraryResource = {
  id: 'inguinal-bolge',
  title: 'İnguinal Bölge ve Herniler',
  subtitle: 'Kasık kanalının duvarları, Hasselbach üçgeni, indirekt-direkt-femoral herni ayrımı',
  term: 'Dönem 2',
  committee: K1,
  course: 'Anatomi',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 20,
  blocks: [
    h('Giriş: Kasık Bölgesi Neden Sürekli Sorulur?'),
    p(
      'İnguinal bölge (kasık bölgesi), karın duvarının en zayıf bölgesidir ve herni (fıtık) görülme sıklığı en yüksek alandır. İnguinal herniler tüm hernilerin yaklaşık %75\'ini oluşturur. Klinikte ağrı, şişlik ve strangülasyon riski nedeniyle cerrahi acil oluşturabilir; bu yüzden anatomisinin kusursuz bilinmesi gerekir.',),
    p(
      'İnguinal kanal (canalis inguinalis), karın duvarının oblik kaslarının liflerinin arasında yer alan, yaklaşık 4 cm uzunluğunda bir geçittir. Erkekte spermatic kord, kadında ligamentum uteri yuvarlak ligamenti (lig. teres uteri) buradan geçer. Kanalın iki ağzı, dört duvarı vardır ve herni tipleri tam olarak bu sınırlarla tanımlanır.',),

    h('İnguinal Kanalın Sınırları'),
    li(
      'Anulus inguinalis superficialis (dış halka): eksternal oblik aponörozundaki üçgen boşluk; superior ve inferior crus ile sınırlanır.',
      'Anulus inguinalis profundus (iç halka): transversalis fasyanın abdominal duvardaki açıklığı; inferior epigastrik arterin lateralinde yer alır.',
      'Ön duvar: eksternal oblik aponöroz (lateralde eksternal oblik kas lifleri)',
      'Arka duvar: transversalis fasya (medialde conjoint tendon / inguinal falx)',
      'Üst duvar: transversus abdominis ve internal oblik kasların kemeri',
      'Alt duvar: lig. inguinale (Poupart ligamenti)',
    ),
    spot(
      'İnguinal kanalın arka duvarı medialde conjoint tendon (falx inguinalis) ile güçlenir. Conjoints tendon zayıf olanlarda direkt herni riski artar — bu, herni tipini belirleyen en önemli anatomik unsurdur.',
    ),

    h('Üç Herni Tipi ve Ayırıcı Tanı'),
    p(
      'İnguinal herniler inferior epigastrik artere göre ikiye ayrılır: arterin lateralindekiler indirekt (oblik), medialindekiler direkt hernidir. Üçüncü önemli tip femoral hernidir ve lig. inguinalenin altından femoral kanala doğru uzanır. Ayırıcı tanıda en kritik nokta herninin anulus inguinalis superficialise göre konumu ve pubik tüberkül ile ilişkisidir.',),
    table(
      ['Özellik', 'İndirekt İnguinal', 'Direkt İnguinal', 'Femoral'],
      [
        ['Geçiş yeri', 'Anulus profundus → kanal → anulus superficiellis', 'Hasselbach üçgeninden doğrudan öne', 'Canal femoral (lacuna vasorum)'],
        ['Epigastrik artere göre', 'Lateral', 'Medial', 'Lig. inguinale altı'],
        ['Sıklık', 'En sık (%60-70); her yaşta', 'Orta yaş/ileri yaş; erkeklerde', 'Daha nadir; kadınlarda görece sık'],
        ['Pubik tüberküle göre', 'Üst-orta-üst', 'Üst-orta-alt (tüberküle bitişik)', 'Alt-orta-alt'],
        ['Skrotuma uzanma', 'Sıklıkla uzanır', 'Nadiren uzanır', 'Uzanmaz (femoral şişlik)'],
        ['Strangülasyon riski', 'Orta', 'Düşük', 'En yüksek'],
      ],
      'İnguinal ve femoral hernilerin karşılaştırma tablosu',
    ),
    clinical(
      'Yaşlı bir kadında kasıkta ağrılı, sıkışmış bir kitle ile başvuruda femoral herni ilk akla gelmelidir; strangülasyon riski en yüksek herni tipi olduğu için cerrahi acil değerlendirme gerekir. Genç erkeklerde skrotuma uzanan, öksürürle artan şişlik ise indirekt herni ile uyumludur.',
      'Acil değerlendirme',
    ),
    spot(
      'Femoral herni: kadınlarda daha sık, strangülasyon riski en yüksek, lig. inguinalenin altından geçer. İndirekt herni: en sık herni tipi, anulus profundustan girer, skrotuma uzanabilir. Direkt herni: Hasselbach üçgeninden, nadiren strangüle olur.',
    ),

    h('Hasselbach Üçgeni (Üçgen Fossa Inguinalis)'),
    p(
      'Hasselbach (Hesselbach) üçgeni direkt hernilerin çıktığı anatomik bölgedir. Sınırları: lateralde inferior epigastrik arter (veya vena), medialde rectus abdominis kasının lateral kenarı, altta lig. inguinalenin superior kenarıdır. Üçgenin tabanı transversalis fasya ve conjoint tendondur; bu yapılar zayıfladığında direkt herni gelişir.',),
    li(
      'İndirekt herni = kanalın "kapısından" (anulus profundus) girer — doğuştan açık kalan processus vaginalisten kaynaklanabilir.',
      'Direkt herni = duvarın "zayıf noktasından" (Hasselbach üçgeni) dışarı fırlar — karın içi basıncının kronik artışı (öksürük, kabızlık, ağır kaldırma) ile tetiklenir.',
    ),
    spot(
      'Hasselbach üçgeninin sınırları: Lateral — inferior epigastrik arter; Medial — rectus abdominis lateral kenarı; Alt — lig. inguinal. "DAM" kısayolu: Deep epigastric (lateral), Arcuate line/Rectus (medial), Medial inguinal ligament (inferior).',
    ),

    h('Klinik Muayene ve Cerrahi Notlar'),
    p(
      'Ayakta muayene altın standarttır; hastaya öksürmesi söylenerek kitle palpasyonu yapılır. Direkt herni parmakla anulus superficialisten geriye itildiğinde öksürürle tekrar fırlar; indirekt hernide parmak anulus superficialisi tıkar ve herni engellenir. Cerrahi onarım açık (Lichtenstein) veya laparoskopik (TEP/TAPP) yapılabilir; inguinal kanalın posterior duvarı yama ile güçlendirilir.',),
    clinical(
      'İnguinal herni onarımında saklanabilecek bir tuzak: femoral herniler inguinal herni olarak yanlış tanımlanabilir ve ameliyat planı farklıdır. Kadın hastada kasık fıtığı şüphesinde femoral kanal mutlaka değerlendirilmelidir.',
      'Cerrahi tuzak',
    ),
    spot(
      'İndirekt herni = processus vaginalis kalıntısı (konjenital); direkt herni = transversalis fasya zayıflığı (edinsel). Ayırıcı muayene: parmak anulus superficialise konur — indirekt herni parmakla tıkanır, direkt herni tıkanmaz.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 4 — Asit-Baz Dengesi ve Klinik Yorum
   =========================================================================== */

export const ASIT_BAZ: LibraryResource = {
  id: 'asit-baz',
  title: 'Asit-Baz Dengesi ve Klinik Yorum',
  subtitle: 'Henderson-Hasselbalch, kompanzasyon mekanizmaları, aniyon gap ve altı temel bozukluk',
  term: 'Dönem 3',
  committee: K4,
  course: 'Fizyoloji',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 24,
  blocks: [
    h('Giriş: Asit-Baz Dengesi Neden Hayat Kurtarır?'),
    p(
      'Kan pH\'ı 7,35-7,45 gibi dar bir aralıkta tutulur; bu aralığın dışına çıkılması (asidoz <7,35, alkaloza >7,45) enzim aktivitelerini, membran potansiyellerini ve ilaç etkinliğini bozar. Vücudun üç tamponlama sistemi vardır: bikarbonat (HCO₃⁻/H₂CO₃) tamponu, protein tamponları (özellikle hemoglobin) ve fosfat tamponu. Böbrekler günlerde, akciğerler ise saniyeler içinde kompanzasyon yapar.',),
    p(
      'Henderson-Hasselbalch denklemi bu ilişkinin matematiksel ifadesidir: pH = 6,1 + log([HCO₃⁻] / (0,03 × PaCO₂)). Denklem iki değişken gösterir: metabolik bileşen (HCO₃⁻) ve respiratuar bileşen (PaCO₂). Bir kan gazında her ikisi birlikte değerlendirilerek bozukluğun kaynağı ve kompanzasyonun yeterliliği belirlenir.',),

    h('Altı Temel Asit-Baz Bozukluğu'),
    table(
      ['Bozukluk', 'pH', 'HCO₃⁻', 'PaCO₂', 'Örnek Neden'],
      [
        ['Metabolik asidoz', '↓', '↓', '↓ (kompanze)', 'DKA, laktik asidoz, CRF, ishal'],
        ['Metabolik alkaloza', '↑', '↑', '↑ (kompanze)', 'Kusma, diüretik, Conn sendromu'],
        ['Respiratuar asidoz', '↓', '↑ (kompanze)', '↑', 'KOAH, solunum yetmezliği, opioid'],
        ['Respiratuar alkaloza', '↑', '↓ (kompanze)', '↓', 'Hiperventilasyon, anksiyete, emboli, aspirin'],
      ],
      'Dört temel bozukluk ve kompanzasyon yönleri',
    ),
    spot(
      'Kural: metabolik bozuklukta PaCO₂ aynı yönde kompanze olur (asidozda hiperventilasyonla PaCO₂ düşer); respiratuar bozuklukta HCO₃⁻ aynı yönde değişir. pH her zaman bozuluğun kaynağını gösterir: pH düşükse asidoz, yüksekse alkaloza vardır.',
    ),

    h('Aniyon Gap (Anyon Gap)'),
    p(
      'Aniyon gap = Na⁺ − (Cl⁻ + HCO₃⁻); normal değeri 8-12 mEq/L\'dir. Ölçülemeyen anyonların (albumin, laktat, keton cisimcikleri, üremik atıklar) düzeyini yansıtır. Metabolik asidozda aniyon gap\'in yüksek mi normal mi olduğunun bilinmesi ayırıcı tanıyı hızla daraltır.',),
    table(
      ['Aniyon Gap Yüksek (>12)', 'Aniyon Gap Normal (8-12)'],
      [
        ['MUDPILES: Metanol, Üremi (CRF), Diabetik ketoasidoz, Propilen glikol, İnhibitörler (aspirin), Laktik asidoz, Etilen glikol, Salisilat'],
        ['HARDUPS: Hiperaldosteronizm, Renal tübüler asidoz, Diare (iskalı kayıp), Uretero-enterostomi, Pancreas fistülü, Salin yükleme'],
      ],
      'Metabolik asidozda aniyon gap\'e göre ayırıcı tanı',
    ),
    clinical(
      'Bir DK vakasında kan gazında pH 7,18, HCO₃⁻ 9 mEq/L, PaCO₂ 22 mmHg görülür: metabolik asidoz var, PaCO₂ 22\'ye düşerek (normal 40) kompanze etmiş. Aniyon gap hesaplandığında (Na 138 − (Cl 100 + HCO₃ 9) = 29) yüksek gap asidozu doğar — keton cisimcikleri (beta-hidroksibutirat) yükseldiği için tipik DK tablosu.',
      'Kan gazı yorumu örneği',
    ),

    h('Kompanzasyon Formülleri ve Klinik Yaklaşım'),
    p(
      'Kompanzasyonun yeterliliği basit formüllerle kontrol edilir. Metabolik asidozda beklenen PaCO₂ = (1,5 × HCO₃⁻) + 8 ± 2 (Winter formülü). Hesaplanandan düşük PaCO₂ ek respiratuar alkalozu, yüksek PaCO₂ ise ek respiratuar asidozu gösterir. Kronik respiratuar asidozda HCO₃⁻ her 10 mmHg PaCO₂ artışında ~3,5 mEq/L yükselir; akut dönemde ise bu artış ~1 mEq/L ile sınırlıdır.',),
    li(
      'Metabolik alkalozada kompanzasyon sınırlıdır: PaCO₂ nadiren 55 mmHg\'yi aşar (solunum merkezi hipoksi ile sınırlanır).',
      'İdrar klor (spot idrar Cl⁻) metabolik alkalozun sebebini ayırır: Cl⁻ düşük (duyarlı alkaloza) — kusma, diüretik; Cl⁻ yüksek (dirençli) — hiperaldosteronizm, Cushing.',
      'Kan gazı yorumunda her zaman önce pH, sonra hangi bileşenin pH ile aynı yönde değiştiği (primer bozukluk), ardından kompanzasyonun uygunluğu kontrol edilir.',
    ),
    spot(
      'Winter formülü: beklenen PaCO₂ = 1,5 × HCO₃⁻ + 8 (±2). Ölçülen PaCO₂\'den düşükse ek respiratuar alkaloz, yüksekse ek respiratuar asidoz var demektir — karışık bozuklukların tespitinde tek kurtarıcı formüldür.',
    ),
    spot(
      'Akut respiratuar asidozda HCO₃⁻ her 10 mmHg PaCO₂ artışında ~1 mEq/L, kronikte ~3,5 mEq/L yükselir. HCO₃⁻ 30 ve PaCO₂ 70 ise (kronik KOAH) uyumlu; HCO₃⁻ 24 ise akut dekompanzasyon düşünülmelidir.',
    ),

    h('Özet'),
    li(
      'pH\'ı belirleyen HCO₃⁻/PaCO₂ oranıdır; her bozuklukta kompanzasyon aynı yönde olur.',
      'Aniyon gap metabolik asidozun ayırıcı tanısında ilk adımdır.',
      'Karışık bozukluklar Winter formülü ve klinik bağlamla açığa çıkar.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 5 — Karbonhidrat Metabolizması: Glikolizden Krebs'e
   =========================================================================== */

export const KARBONHIDRAT_METABOLIZMASI: LibraryResource = {
  id: 'karbonhidrat-metabolizmasi',
  title: 'Karbonhidrat Metabolizması: Glikolizden Krebs Döngüsüne',
  subtitle: 'Glikoliz adımları, piruvat dehidrogenaz, Krebs döngüsü, glukoneogenez ve glikojen döngüsü',
  term: 'Dönem 1',
  committee: K1,
  course: 'Biyokimya',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 25,
  blocks: [
    h('Giriş: Enerji Metabolizmasının Haritası'),
    p(
      'Karbonhidrat metabolizması, hücrenin birincil enerji kaynağı olan glikozun oksidatif parçalanması ve depolanması süreçlerini kapsar. Glikozun tam oksidasyonu (glikoliz + piruvat dehidrogenaz + Krebs döngüsü + oksidatif fosforilasyon) molekül başına 30-32 ATP üretir. Metabolizmanın bu yolları; diyabet, kanser (Warburg etkisi) ve metabolik asidozlar (DKA, laktik asidoz) gibi klinik tabloların temelini oluşturur.',),
    p(
      'Yolların düzenlenmesi esas olarak üç mekanizmayla olur: (1) allosterik regülasyon (ATP/AMP, sitrat, NADH oranları), (2) kovalent modifikasyon (fosforilasyon-defosforilasyon; örn. glikojen fosforilaz), (3) hormonel kontrol (insulin, glukagon, adrenal baştanı). Sınavlarda en çok hangi enzimin hız sınırlayıcı olduğu ve hangi dokuda hangi yolun baskın olduğu sorulur.',),

    h('Glikoliz: On Adımda ATP Kazanımı'),
    p(
      'Glikoliz sitoplazmada gerçekleşir ve iki faza ayrılır: enerji harcanan hazırlık fazı (glukoz → 2 glikeraldehit-3-fosfat; 2 ATP harcanır) ve enerji kazanılan faz (2 G3P → 2 piruvat; 4 ATP ve 2 NADH üretilir). Net kazanç 2 ATP ve 2 NADH\'dır. Eritrositlerde mitokondri olmadığı için enerji tamamen glikolizden sağlanır.',),
    table(
      ['Adım', 'Enzim', 'Regülasyon', 'Not'],
      [
        ['1', 'Heksokinaz (glukokinaz: karaciğer)', 'G6P inhibisyonu (heksokinaz); insulin indükler (glukokinaz)', 'Glukokinaz Km\'si yüksektir — sadece hiperglisemide aktif'],
        ['3', 'Fosfofruktokinaz-1 (PFK-1)', 'ATP inhibisyonu, AMP ve fruktoz-2,6-bifosfat aktivasyonu', 'Glikolizin en önemli hız sınırlayıcı adımı'],
        ['10', 'Piruvat kinaz', 'ATP inhibisyonu, alanin inhibisyonu; insulin aktivasyonu', 'Fosforilasyonla inhibe olur (glukagon)'],
      ],
      'Glikolizin düzenleyici enzimleri',
    ),
    spot(
      'PFK-1 glikolizin anahtar kontrol noktasıdır: ATP yüksekse yol yavaşlar, AMP (enerji açlığı) ve fruktoz-2,6-bifosfat (insulin sinyali) hızlandırır. Sınav klasiği: "Glikolizin hız sınırlayıcı enzimi?" → PFK-1.',
    ),

    h('Piruvatın Kaderi ve Piruvat Dehidrogenaz'),
    p(
      'Piruvatın kaderi oksijen varlığına bağlıdır. Aerobik koşullarda piruvat, piruvat dehidrogenaz kompleksi (PDC) ile asetil-CoA\'ya dönüşür (mitokondri matrisinde; CO₂ ve NADH üretir, geri dönüşü yoktur). Anaerobik koşullarda (yoğun egzersiz, eritrosit) piruvat laktat dehidrogenaz ile laktata indirgenir; böylece NAD⁺ geri kazanılır ve glikoliz sürer.',),
    li(
      'PDC koenzimleri: tiamin (B1, TPP), lipoik asit, CoA (B5), FAD (B2), NAD (B3) — "Tender Loving Care For Nancy" mnemoniği.',
      'Tiamin eksikliğinde (Wernicke-Korsakoff, beriberi) PDC çalışmaz; piruvat laktata kayar ve laktik asidoz gelişir.',
      'Arsenik zehirlenmesi lipoik asiti inhibe ederek PDC\'yi bloke eder.',
    ),
    spot(
      'Piruvat dehidrogenaz kompleksi geri dönüşümsüzdür: piruvat glukoza geri dönüştürülemez. Koenzim şeması: TPP (B1), lipoik asit, CoA-SH (B5), FAD (B2), NAD⁺ (B3). Tiamin eksikliği laktik asidoz yapar.',
    ),

    h('Krebs Döngüsü (Sitrik Asit Döngüsü)'),
    p(
      'Krebs döngüsü mitokondri matrisinde gerçekleşir ve asetil-CoA\'nın (2C) tam oksidasyonunu sağlar. Bir turda 3 NADH, 1 FADH₂, 1 GTP (substrat düzeyinde fosforilasyon) ve 2 CO₂ üretir. Döngünün hızını belirleyen enzim izositrat dehidrogenazdır (ATP ve NADH inhibisyonu, ADP aktivasyonu). Döngü ayrıca amino asit ve lipid metabolizması için de merkezî bir kavşaktır.',),
    table(
      ['Enzim', 'Ürünler', 'Regülasyon'],
      [
        ['Sitrato sentaz', 'Sitrat', 'Süksinil-CoA inhibisyonu (negatif geri besleme)'],
        ['İzositrat dehidrogenaz (IDH)', 'Alfa-ketoglutarat + CO₂ + NADH', 'ATP/NADH inhibe, ADP/Ca²⁺ aktive — anahtar enzim'],
        ['Alfa-ketoglutarat dehidrogenaz', 'Süksinil-CoA + CO₂ + NADH', 'Süksinil-CoA ve NADH inhibisyonu (PDC ile aynı koenzimler)'],
      ],
      'Krebs döngüsünün düzenleyici enzimleri',
    ),
    spot(
      'Krebs döngüsünde substrat düzeyinde fosforilasyonla GTP üreten tek adım: süksinil-CoA → sükinat (süksinil-CoA sentetaz). Bir glikozdan döngü iki kez döner; toplam 6 NADH, 2 FADH₂, 2 GTP ve 4 CO₂ oluşur.',
    ),
    clinical(
      'Warburg etkisinde kanser hücreleri oksijen varlığında bile glikolizi tercih eder (aerobik glikoliz) ve laktat üretimi artar. Bu, tümör PET görüntülemesinin temelidir: FDG (florodeoksiglikoz) yüksek glikolitik aktivite gösteren tümörlerde birikir.',
      'Kanser metabolizması',
    ),

    h('Glukoneogenez ve Glikojen Döngüsü'),
    p(
      'Glukoneogenez, karaciğer (%90) ve böbrek korteksinde (%10) açlıkta kan glikozunu sürdürmek için piruvat, laktat, gliserol ve glukojenik amino asitlerden glikoz sentezidir. Glikolizin üç geri dönüşümsüz adımının ters yönde üç özel enzimle atlanması gerekir: piruvat karboksilaz, fruktoz-1,6-bifosfataz ve glikoz-6-fosfataz. Cori döngüsü: kas laktatı karaciğere taşınır, glukoneogenezle glikoza dönüşür.',),
    li(
      'Piruvat karboksilaz: mitokondride; biotin (B7) kofaktörüdür; asetil-CoA tarafından aktive edilir (yağ asidi oksidasyonu glukoneogenezini destekler).',
      'Glikojenoliz: glikojen fosforilaz (hız sınırlayıcı) ile glikoz-1-fosfat üretimi; adrenaliner ve glukagon (cAMP-PKA) ile uyarılır.',
      'Glikojen sentezi: glikojen sentaz enzimiyle; insulin aktive eder, fosforilasyon inhibe eder.',
    ),
    spot(
      'Glukoneogenezin üç bypass enzimi: piruvat karboksilaz (biotin), fruktoz-1,6-bifosfataz, glikoz-6-fosfataz. Karaciğer dışında glikoz-6-fosfataz yoktur — bu yüzden kas glikojeni kan şekerine katkı yapamaz.',
    ),

    h('Özet ve Sınav Noktaları'),
    li(
      'Hız sınırlayıcılar: glikoliz → PFK-1; glukoneogenez → piruvat karboksilaz; glikojenoliz → glikojen fosforilaz; glikojen sentezi → glikojen sentaz; Krebs → izositrat dehidrogenaz.',
      'Eritrositlerde mitokondri yoktur; enerji yalnızca glikolizden (2 ATP) gelir.',
      'Laktat, piruvat, gliserol ve glukojenik amino asitler glukoneogenezin substratlarıdır; yağ asitleri değildir (asetil-CoA glikoza dönüşemez).',
    ),
    spot(
      'Asetil-CoA glikoza geri dönüştürülemez (PDC geri dönüşümsüzdür) — bu yüzden yağ asitleri glukoneojenik değildir. Açlıkta beyin için glikoz, karaciğer glukoneogenezinden; uzun açlıkta ise keton cisimciklerinden gelir.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 6 — Lipid Metabolizması ve Hiperlipidemiler
   =========================================================================== */

export const LIPIT_METABOLIZMASI: LibraryResource = {
  id: 'lipit-metabolizmasi',
  title: 'Lipid Metabolizması ve Hiperlipidemiler',
  subtitle: 'Beta-oksitasyon, ketogenez, kolesterol sentezi, lipoprotein sınıfları ve klinik tipler',
  term: 'Dönem 2',
  committee: K5,
  course: 'Biyokimya',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 23,
  blocks: [
    h('Giriş: Lipitlerin Metabolik Yeri'),
    p(
      'Lipitler; enerji deposu (trigliserit), membran bileşeni (fosfolipit, kolesterol), steroid hormon ve safra asidi öncüsü olarak görev yapar. Yağ asitlerinin beta-oksidasyonu, karaciğerde ketogenez ve lipoprotein dolaşımı; açlık, diyabet ve aterosklerozun biyokimyasal temelini oluşturur. Bu konu, iç hastalıkları ve kardiyoloji ile doğrudan bağlantılıdır.',),
    p(
      'Yağ asitleri hücre zarından sitoplazmaya girdikten sonra mitokondri matrisine taşınmalıdır. Bu taşımada karnitin palmitoiltransferaz sistemi (CPT-I, karnitin-şatl, CPT-II) anahtar rol oynar. CPT-I\'in inhibitörü malonil-CoA\'dır (yağ asidi sentezinin ilk ürünü); bu, sentez ile yıkımın aynı anda olmamasını garantiler.',),

    h('Beta-Oksidasyon ve Enerji Hesabı'),
    p(
      'Beta-oksidasyon mitokondri matrisinde, her turda iki karbonlu asetil-CoA parçası kopararak ilerler. Turlar boyunca 1 FADH₂ ve 1 NADH üretilir. Palmitat (16C) için 7 tur beta-oksitasyon sonucunda 8 asetil-CoA, 7 FADH₂ ve 7 NADH oluşur; toplam ATP kazancı 106 ATP\'dir (glikozun 30-32 ATP\'si ile karşılaştırıldığında yağlar çok daha zengin enerji kaynağıdır).',),
    li(
      'Tur sayısı = (karbon sayısı / 2) − 1; asetil-CoA sayısı = karbon / 2.',
      'Tekli doymamış yağ asitlerinde enzim enoil-CoA izomeraz, çiftli doymamışlarda ayrıca 2,4-dienoil-CoA redüktaz gerekir.',
      'Çok uzun zincirli yağ asitler (VLCFA) peroksizomda beta-oksitasyonla kısaltılır — Zellweger sendromunda bu yapı bozuktur.',
    ),
    spot(
      'Palmitat (16C) tam beta-oksitasyonu: 7 tur, 8 asetil-CoA, 7 FADH₂ + 7 NADH → net 106 ATP. Yağlar gram başına karbonhidratlardan iki kat fazla enerji verir; oksijen gereksinimleri de buna göre yüksektir.',
    ),
    clinical(
      'Karnitin eksikliği veya CPT-II defektinde uzun süreli açlık ya da egzersiz sonrası hipoglisemi, miyoglobinüri ve kas güçsüzlüğü görülür. Vücut yağları enerji için mobilize edemez; karaciğerde biriken yağlar hepatosteatoza yol açar.',
      'Yağ asidi oksidasyon bozuklukları',
    ),

    h('Ketogenez ve Ketoasidoz'),
    p(
      'Açlıkta veya insülin eksikliğinde karaciğerde asetil-CoA birikir; oksaloasetat glukoneogenezle tüketildiği için Krebs döngüsü yavaşlar ve asetil-CoA keton cisimciklerine (asetoasetat, beta-hidroksibutirat, aseton) dönüşür. Ketonlar beyin için alternatif yakıttır (uzun açlıkta enerji ihtiyacının %60-70\'i). Ancak insülin yokluğunda keton üretimi kontrolsüz artar ve diabetik ketoasidoz (DKA) gelişir.',),
    spot(
      'Keton cisimcikleri: asetoasetat, beta-hidroksibutirat, aseton. Üçü de asetil-CoA\'dan sentezlenir; karaciğer sentezler ama kullanamaz (sukinil-CoA: asetoasetat CoA transferaz eksikliği) — bu yüzden ketonlar periferik dokuda yakılır.',
    ),

    h('Kolesterol Metabolizması ve Lipoproteinler'),
    p(
      'Kolesterol sentezinin hız sınırlayıcı enzimi HMG-CoA redüktazdır (statinlerin hedefi). Sentez karaciğerde başlar; kolesterol safra asitleri, steroid hormonlar ve D vitamini öncüsü olarak kullanılır. Lipoproteinler; lipidleri suda eriyebilen partiküller halinde taşır ve klinikte lipid panelinin temelini oluşturur.',),
    table(
      ['Lipoprotein', 'İşlev', 'Klinik Önemi'],
      [
        ['Kilomikron', 'Bağırsakta diyet trigliseritini taşır', 'Açlıkta yüksek → Tip I hiperlipidemi'],
        ['VLDL', 'Karaciğerden perifere trigliserit taşır', 'Yüksek trigliserid; Tip IIb, IV'],
        ['LDL', 'Kolesteroli dokuya taşır ("kötü")', 'Aterosklerozun ana suçlusu; yüksek → Tip IIa'],
        ['HDL', 'Kolesteroli karaciğere geri taşır ("iyi")', 'Koruyucu; düşük HDL risk artırır'],
      ],
      'Lipoprotein sınıflarının işlevleri',
    ),
    spot(
      'HMG-CoA redüktaz kolesterol sentezinin hız sınırlayıcı enzimidir; statinler bu enzimi kompetitif inhibe eder. LDL "kötü", HDL "iyi" kolesterol olarak bilinir; klinik risk değerlendirmesinde LDL hedefi en kritik parametredir.',
    ),

    h('Hiperlipidemi Tipleri ve Klinik Özet'),
    p(
      'Frederickson sınıflamasına göre hiperlipidemiler tiplere ayrılır: Tip I (kilomikron artışı, pankreatit riski), Tip IIa (LDL yüksek, ateroskleroz riski en yüksek), Tip IIb (LDL + VLDL), Tip III (IDL birikimi, palmar ksantoma), Tip IV (VLDL yüksek, trigliserid yüksek), Tip V (kilomikron + VLDL). Tedavide diyet, egzersiz ve statin/fibrat tedavisi kullanılır.',),
    li(
      'Açlık kan örneğinde plazma yüzeysel tabaka (kremsi) kilomikron; berrak üst tabaka VLDL artışı ile uyumludur.',
      'Fibratlar PPAR-alfa agonistidir; trigliserid düşürücü etkileri baskındır.',
      'Ailesel hiperkolesterolemide LDL reseptör defekti vardır; homozigotlarda tendon ksantomları ve erken koroner hastalık görülür.',
    ),
    clinical(
      'Genç bir hastada tekrarlayan pankreatit atakları ve açlıkta kremsi plazma tabakası görüldüğünde Tip I hiperlipidemi (kilomikron artışı) düşünülmelidir; tedavinin temeli düşük yağlı diyet ve trigliserid düşürücü ilaçlardır.',
      'Pankreatit ile hiperlipidemi',
    ),
    spot(
      'Ailesel hiperkolesterolemide defekt LDL reseptörüdür: homozigot formda tendon ksantomları, koroner arter hastalığı çok erken yaşta görülür. Statinler HMG-CoA redüktazı inhibe ederek LDL düşürür; en sık yan etki miyalji ve hepatik transaminaz artışıdır.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 7 — Vitaminler, Koenzimler ve Eksiklik Tabloları
   =========================================================================== */

export const VITAMINLER: LibraryResource = {
  id: 'vitaminler',
  title: 'Vitaminler, Koenzimler ve Eksiklik Tabloları',
  subtitle: 'Suda ve yağda eriyen vitaminlerin metabolik rolleri, koenzim işlevleri ve eksiklik klinikleri',
  term: 'Dönem 1',
  committee: K1,
  course: 'Biyokimya',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 20,
  blocks: [
    h('Giriş: Vitamin Nedir, Neden Sınav Konusudur?'),
    p(
      'Vitaminler, vücutta sentezlenemeyen (veya yetersiz sentezlenen) ve mikrogram-miligram düzeyinde gereken organik bileşiklerdir. Enzim kofaktörü olarak çalışan vitaminlerin eksikliği doğrudan metabolik yolakların durmasına yol açar; bu yüzden eksiklik tabloları biyokimya sınavlarının değişmez konusudur. Vitaminler suda eriyenler (B grubu, C) ve yağda eriyenler (A, D, E, K) olarak ikiye ayrılır.',),
    p(
      'Suda eriyen vitaminlerde depolama sınırlıdır, toksisite nadirdir ve eksiklik hızla ortaya çıkar. Yağda eriyen vitaminler karaciğerde depolanır; aşırı alımda toksisite (hipervitaminoz) gelişebilir. Koenzim olarak en sık kullanılan B vitaminleri: B1 (TPP), B2 (FAD), B3 (NAD), B5 (CoA), B6 (PLP), B7 (biotin), B9 (folat), B12 (kobalamin).',),

    h('B Grubu Vitaminler ve Koenzim Rolleri'),
    table(
      ['Vitamin', 'Koenzim Formu', 'Kullanıldığı Yolak', 'Eksiklik Kliniği'],
      [
        ['B1 (Tiamin)', 'TPP', 'Piruvat dehidrogenaz, alfa-KG dehidrogenaz, transketolaz', 'Beriberi (wet/dry), Wernicke-Korsakoff; laktik asidoz'],
        ['B2 (Riboflavin)', 'FAD / FMN', 'Enerji metabolizması redüksiyon reaksiyonları', 'Ariboflavinozis: stomatit, angular keilitis, kornea vaskülarizasyonu'],
        ['B3 (Niasin)', 'NAD / NADP', 'Glikoliz, Krebs, beta-oksitasyon', 'Pellagra: dermatit, diyare, demans ("3D")'],
        ['B5 (Pantotenik asit)', 'CoA-SH', 'Asetil-CoA sentezi, yağ asidi metabolizması', 'Nadir; parestezi ("burning feet")'],
        ['B6 (Piridoksin)', 'PLP', 'Transaminasyon, ALA sentetaz (hem sentezi)', 'Mikrositer anemi, nöropati, dermatit'],
        ['B7 (Biotin)', 'Biotin', 'Piruvat karboksilaz, asetil-CoA karboksilaz, yağ asidi sentezi', 'Yumurta akı fazlalığı ile yetersizlik: dermatit, alopesi'],
        ['B9 (Folat)', 'THF', 'Nükleotid sentezi, homosistein metilasyonu', 'Megaloblastik anemi, nöral tüp defekti'],
        ['B12 (Kobalamin)', 'Metilkobalamin / deoksiadenozilkobalamin', 'Metionin sentaz, metilmalonil-CoA mutaz', 'Megaloblastik anemi, subakut kombine dejenerasyon, metilmalonik asidüri'],
      ],
      'B grubu vitaminlerin koenzim görevleri ve eksiklikleri',
    ),
    spot(
      'Folat ve B12 eksikliği megaloblastik anemi yapar; ancak B12 eksikliğinde ayrıca nörolojik tutulum (subakut kombine dejenerasyon) görülür. B12\'nin eksikliği homosistein ve metilmalonik asidi yükseltir; folat eksikliği yalnızca homosisteini yükseltir — bu, ayırıcı tanıda kullanılır.',
    ),

    h('Yağda Eriyen Vitaminler'),
    table(
      ['Vitamin', 'Kaynak / Aktif Form', 'Görev', 'Eksiklik / Toksisite'],
      [
        ['A (Retinol)', 'Karaciğer, beta-karoten; aktif: retinoik asit', 'Görme (rodopsin), epitel diferansiyasyonu, immünite', 'Eksiklik: gece körlüğü, keratomalasi; Toksisite: hepatotoksisite, teratojenite'],
        ['D (Kolekalsiferol)', 'Deride UV + besin; aktif: 1,25-(OH)₂-D (kalsitriol)', 'Kalsiyum-fosfor homeostaz, kemik mineralizasyonu', 'Eksiklik: çocuklarda raşitizm, erişkinde osteomalasi; Toksisite: hiperkalsemi'],
        ['E (Tokoferol)', 'Bitkisel yağlar', 'Antioksidan (membran lipit peroksidasyonu)', 'Eksiklik: hemolitik anemi (prematürelerde), nöropati'],
        ['K (K1/K2)', 'Yeşil yapraklılar; bağırsak bakterileri', 'Kanama faktörleri (II, VII, IX, X) ve protein C/S gama-karboksilasyonu', 'Eksiklik: yeni doğanda hemorajik hastalık; uzamış PT'],
      ],
      'Yağda eriyen vitaminlerin özeti',
    ),
    clinical(
      'Yeni doğanda beklenen hemorajik hastalık (vitamin K eksikliği) profilaktik K1 enjeksiyonu ile önlenir. Antibiyotik kullanımı bağırsak florasını bozarak K vitamini sentezini azaltabilir; uzun antibiyotik tedavilerinde kanama zamanı izlenmelidir.',
      'Yenidoğan kanaması',
    ),
    spot(
      'Vitamin K kanama faktörleri II, VII, IX, X ile protein C ve S\'in gama-karboksilasyonu için gereklidir (kofaktör: gama-glutamil karboksilaz). Warfarin vitamin K epoksit redüktazı inhibe eder; K vitamini eksikliğinde PT uzar.',
    ),

    h('Antioksidanlar, C Vitamini ve Klinik Özet'),
    p(
      'C vitamini (askorbik asit) güçlü bir antioksidandır; kollajen sentezinde prolin ve lizin hidroksilasyonu için kofaktördür (demirin Fe²⁺ formunda tutulmasını sağlar). Eksikliğinde skorbür (diş eti kanaması, cilt hemorajileri, yara iyileşmesinde gecikme) görülür. E vitamini lipit peroksidasyonuna karşı membranı korur; A vitamini epitel diferansiyasyonu ve görme için zorunludur.',),
    li(
      'C vitamini eksikliği: skorbür — kollajen sentezi bozulur (hidroksilasyon defekti).',
      'A vitamini eksikliği: gece körlüğü (rodopsin sentezi azalır) → keratomalasi → kornea perforasyonu.',
      'D vitamini eksikliği: raşitizm (çocuk), osteomalasi (erişkin); kalsiyum-fosfor düşer, ALP yükselir.',
      'B12 ve folat eksiklikleri megaloblastik anemi yapar; B12\'de nörolojik bulgular eklenir.',
    ),
    spot(
      'Skorbür = C vitamini eksikliği (kollajen hidroksilasyon defekti). Raşitizm = D vitamini eksikliği (çocuklarda). Pellagra = B3 (niasin) eksikliği (dermatit, diyare, demans). Beriberi = B1 (tiamin) eksikliği. Bu dörtlü sınav klasikleridir.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 8 — Bağ Doku ve Kartilaj Histolojisi
   =========================================================================== */

export const BAG_DOKU: LibraryResource = {
  id: 'bag-doku-histolojisi',
  title: 'Bağ Doku ve Kartilaj Histolojisi',
  subtitle: 'Hücreler, lifler, amorf madde, kartilaj tipleri ve doku onarımı özellikleri',
  term: 'Dönem 1',
  committee: K1,
  course: 'Histoloji',
  resourceType: 'Lab Föyü',
  author: 'HipokLab Histoloji Anabilim Dalı',
  updatedAt: UPDATED,
  minutes: 14,
  blocks: [
    h('Giriş: Bağ Doku Neyi Birleştirir?'),
    p(
      'Embriyolojik olarak mezenşimden köken alan bağ doku; destekleme, bağlama, koruma, beslenme ve onarım görevlerini üstlenir. Deri altı, kemik, kıkırdak, kan, lenf ve yağ dokusu hepsi bağ doku sınıfındadır. Yapısında hücreler (fibroblast, makrofaj, mast hücresi, plazma hücresi, yağ hücresi), lifler (kollajen, elastin, retiküler) ve amorf temel madde (proteoglikanlar, glikoproteinler, su) bulunur.',),

    h('Hücre Tipleri'),
    li(
      'Fibroblast: kollajen ve amorf madde sentezler; aktif formu "fibroblast", pasif formu "fibrosit"tir. Yara iyileşmesinde proliferatif fazın ana hücresidir.',
      'Makrofaj (histiosit): monositlerden gelir; fagositoz yapar, antijen sunar. Yağ dokusunda "streak" hücreleri adını alır.',
      'Mast hücresi: granülleri histamin, heparin, triptaz ve prostaglandin içerir; alerjik yanıtlarda degranüle olur.',
      'Plazma hücresi: immünoglobulin salgılar; "saat kadranı" (eccentric) çekirdeği ile tanınır.',
      'Yağ hücresi (adiposit): tek büyük lipid damlası (uniloküler, beyaz yağ) veya çok sayıda damlacık (multiloküler, kahverengi yağ) içerir.',
    ),
    spot(
      'Plazma hücresi histolojide "saat kadranı çekirdek" görünümü (ekzantrik çekirdek + perinükleer hof) ile tanınır. Multipl myelomda plazma hücreleri malign proliferasyon gösterir ve monoklonal immünoglobulin üretir.',
    ),

    h('Lifler ve Temel Madde'),
    table(
      ['Lif Tipi', 'Protein', 'Özellik', 'Bulunduğu Yer'],
      [
        ['Kollajen (Tip I)', 'Tropokollajen', 'Çekme kuvvetine dayanıklı; H&E ile pembe', 'Deri, kemik, tendon, dentin'],
        ['Kollajen (Tip II)', 'Tropokollajen', 'Kıkırdağın ana lifi', 'Hiyalin ve elastik kıkırdak'],
        ['Kollajen (Tip III)', 'Retiküler lif', 'Gümüş boyalarla siyah; ağ yapısı', 'Dalak, lenf nodu, karaciğer sinüsoidleri'],
        ['Elastin', 'Elastin + fibrillin', 'Geri esneme; orcein ile kahverengi', 'Aort, akciğer, deri, ligamentum flavum'],
      ],
      'Bağ doku liflerinin özellikleri',
    ),
    clinical(
      'Marfan sendromunda fibrillin-1 mutasyonu elastik liflerin yapısını bozar; aort diseksiyonu, lens subluksasyonu ve araknodaktili görülür. Ehlers-Danlos sendromunda ise kollajen sentezi/post-translasyonel modifikasyonu bozulur; eklem hipermobilitesi, cilt aşırı esnekliği ve vasküler fragilite karakteristiktir.',
      'Lif hastalıkları',
    ),

    h('Kartilaj Tipleri'),
    p(
      'Kartilaj; avasküler, lenf damarsız ve sinirsiz bir doku olup beslenmesi difüzyonla (perikondriyumdan) sağlanır. Kondrositler lakunalar içinde yerleşir. Üç tip kartilaj; lif bileşimi ve mekanik özelliklere göre ayrılır.',),
    table(
      ['Tip', 'Lif İçeriği', 'Özellik', 'Bulunduğu Yer'],
      [
        ['Hiyalin kıkırdak', 'Tip II kollajen (ince, görünmez)', 'Cam benzeri; perikondriyumlu; en yaygın', 'Trakea halkaları, kostal kartilaj, burun, epifiz plağı'],
        ['Elastik kıkırdak', 'Tip II kollajen + elastik lifler', 'Esnek; perikondriyumlu', 'Epiglot, aurikula, östaki tüpü'],
        ['Fibröz kıkırdak', 'Tip I kollajen (kalın demetler)', 'Çekmeye dayanıklı; perikondriyumsuz', 'İntervertebral disk, pubik simfiz, temporomandibular eklem'],
      ],
      'Kartilaj tiplerinin karşılaştırması',
    ),
    spot(
      'Hyalin kıkırdak Tip II kollajen içerir; fibröz kıkırdak ise Tip I. Kıkırdak avaskülerdir ve beslenmesi perikondriyumdan difüzyonla olur — kırık iyileşmesi kemikten çok daha yavaştır.',
    ),

    h('Doku Onarımı ve Klinik Özet'),
    p(
      'Bağ dokusunun yenilenme kapasitesi yüksektir; fibroblastlar proliferasyonu ile granülasyon dokusu oluşur ve yara kollajenle güçlenir. Kıkırdak onarımı ise sınırlıdır (avasküler yapı nedeniyle); yaralanmalarda fibrokartilaj tamiri olur ve tam restorasyon nadirdir. Histolojik tanıda lif tipi ve hücre dağılımı her zaman birlikte değerlendirilir.',),
    li(
      'Granülasyon dokusu: yeni kılcal damarlar + fibroblast + ödem; yara iyileşmesinin proliferatif fazında belirgindir.',
      'Kollajen sentezi C vitamini gerektirir (hidroksilasyon); skorbürde yara iyileşmesi bozulur.',
      'Kartilaj hasarı → fibrokartilaj tamiri; eklemlerde tam kıkırdak restorasyonu beklenmez.',
    ),
    spot(
      'Yara iyileşmesinin proliferatif fazında granülasyon dokusu oluşur: yeni kılcal damarlar (anjiyogenez), fibroblastlar ve tip III kollajen. Olgunlaşma fazında tip III kollajen yerini tip I kollajene bırakır.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 9 — Kan Damarları ve Kan Histolojisi
   =========================================================================== */

export const KAN_HISTOLOJISI: LibraryResource = {
  id: 'kan-histolojisi',
  title: 'Kan Damarları ve Kan Histolojisi',
  subtitle: 'Arter-ven-kapiler duvar yapısı, damar tipleri, kan elemanları ve morfoloji',
  term: 'Dönem 2',
  committee: K3,
  course: 'Histoloji',
  resourceType: 'Lab Föyü',
  author: 'HipokLab Histoloji Anabilim Dalı',
  updatedAt: UPDATED,
  minutes: 15,
  blocks: [
    h('Giriş: Damar Duvarının Üç Katmanı'),
    p(
      'Tüm kan damarları (kapillerler hariç) üç katmandan oluşur: tunika intima (endotel + bazal membran + ince subendotelyal bağ doku), tunika media (düz kas ve elastik lifler) ve tunika adventisi (dış bağ doku kılıfı). Damar tipine göre bu katmanların kalınlığı ve bileşimi değişir; bu farklar histolojik tanıda belirleyicidir.',),

    h('Damar Tipleri ve Özellikleri'),
    table(
      ['Damar Tipi', 'İntima', 'Media', 'Adventisi', 'Görev'],
      [
        ['Elastik arter (aorta)', 'Kalın', 'Çok kalın; elastik lameller (40-70)', 'Orta', 'Basınç tamponlama (Windkessel)'],
        ['Kaslı arter', 'İnce', 'Kalın; düz kas demetleri', 'Orta', 'Kan dağılımını regüle etme (vazokonstriksiyon)'],
        ['Arteriol', 'Çok ince', '1-2 düz kas katı', 'İnce', 'Periferik direncin ana belirleyicisi'],
        ['Kapiler', 'Yalnız endotel + bazal membran', 'Yok', 'Yok', 'Gaz ve madde değişimi'],
        ['Ven', 'İnce', 'İnce düz kas, elastik lif az', 'Kalın (en kalın katman)', 'Kan deposu (toplam kanın %60-70\'i)'],
      ],
      'Damar tiplerinin histolojik karşılaştırması',
    ),
    spot(
      'Elastik arterlerde tunika media, elastik lamellerden oluşur ve "soğan zarı" görünümü verir. Aort diseksiyonunda yırtık genellikle intima-media sınırında başlar; Marfan sendromu elastik lif defekti nedeniyle riski artırır.',
    ),

    h('Kapillerler ve Endotel'),
    p(
      'Kapillerler üç tipte incelenir: sürekli (sıkı bağlantılarla; deri, kas, beyin — kan-beyin bariyeri), pencereli (diyaframla delikli; böbrek glomerülü, bağırsak villusları, endokrin bezler) ve sinüsoidal (geniş aralıklı; dalak, karaciğer, kemik iliği). Gaz değişimi kapillerlerin en temel görevidir.',),
    clinical(
      'Diyabette glikozile proteinler kapiller bazal membranın kalınlaşmasına (mikroanjiyopati) yol açar; retinopati, nefropati ve nöropati ile sonuçlanır. Retinada mikroanevrizmalar ilk bulgulardandır.',
      'Mikroanjiyopati',
    ),

    h('Kan Elemanları ve Morfoloji'),
    p(
      'Periferik kan yaymasında eritrositler (bikonkav disk, çekirdeksiz, ~7-8 µm), lökositler (nötrofil, eozinofil, bazofil, lenfosit, monosit) ve trombositler (megakaryosit parçaları, 2-4 µm) değerlendirilir. Lösemi, anemi tipleri ve enfeksiyonlar kan yayması ile hızla tanınır.',),
    li(
      'Nötrofil: 2-5 loblu çekirdek, ince granüller; akut bakteriyel enfeksiyonda belirgin artış (lökositoz, sola kayma = bant formu).',
      'Eozinofil: iki loblu çekirdek, iri kırmızı granüller; parazit ve alerjide artar.',
      'Bazofil: iri mavi-mor granüller, çekirdek gizli; alerji ve kronik miyeloid lösemide artar.',
      'Lenfosit: iri yuvarlak çekirdek, ince mavi sitoplazma; viral enfeksiyonlar ve kronik lenfositik lösemide artar.',
      'Monosit: loblu/reniform çekirdek, bol sitoplazma; kronik inflamasyon ve doku makrofajlarının öncüsü.',
    ),
    spot(
      'Nötrofilin "sola kayması" (bant formu) akut bakteriyel enfeksiyonu işaret eder; sağ kayma (hipersegmentasyon) ise B12/folat eksikliğinde görülür. Periferik kan yayması en hızlı tanı araçlarından biridir.',
    ),

    h('Özet ve Klinik Notlar'),
    li(
      'Damar duvarı: intima (endotel), media (düz kas/elastik), adventisi (bağ doku).',
      'Elastik arter = basınç tamponlama; kaslı arter = direnç; ven = depo.',
      'Kapiller tipler: sürekli (BBB), pencereli (glomerül), sinüsoidal (dalak, karaciğer).',
    ),
    clinical(
      'Derin ven trombozu (DVT) riskinde immobilite, hiperkoagübilite ve endotel hasarı (Virchow üçlüsü) rol oynar. Ven duvarının zayıf adventisi ve düşük basınçlı sistemi tromboza yatkındır; tedavide antikoagülasyon ve kompresyon uygulanır.',
      'Venöz tromboz',
    ),
    spot(
      'Virchow üçlüsü: endotel hasarı, kan akışında yavaşlama (staz), hiperkoagübilite. Derin ven trombozu (DVT) ve pulmoner emboli riskinin anatomik ve patofizyolojik temelidir.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 10 — Hücre Hasarı: Adaptasyonlar, Nekroz ve Apoptoz
   =========================================================================== */

export const HUCRE_HASARI: LibraryResource = {
  id: 'hucre-hasari',
  title: 'Hücre Hasarı: Adaptasyonlar, Nekroz ve Apoptoz',
  subtitle: 'Hipertrofi-atrofi-metaplazi-displazi, nekroz tipleri, apoptoz yolları ve geri dönüşümlülük',
  term: 'Dönem 1',
  committee: K1,
  course: 'Patoloji',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 22,
  blocks: [
    h('Giriş: Hücre Hasarının Mantığı'),
    p(
      'Hücreler stresle karşılaştıklarında önce adaptasyon gösterir; stres devam ederse hasar gelişir. Hasar başlangıçta geri dönüşümlüdür (hücre ödemi, yağ değişimi); süresi veya şiddeti artarsa geri dönüşümsüz hasar ve hücre ölümü (nekroz veya apoptoz) meydana gelir. Patolojinin bu temel kavramları, tüm hastalıkların mikroskobik düzeydeki ilk basamağıdır.',),
    p(
      'Hasarın ortak nedenleri: hipoksi (iskemi en sık), fiziksel ajanlar, kimyasal toksinler, enfeksiyonlar, immün reaksiyonlar ve genetik mutasyonlar. Geri dönüşümlü hasarın belirteçleri arasında hücresel şişme (hidropik değişim), yağ değişimi (steatoz) ve endoplazmik retikulumda granüler materyal birikimi sayılır.',),

    h('Hücresel Adaptasyonlar'),
    table(
      ['Adaptasyon', 'Tanım', 'Örnek'],
      [
        ['Hipertrofi', 'Hücre boyutunda artış (sayı sabit)', 'Egzersizle kalp hipertrofisi, gebelikte uterin hipertrofi'],
        ['Hiperplazi', 'Hücre sayısında artış', 'Karaciğer rezeksiyonu sonrası rejenerasyon, prolaktinle meme bezleri'],
        ['Atrofi', 'Hücre boyutu/sayısında azalma', 'Kullanılamayan kas (immobilite), açlıkta yağ dokusu'],
        ['Metaplazi', 'Bir olgun hücre tipinin diğerine dönüşmesi', 'Sigarada skuamöz metaplazi (bronş), Barrett özofagusu'],
        ['Displazi', 'Düzensiz büyüme; prekanseröz değişiklik', 'Servikal intraepitelyal neoplazi (CIN)'],
      ],
      'Hücresel adaptasyonların sınıflandırılması',
    ),
    spot(
      'Metaplazi geri dönüşümlü bir adaptasyondur; ancak displazi ilerleyip karsinoma in situ ve invaziv kansere dönüşebilir. Barrett özofagusunda skuamöz epitelden kolonik tip kolumnar epiteline metaplazi, adenokarsinom riskini artırır.',
    ),

    h('Nekroz Tipleri'),
    p(
      'Nekroz; travma, iskemi veya toksinlerle oluşan, hücre zarı patlaması ve iltihabi yanıtla sonuçlanan geri dönüşümsüz hücre ölümüdür. Tipi, etkilenen dokunun özelliklerine göre belirlenir. Histolojik tanıda hücre konturlarının kaybı, eozinofilik (pembe) sitoplazma, püknükleer çekirdek kaybı (karyolizis, karyoreksis, karyopiknoz) ve iltihabi infiltrat aranır.',),
    table(
      ['Nekroz Tipi', 'Mekanizma / Görünüm', 'Klasik Örnek'],
      [
        ['Koagülasyon (iskemik)', 'Protein denaturasyonu; hücre iskeleti korunur (anfizem dokusu korunur)', 'Miyokard infarktüsü, böbrek infarktüsü'],
        ['Kollikvasyon (sıvılaşma)', 'Enzimatik yıkım; pus oluşumu', 'Beyin infarktüsü, akciğer absesi'],
        ['Kazeöz (pıhtılaşmış)', 'Granülomlu iltihap; beyaz, peynirimsi', 'Tüberküloz (Mycobacterium tuberculosis)'],
        ['Yağ nekrozu', 'Lipaz etkisiyle serbest yağ asitleri; kalsiyum sabunları (saponifikasyon)', 'Akut pankreatit, meme travması'],
        ['Fibrinoid nekroz', 'İmmün kompleks birikimi; parlak eozinofilik', 'Hipertansif acil, malign hipertansiyon'],
        ['Gangren (kuru/nemli)', 'İskemi + sekonder enfeksiyon (nemli)', 'Alt ekstremite iskemisi, apandisit perforasyonu'],
      ],
      'Nekroz tiplerinin karşılaştırma tablosu',
    ),
    clinical(
      'Akut pankreatitte pankreas lipazları serbest kalır ve peripankreatik yağ dokusunda saponifikasyon (kalsiyum sabunları) görülür; hastada üst karın ağrısı, lipaz artışı ve kalsiyum düşüklüğü tipik üçlüdür. Yağ nekrozu, klinik olarak en dramatik nekroz tiplerinden biridir.',
      'Yağ nekrozu kliniği',
    ),
    spot(
      'Koagülasyon nekrozunda hücre iskeleti korunur (iskemik organlarda); kollikvasyon nekrozunda ise enzimatik yıkım nedeniyle dokusu tamamen erir (beyin!). Kazeöz nekroz tüberkülozun imzasıdır.',
    ),

    h('Apoptoz ve Programlanmış Hücre Ölümü'),
    p(
      'Apoptoz; DNA fragmentasyonu, hücre büzülmesi ve apoptotik cisimciklerin oluşumu ile karakterize, iltihabi yanıt doğurmayan programlanmış hücre ölümüdür. İki ana yol vardır: içsel (mitokondriyal; sitokrom c, BCL-2 ailesi) ve dışsal (Fas/FasL, TNF reseptörleri; kaspaz-8 aktivasyonu). Her iki yol da "celluler scissors" olarak adlandırılan kaspazları (özellikle kaspaz-3) aktive eder.',),
    li(
      'İçsel yol: DNA hasarı, oksidatif stres → BAX/BAK aktivasyonu → sitokrom c salınımı → apoptozom → kaspaz-9 → kaspaz-3.',
      'Dışsal yol: FasL veya TNF bağlanması → FADD → kaspaz-8 → kaspaz-3.',
      'BCL-2 antiapoptotik (koruyucu), BAX ve BAK proapoptotik (ölümü başlatıcı) proteinlerdir.',
    ),
    spot(
      'Apoptozda hücre büzülür, DNA merdiven şeklinde fragmente olur (DNA laddering) ve iltihabi yanıt görülmez; nekrozda ise hücre şişer, zar patlar ve iltihap gelişir. BCL-2 antiapoptotik, BAX proapoptotik proteindir.',
    ),

    h('Özet'),
    li(
      'Adaptasyonlar (hipertrofi, hiperplazi, atrofi, metaplazi, displazi) hasar öncesi yanıtlardır.',
      'Nekroz tipleri doku tipine göre ayrılır; koagülasyon iskemik, kollikvasyon beyin, kazeöz tüberküloz, yağ nekrozu pankreas ile ilişkilidir.',
      'Apoptoz iltihap doğurmayan programlı ölümdür; kaspazlar son ortak yolağı oluşturur.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 11 — Tümör Patolojisi: Neoplazi Terminolojisi
   =========================================================================== */

export const TUMOR_PATOLOJISI: LibraryResource = {
  id: 'tumor-patolojisi',
  title: 'Tümör Patolojisi: Neoplazi Terminolojisi ve Klasifikasyonu',
  subtitle: 'İyi-kötü huylu ayrımı, karsinom-sarkom farkı, gradasyon-stajlama ve metastaz yolları',
  term: 'Dönem 3',
  committee: K5,
  course: 'Patoloji',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 23,
  blocks: [
    h('Giriş: Neoplazi Nedir?'),
    p(
      'Neoplazi (tümör), kontrolsüz ve düzensiz hücre proliferasyonudur; uyaran ortadan kalksa bile büyümesine devam eder. Tümörler benign (iyi huylu) ve malign (kötü huylu) olarak ikiye ayrılır. Maligniteler karsinom (epitelyal kökenli) ve sarkom (mezankimal kökenli) olarak sınıflanır. Kanser, genetik birikimli mutasyonların sonucu olarak ortaya çıkar (multi-step karsinogenez).',),
    p(
      'Tümör tanısı her zaman histolojiktir: doku mimarisi, hücresel atipi (pleomorfizm, hiperkromatik çekirdek, yüksek N/C oranı, mitoz artışı) ve invazyon değerlendirilir. Klinikte prognoz ve tedavi planı için tümörün gradasyonu (hücre farklılaşması) ve evresi (TNM) belirlenir.',),

    h('Benign ve Malign Tümörlerin Ayırımı'),
    table(
      ['Özellik', 'Benign', 'Malign'],
      [
        ['Farklılaşma', 'İyi farklılaşmış, normal dokuya benzer', 'Kötü farklılaşmış (anaplastik)'],
        ['Büyüme hızı', 'Yavaş', 'Hızlı, düzensiz'],
        ['Sınırlar', 'Kapsüllü, displazik olmayan', 'Sınırsız, invaziv'],
        ['Metastaz', 'Yapmaz', 'Yapar (lenf, kan, implantasyon)'],
        ['Nüks', 'Nadir', 'Sık'],
        ['Sistemik etki', 'Bası semptomları', 'Kaşeksi, paraneoplastik sendromlar, ölüme yol açabilir'],
      ],
      'Benign ve malign tümörlerin karşılaştırması',
    ),
    spot(
      'Karsinom epitelyal kökenlidir (en sık malignite); sarkom mezankimal kökenlidir (kemik, yumuşak doku). "Karsinom = karsino (epitel)", "Sarkom = sarko (et/kas)" — köken bilgisi isimlendirmenin temelidir.',
    ),

    h('İsimlendirme Kuralları'),
    li(
      'Benign epitelyal tümörler: adenom (bez), papillom (yüzey epiteli), lipom (yağ), fibrom (bağ doku), miyom (düz kas), nörom (sinir).',
      'Malign epitelyal tümörler: adenokarsinom (bez), skuamöz hücreli karsinoma (skuamöz epitelyum), bazal hücreli karsinoma (cilt bazali).',
      'Malign mezankimal tümörler: liposarkom, fibrosarkom, osteosarkom, koryokarsinom (fetal kökenli trofoblast), lenfoma (lenfoid doku), lösemi (kemik iliği).',
      'Benign "oma" eki kullanır; ancak "melanom, lenfoma, mezotelyoma, seminom, hepatom" gibi istisnalar malign tümörlerdir.',
    ),
    clinical(
      'Bir dalağın palpasyonu ya da görüntülemede kitle saptandığında en sık benign tümör lenfoma olasılığı ile değerlendirilir; ancak lenfomalar malign kabul edilir. İsimlendirmedeki "oma" eki tek başına güvence vermez — her zaman histolojik doğrulama gerekir.',
      'İsimlendirme tuzağı',
    ),
    spot(
      '"-oma" eki her zaman benign demek DEĞİLDİR: melanom, lenfoma, seminom, mezotelyoma malign tümörlerdir. İstisnaları ezberlemek sınavlarda puan farkı yaratır.',
    ),

    h('Gradasyon, Evreleme ve Metastaz'),
    p(
      'Gradasyon (grade) tümör hücrelerinin farklılaşma düzeyini (iyi-orta-kötü) tanımlar ve biyolojik davranışı öngörür. Evreleme (stage) tümörün yayılımını ifade eder; TNM sistemi kullanılır: T (primer tümör boyutu), N (lenf nodu tutulumu), M (uzak metastaz). Prognoz için evre, gradasyondan daha belirleyicidir.',),
    li(
      'Metastaz yolları: lenfatik (meme, akciğer), hematolojik (karaciğer, kemik, beyin), implantasyon (over karsinomunda peritoneal yüzeyler; Krukenberg tümörü).',
      'Paraneoplastik sendromlar: tümörün ürettiği hormonlar veya immün yanıtla ortaya çıkan bulgular (örn. küçük hücreli akciğer karsinomunda SIADH, Cushing; skuamöz karsinomda hiperkalsemi — PTHrP).',
      'Karsinogenez: inisiyasyon (mutasyon), promosyon (uyarıcı büyüme), progresyon (invaziv özellik kazanımı).',
    ),
    spot(
      'TNM sistemi: T = primer tümör boyutu, N = lenf nodu tutulumu, M = uzak metastaz. Prognozu en iyi belirleyen parametre evredir (stage); gradasyon hücrelerin ne kadar "kötü göründüğünü" söyler.',
    ),
    clinical(
      'Küçük hücreli akciğer karsinomu (sigara ile ilişkili) paraneoplastik sendromlara en sık yol açan tümördür: SIADH (hiponatremi), ektopik ACTH (Cushing), Lambert-Eaton sendromu (kas güçsüzlüğü). Tanı anında genellikle metastatiktir; kemoterapiye iyi yanıt verir ancak nüks sık görülür.',
      'Paraneoplastik sendromlar',
    ),

    h('Özet'),
    li(
      'Benign: kapsüllü, yavaş, metastaz yapmaz; malign: invaziv, hızlı, metastaz yapar.',
      'Karsinom (epitel) en sık malignite; sarkom (mezankimal) daha nadir.',
      'TNM evrelemesi prognozun ana belirleyicisidir; paraneoplastik sendromlar tümörün uzak etkileridir.',
    ),
  ],
};

/* ===========================================================================
   EK NOT 12 — Ateroskleroz ve İskemik Kalp Hastalığı Patolojisi
   =========================================================================== */

export const ATEROSKLEROZ: LibraryResource = {
  id: 'ateroskleroz',
  title: 'Ateroskleroz ve İskemik Kalp Hastalığı Patolojisi',
  subtitle: 'Plak oluşumu evreleri, komplikasyonlar, miyokard infarktüsünün patolojik seyri',
  term: 'Dönem 3',
  committee: K3,
  course: 'Patoloji',
  resourceType: 'Ders Notu',
  author: AUTHOR,
  updatedAt: UPDATED,
  minutes: 22,
  blocks: [
    h('Giriş: Ateroskleroz, Dünyanın En Sık Ölüm Nedeni'),
    p(
      'Ateroskleroz; büyük ve orta çaplı arterlerin intimasında lipid, inflamatuar hücre ve fibromüsküler proliferasyonun birikmesiyle karakterize, kronik ve ilerleyici bir hastalıktır. Koroner arter hastalığı, serebrovasküler olay ve periferik arter hastalığının ortak patolojik temelidir. Risk faktörleri: hiperlipidemi (özellikle yüksek LDL), hipertansiyon, sigara, diyabet, erkek cinsiyet, ileri yaş ve aile öyküsü.',),
    p(
      'Hastalığın başlangıcı endotel disfonksiyonudur: kan akışının turbulent olduğu bölgelerde (aort dallanmaları, koroner arterler) endotel geçirgenliği artar ve LDL intima altına birikir. Okside LDL (oxLDL) monositleri çeker ve makrofajların "köpük hücre" (foam cell) dönüşümünü başlatır.',),

    h('Plak Oluşumunun Evreleri'),
    li(
      'Evre 1 — Yağ şeridi (fatty streak): makrofaj köpük hücreleri; çocuklukta bile görülebilir, geri dönüşümlüdür.',
      'Evre 2 — Aterom (fibrolipid plak): lipid çekirdek + fibröz kapak; intima altında proliferasyon.',
      'Evre 3 — Komplike plak: kalsifikasyon, ülserasyon, kanama, tromboz; klinik olayların kaynağı.',
    ),
    table(
      ['Plak Tipi', 'Yapı', 'Klinik Sonuç'],
      [
        ['Stabil plak (dengeli)', 'Kalın fibröz kapak, küçük lipid çekirdek', 'Eforla anjina pektoris (sabit)'],
        ['Kararsız (vulnerable) plak', 'İnce fibröz kapak, büyük lipid çekirdek, inflamasyon', 'Rüptür → akut koroner sendrom, miyokard infarktüsü'],
      ],
      'Stabil ve kararsız plakların karşılaştırması',
    ),
    spot(
      'Kararsız plakta fibröz kapak incedir ve makrofaj yoğunluğu yüksektir; rüptür olduğunda trombozla lümen tıkanır ve akut miyokard infarktüsü gelişir. Statinler yalnızca LDL düşürmekle kalmaz, plak stabilitesini de artırır (pleiotropik etki).',
    ),

    h('Miyokard İnfarktüsünün Patolojik Seyri'),
    p(
      'Koroner arter tıkanıklığında miyokard iskemisi gelişir; 20-40 dakika içinde geri dönüşümsüz hasar başlar. İnfarktın histolojik evreleri zamanla karakterizedir ve otopsi/yasal değerlendirmelerde zamanlama için kullanılır.',),
    table(
      ['Zaman', 'Histolojik Bulgu', 'Makroskopik Görünüm'],
      [
        ['0-4 saat', 'Mikroskobik bulgu yok (erken iskemi)', 'Belirgin değil; elektron mikroskopisinde şişme'],
        ['4-12 saat', 'Ödem, kanama, erken koagülasyon nekrozu', 'Solukluk başlar'],
        ['12-24 saat', 'Koagülasyon nekrozu, lökosit infiltrasyonu (nötrofil)', 'Sarımsı krem renk'],
        ['1-3 gün', 'Maksimum nötrofil infiltrasyonu, granülasyon dokusu başlar', 'Sarı, yumuşak alan'],
        ['3-7 gün', 'Makrofaj baskın, nekrotik dokunun temizlenmesi', 'Sarı-kırmızı granüler'],
        ['7-10 gün', 'Granülasyon dokusu (vasküler, fibroblast)', 'Kırmızı-sarı, hafif çökük'],
        ['2-8 hafta', 'Kollajen birikimi, skar oluşumu', 'Beyaz, sert skar (kalıcı)'],
      ],
      'Miyokard infarktüsünün histolojik evreleri',
    ),
    clinical(
      'Hastanın göğüs ağrısı başladıktan 6 saat sonra başvurması ve troponin yüksekliği ile birlikte EKG\'de ST elevasyonu saptanması, transmural miyokard infarktüsünün klasik tablosudur. İnfarktın büyüklüğü prognozu belirler; erken reperfüzyon (PCI veya tromboliz) hasarı sınırlar.',
      'Akut MI kliniği',
    ),
    spot(
      'Miyokard infarktüsünde ilk 4 saatte makroskopik bulgu yoktur; nötrofil infiltrasyonu 12-24 saatte maksimuma ulaşır, granülasyon dokusu 1. haftada belirginleşir ve 2-8 haftada beyaz skar oluşur. Troponin I/T en duyarlı biyobelirteçtir.',
    ),

    h('Komplikasyonlar ve Korunma'),
    p(
      'İnfarkt komplikasyonları: aritmiler (en sık ölüm nedeni, ilk 24 saat), kardiyojenik şok, kalp yetmezliği, ventrikül duvarı rüptürü (3-7 gün), papiller kas rüptürü (mitral regürjitasyon), ventriküler anevrizma, perikardit (Dressler sendromu) ve mural tromboz. Korunmada risk faktörlerinin kontrolü, antiplatelet tedavi (aspirin), statin ve beta-blokerler temel taşlardır.',),
    li(
      'Dressler sendromu: infarkt sonrası 2-8 haftada immün aracılı perikardit, plevrit, ateş.',
      'Ventrikül duvarı rüptürü en sık 3-7. günde; papiller kas rüptürü 2-7. günde mitral yetmezlik yapar.',
      'Korunma: sigara bırakma, LDL hedefi, kan basıncı kontrolü, diyabet yönetimi, egzersiz.',
    ),
    spot(
      'İnfarkt sonrası en sık ölüm nedeni ilk 24 saatte aritmilerdir (ventriküler fibrilasyon). Ventrikül duvarı rüptürü 3-7. günde, Dressler sendromu 2-8. haftada görülür — zamanlama sınavlarda sık sorulur.',
    ),

    h('Özet'),
    li(
      'Ateroskleroz endotel disfonksiyonu ile başlar; oxLDL birikimi ve inflamasyon plak ilerlemesini sürdürür.',
      'Kararsız plak rüptürü akut koroner sendromun tetikleyicisidir.',
      'Miyokard infarktüsünün histolojik evreleri zamanlama için güvenilirdir; erken reperfüzyon prognozu iyileştirir.',
    ),
  ],
};

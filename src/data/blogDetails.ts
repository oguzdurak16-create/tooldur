import { tapThreads, threadTable } from '@/lib/metricThread';

export interface BlogDetail {
  heading: string;
  body: string[];
  table?: { headers: string[]; rows: string[][] };
}

type Details = { en: BlogDetail[]; tr?: BlogDetail[] };

const limits = (slug: string, en: string, tr: string): { en: BlogDetail; tr: BlogDetail } => ({
  en: { heading: 'Drill size and finished hole limits', body: [en], table: threadTable(tapThreads[slug], 'en') },
  tr: { heading: 'Matkap çapı ve bitmiş delik sınırları', body: [tr], table: threadTable(tapThreads[slug], 'tr') },
});

const tap = (slug: string, enIntro: string, trIntro: string, en: BlogDetail, tr: BlogDetail): Details => {
  const table = limits(slug, enIntro, trIntro);
  return { en: [table.en, en], tr: [table.tr, tr] };
};

const details: Readonly<Record<string, Details>> = {
  'm6-kilavuz-matkap-capi-kac-mm': tap('m6-kilavuz-matkap-capi-kac-mm',
    'A 5.0 mm drill sits near the lower limit for M6 × 1.0. That gives a strong thread, but a hole that shrinks in tough steel can load a small tap heavily.',
    '5,0 mm matkap, M6 × 1,0 için alt sınıra yakındır. Diş dolgun olur; ancak tok çelikte delik biraz daralırsa ince kılavuz fazla zorlanır.',
    { heading: 'M6 in thin sheet', body: ['A 2 mm sheet holds only two turns of an M6 × 1.0 thread. Tightened normally, those two turns strip before the screw reaches its preload.', 'For sheet thinner than about 6 mm use a weld nut, a rivet nut or an extruded hole. If the sheet must be tapped, treat the screw as a light fastener for covers and brackets.'] },
    { heading: 'İnce sacda M6', body: ['2 mm sac, M6 × 1,0 dişten yalnız iki tur tutar. Vida normal torkla sıkılırsa ön yüke ulaşmadan bu iki tur sıyrılır.', 'Yaklaşık 6 mm’den ince sacda kaynak somunu, perçin somun veya çekme boyunlu delik kullanın. Mutlaka kılavuz çekilecekse bağlantıyı yalnız kapak ve hafif braket için düşünün.'] }),
  'm8-kilavuz-matkap-capi-kac-mm': tap('m8-kilavuz-matkap-capi-kac-mm',
    'The 6.8 mm drill is 0.05 mm larger than D − P. It is a standard drill size and stays well inside the 6H limits.',
    '6,8 mm, D − P sonucundan 0,05 mm büyüktür. Standart matkap ölçüsüdür ve 6H sınırlarının içinde kalır.',
    { heading: 'Do not confuse M8 with 5/16-18 UNC', body: ['A 5/16 in screw is 7.94 mm in diameter, almost the same as M8. Its pitch is 25.4 / 18 = 1.411 mm, not 1.25 mm. It starts by hand and jams after a few turns.', 'After ten turns the two threads are 1.6 mm apart. If a screw binds early in an M8 hole, check it with a pitch gauge before using more force; imported machines often mix both systems.'] },
    { heading: 'M8 ile 5/16-18 UNC’yi karıştırmayın', body: ['5/16 inç vidanın çapı 7,94 mm’dir, yani M8’e çok yakındır. Hatvesi ise 25,4 / 18 = 1,411 mm’dir; 1,25 değildir. Elle ağızlar, birkaç turda sıkışır.', 'On turda iki diş arasında 1,6 mm fark birikir. M8 deliğe giren vida erken sıkışıyorsa zorlamadan önce hatve tarağıyla bakın. İthal makinelerde iki sistem bir arada bulunabilir.'] }),
  'm10-kilavuz-matkap-capi-kac-mm': tap('m10-kilavuz-matkap-capi-kac-mm',
    'With 8.5 mm the finished hole is about 0.12 mm above the lower limit, which leaves some allowance for the tap to work.',
    '8,5 mm matkapla delik, alt sınırın yaklaşık 0,12 mm üstünde kalır ve kılavuza küçük bir pay bırakır.',
    { heading: 'Blind hole example: 20 mm of full thread', body: ['The end of the tap does not cut full thread. Add about four pitches for the lead, 4 × 1.5 = 6 mm, and 1 mm of clearance. The full-diameter hole depth is 20 + 6 + 1 = 27 mm.', 'The 118° drill point adds another 2.6 mm. Check at least 30 mm of material plus a safe bottom wall before you release the drawing. A bottoming tap reduces the lead when that space is not available.'] },
    { heading: 'Kör delik örneği: 20 mm tam diş', body: ['Kılavuzun ucu tam diş açmaz. Ağız için yaklaşık dört hatve, yani 4 × 1,5 = 6 mm ve 1 mm pay ekleyin. Tam çaplı delik derinliği 20 + 6 + 1 = 27 mm olur.', '118° matkap ucu 2,6 mm daha ilerler. Resmi onaylamadan önce en az 30 mm malzemeye ek olarak güvenli bir taban kalınlığı kaldığını kontrol edin. Yer yoksa kısa ağızlı dip kılavuzu kullanılır.'] }),
  'm12-kilavuz-matkap-capi-kac-mm': tap('m12-kilavuz-matkap-capi-kac-mm',
    'M12 has three pitches in regular use, and their drills differ by only 0.3 mm. Read the pitch before you pick the drill.',
    'M12’de üç hatve yaygındır ve matkapları arasında yalnız 0,3 mm fark vardır. Matkabı almadan önce hatveye bakın.',
    { heading: 'Why 10.5 mm is wrong for M12 × 1.75', body: ['10.5 mm is the drill for M12 × 1.5. In an M12 × 1.75 hole it exceeds the 6H upper limit of 10.441 mm. The tap turns easily and the screw fits, so the fault is hard to notice at the machine.', 'Check it with the NO GO side of a plain plug gauge on the minor diameter, or measure the bore before tapping. A drill that cuts 0.2 mm oversize from an uneven grind has a similar effect.'] },
    { heading: 'M12 × 1,75 için 10,5 mm neden yanlış?', body: ['10,5 mm, M12 × 1,5’in matkabıdır. M12 × 1,75 delikte 10,441 mm’lik 6H üst sınırını aşar. Kılavuz rahat döner, vida da girer; bu yüzden hata tezgâhta kolay fark edilmez.', 'Kılavuzdan önce deliği ölçün veya küçük çapı düz tampon mastarın geçmez tarafıyla kontrol edin. Ağzı eşit bilenmemiş ve 0,2 mm büyük delen bir matkap da benzer sonuç verir.'] }),
  'm16-kilavuz-matkap-capi-kac-mm': tap('m16-kilavuz-matkap-capi-kac-mm',
    'For M16 × 2.0 the simple D − P rule gives exactly the usual drill, 14.0 mm.',
    'M16 × 2,0’da basit D − P kuralı doğrudan yaygın matkap ölçüsünü, 14,0 mm’yi verir.',
    { heading: 'Drilling and tapping speeds: an example', body: ['With an HSS drill in mild steel at 25 m/min, speed is 1,000 × 25 / (π × 14) = 568 rpm. At 0.25 mm/rev the feed is 142 mm/min, so 30 mm of depth takes about 13 seconds.', 'Tapping at 10 m/min means 1,000 × 10 / (π × 16) = 199 rpm. The feed is not a free choice: it must equal the pitch, 199 × 2 = 398 mm/min. Any mismatch loads the thread flanks unless a floating holder absorbs it.'] },
    { heading: 'Delme ve kılavuz devri: örnek', body: ['HSS matkapla az karbonlu çelikte 25 m/dak için devir 1.000 × 25 / (π × 14) = 568 dev/dak olur. 0,25 mm/dev ilerlemede hız 142 mm/dak’tır; 30 mm derinlik yaklaşık 13 saniye sürer.', 'Kılavuzda 10 m/dak için 1.000 × 10 / (π × 16) = 199 dev/dak bulunur. İlerleme serbest seçilmez, hatveye eşittir: 199 × 2 = 398 mm/dak. Uyumsuzluk varsa diş yanakları ezilir; yüzer tutucu bu farkı kısmen karşılar.'] }),
  'm20-kilavuz-matkap-capi-kac-mm': tap('m20-kilavuz-matkap-capi-kac-mm',
    'Coarse M20 uses a 17.5 mm drill. The two common fine threads need 18.0 and 18.5 mm, so the drawing must state the pitch.',
    'Kaba M20’nin matkabı 17,5 mm’dir. Yaygın iki ince diş 18,0 ve 18,5 mm ister; bu yüzden resimde hatve yazmalıdır.',
    { heading: 'How deep should the thread be?', body: ['An M20 bolt has a stress area of 245 mm², so a class 8.8 bolt can carry a proof load near 147 kN. The tapped hole must hold at least as much, or the thread strips before the bolt breaks.', 'As a first estimate use one diameter of engagement in steel (20 mm, eight turns), about 1.5 diameters in cast iron (30 mm) and two diameters in aluminum (40 mm). For aluminum parts that are opened often, a steel thread insert is a better solution than more depth.'] },
    { heading: 'Diş ne kadar derin olmalı?', body: ['M20 cıvatanın gerilme alanı 245 mm²’dir; 8.8 sınıfında deneme yükü 147 kN’a yaklaşır. Dişli delik en az bu yükü taşımalıdır, yoksa cıvata kopmadan diş sıyrılır.', 'İlk tahmin olarak çelikte bir çap (20 mm, sekiz tur), dökme demirde yaklaşık bir buçuk çap (30 mm), alüminyumda iki çap (40 mm) alın. Sık sökülen alüminyum parçada derinliği artırmak yerine çelik diş kovanı takmak daha iyi sonuç verir.'] }),
  'm30-hatve-kilavuz-matkap-capi': tap('m30-hatve-kilavuz-matkap-capi',
    'M30 × 3.5 is the coarse thread. M30 × 2.0 is common for lock nuts and hydraulic parts and needs a hole 1.5 mm larger.',
    'M30 × 3,5 kaba diştir. M30 × 2,0 ise sıkma somunu ve hidrolik parçalarda yaygındır ve 1,5 mm daha büyük delik ister.',
    { heading: 'Can your machine drill 26.5 mm?', body: ['At 20 m/min a 26.5 mm drill turns at 240 rpm. With a feed of 0.35 mm/rev it advances 84 mm/min and removes about 46 cm³ of steel per minute. At a specific cutting force of 2,000 N/mm² this needs roughly 1.5 kW at the spindle.', 'On a small drill press open the hole in two steps, for example 10 mm and then 26.5 mm. On a lathe bore the hole to between 26.211 and 26.771 mm and cut the thread with a single-point tool; that avoids the high torque of an M30 tap.'] },
    { heading: 'Tezgâhınız 26,5 mm delebilir mi?', body: ['20 m/dak kesme hızında 26,5 mm matkap 240 dev/dak döner. 0,35 mm/dev ilerlemede dakikada 84 mm ilerler ve yaklaşık 46 cm³ çelik kaldırır. Özgül kesme kuvveti 2.000 N/mm² alınırsa milde kabaca 1,5 kW gerekir.', 'Küçük sütunlu matkapta deliği iki adımda açın, örneğin önce 10, sonra 26,5 mm. Tornada ise deliği 26,211–26,771 mm arasına getirip dişi kalemle çekmek, M30 kılavuzun yüksek torkundan kurtarır.'] }),
  'kilavuz-matkap-capi-nasil-hesaplanir-metrik-dis-tablosu': { en: [
    { heading: 'Cutting tap and form tap compared on M10 × 1.5', body: ['Cutting tap: 10 − 1.5 = 8.5 mm. The tap removes the material between the threads as chips.', 'Form tap: the material flows inward, so the hole must start larger, at roughly 10 − 0.0068 × 1.5 × 65 = 9.3 mm for 65% thread height. Using 8.5 mm with a form tap overloads it at once. Take the final value from the tap maker’s chart, because it changes with the tap tolerance class.'] },
    { heading: 'A quick check without a table', body: ['Measure the drill, not the engraving, and make a test hole in scrap. The hole should be larger than D − 1.0825 × P. For M10 × 1.5 that limit is 8.376 mm.'] },
  ] },
  'mil-delik-toleransi-h7-h8-h6-js9-nedir': { en: [
    { heading: 'Worked example: Ø50 H7/k6', body: ['For the 30–50 mm range H7 is 0 / +25 µm and k6 is +2 / +18 µm. The hole is 50.000–50.025 mm and the shaft 50.002–50.018 mm.', 'Maximum clearance is 25 − 2 = 23 µm. Maximum interference is 18 − 0 = 18 µm. The same drawing can therefore give a loose pair and a pair that needs a press. This is a transition fit, suitable for parts that are located accurately and rarely removed.'] },
    { heading: 'Common mistake', body: ['Treating the letter as the quality. H and k give the position of the zone; 7 and 6 give its width. H7 and H11 both start at zero, but at Ø50 H11 allows 160 µm.'] },
  ] },
  'kama-kanali-hesaplama-mil-capina-gore-kama-olcusu': { en: [
    { heading: 'Worked example: 35 mm shaft, 200 N·m', body: ['A 35 mm shaft takes a 10 × 8 mm key with 5.0 mm depth in the shaft and 3.3 mm in the hub. The force at the shaft surface is 2 × 200,000 / 35 = 11,430 N.', 'With 40 mm of effective length, shear stress is 11,430 / (10 × 40) = 28.6 MPa. The key stands 8 − 5 = 3 mm above the shaft, so contact pressure on the hub is 11,430 / (3 × 40) = 95 MPa. Contact pressure, not shear, is the value to watch here, especially with a cast iron or aluminum hub.'] },
    { heading: 'Common mistake', body: ['Using the total length of a round-ended key. For form A the effective length is L − b: a 50 mm key of 10 mm width carries load over 40 mm.'] },
  ] },
  'teknik-resimde-yuzey-puruzlulugu-ra-rz-nedir': { en: [
    { heading: 'What feed does Ra 1.6 allow in turning?', body: ['The theoretical peak height is f² / (8 × r). With a 0.8 mm nose radius and 0.2 mm/rev feed it is 0.04 / 6.4 = 0.00625 mm, or 6.3 µm. Ra is roughly a quarter of this, about 1.6 µm.', 'Halving the feed to 0.1 mm/rev reduces the theoretical height to a quarter and doubles machining time. Vibration and built-up edge make the real surface rougher than the formula.'] },
    { heading: 'Common mistake', body: ['Converting Rz to Ra with a fixed factor of four. For real surfaces the ratio often lies between about 4 and 7, so Ra 1.6 can go with Rz 6.4 or Rz 11. Measure the parameter that is on the drawing.'] },
  ] },
  'h7-tolerans-tablosu-nasil-okunur': {
    en: [
      { heading: 'Worked example: Ø40 H7', body: ['40 mm belongs to the range over 30 up to and including 50 mm, where IT7 is 25 µm. The limits are 40.000 and 40.025 mm.', 'Now try 30 mm. The rows read “over 18 up to and including 30”, so 30 mm uses 21 µm, not 25 µm. The limits are 30.000 and 30.021 mm.'], table: { headers: ['Diameter range (mm)', 'H7 (µm)', 'H8 (µm)'], rows: [['over 10 to 18', '0 / +18', '0 / +27'], ['over 18 to 30', '0 / +21', '0 / +33'], ['over 30 to 50', '0 / +25', '0 / +39'], ['over 50 to 80', '0 / +30', '0 / +46'], ['over 80 to 120', '0 / +35', '0 / +54']] } },
      { heading: 'How to check the hole', body: ['A caliper cannot decide on 25 µm. Use a bore gauge set with a ring or a GO/NO GO plug gauge, and measure at 20 °C. A 40 mm steel part that is 10 °C warmer is already 5 µm larger.'] },
    ],
    tr: [
      { heading: 'Çözümlü örnek: Ø40 H7', body: ['40 mm, “30’dan büyük, 50 dahil” aralığındadır ve IT7 burada 25 µm’dir. Sınırlar 40,000 ve 40,025 mm olur.', 'Bir de 30 mm’ye bakın. Satır “18’den büyük, 30 dahil” diye okunur; bu yüzden 30 mm için 25 değil 21 µm geçerlidir. Sınırlar 30,000 ve 30,021 mm’dir.'], table: { headers: ['Çap aralığı (mm)', 'H7 (µm)', 'H8 (µm)'], rows: [['10’dan büyük, 18 dahil', '0 / +18', '0 / +27'], ['18’den büyük, 30 dahil', '0 / +21', '0 / +33'], ['30’dan büyük, 50 dahil', '0 / +25', '0 / +39'], ['50’den büyük, 80 dahil', '0 / +30', '0 / +46'], ['80’den büyük, 120 dahil', '0 / +35', '0 / +54']] } },
      { heading: 'Delik nasıl ölçülür?', body: ['Kumpas 25 µm’lik toleransa karar veremez. Halka mastarla ayarlanmış delik komparatörü veya geçer–geçmez tampon mastar kullanın. Ölçüm 20 °C’de yapılmalıdır; 10 °C daha sıcak olan 40 mm’lik çelik parça yaklaşık 5 µm büyür.'] },
    ],
  },
  'rulman-yatagi-toleransi-nasil-secilir': {
    en: [
      { heading: 'Worked example: 6206 bearing, rotating shaft', body: ['The bore is 30 mm with a tolerance of 0 / −10 µm. A k5 shaft measures +2 / +11 µm, so interference lies between 2 and 21 µm. The inner ring sits tight, as it should under a rotating load.', 'The outer diameter is 62 mm with 0 / −13 µm, and an H7 housing gives 0 / +30 µm. Clearance is 0 to 43 µm. The outer ring can move axially when the shaft warms up and grows.'] },
      { heading: 'Common mistake', body: ['Fitting both rings tightly to stop any movement. Two tight rings remove the internal clearance and the bearing runs hot. If both rings need interference, choose a bearing with C3 clearance and check the remaining value.'] },
    ],
    tr: [
      { heading: 'Çözümlü örnek: 6206 rulman, dönen mil', body: ['Rulman deliği 30 mm’dir ve toleransı 0 / −10 µm’dir. k5 mil +2 / +11 µm olduğundan sıkılık 2–21 µm arasında kalır. Dönen yük altındaki iç bilezik için istenen durum budur.', 'Dış çap 62 mm ve 0 / −13 µm’dir; H7 yuva 0 / +30 µm verir. Boşluk 0–43 µm olur. Mil ısınıp uzadığında dış bilezik yuvada eksenel kayabilir.'] },
      { heading: 'Sık yapılan hata', body: ['Hiç oynamasın diye iki bileziği de sıkı takmak. İki sıkı bilezik rulmanın iç boşluğunu yok eder ve rulman ısınır. İkisinin de sıkı olması gerekiyorsa C3 boşluklu rulman seçip kalan boşluğu kontrol edin.'] },
    ],
  },
  'civata-sikma-torku-nasil-hesaplanir': { en: [
    { heading: 'Worked example: M10, class 8.8', body: ['The stress area is 58 mm² and yield strength 640 MPa. At 75% of yield the preload is 0.75 × 640 × 58 = 27,840 N. With K = 0.20 the torque is 0.20 × 27,840 × 0.010 = 55.7 N·m.', 'If the thread is oiled and K drops to 0.15, the same 55.7 N·m produces 37,100 N, which is the full yield load. This is why a dry torque value must not be used on a lubricated bolt.'] },
    { heading: 'Common mistake', body: ['Checking preload by loosening the bolt and reading the torque. Static friction and settling make the reading unreliable. Measure angle or bolt elongation when the preload really matters.'] },
  ] },
  'ra-3-2-yuzey-puruzlulugu-ne-demek': { en: [
    { heading: 'What the number looks like on the machine', body: ['Turning with a 0.8 mm nose radius and 0.28 mm/rev gives a theoretical peak height of 0.28² / 6.4 = 12.3 µm and Ra near 3.1 µm. This is a normal finishing pass, so Ra 3.2 usually needs no grinding.', 'Going from Ra 3.2 to Ra 0.8 with the same tool requires half the feed, and in practice a sharp insert and a stiff setup as well.'] },
    { heading: 'Where Ra 3.2 is not enough', body: ['It is common for clamped joints and general machined faces. Shaft surfaces under lip seals, sliding seats and O-ring glands usually need a finer value from the seal or bearing maker.'] },
  ] },
  'sac-bukum-k-faktoru-nedir': { en: [
    { heading: 'How much does a wrong K cost?', body: ['Take 2 mm sheet with a 2 mm inside radius and a 90° bend. With K = 0.42 the bend allowance is 1.571 × (2 + 0.84) = 4.46 mm. With K = 0.33 it is 1.571 × (2 + 0.66) = 4.18 mm.', 'The difference is 0.28 mm per bend. In a box section with four bends the flat length is off by 1.1 mm, enough to misalign holes on the last flange.'] },
    { heading: 'Find K from one test bend', body: ['Cut a strip of known length L and bend it to 90°. Measure both outside flanges A and B. The allowance is BA = L − (A + B) + 2 × (R + t), and K = (BA / 1.571 − R) / t. Use the same punch, die and grain direction as in production.'] },
  ] },
  'teknik-resimde-genel-tolerans-nasil-yazilir': {
    en: [
      { heading: 'Worked example: ISO 2768-m in a chain', body: ['Class m allows ±0.2 mm for lengths over 6 up to 30 mm and ±0.3 mm over 30 up to 120 mm. Three steps of 30 mm dimensioned one after another can add up to ±0.6 mm. The same 90 mm given as one overall dimension is limited to ±0.3 mm.', 'Leave one step of the chain without a dimension. Otherwise the part can satisfy every single size and still contradict the overall one.'], table: { headers: ['Nominal length (mm)', 'f (mm)', 'm (mm)', 'c (mm)'], rows: [['over 6 to 30', '±0.1', '±0.2', '±0.5'], ['over 30 to 120', '±0.15', '±0.3', '±0.8'], ['over 120 to 400', '±0.2', '±0.5', '±1.2']] } },
      { heading: 'Check the edition', body: ['ISO 2768-2, the part for geometrical tolerances, was withdrawn in 2021 and replaced by ISO 22081, which works differently. An old title block with “ISO 2768-mK” should be reviewed instead of copied.'] },
    ],
    tr: [
      { heading: 'Çözümlü örnek: zincir ölçüde ISO 2768-m', body: ['m sınıfı 6–30 mm arasında ±0,2 mm, 30–120 mm arasında ±0,3 mm verir. Art arda ölçülendirilen 30 mm’lik üç kademe toplamda ±0,6 mm’ye çıkabilir. Aynı 90 mm tek ölçü olarak verilirse sınır ±0,3 mm’dir.', 'Zincirdeki kademelerden birini ölçüsüz bırakın. Aksi hâlde parça tek tek ölçüleri sağlar ama toplam ölçüyle çelişebilir.'], table: { headers: ['Nominal boy (mm)', 'f (mm)', 'm (mm)', 'c (mm)'], rows: [['6’dan büyük, 30 dahil', '±0,1', '±0,2', '±0,5'], ['30’dan büyük, 120 dahil', '±0,15', '±0,3', '±0,8'], ['120’den büyük, 400 dahil', '±0,2', '±0,5', '±1,2']] } },
      { heading: 'Standardın sürümüne bakın', body: ['Geometrik toleransları veren ISO 2768-2, 2021’de yürürlükten kalktı ve yerine farklı çalışan ISO 22081 geldi. Eski antetteki “ISO 2768-mK” notunu kopyalamak yerine gözden geçirin.'] },
    ],
  },
  'segman-kanali-olcusu-nasil-belirlenir': {
    en: [
      { heading: 'Worked example: 30 mm shaft, DIN 471', body: ['The groove diameter is 28.6 mm (tolerance 0 / −0.21) and the groove width 1.6 mm for a 1.5 mm ring. The distance from the groove to the shaft end must be at least 2.1 mm.', 'The shoulder that carries the load is only 0.7 mm high. Its area is π / 4 × (30² − 28.6²) = 64 mm². At 100 MPa that is 6.4 kN, and a rounded or chamfered part pressing on the ring lowers the capacity much further.'] },
      { heading: 'Common mistake', body: ['Machining the groove with a rounded bottom edge. The ring then climbs the radius and tilts. Keep the loaded wall square and break only the outer edge lightly.'] },
    ],
    tr: [
      { heading: 'Çözümlü örnek: 30 mm mil, DIN 471', body: ['Kanal çapı 28,6 mm (tolerans 0 / −0,21), 1,5 mm’lik segman için kanal genişliği 1,6 mm’dir. Kanaldan mil ucuna en az 2,1 mm kalmalıdır.', 'Yükü taşıyan omuz yalnız 0,7 mm yüksekliğindedir. Alanı π / 4 × (30² − 28,6²) = 64 mm²’dir. 100 MPa’da bu 6,4 kN eder. Segmana dayanan parçanın ağzı pahlı veya yuvarlaksa kapasite çok daha aşağı iner.'] },
      { heading: 'Sık yapılan hata', body: ['Kanal dibini yuvarlatılmış bırakmak. Segman bu radyüse tırmanır ve yan yatar. Yük gelen yanağı dik tutun, yalnız dış kenarın çapağını hafifçe alın.'] },
    ],
  },
  'kaynak-sembolu-ve-kaynak-notu-nasil-yazilir': {
    en: [
      { heading: 'Read this example: a5, 5 × 50 (100)', body: ['The throat is 5 mm. There are five welds of 50 mm with gaps of 100 mm between them. The row is 5 × 50 + 4 × 100 = 650 mm long, but only 250 mm of it is weld.', 'Strength must be calculated with 250 mm. If the note said z5 instead of a5, the throat would be 5 × 0.707 = 3.5 mm and the resistance 30% lower.'] },
      { heading: 'Common mistake', body: ['Mixing ISO 2553 and AWS A2.4 on one drawing. In AWS the size next to a fillet symbol is the leg, and intermittent welds are given by center-to-center pitch, not by the gap. Name the standard in the title block.'] },
    ],
    tr: [
      { heading: 'Örnek okuma: a5, 5 × 50 (100)', body: ['Boğaz kalınlığı 5 mm’dir. 50 mm’lik beş dikiş vardır ve aralarında 100 mm boşluk bulunur. Sıra 5 × 50 + 4 × 100 = 650 mm uzunluktadır; bunun yalnız 250 mm’si kaynaktır.', 'Dayanım 250 mm ile hesaplanır. Notta a5 yerine z5 yazsaydı boğaz 5 × 0,707 = 3,5 mm, kapasite de %30 daha düşük olurdu.'] },
      { heading: 'Sık yapılan hata', body: ['Aynı resimde ISO 2553 ile AWS A2.4’ü karıştırmak. AWS’de köşe kaynağı sembolünün yanındaki değer dik kenardır; kesikli dikişte ise boşluk değil, merkezden merkeze adım yazılır. Hangi standardın kullanıldığını antette belirtin.'] },
    ],
  },
  'h7-g6-gecme-nedir-nerede-kullanilir': { en: [
    { heading: 'Worked example: Ø25 H7/g6', body: ['The hole is 25.000–25.021 mm and the shaft 24.980–24.993 mm. Minimum clearance is 7 µm and maximum clearance 41 µm.', 'If the shaft runs 40 °C warmer than the housing it grows by 25 × 12 × 10⁻⁶ × 40 = 0.012 mm. This is more than the minimum clearance, so the tightest pairs would seize. For that case H7/f7, with at least 20 µm, is a better start.'] },
    { heading: 'When not to use it', body: ['H7/g6 is meant for slow or occasional sliding and for location. A shaft that turns fast in a plain bearing needs room for an oil film.'] },
  ] },
  'h7-h6-gecme-nedir-bosluk-ve-montaj': { en: [
    { heading: 'Worked example: Ø25 H7/h6 with plating', body: ['Uncoated, the hole is 25.000–25.021 mm and the shaft 24.987–25.000 mm. Clearance is between 0 and 34 µm.', 'An 8 µm zinc layer adds 16 µm to the shaft diameter. The same parts now range from 16 µm of interference to 18 µm of clearance. State on the drawing whether the limits apply before or after coating.'] },
    { heading: 'Common mistake', body: ['Expecting two parts at zero clearance to slide together. Form error and dirt already use up a few microns. Add a lead-in chamfer and light oil, or select H7/g6 if the parts must always go together by hand.'] },
  ] },
  '90-derece-sac-bukum-acinimi-nasil-hesaplanir': { en: [
    { heading: 'Worked example: 100 × 60 mm angle in 3 mm sheet', body: ['Outside flanges are 100 and 60 mm, inside radius 3 mm and K = 0.40. The bend allowance is 1.571 × (3 + 1.2) = 6.6 mm.', 'The straight parts are 100 − 6 = 94 and 60 − 6 = 54 mm. The flat length is 94 + 54 + 6.6 = 154.6 mm. The bend deduction route agrees: 2 × (3 + 3) − 6.6 = 5.4 mm, and 160 − 5.4 = 154.6 mm.'] },
    { heading: 'Common mistake', body: ['Cutting the blank to 160 mm because the flanges add up to 160. The part comes out 5.4 mm too long.'] },
  ] },
  'sac-kalinligina-gore-v-kalip-nasil-secilir': { en: [
    { heading: 'Worked example: 3 mm mild steel', body: ['A common start is eight times the thickness: V = 24 mm. The natural inside radius is about 0.16 × 24 = 3.8 mm and the shortest flange about 0.7 × 24 = 17 mm.', 'With V = 32 mm the force falls by about a quarter, the radius grows to 5.1 mm and the shortest flange to 22 mm. If the drawing has a 15 mm flange, neither die works; go to V = 20 and check the higher tonnage.'] },
    { heading: 'Common mistake', body: ['Checking only the machine tonnage. A short part puts the whole load on a small length of the die. Compare tonnes per meter with the value stamped on the tool.'] },
  ] },
  'm6-m8-m10-m12-civata-torku-nasil-belirlenir': { en: [
    { heading: 'Calculated values for class 8.8', body: ['The table uses 75% of a 640 MPa yield strength as preload. It shows how strongly friction changes the torque for the same clamp force. The values are for understanding the calculation; use the supplier’s table for assembly.'], table: { headers: ['Bolt', 'Stress area (mm²)', 'Preload (kN)', 'Torque, K = 0.20 (N·m)', 'Torque, K = 0.15 (N·m)'], rows: [['M6', '20.1', '9.6', '11.6', '8.7'], ['M8', '36.6', '17.6', '28.1', '21.1'], ['M10', '58.0', '27.8', '55.7', '41.8'], ['M12', '84.3', '40.5', '97.1', '72.8']] } },
    { heading: 'A pattern worth remembering', body: ['Each step up roughly doubles the torque. If a value in your list does not follow this pattern, look for a different strength class or lubrication note.'] },
  ] },
  'rulman-l10-omru-nasil-hesaplanir': { en: [
    { heading: 'Worked example: load ratio 6 at 1,450 rpm', body: ['A ball bearing with C = 30 kN under P = 5 kN has L10 = 6³ = 216 million revolutions. At 1,450 rpm this is 216,000,000 / (60 × 1,450) = 2,483 hours.', 'Double the load and the ratio becomes 3. Life drops to 27 million revolutions, or 310 hours. A 25% higher load halves the life, so a good estimate of the load matters more than decimals in the formula.'] },
    { heading: 'What L10 does not say', body: ['Ten percent of identical bearings may fail earlier. The number is a fatigue estimate and does not include dirt, poor grease or misalignment, which end many bearings long before fatigue does.'] },
  ] },
  'barlow-formulu-ile-boru-et-kalinligi-hesabi': { en: [
    { heading: 'Worked example: 60.3 mm pipe at 40 bar', body: ['With an allowable stress of 100 MPa, t = 4 × 60.3 / (2 × 100) = 1.21 mm. Adding 1 mm for corrosion gives 2.21 mm.', 'The wall may be delivered 12.5% thinner than ordered, so divide by 0.875: 2.52 mm. The next common wall is 2.9 mm. The allowances double the pressure thickness, which is typical for small pipes.'] },
    { heading: 'Common mistake', body: ['Entering bar as MPa. 40 bar is 4 MPa; forgetting the conversion makes the wall ten times too thick and is easy to spot.'] },
  ] },
  'torktan-mil-capi-nasil-hesaplanir': { en: [
    { heading: 'Worked example: 7.5 kW at 720 rpm', body: ['Torque is 9,550 × 7.5 / 720 = 99.5 N·m. With an allowable shear stress of 40 MPa, d = (16 × 99,500 / (π × 40))^(1/3) = 23.3 mm. A 25 mm shaft is the next practical size.', 'The same power at 1,440 rpm gives half the torque and 18.5 mm. Diameter grows only with the cube root of torque.'] },
    { heading: 'Common mistake', body: ['Leaving out the start. A direct-on-line motor can deliver more than twice its rated torque. With 2.5 times the torque the example needs 31.6 mm, before bending and the keyway are considered.'] },
  ] },
  'disli-modul-dis-sayisi-ve-merkez-mesafesi-hesabi': { en: [
    { heading: 'Worked example: module 2, 20 and 40 teeth', body: ['Pitch diameters are 40 and 80 mm and the center distance 60 mm. The ratio is 2, so 1,450 rpm becomes 725 rpm. Outside diameters are 44 and 84 mm.', 'If the housing is bored 0.1 mm too wide, backlash grows by about 2 × 0.1 × tan 20° = 0.07 mm. The ratio does not change, but reversing drives get noisier.'] },
    { heading: 'Identify an unknown gear', body: ['Measure the outside diameter and count the teeth: m = da / (z + 2). A gear with 44 mm and 20 teeth has module 2. A result such as 2.12 suggests an inch gear (DP 12) or profile shift.'] },
  ] },
  'o-ring-kanal-olcusu-ve-sikistirma-orani-nasil-secilir': { en: [
    { heading: 'Worked example with tolerances', body: ['For a 3.53 mm section and 18% squeeze the depth is 2.89 mm. Now include tolerances: section ±0.10 mm and depth ±0.05 mm.', 'The largest ring in the shallowest gland is squeezed (3.63 − 2.84) / 3.63 = 21.8%. The smallest ring in the deepest gland gets (3.43 − 2.94) / 3.43 = 14.3%. Both must be acceptable, not only the nominal 18%.'] },
    { heading: 'Common mistake', body: ['Forgetting that a stretched ring gets thinner. Five percent stretch takes roughly 2.5% off the cross-section and reduces squeeze by the same order.'] },
  ] },
  'kablo-kesiti-ve-gerilim-dusumu-birlikte-nasil-hesaplanir': { en: [
    { heading: 'Worked example: 20 A, 30 m, 230 V', body: ['Suppose the current table allows 2.5 mm² copper for this installation. Voltage drop is 2 × 30 × 20 × 0.0175 / 2.5 = 8.4 V, or 3.7%.', 'With 4 mm² it is 5.25 V, or 2.3%. If the project limit is 3%, the voltage drop decides the size, not the current. On a 10 m run 2.5 mm² would have passed with 1.2%.'] },
    { heading: 'Common mistake', body: ['Increasing the cable and the breaker together. A larger cable for voltage drop does not call for a larger breaker; the breaker follows the load and must protect the smallest conductor in the circuit.'] },
  ] },
  'voltaj-dusumu-yuzde-hesabi-ve-kablo-uzunlugu': { en: [
    { heading: 'The same cable at 24 V and 230 V', body: ['A 5 A load is 20 m away on 1.5 mm² copper. The drop is 2 × 20 × 5 × 0.0175 / 1.5 = 2.3 V.', 'At 230 V this is 1.0% and nobody notices. At 24 V DC it is 9.7%, and a relay or controller specified for ±10% has almost no margin left. Move the supply closer or use 4 mm², which lowers the drop to 0.9 V (3.6%).'] },
    { heading: 'Common mistake', body: ['Counting the length twice. If a calculator asks for one-way length, enter 20 m, not 40 m. The return conductor is already in the factor 2.'] },
  ] },
  'kose-kaynagi-bogaz-kalinligi-nasil-hesaplanir': { en: [
    { heading: 'Leg and throat for common sizes', body: ['For an equal-leg weld a = 0.707 × z and z = 1.414 × a. A drawing with a5 needs a leg of about 7 mm; reading it as a 5 mm leg removes 30% of the strength.'], table: { headers: ['Throat a (mm)', 'Leg z (mm)', 'Area per 100 mm (mm²)'], rows: [['3', '4.2', '300'], ['4', '5.7', '400'], ['5', '7.1', '500'], ['6', '8.5', '600'], ['8', '11.3', '800']] } },
    { heading: 'What a root gap does', body: ['A 2 mm gap between the plates reduces the effective leg. A visible 7 mm leg then behaves like about 5 mm, with a throat of 3.5 mm. Measure the gap before welding, because it cannot be seen afterwards.'] },
  ] },
  'basincli-kap-cidar-kalinligi-on-hesabi': { en: [
    { heading: 'Worked example: 1,000 mm shell at 1 MPa', body: ['With S = 160 MPa and joint efficiency 0.85, t = 1 × 1,000 / (2 × 160 × 0.85 − 1.2) = 3.69 mm. With 1 mm for corrosion the plate is 5 mm.', 'Full radiography raises the efficiency to 1.0 and lowers the pressure thickness to 3.14 mm. Here it would save no plate: 4.14 mm still leads to 5 mm. On a thicker vessel the same step can pay for the inspection.'] },
    { heading: 'Common mistake', body: ['Sizing the flat end like the shell. A flat cover bends and needs several times the shell thickness. This is the reason for dished heads.'] },
  ] },
  'pompa-gucu-debi-ve-basma-yuksekliginden-nasil-hesaplanir': { en: [
    { heading: 'Worked example: 50 m³/h at 30 m', body: ['Hydraulic power is 998 × 9.81 × (50 / 3,600) × 30 = 4.08 kW. At 70% pump efficiency the shaft needs 5.83 kW, and at 90% motor efficiency the grid supplies 6.48 kW.', 'Over 4,000 hours a year this is 25,900 kWh. A pump with 78% efficiency at the same point would use 23,250 kWh, so the operating point deserves more attention than the motor margin.'] },
    { heading: 'Common mistake', body: ['Reading the best efficiency from the catalog and using it at another flow. Take the efficiency at your own point on the curve.'] },
  ] },
  'oee-nasil-hesaplanir-kullanilabilirlik-performans-kalite': { en: [
    { heading: 'Worked example: one shift', body: ['Planned time is 480 minutes and stops take 45, so availability is 435 / 480 = 90.6%. With a 35 s ideal cycle and 690 parts, performance is 690 × 35 / 26,100 = 92.5%. With 660 good parts, quality is 95.7%.', 'OEE = 0.906 × 0.925 × 0.957 = 80.2%. The shortcut 660 × 35 / 28,800 gives the same result and is a quick way to check a spreadsheet.'] },
    { heading: 'Turn percentages into parts', body: ['The ideal shift would make 28,800 / 35 = 823 parts. Stops cost 77 parts, slow running 56 and rejects 30. A team understands 77 missing parts faster than a 9.4% availability loss.'] },
  ] },
  'giyotin-bicak-boslugu-nasil-ayarlanir': { en: [
    { heading: 'Worked example: 3 mm mild steel', body: ['Many shear charts for mild steel start between 5% and 10% of thickness. For 3 mm sheet that is 0.15 to 0.30 mm. Set the value from your own machine’s chart and measure it with a feeler gauge at both ends and in the middle.', 'The same setting is too wide for 1 mm sheet, where it equals 15–30%. The sheet is then pulled between the blades and leaves a long burr.'] },
    { heading: 'Read the cut edge', body: ['A clean edge shows a smooth band and a rough fracture zone. A second smooth band points to too little clearance. Heavy rollover and a tall burr point to too much, or to a dull blade.'] },
  ] },
  'metrik-dis-tablosu-m3-m36-kilavuz-matkap-caplari': { en: [
    { heading: 'Coarse thread chart, M3 to M36', body: ['Drill sizes are for cutting taps. Clearance holes are the medium series of ISO 273.'], table: { headers: ['Thread', 'Pitch (mm)', 'Tap drill (mm)', 'Clearance hole (mm)'], rows: [['M3', '0.5', '2.5', '3.4'], ['M4', '0.7', '3.3', '4.5'], ['M5', '0.8', '4.2', '5.5'], ['M6', '1.0', '5.0', '6.6'], ['M8', '1.25', '6.8', '9.0'], ['M10', '1.5', '8.5', '11.0'], ['M12', '1.75', '10.2', '13.5'], ['M14', '2.0', '12.0', '15.5'], ['M16', '2.0', '14.0', '17.5'], ['M18', '2.5', '15.5', '20.0'], ['M20', '2.5', '17.5', '22.0'], ['M22', '2.5', '19.5', '24.0'], ['M24', '3.0', '21.0', '26.0'], ['M27', '3.0', '24.0', '30.0'], ['M30', '3.5', '26.5', '33.0'], ['M33', '3.5', '29.5', '36.0'], ['M36', '4.0', '32.0', '39.0']] } },
    { heading: 'How to identify a thread', body: ['Measure the outside diameter; it is usually 0.1 to 0.3 mm below the nominal size. Then measure ten crests and divide the distance by nine to get the pitch. An M10 screw with 13.5 mm over ten crests has a pitch of 1.5 mm.'] },
  ] },
  'dalgic-pompa-hesaplama-debi-basma-yuksekligi-motor-gucu': { en: [
    { heading: 'Worked example: 8 m³/h from a borehole', body: ['The water level while pumping is 60 m below the outlet, pipe losses are 6 m and the outlet needs 2 bar, which equals 20.4 m. Total head is 86.4 m.', 'Hydraulic power is 998 × 9.81 × (8 / 3,600) × 86.4 = 1.88 kW. With 60% pump efficiency the shaft needs 3.1 kW, so a 4 kW motor is the usual next step.'] },
    { heading: 'Common mistake', body: ['Using the resting water level. If the well is at 45 m at rest and 60 m while pumping, the calculation is 15 m short and the pump delivers less water than planned.'] },
  ] },
  'konik-hesaplama-buyuk-cap-kucuk-cap-boy-aci': { en: [
    { heading: 'Worked example: 50 to 40 mm over 100 mm', body: ['The half angle is arctan(10 / 200) = 2.862°, or 2°51′45″. The included angle is 5.725° and the taper 1:10. Set the compound slide to the half angle.', 'Check with a dial indicator: over 20 mm of axial travel along a finished 1:10 taper the indicator must move 1.0 mm on the radius.'] },
    { heading: 'Common mistake', body: ['Setting the slide to 5.725°. The cone then has twice the taper, close to 1:5, and the small end finishes near 30 mm instead of 40 mm.'] },
  ] },
  'baklavali-sac-agirlik-tablosu-ve-hesaplama': { en: [
    { heading: 'Worked example: 1.5 × 3 m plate, 4 mm base', body: ['Base mass is 1.5 × 3 × 4 × 7.85 = 141.3 kg. If your supplier’s pattern adds 5%, the plate weighs about 148 kg.', 'Entering the 6 mm overall height instead gives 212 kg, half as much again. That error leads to a wrong price and an oversized lifting plan.'] },
    { heading: 'Weigh a sample', body: ['Cut a 200 × 200 mm piece (0.04 m²) and multiply its mass by 25. The result is kg/m² including the pattern and the real rolling tolerance.'] },
  ] },
  'endustriyel-isi-termal-iletim-hesaplama': { en: [
    { heading: 'Worked example: steel wall with insulation', body: ['Take 1 m² with an 80 °C difference. A 10 mm steel wall (50 W/mK) has a resistance of 0.0002 K/W. A 50 mm insulation layer (0.04 W/mK) has 1.25 K/W.', 'Heat flow is 80 / 1.2502 = 64 W. The steel contributes almost nothing, so a thicker wall would not help. Doubling the insulation halves the loss.'] },
    { heading: 'Common mistake', body: ['Ignoring bolts and supports that cross the insulation. A steel rod with 5 cm² of section and 50 mm length passes 50 × 0.0005 × 80 / 0.05 = 40 W, more than half the loss of the whole square meter.'] },
  ] },
  'pap-burc-olculeri-ptfe-pom-farki': { en: [
    { heading: 'Clearance example', body: ['Assume the installed bore of a 20 mm bushing measures 20.010 to 20.050 mm and the shaft is f7, 19.959 to 19.980 mm. Minimum clearance is 0.030 mm and maximum 0.091 mm. Replace the bore values with your own measurement or the catalog limits for your housing.', 'Do not ream a PTFE-lined bushing to reach a tighter value. The sliding layer is only a few hundredths of a millimeter thick, and cutting removes it.'] },
  ] },
  'agir-yuk-burcu-5-ton-salinimli-mafsal': { en: [
    { heading: 'Check the pin as well', body: ['A 20 mm pin loaded in double shear by 49 kN carries 49,030 / (2 × 314) = 78 MPa of shear. Bending between the supports is often higher and bends the pin inside the bushing.', 'A bent pin loads the bushing edges first. Going to a 25 mm pin lowers bending stress to about half and, at the same length, pressure to 98 MPa.'] },
  ] },
};

export const getBlogDetails = (slug: string, locale: 'tr' | 'en'): BlogDetail[] => details[slug]?.[locale] ?? [];

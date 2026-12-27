export interface CategoryGuide { title: string; body: string[] }

/** Kategori sayfasında hangi aracın hangi soruyu yanıtladığını anlatan kısa bölümler. */
const guides: Readonly<Record<string, { tr: CategoryGuide; en: CategoryGuide }>> = {
  makine: {
    tr: { title: 'Bir mil bağlantısında hesap sırası', body: ['Motor gücü ve devirden torku bulun. Tork, izin verilen kayma gerilmesiyle mil çapını verir. Çap belli olunca kama ölçüsü seçilir ve yüzey basıncı kontrol edilir; sonra rulman yatağının geçmesi belirlenir.', 'Bu sırayı tersten yürütmek geri dönüş yaratır. Örneğin önce rulmanı seçerseniz kama kanalı mili zayıflattığında çapı büyütmek ve rulmanı değiştirmek gerekir.'] },
    en: { title: 'The order of a shaft calculation', body: ['Find torque from motor power and speed. Torque and permitted shear stress give the shaft diameter. With the diameter known, choose the key and check its contact pressure, then select the bearing seat fit.', 'Working in the opposite order causes rework: if you pick the bearing first and the keyway then weakens the shaft, both diameter and bearing change.'] },
  },
  cevirici: {
    tr: { title: 'Çeviriden önce birimin tanımına bakın', body: ['Çoğu hata çarpma işleminde değil, adın yanlış anlaşılmasında çıkar. Ton metrik veya kısa ton, galon ABD veya İngiliz galonu, ons mutfak veya altın onsu olabilir. Basınçta da değerin manometre mi mutlak mı olduğu ayrıca sorulur.', 'Sonucu yuvarlamayı en sona bırakın. 3/8 inç 9,525 mm’dir; 9,5 yazıp dört parçayı yan yana dizerseniz 0,1 mm kaybolur.'] },
    en: { title: 'Check what the unit means first', body: ['Most mistakes come from the name, not from the multiplication. A ton can be metric or short, a gallon US or imperial, an ounce kitchen or troy. For pressure, ask whether the value is gauge or absolute.', 'Round at the end. 3/8 in is 9.525 mm; written as 9.5, four parts side by side lose 0.1 mm.'] },
  },
  elektrik: {
    tr: { title: 'Kabloda iki ayrı koşul', body: ['Kesit hem akımı taşımalı hem de gerilimi yeterince korumalıdır. Kısa hatta genellikle akım, uzun hatta gerilim düşümü belirleyici olur. Önce kablo kesiti aracıyla ilk ölçüyü bulun, sonra gerçek uzunlukla gerilim düşümünü kontrol edin.', 'Kompanzasyon hat akımını azaltır ama motorun tükettiği gücü değiştirmez. Tasarruf hesabında faturadaki reaktif bedel ile kWh bedelini ayrı tutun.', 'Sonuçlar tesisat projesi değildir; koruma, kısa devre ve döşeme koşulları yetkili kişi tarafından kontrol edilir.'] },
    en: { title: 'Two separate conditions for a cable', body: ['The conductor must carry the current and also keep the voltage. Short runs are usually governed by current, long runs by voltage drop. Find a first size, then check the drop with the real length.', 'Power factor correction lowers line current but not the power a motor uses. Keep reactive charges and kWh charges apart when you estimate savings.', 'The results are not an installation design. Protection, short-circuit and installation conditions need a qualified person.'] },
  },
  insaat: {
    tr: { title: 'Metrajdan siparişe geçerken', body: ['Hesap net miktarı verir; sipariş için fire eklenir. Betonda %5 dolayında bir pay yaygındır, çünkü eksik kalan son yarım metreküp ikinci mikser demektir. Tuğlada kırık ve kesim payı duvardaki köşe ve boşluk sayısıyla artar.', 'Demir ve profilde önce boy planını yapın. 12 m’lik çubuktan 5 m’lik iki parça çıkar ve 2 m artar; ağırlık hesabı bu artığı göstermez.', 'Bu araçlar miktar hesaplar, taşıyıcı sistem hesabı yapmaz.'] },
    en: { title: 'From quantity to order', body: ['The calculators give net quantities; add waste before ordering. About 5% is common for concrete, because a missing half cubic meter means a second truck. For bricks, waste grows with the number of corners and openings.', 'For bars and sections plan the cutting first. A 12 m bar gives two 5 m pieces and leaves 2 m, which a weight calculation does not show.', 'These tools calculate quantities, not structural capacity.'] },
  },
  endustri: {
    tr: { title: 'Önce takt, sonra OEE', body: ['Takt süresi hattın yetişmesi gereken hızı, OEE ise makinenin zamanı nasıl harcadığını gösterir. Takt karşılanıyorsa düşük bir OEE acil değildir. Karşılanmıyorsa OEE, açığın duruştan mı, yavaşlıktan mı, hurdadan mı geldiğini söyler.', 'İki araçta da aynı planlı süreyi kullanın. Molayı birinde düşüp ötekinde düşmemek, sonuçların birbirini tutmamasının en yaygın nedenidir.'] },
    en: { title: 'Takt first, then OEE', body: ['Takt time shows the pace the line must reach; OEE shows how the machine spends its time. If takt is met, a low OEE is not urgent. If it is not, OEE tells you whether stops, slow running or rejects cause the gap.', 'Use the same planned time in both tools. Deducting breaks in one and not in the other is the most common reason why results disagree.'] },
  },
  cevre: {
    tr: { title: 'Üretim ile emisyonu birlikte okuyun', body: ['Güneş paneli aracının verdiği yıllık kWh değerini karbon aracındaki elektrik alanına girerseniz kaçınılan emisyonu yaklaşık olarak görürsünüz. 9.480 kWh üretim, 0,42 kg/kWh faktörüyle yaklaşık 4 ton CO₂e eder.', 'Bu sonuç yalnız kendi tükettiğiniz ya da şebekeye verdiğiniz enerji için anlamlıdır. Panelin üretimi ve nakliyesi hesaba girmez; resmî raporda ilgili yılın yayımlanmış emisyon faktörünü kullanın.'] },
    en: { title: 'Read output and emissions together', body: ['Enter the yearly kWh from the solar tool in the electricity field of the carbon tool to estimate avoided emissions. 9,480 kWh at 0.42 kg/kWh is about 4 tonnes of CO₂e.', 'This is meaningful only for energy you use or export. Panel manufacturing and transport are not included, and an official report needs the published factor for its year.'] },
  },
};

export const getCategoryGuide = (id: string, locale: 'tr' | 'en'): CategoryGuide | undefined => guides[id]?.[locale];

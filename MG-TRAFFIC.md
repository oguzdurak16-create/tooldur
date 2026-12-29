# MG organik trafik sayacı (inceleme sürümü)

Sabit kod örneği: /go/mg01fb. 01 konik, 02 kılavuz matkap, 03 geçme, 04 cıvata torku, 05 kayış/kasnak, 06 pompa gücü, 07 mil mukavemeti. Son ekler: fb, ig, yt, li. Repo kaynak: src/lib/mg-campaign.ts. Bilinmeyen kod 404; istemci hedefi değiştiremez. Adres olarak www.tooldur.com tercih edilir; çıplak alan adı önce mevcut kalıcı www yönlendirmesinden geçer.

Üretim onayı sonrasında DBA yalnız bu migration’ı uygulamalı; başka bekleyen migration’ları topluca yüklemeyin. Vercel production’da mevcut Supabase URL ve hizmet anahtarı sunucuya tanımlanmış olmalı. Sayaç yazılamazsa veya 800 ms içinde yanıt alınamazsa ziyaretçi yine hedefe gider; bu durumda toplam eksik olabilir. Önizleme/yerel geliştirme üretim veritabanına yazmaz. Sayfaları yayınlamadan önce mobil uygulamadan kontrol edin.

**Sonuçları görme:** var olan yetkili Supabase SQL Editor oturumunda aşağıdaki salt-okunur sorguyu çalıştırın (TSİ). Sayfa yenileme yerine sorguyu tekrar çalıştırın. Ham toplam GET isteklerini içerir; filtreli tahmin bilinen önizlemeleri, botları ve prefetch’i dışarıda bırakır. HEAD sayılmaz. Tekil kişi/indirme sayısı değildir; aynı kişinin tekrar tıklaması sayılır. Sayacın kendi tablosunda kişi tanımlayıcısı, IP, UA, çerez, parmak izi veya tekil olay yoktur. PostgreSQL RLS açık; site ziyaretçileri ve normal üyeler sayamaz ve okuyamaz. Platform altyapısının kendi log politikası bundan ayrıdır.

```sql
select day, slug, raw_get as yonlendirme_istegi, filtered as tahmini_tiklama
from public.mg_campaign_daily
where day between date '2026-12-31' and date '2027-01-06'
order by day, slug;
```

GA4 teşhisi (29 Aralık): yayındaki hesaplama sayfasının JS paketi ve main'deki GoogleAnalytics.tsx G-J5SC4H2SQE kullanıyor; kontrol edilen Tooldur mülkü 505233150 için verilen ID ise G-17EF2P68R7. GSC arama tıklamaları, GA oturumları ve bu sayacın yönlendirmeleri aynı ölçü değildir. Eski ID'nin hangi mülke ait olduğu teyit edilmeden değiştirilmemelidir. Mevcut main izin verilmeden cookieless ping gönderebiliyor. PR #18 rıza akışına dokunuyor; bu PR ona veya GA ayarlarına müdahale etmez. Ayrı izin/ID düzeltmesinde ret, izin, geri alma ve GA DebugView doğrulanmadan GA ile deney sonucu raporlamayın.

Test: node --experimental-strip-types --test scripts/check-mg-campaign.mjs
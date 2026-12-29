'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import TooldurCadGallery, { TooldurCadPreview } from '@/components/TooldurCadGallery';
import { ArrowRight, Download, Lock, ShieldCheck, HeartHandshake, PanelRight, Ruler, Copy, ListChecks, CheckCircle2 } from 'lucide-react';
import TooldurCadGuide from '@/components/TooldurCadGuide';
import { TOOLDUR_CAD } from '@/data/tooldurCad';
import { supabase } from '@/lib/supabase';

type SetupFile = {
  key: string;
  title: string;
  desc: string;
  fileName: string;
  version: string;
  size: string;
  updatedAt: string;
};

const BUCKET = 'tooldur-cad';
const FILES: SetupFile[] = [
  {
    key: 'solidworks',
    title: 'CAD Destek SolidWorks Setup',
    desc: 'Lisanslı SOLIDWORKS kullanıcıları için görev bölmesi paneli ve CAD destek araçları kurulum paketi.',
    fileName: TOOLDUR_CAD.fileName,
    version: `v${TOOLDUR_CAD.version}`,
    size: TOOLDUR_CAD.size,
    updatedAt: TOOLDUR_CAD.updatedAt,
  },
];

const FEATURE_LIST = [
  'Seçtiğiniz mil veya deliğin çapını modelden okur.',
  'Açık montajın parça kodlarını ve adetlerini Excel listenizle karşılaştırır.',
  'Açık parçadan teknik resim taslağı çıkarır.',
  'Hesaplar internet bağlantısı olmadan, bilgisayarınızda çalışır.',
];

export default function DownloadSetupClient() {
  const [user, setUser] = useState<any>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data: { session } }: { data: { session: any } }) => {
      if (mounted) setUser(session?.user ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      setUser(session?.user ?? null);
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const downloadFile = async (file: SetupFile) => {
    setError('');
    if (!user) {
      window.location.href = `/giris?redirect=${encodeURIComponent('/kurulum-indir')}`;
      return;
    }

    setLoadingKey(file.key);
    try {
      const { data, error: signError } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(file.fileName, 120, { download: file.fileName });

      if (signError || !data?.signedUrl) {
        throw signError || new Error('İndirme linki oluşturulamadı.');
      }

      window.location.href = data.signedUrl;
    } catch (e: any) {
      setError(e?.message || 'İndirme başlatılamadı. Yeniden giriş yapıp tekrar deneyin.');
    } finally {
      setLoadingKey(null);
    }
  };

  return (
    <main style={{ minHeight: '80vh', padding: '56px 16px 80px', background: 'var(--bg)' }}>
      <section className="td-container" style={{ maxWidth: 1180 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 13px', borderRadius: 999, background: 'rgba(255,177,27,.1)', border: '1px solid rgba(255,177,27,.22)', color: 'var(--amber)', fontWeight: 900, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase' }}>
          CAD Destek · Güncel sürüm v{TOOLDUR_CAD.version}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.05fr) minmax(300px, .95fr)', gap: 26, alignItems: 'center', marginTop: 18 }} className="tdcad-hero-grid">
          <div>
            <h1 style={{ margin: '0 0 12px', color: 'var(--ink)', fontSize: 'clamp(34px, 5vw, 58px)', lineHeight: 1.02, letterSpacing: '-.05em' }}>
              CAD Destek v{TOOLDUR_CAD.version} SOLIDWORKS eklentisi
            </h1>

            <p style={{ maxWidth: 790, color: 'var(--ink-3)', fontSize: 17, lineHeight: 1.75, marginBottom: 22 }}>
              CAD Destek, SOLIDWORKS görev bölmesinde çalışan ücretsiz bir eklentidir. Seçtiğiniz mil ya da deliğin çapını okur; segman, O-ring ve kama kanalını, imbus baş yuvasını ve havşayı tablo ölçüsüyle modele açar. Kılavuz, tolerans, tork ve sac büküm dahil 38 hesap da aynı paneldedir. Programın eski adı TooldurCAD’dir.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12, marginBottom: 24 }}>
              {[
                { icon: PanelRight, title: 'Modele aç', text: 'Kanalı seçtiğiniz yüze keser' },
                { icon: Copy, title: 'Teknik not', text: 'Sonucu resme yazılacak nota çevirir' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} style={{ border: '1px solid rgba(255,255,255,.08)', background: 'rgba(255,255,255,.035)', borderRadius: 18, padding: 16 }}>
                    <Icon size={21} color="var(--amber)" />
                    <strong style={{ display: 'block', marginTop: 10, color: 'var(--ink)', fontSize: 14 }}>{item.title}</strong>
                    <span style={{ display: 'block', marginTop: 4, color: 'var(--ink-3)', fontSize: 13, lineHeight: 1.45 }}>{item.text}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
              {!user && (
                <Link href={`/giris?redirect=${encodeURIComponent('/kurulum-indir')}`} style={{ minHeight: 46, padding: '0 18px', borderRadius: 14, display: 'inline-flex', alignItems: 'center', gap: 9, background: 'linear-gradient(180deg, #ffd47a, #ffb11b)', color: '#090d15', textDecoration: 'none', fontWeight: 900 }}>
                  <Lock size={17} /> Giriş Yap / Üye Ol
                </Link>
              )}
              <a href="#indir" style={{ minHeight: 46, padding: '0 18px', borderRadius: 14, display: 'inline-flex', alignItems: 'center', gap: 9, border: '1px solid rgba(255,177,27,.24)', color: 'var(--amber)', textDecoration: 'none', fontWeight: 900 }}>
                <Download size={17} /> Kurulum Dosyaları
              </a>
              <a href="#nasil-kullanilir" style={{ minHeight: 46, padding: '0 18px', borderRadius: 14, display: 'inline-flex', alignItems: 'center', gap: 9, border: '1px solid rgba(255,255,255,.1)', color: 'var(--ink-2)', textDecoration: 'none', fontWeight: 800 }}>
                <Ruler size={17} /> Nasıl kullanılır?
              </a>
            </div>
          </div>

          <TooldurCadPreview />
        </div>

        <TooldurCadGuide />

        <section style={{ marginTop: 34, border: '1px solid rgba(255,255,255,.08)', borderRadius: 24, padding: 24, background: 'rgba(255,255,255,.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <ListChecks size={22} color="var(--amber)" />
            <h2 style={{ margin: 0, color: 'var(--ink)', fontSize: 26, letterSpacing: '-.04em' }}>Program ne işe yarar?</h2>
          </div>
          <p style={{ color: 'var(--ink-3)', lineHeight: 1.7, margin: '0 0 16px', maxWidth: 900 }}>
            Programın amacı, tasarımcıların sık baktığı mekanik hesap ve tolerans bilgilerini çizim sırasında daha hızlı erişilebilir hale getirmektir. Ölçüyü girersiniz ya da modelden okutursunuz; panel önerilen ölçüyü, tolerans ve yüzey notlarını ve teknik resme yazılabilecek kısa çağrıyı verir.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 10 }}>
            {FEATURE_LIST.map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, padding: 12, borderRadius: 16, background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,.07)', color: 'var(--ink-2)', lineHeight: 1.55, fontSize: 14 }}>
                <CheckCircle2 size={17} color="#35f0b6" style={{ flex: '0 0 auto', marginTop: 2 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginTop: 24, padding: 20, border: '1px solid var(--border)', borderRadius: 16, background: 'var(--bg-card)' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 21, color: 'var(--ink)' }}>Segman ve kanal ölçüleri</h2>
          <p style={{ margin: '0 0 14px', color: 'var(--ink-3)', lineHeight: 1.6 }}>DIN 471 mil ve DIN 472 delik segmanları için toleranslı kanal çapı, H13 genişlik limitleri, minimum omuz mesafesi ve teknik resim çağrısını web aracında kontrol edin.</p>
          <Link href="/teknik-tablolar/segman-kanal-olculeri" style={{ display: 'inline-flex', gap: 8, alignItems: 'center', fontWeight: 750, color: 'var(--accent-strong)' }}>
            Segman hesaplayıcısını aç <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <TooldurCadGallery />

        <section id="indir" style={{ marginTop: 38 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ color: 'var(--amber)', fontWeight: 900, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 8 }}>Üyelere özel indirme</div>
            <h2 style={{ margin: 0, color: 'var(--ink)', fontSize: 'clamp(26px, 4vw, 38px)', letterSpacing: '-.05em' }}>Kurulum dosyaları</h2>
            <p style={{ maxWidth: 760, color: 'var(--ink-3)', fontSize: 16, lineHeight: 1.7, margin: '9px 0 0' }}>
              SOLIDWORKS eklentisinin çevrimdışı kurulum dosyasını indirmek için üye girişi gerekir. İndirme bağlantısı kısa süreli ve üyeye özeldir.
            </p>
          </div>

          {error && <div style={{ marginBottom: 18, padding: 14, borderRadius: 14, border: '1px solid rgba(248,113,113,.25)', background: 'rgba(248,113,113,.08)', color: '#fecaca', fontSize: 14 }}>{error}</div>}

          <div className="tdcad-download-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18, alignItems: 'stretch' }}>
            {FILES.map((file) => (
              <article key={file.key} className="tdcad-download-card" style={{ border: '1px solid rgba(255,255,255,.08)', background: 'linear-gradient(180deg, var(--bg-card), var(--bg-card))', borderRadius: 24, padding: 22, boxShadow: '0 24px 54px rgba(0,0,0,.24)', minHeight: 285, display: 'flex', flexDirection: 'column' }}>
                <div style={{ width: 46, height: 46, borderRadius: 16, display: 'grid', placeItems: 'center', background: 'rgba(255,177,27,.12)', color: 'var(--amber)', marginBottom: 16 }}>
                  {user ? <ShieldCheck size={22} /> : <Lock size={22} />}
                </div>
                <h2 style={{ color: 'var(--ink)', fontSize: 22, margin: '0 0 10px', letterSpacing: '-.03em' }}>{file.title}</h2>
                <p style={{ color: 'var(--ink-3)', lineHeight: 1.65, marginBottom: 14 }}>{file.desc}</p>
                <div style={{ marginBottom: 18, padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,.035)', border: '1px solid rgba(255,255,255,.07)', color: 'var(--ink-4)', fontSize: 12, lineHeight: 1.55 }}>
                  <div style={{ wordBreak: 'break-all', fontFamily: 'var(--font-mono)' }}>{file.fileName}</div>
                  <div style={{ marginTop: 6, color: 'var(--ink-3)' }}>Sürüm: {file.version} · Boyut: {file.size} · Tarih: {file.updatedAt}</div>
                </div>
                <button onClick={() => downloadFile(file)} disabled={loadingKey === file.key} style={{ width: '100%', minHeight: 48, marginTop: 'auto', borderRadius: 15, border: '1px solid rgba(255,177,27,.22)', background: user ? 'linear-gradient(180deg, #ffd47a, #ffb11b)' : 'rgba(255,255,255,.05)', color: user ? '#090d15' : 'var(--ink-3)', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
                  {user ? <Download size={17} /> : <Lock size={17} />}
                  {loadingKey === file.key ? 'Bağlantı hazırlanıyor…' : user ? 'Setup (.exe) indir' : 'Giriş yap ve indir'}
                </button>
              </article>
            ))}
          </div>
          <section aria-labelledby="kurulum-adimlari" style={{ marginTop: 20, padding: 22, borderRadius: 20, border: '1px solid var(--border)', color: 'var(--ink-2)', lineHeight: 1.7 }}>
            <h3 id="kurulum-adimlari" style={{ margin: '0 0 8px', color: 'var(--ink)', fontSize: 22 }}>Nasıl kurulur?</h3>
            <p style={{ margin: '0 0 10px' }}>Gerekenler: 64 bit Windows, kurulu SOLIDWORKS ve .NET Framework 4.8. Derleyici veya SDK gerekmez; dosyayı indirdikten sonra eklenti kurulumu internet bağlantısı istemez.</p>
            <ol style={{ paddingInlineStart: 24, margin: '0 0 12px', listStyle: 'decimal' }}>
              <li>Setup dosyasını indirin ve açıksa SOLIDWORKS’ü kapatın.</li>
              <li>Setup dosyasını çalıştırın ve Windows yönetici izni ekranını onaylayın. Eski sürüm kuruluysa kaldırmanız gerekmez.</li>
              <li>Kurulum başarı mesajı verince SOLIDWORKS’ü açın. <strong>Araçlar → Eklentiler</strong> (Tools → Add-Ins) bölümünden <strong>CAD Destek</strong> kutusunu işaretleyin. Her açılışta yüklenmesi için başlangıç kutusunu da işaretleyebilirsiniz.</li>
            </ol>
            <p style={{ margin: 0 }}>Kurulum hata verirse günlük dosyası: <code style={{ overflowWrap: 'anywhere' }}>%TEMP%\CAD_Destek_{TOOLDUR_CAD.version}_offline_install.log</code></p>
            <details style={{ marginTop: 10 }}>
              <summary>İndirme doğrulaması (SHA-256)</summary>
              <p style={{ margin: '6px 0' }}>Kurulum dosyası dijital olarak imzalanmamıştır. Dosyayı yalnızca bu resmi Tooldur sayfasından indirin.</p>
              <code style={{ overflowWrap: 'anywhere' }}>{TOOLDUR_CAD.sha256}</code>
            </details>
          </section>
        </section>

        <div id="destek" style={{ marginTop: 30, border: '1px solid rgba(255,177,27,.16)', borderRadius: 22, padding: 22, background: 'linear-gradient(135deg, rgba(255,177,27,.09), rgba(255,255,255,.03))' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <HeartHandshake size={22} color="var(--amber)" />
            <h2 style={{ margin: 0, color: 'var(--ink)', fontSize: 22 }}>Tooldur’u destekle</h2>
          </div>
          <p style={{ color: 'var(--ink-3)', lineHeight: 1.65, margin: '0 0 16px' }}>CAD Destek, ücretsiz mühendislik araçları ve proje yönetimi özellikleri bağımsız olarak geliştiriliyor. Gönüllü destekler yeni araçların ve güncellemelerin devamına katkı sağlar.</p>
          <Link href="/bizi-destekle" style={{ minHeight: 44, padding: '0 16px', borderRadius: 14, display: 'inline-flex', alignItems: 'center', gap: 9, background: 'linear-gradient(180deg, #ffd47a, #ffb11b)', color: '#090d15', textDecoration: 'none', fontWeight: 900 }}>
            Bizi Destekle <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 860px) {
          .tdcad-hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}

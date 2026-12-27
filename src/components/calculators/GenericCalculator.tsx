'use client';

import Link from 'next/link';
import type { Tool } from '@/data/tools';

/** Bileşeni bulunmayan araç için ekran. Yayındaki her aracın kendi hesaplayıcısı vardır; burası yalnız hatalı kayıtta görünür. */
export default function GenericCalculator({ tool }: { tool: Tool }) {
  return (
    <div className="calc-box">
      <h2 className="calc-section-title mb-2">{tool.name}</h2>
      <p className="calc-prose">Bu aracın hesaplama formu şu anda açılamıyor.</p>
      <Link href="/araclar" className="calc-chip mt-4 inline-block">Tüm araçlar</Link>
    </div>
  );
}

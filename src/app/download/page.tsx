import type { Metadata } from 'next';
import { Download, Smartphone, Check, Apple, Clock } from 'lucide-react';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { PageHero } from '@/components/site/PageHero';
import { DashboardPhone } from '@/components/site/phones/DashboardPhone';
import { LinkButton } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Download — VIBR',
  description: 'Download VIBR untuk Android. Gratis selamanya untuk 1 brand, upgrade kapan saja.',
};

const REQUIREMENTS = [
  { label: 'Android 8.0 (Oreo) atau lebih baru',          ok: true },
  { label: 'Ruang 80 MB',                                  ok: true },
  { label: 'Instagram Business / Creator account',         ok: true },
  { label: 'Facebook Page (admin access)',                 ok: true },
  { label: 'Koneksi internet (3G ke atas)',                ok: true },
];

const STEPS = [
  { n: '01', title: 'Download .apk / Google Play', desc: 'Klik tombol download di atas. Install seperti aplikasi biasa.' },
  { n: '02', title: 'Buat akun',                   desc: 'Sign up pakai email atau Google — 10 detik.' },
  { n: '03', title: 'Set up brand',                desc: 'Isi nama brand, industri, dan warna. Opsional, bisa di-skip.' },
  { n: '04', title: 'Connect akun sosial',         desc: 'Login Instagram / Facebook via OAuth resmi Meta.' },
  { n: '05', title: 'Create post pertama',         desc: 'Generate AI caption + gambar, preview, publish atau jadwalkan.' },
];

export default function DownloadPage() {
  return (
    <>
      <Navbar />
      <PageHero
        tag="DOWNLOAD"
        title={<>VIBR untuk Android,<br />siap dipasang.</>}
        desc="Gratis untuk 1 brand. Install sekarang, dalam 5 menit kamu publish post pertama."
      />

      {/* Download CTA */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-gradient-to-br from-indigo-600/20 to-purple-900/20 border border-indigo-500/20 rounded-3xl p-10 md:p-14">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/20 text-xs text-emerald-300 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available on Android
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Install VIBR v0.1.0</h2>
                <p className="text-gray-400 mb-6 max-w-md">Build terbaru — Oktober 2026. Size 78 MB. Support Android 8.0+.</p>
                <div className="flex flex-wrap gap-3">
                  <LinkButton href="#" size="lg">
                    <Download className="w-4 h-4" /> Google Play (coming soon)
                  </LinkButton>
                  <a href="#" className="inline-flex items-center gap-2 h-12 px-5 border border-white/15 rounded-full text-sm font-semibold hover:bg-white/5 transition">
                    <Smartphone className="w-4 h-4" /> Direct APK
                  </a>
                </div>
                <div className="text-[10px] text-gray-500 mt-4">
                  Checksum SHA-256: <code className="font-mono">a8f2c6...d9012</code>
                </div>
              </div>

              <div className="relative justify-self-center">
                <div className="absolute -inset-6 bg-gradient-to-br from-indigo-500/20 to-emerald-500/10 blur-2xl rounded-full" />
                <div className="relative">
                  <DashboardPhone size="sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* iOS / Web app notice */}
      <section className="py-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white/5 border border-white/5 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-lg bg-white/10 grid place-items-center mb-4">
              <Apple className="w-5 h-5 text-gray-300" />
            </div>
            <h3 className="font-semibold mb-2">iOS — di eksplorasi</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Prioritas kami Android dulu karena market share kreator Indonesia. iOS build sedang dipertimbangkan — subscribe untuk update.
            </p>
          </div>
          <div className="bg-white/5 border border-white/5 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-lg bg-white/10 grid place-items-center mb-4">
              <Clock className="w-5 h-5 text-gray-300" />
            </div>
            <h3 className="font-semibold mb-2">Web app — Q3 2027</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Web dashboard untuk kreator yang lebih sering kerja di laptop. Semua fitur mobile akan tersedia di web.
            </p>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-6">Persyaratan sistem</h2>
          <ul className="space-y-2.5">
            {REQUIREMENTS.map((r) => (
              <li key={r.label} className="flex items-center gap-3 text-sm text-gray-300 bg-white/5 border border-white/5 rounded-lg px-4 py-3">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                {r.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
              GET STARTED
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Dari install sampai publish pertama</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {STEPS.map((s) => (
              <div key={s.n} className="bg-white/5 border border-white/5 rounded-xl p-5">
                <div className="text-xs font-mono text-indigo-400 mb-2">{s.n}</div>
                <div className="font-semibold text-sm mb-1.5">{s.title}</div>
                <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

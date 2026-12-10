'use client';
import { useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { PageHero } from '@/components/site/PageHero';
import { LinkButton } from '@/components/ui/Button';

type QA = { q: string; a: string };

const SECTIONS: { title: string; items: QA[] }[] = [
  {
    title: 'Umum',
    items: [
      { q: 'Apa itu VIBR?', a: 'VIBR adalah social media studio untuk kreator Indonesia — satu app untuk generate konten (AI caption + gambar), jadwalkan post, dan ukur performa di beberapa platform (Instagram, Facebook, Threads sekarang; TikTok/YouTube/LinkedIn menyusul).' },
      { q: 'Apakah VIBR gratis?', a: 'Ya, gratis untuk 1 brand dan 10 posts/bulan. Kalau butuh lebih, ada rencana paket Pro ke depannya. Semua fitur inti (create, schedule, insights) tersedia di free tier.' },
      { q: 'Apakah VIBR capstone project?', a: 'Ya. VIBR dibangun sebagai Capstone Project Semester 5 — tapi dengan arsitektur production-grade (NestJS backend, OAuth resmi Meta, Android native app). Bukan prototype demo.' },
    ],
  },
  {
    title: 'Platform & Integrasi',
    items: [
      { q: 'Platform mana saja yang didukung sekarang?', a: 'Live hari ini: Instagram (Business/Creator), Facebook Pages, Threads. Coming soon: TikTok Business, YouTube Shorts, LinkedIn Company Pages. Lihat halaman Platforms untuk matriks fitur per platform.' },
      { q: 'Apakah akun Instagram personal bisa dipakai?', a: 'Belum. Meta Graph API cuma mengizinkan akun Business atau Creator untuk publish via third-party. Kamu bisa switch ke Creator account di settings Instagram — gratis, 30 detik.' },
      { q: 'Bagaimana cara koneksi akun ke VIBR?', a: 'VIBR pakai OAuth resmi dari Meta (Instagram/Facebook/Threads). Kamu login lewat popup Meta, approve permissions, dan selesai. Token di-encrypt dan tidak pernah disimpan dalam plain text.' },
    ],
  },
  {
    title: 'AI Generator',
    items: [
      { q: 'AI model apa yang dipakai VIBR?', a: 'Caption: model dari keluarga GPT (OpenAI) yang di-fine-tune untuk tone Indonesia. Gambar: SDXL + Flux Schnell via Replicate. Model ini bisa diganti admin via dashboard Settings → AI Models.' },
      { q: 'Apakah hasil AI boleh digunakan komersial?', a: 'Ya. Kamu owner penuh konten yang di-generate di VIBR. VIBR tidak claim ownership atas output AI kamu.' },
      { q: 'Berapa limit generate AI per bulan?', a: 'Free tier: 30 caption + 20 gambar per bulan. Reset tiap tanggal 1. Admin bisa set cost cap per brand di dashboard.' },
    ],
  },
  {
    title: 'Keamanan & Data',
    items: [
      { q: 'Data saya aman di VIBR?', a: 'Ya. Token OAuth di-encrypt dengan AES-256, password di-hash pakai bcrypt. Kami tidak jual data ke pihak ketiga. Baca selengkapnya di halaman Privacy Policy.' },
      { q: 'Bagaimana cara menghapus akun?', a: 'Buka Profile → Settings → Delete Account. Soft-delete 30 hari (bisa dibatalkan). Setelah 30 hari, data permanen dihapus kecuali audit log (anonim).' },
      { q: 'Apakah VIBR punya akses untuk posting tanpa izin saya?', a: 'Tidak. Setiap post selalu lewat eksplisit — kamu klik "Publish now" atau set schedule. Tidak ada auto-post diam-diam.' },
    ],
  },
  {
    title: 'Teknis',
    items: [
      { q: 'Minimum spek Android?', a: 'Android 8.0 (Oreo) atau lebih baru, RAM 2 GB, 80 MB storage. Recommended Android 11+ untuk performa terbaik.' },
      { q: 'Apakah VIBR ada untuk iOS?', a: 'Belum. iOS dalam eksplorasi. Prioritas kami Android dulu karena market share kreator Indonesia didominasi Android.' },
      { q: 'Apakah ada web app?', a: 'Target Q3 2027. Sekarang website ini cuma marketing/landing, admin dashboard terpisah untuk pengelola platform.' },
      { q: 'Bagaimana lapor bug?', a: 'Di app: Profile → Help → Report issue. Atau email ke support@vibr.app (coming soon).' },
    ],
  },
];

export default function FaqPage() {
  const [query, setQuery] = useState('');
  const [activeSection, setActiveSection] = useState('Semua');
  const q = query.toLowerCase().trim();

  const filteredSections = SECTIONS.map((s) => ({
    ...s,
    items: s.items.filter((it) => !q || it.q.toLowerCase().includes(q) || it.a.toLowerCase().includes(q)),
  })).filter((s) => s.items.length > 0 && (activeSection === 'Semua' || s.title === activeSection));
  const resultCount = filteredSections.reduce((total, section) => total + section.items.length, 0);

  return (
    <>
      <Navbar />
      <PageHero
        tag="FAQ"
        title={<>Punya pertanyaan?<br />Mulai dari sini.</>}
        desc="Temukan jawaban tentang cara kerja VIBR, fitur, platform yang didukung, dan hal-hal penting lainnya."
      >
        <div className="relative mx-auto max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari pertanyaan"
            placeholder="Cari topik, misalnya Instagram atau akun..."
            className="h-12 w-full rounded-full border border-white/10 bg-[#0A0A0F]/70 pl-11 pr-12 text-sm text-white placeholder-gray-500 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </PageHero>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-indigo-300">PUSAT BANTUAN</div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Jawaban yang kamu cari</h2>
            </div>
            <p className="text-xs text-gray-500" aria-live="polite">
              {resultCount} topik ditemukan
            </p>
          </div>

          <div className="-mx-6 mb-8 flex gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {['Semua', ...SECTIONS.map((section) => section.title)].map((section) => {
              const active = activeSection === section;
              return (
                <button
                  key={section}
                  type="button"
                  onClick={() => setActiveSection(section)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${
                    active
                      ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200'
                      : 'border-white/10 bg-white/[.03] text-gray-400 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {section}
                </button>
              );
            })}
          </div>

          {filteredSections.length === 0 ? (
            <div className="rounded-2xl border border-white/[.08] bg-white/[.03] px-6 py-14 text-center">
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-white/5 text-gray-400">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-white">Belum ada jawaban yang cocok</h3>
              <p className="mt-2 text-sm text-gray-400">
                Coba kata kunci lain atau pilih kategori yang berbeda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveSection('Semua');
                }}
                className="mt-5 text-sm font-medium text-indigo-300 transition hover:text-indigo-200"
              >
                Hapus filter
              </button>
            </div>
          ) : (
            <div className="space-y-9">
              {filteredSections.map((s) => (
                <section key={s.title} aria-label={s.title}>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-200">{s.title}</h3>
                    <span className="text-[11px] text-gray-600">{s.items.length} topik</span>
                  </div>
                  <div className="space-y-2">
                    {s.items.map((it) => (
                      <FaqItem key={it.q} q={it.q} a={it.a} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-white/5 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="flex flex-col gap-6 rounded-2xl border border-white/[.08] bg-gradient-to-br from-indigo-500/[.08] to-white/[.02] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Masih butuh bantuan?</h2>
              <p className="mt-2 text-sm text-gray-400">Hubungi tim kami atau kenali lebih jauh orang di balik VIBR.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <LinkButton href="mailto:support@vibr.app" variant="outline" size="lg">Email support</LinkButton>
              <LinkButton href="/about" size="lg">Kenali tim</LinkButton>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function FaqItem({ q, a }: QA) {
  const [open, setOpen] = useState(false);
  return (
    <details open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      className="group overflow-hidden rounded-xl border border-white/[.07] bg-white/[.03] transition open:border-indigo-500/20 open:bg-white/[.045]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 sm:p-5 hover:bg-white/[.025]">
        <span className="text-left text-sm font-medium leading-relaxed text-gray-200">{q}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-gray-500 transition ${open ? 'rotate-180 text-indigo-300' : ''}`} />
      </summary>
      <div className="px-4 pb-5 text-sm leading-relaxed text-gray-400 sm:px-5">{a}</div>
    </details>
  );
}

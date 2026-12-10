import type { Metadata } from 'next';
import { Instagram, Facebook, AtSign, Music2, Youtube, Linkedin, Check, X, Minus, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { PageHero } from '@/components/site/PageHero';
import { LinkButton } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Platforms — VIBR',
  description: 'Platform social yang didukung VIBR: Instagram, Facebook, Threads (live), plus roadmap TikTok, YouTube, LinkedIn.',
};

type Status = 'live' | 'beta' | 'soon';

type Platform = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  status: Status;
  release?: string;
  description: string;
  features: Record<string, 'yes' | 'no' | 'partial'>;
};

const FEATURES = ['Image post', 'Carousel', 'Reels / Video', 'Story', 'Caption AI', 'Scheduling', 'Analytics', 'Comment inbox'] as const;

const PLATFORMS: Platform[] = [
  {
    name: 'Instagram',
    icon: Instagram,
    color: 'text-pink-400 bg-pink-500/15 border-pink-500/30',
    status: 'live',
    description: 'Dukungan penuh untuk business/creator account via Instagram Graph API resmi.',
    features: { 'Image post': 'yes', Carousel: 'yes', 'Reels / Video': 'yes', Story: 'yes', 'Caption AI': 'yes', Scheduling: 'yes', Analytics: 'yes', 'Comment inbox': 'yes' },
  },
  {
    name: 'Facebook',
    icon: Facebook,
    color: 'text-blue-400 bg-blue-500/15 border-blue-500/30',
    status: 'live',
    description: 'Facebook Page publishing lewat Graph API. Personal profile tidak didukung (keterbatasan API Meta).',
    features: { 'Image post': 'yes', Carousel: 'yes', 'Reels / Video': 'yes', Story: 'partial', 'Caption AI': 'yes', Scheduling: 'yes', Analytics: 'yes', 'Comment inbox': 'yes' },
  },
  {
    name: 'Threads',
    icon: AtSign,
    color: 'text-white bg-white/10 border-white/20',
    status: 'soon',
    description: 'Hubungkan akun Threads melalui integrasi Meta. Ketersediaan interaksi mengikuti batasan API platform.',
    features: { 'Image post': 'yes', Carousel: 'yes', 'Reels / Video': 'partial', Story: 'no', 'Caption AI': 'yes', Scheduling: 'yes', Analytics: 'partial', 'Comment inbox': 'partial' },
  },
  {
    name: 'TikTok',
    icon: Music2,
    color: 'text-fuchsia-400 bg-fuchsia-500/15 border-fuchsia-500/30',
    status: 'soon',
    release: 'Q1 2027',
    description: 'TikTok Business API — publish video langsung dari VIBR, lihat insights per video.',
    features: { 'Image post': 'no', Carousel: 'no', 'Reels / Video': 'yes', Story: 'no', 'Caption AI': 'yes', Scheduling: 'yes', Analytics: 'yes', 'Comment inbox': 'partial' },
  },
  {
    name: 'YouTube',
    icon: Youtube,
    color: 'text-rose-400 bg-rose-500/15 border-rose-500/30',
    status: 'soon',
    release: 'Q2 2027',
    description: 'YouTube Shorts + longform upload. Comment moderation + analytics dasar.',
    features: { 'Image post': 'no', Carousel: 'no', 'Reels / Video': 'yes', Story: 'no', 'Caption AI': 'yes', Scheduling: 'yes', Analytics: 'yes', 'Comment inbox': 'yes' },
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    color: 'text-sky-400 bg-sky-500/15 border-sky-500/30',
    status: 'soon',
    release: 'Q2 2027',
    description: 'LinkedIn Company Pages — text post, image, article link preview.',
    features: { 'Image post': 'yes', Carousel: 'yes', 'Reels / Video': 'partial', Story: 'no', 'Caption AI': 'yes', Scheduling: 'yes', Analytics: 'partial', 'Comment inbox': 'no' },
  },
];

const STATUS_BADGE: Record<Status, { label: string; cls: string }> = {
  live: { label: 'Tersedia',     cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  beta: { label: 'Beta',         cls: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' },
  soon: { label: 'Dalam rencana', cls: 'bg-white/5 text-gray-400 border-white/15' },
};

export default function PlatformsPage() {
  const liveCount = PLATFORMS.filter((platform) => platform.status === 'live').length;
  const plannedCount = PLATFORMS.filter((platform) => platform.status === 'soon').length;

  return (
    <>
      <Navbar />
      <PageHero
        tag="PLATFORM"
        title={<>Satu tempat untuk<br />berbagai platform sosial.</>}
        desc="Kelola konten lintas platform dari satu alur kerja. Lihat dukungan yang tersedia sekarang dan integrasi yang direncanakan."
      />

      {/* Platform cards */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-7 grid grid-cols-2 gap-3 sm:mb-9 sm:grid-cols-3">
            {[
              { label: 'Tersedia sekarang', value: liveCount, color: 'text-emerald-300' },
              { label: 'Dalam rencana', value: plannedCount, color: 'text-indigo-300' },
              { label: 'Fitur per platform', value: FEATURES.length, color: 'text-white' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-white/[.07] bg-white/[.03] px-4 py-3 sm:px-5 sm:py-4">
                <div className={`text-2xl font-bold ${item.color}`}>{item.value}</div>
                <div className="mt-1 text-[11px] text-gray-500 sm:text-xs">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Jelajahi integrasi</h2>
              <p className="mt-1 text-sm text-gray-500">Status membedakan platform yang tersedia dan yang masih direncanakan.</p>
            </div>
            <span className="text-xs text-gray-600">Pilih platform untuk detail dukungannya</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORMS.map((p) => {
              const Icon = p.icon;
              const badge = STATUS_BADGE[p.status];
              return (
                <article key={p.name} className={`flex h-full flex-col rounded-2xl border p-5 transition sm:p-6 ${
                  p.status === 'live'
                    ? 'border-emerald-500/15 bg-gradient-to-br from-emerald-500/[.06] to-white/[.025] hover:border-emerald-500/25'
                    : 'border-white/[.07] bg-white/[.03] hover:border-white/[.12] hover:bg-white/[.05]'
                }`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className={`grid h-12 w-12 place-items-center rounded-xl border ${p.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`inline-block rounded-full border px-2.5 py-1 text-[10px] font-semibold ${badge.cls}`}>
                      {badge.label}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{p.name}</h3>
                  {p.release && <div className="mt-1 text-[11px] text-indigo-300">Perkiraan: {p.release}</div>}
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{p.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature matrix */}
      <section className="border-t border-white/5 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8 max-w-2xl">
            <div className="inline-block rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
              PERBANDINGAN FITUR
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Dukungan tiap platform</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Ketersediaan fitur dapat berbeda mengikuti dukungan dan batasan API masing-masing platform.
              Untuk tampilan yang lebih nyaman di ponsel, geser tabel ke samping.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[.08] bg-white/[.025]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-sm">
                <caption className="sr-only">Perbandingan fitur VIBR di setiap platform</caption>
                <thead className="bg-white/[.05]">
                  <tr>
                    <th scope="col" className="sticky left-0 z-10 bg-[#111116] px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Fitur</th>
                    {PLATFORMS.map((p) => (
                      <th key={p.name} scope="col" className="px-3 py-4 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <p.icon className={`w-4 h-4 ${p.color.split(' ')[0]}`} />
                          <span className="text-[11px] font-semibold text-gray-300">{p.name}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FEATURES.map((f) => (
                    <tr key={f} className="border-t border-white/5">
                      <th scope="row" className="sticky left-0 z-10 bg-[#0D0D12] px-5 py-3 text-left font-medium text-gray-300">{f}</th>
                      {PLATFORMS.map((p) => (
                        <td key={p.name} className="px-3 py-3 text-center" aria-label={`${p.name}: ${p.features[f]}`}>
                          <Mark v={p.features[f]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-400" /> Didukung</span>
            <span className="flex items-center gap-1.5"><Minus className="h-3.5 w-3.5 text-amber-400" /> Dukungan terbatas</span>
            <span className="flex items-center gap-1.5"><X className="h-3.5 w-3.5 text-gray-600" /> Tidak didukung</span>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-t border-white/5 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
              ROADMAP
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Rencana pengembangan platform</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-400">
              Ini adalah target pengembangan dan dapat berubah mengikuti kesiapan integrasi serta kebijakan platform.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { date: 'Sekarang', items: ['Instagram', 'Facebook Pages', 'Threads'] },
              { date: 'Q1 2027', items: ['TikTok Business', 'X / Twitter (eksplorasi)'] },
              { date: 'Q2 2027', items: ['YouTube Shorts + longform', 'LinkedIn Company Pages'] },
              { date: 'Q3 2027', items: ['Pinterest', 'WhatsApp Business (status + broadcast)'] },
            ].map((row) => (
              <div key={row.date} className="flex flex-col gap-4 rounded-xl border border-white/[.07] bg-white/[.03] p-5 sm:flex-row sm:items-center">
                <div className="shrink-0 sm:w-28">
                  <div className="text-[10px] uppercase tracking-wider text-gray-500">{row.date === 'Sekarang' ? 'Tersedia' : 'Target'}</div>
                  <div className="mt-1 font-mono text-sm text-indigo-300">{row.date}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {row.items.map((i) => (
                    <span key={i} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Siap merapikan alur kontenmu?</h2>
          <p className="mx-auto mb-7 mt-3 max-w-xl text-sm leading-relaxed text-gray-400">
            Lihat cara memulai dan platform yang bisa kamu hubungkan dengan VIBR.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <LinkButton href="/download" size="lg">Lihat halaman download</LinkButton>
            <LinkButton href="/faq" variant="outline" size="lg">Baca FAQ <ArrowRight className="h-4 w-4" /></LinkButton>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function Mark({ v }: { v: 'yes' | 'no' | 'partial' }) {
  if (v === 'yes') return <Check className="w-4 h-4 text-emerald-400 inline" />;
  if (v === 'partial') return <Minus className="w-4 h-4 text-amber-400 inline" />;
  return <X className="w-4 h-4 text-gray-700 inline" />;
}

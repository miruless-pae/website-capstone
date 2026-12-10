import type { Metadata } from 'next';
import { Sparkles, Calendar, BarChart3, Send, FolderOpen, MessageSquare, Palette, Zap, Shield, Clock, Images, Target } from 'lucide-react';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { PageHero } from '@/components/site/PageHero';
import { DashboardPhone } from '@/components/site/phones/DashboardPhone';
import { CalendarPhone } from '@/components/site/phones/CalendarPhone';
import { InsightsPhone } from '@/components/site/phones/InsightsPhone';
import { LinkButton } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Features — VIBR',
  description: 'Semua modul VIBR: AI generator, smart scheduler, content insights, media library, dan koneksi akun sosial.',
};

const MODULES = [
  {
    tag: 'CORE AI',
    icon: Sparkles,
    iconBg: 'bg-emerald-400',
    title: 'AI Post & Caption Generator',
    desc: 'Buat caption dan visual 4:5, 1:1, atau 9:16 yang sesuai dengan tone brand kamu. Model AI di-tune khusus untuk social content berbahasa Indonesia.',
    features: [
      'Draft caption otomatis dari prompt / mood',
      'Generate gambar aspect ratio IG / Reels / Story',
      'Edit cepat: ubah tone, panjang, CTA',
      'Riwayat tersimpan di library',
    ],
    phone: <DashboardPhone size="md" />,
  },
  {
    tag: 'SCHEDULING',
    icon: Calendar,
    iconBg: 'bg-indigo-400',
    title: 'Smart Monthly Calendar',
    desc: 'Lihat semua post terjadwal dalam satu kalender. Drag-drop untuk pindah waktu, filter per platform, hindari bentrok jadwal dengan 1 klik.',
    features: [
      'Kalender bulanan + mingguan',
      'Multi-platform publish dari 1 draft',
      'Best-time suggestions berdasar data',
      'Reminder notifikasi sebelum publish',
    ],
    phone: <CalendarPhone size="md" />,
  },
  {
    tag: 'INSIGHTS',
    icon: BarChart3,
    iconBg: 'bg-amber-400',
    title: 'Content Performance Insights',
    desc: 'Lihat reach, impressions, engagement, dan interaksi per post. Pahami apa yang bekerja supaya konten berikutnya lebih tepat sasaran.',
    features: [
      'Dashboard harian / mingguan / bulanan',
      'Breakdown per post, per platform, per brand',
      'Grafik tren engagement rate',
      'Sentiment analysis dari komentar',
    ],
    phone: <InsightsPhone size="md" />,
  },
];

const BONUS = [
  { icon: Send,          title: 'Live Preview',           desc: 'Lihat persis bagaimana post akan tampil sebelum publish.' },
  { icon: FolderOpen,    title: 'Curated Media Library',  desc: 'Simpan foto, Canva export, dan hasil AI dalam satu tempat.' },
  { icon: MessageSquare, title: 'Comment Moderation',     desc: 'Reply, filter spam, dan tandai komentar penting dari semua platform.' },
  { icon: Palette,       title: 'Brand Voice',            desc: 'AI belajar tone brand kamu — caption terasa konsisten.' },
  { icon: Zap,           title: 'Background Removal',     desc: 'Hapus background foto produk tanpa aplikasi tambahan.' },
  { icon: Images,        title: 'Canva Integration',      desc: 'Import langsung dari Canva, publish via VIBR.' },
  { icon: Clock,         title: 'Auto-reschedule',        desc: 'Kalau publish gagal, VIBR coba lagi otomatis.' },
  { icon: Target,        title: 'Audience Insights',      desc: 'Pahami jam, hari, dan jenis konten yang paling resonate.' },
  { icon: Shield,        title: 'Secure OAuth',           desc: 'Koneksi platform pakai OAuth resmi, token di-encrypt.' },
];

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        tag="FEATURES"
        title={<>Semua tools yang kamu butuh,<br />dalam satu app.</>}
        desc="VIBR menyatukan proses create, schedule, dan measure social content — jadi kamu fokus ke strategi, bukan tools."
      />

      {/* Core modules */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {MODULES.map((m, i) => {
            const Icon = m.icon;
            const reverse = i % 2 === 1;
            return (
              <div key={m.title} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-12 h-12 rounded-xl ${m.iconBg} grid place-items-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-[#0A0A14]" />
                    </div>
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-bold">{m.tag}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{m.title}</h2>
                  <p className="text-gray-400 leading-relaxed mb-6">{m.desc}</p>
                  <ul className="space-y-2.5">
                    {m.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="absolute -inset-10 bg-gradient-to-br from-indigo-600/30 via-fuchsia-600/15 to-emerald-600/15 blur-3xl rounded-full" />
                    <div className="relative">{m.phone}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bonus features grid */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
              AND MORE
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Plus fitur-fitur yang bikin workflow lancar</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BONUS.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="bg-white/5 border border-white/5 rounded-xl p-5 hover:bg-white/[.07] transition">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/20 grid place-items-center mb-3">
                    <Icon className="w-4 h-4 text-indigo-300" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1.5">{b.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Ready to try it?</h2>
          <p className="text-gray-400 mb-7">Install VIBR di Android, connect akun pertama, dan jadwalkan post dalam 5 menit.</p>
          <LinkButton href="/download" size="lg">Download VIBR</LinkButton>
        </div>
      </section>

      <Footer />
    </>
  );
}

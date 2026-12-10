import type { Metadata } from 'next';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  Heart,
  Image,
  Mail,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { PageHero } from '@/components/site/PageHero';
import { LinkButton } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About — VIBR',
  description: 'Cerita di balik VIBR, social media studio untuk membantu kreator Indonesia mengelola konten dalam satu tempat.',
};

const FEATURES = [
  {
    icon: Sparkles,
    tag: 'CREATE',
    title: 'Mulai dari ide',
    desc: 'Buat draft caption dan visual dengan bantuan AI, lalu sesuaikan dengan karakter brand kamu.',
    color: 'bg-indigo-500/15 text-indigo-300',
  },
  {
    icon: CalendarDays,
    tag: 'SCHEDULE',
    title: 'Atur ritme konten',
    desc: 'Rencanakan post lewat kalender dan kelola jadwal konten dari satu tempat.',
    color: 'bg-emerald-500/15 text-emerald-300',
  },
  {
    icon: BarChart3,
    tag: 'MEASURE',
    title: 'Pahami performa',
    desc: 'Lihat insight konten untuk mengetahui apa yang menarik perhatian audiens.',
    color: 'bg-fuchsia-500/15 text-fuchsia-300',
  },
  {
    icon: Image,
    tag: 'ORGANIZE',
    title: 'Simpan aset konten',
    desc: 'Kelola gambar dan materi kreatif agar lebih mudah ditemukan dan digunakan kembali.',
    color: 'bg-amber-500/15 text-amber-300',
  },
];

const MILESTONES = [
  {
    date: 'Agustus 2026',
    title: 'Berangkat dari sebuah kebutuhan',
    desc: 'VIBR dimulai sebagai proyek capstone dengan fokus membantu kreator mengelola proses social media dengan lebih praktis.',
  },
  {
    date: 'September 2026',
    title: 'Membangun fondasi produk',
    desc: 'Fondasi backend dikembangkan untuk mendukung akun, brand, media, dan koneksi ke platform sosial.',
  },
  {
    date: 'Oktober 2026',
    title: 'Merangkai alur utama',
    desc: 'Fokus beralih ke alur aplikasi mobile: membuat konten, mengatur jadwal, dan melihat insight.',
  },
  {
    date: 'November–Desember 2026',
    title: 'Mempersiapkan VIBR untuk dikenalkan',
    desc: 'Website publik dan dokumentasi platform disiapkan agar informasi tentang VIBR lebih mudah diakses.',
  },
];

const TEAM = [
  {
    name: 'Amirul Madjid',
    role: 'Backend & API',
    bio: 'Membangun layanan backend, integrasi OAuth, dan fondasi API VIBR.',
    email: 'amirul@vibr.app',
    initials: 'AM',
    gradient: 'from-indigo-500 to-emerald-500',
  },
  {
    name: 'Zahira',
    role: 'Mobile & UI Lead',
    bio: 'Merancang pengalaman mobile dan alur antarmuka aplikasi VIBR.',
    email: 'zahira@vibr.app',
    initials: 'Z',
    gradient: 'from-fuchsia-500 to-rose-500',
  },
  {
    name: 'QA Team',
    role: 'Quality Assurance',
    bio: 'Menguji alur integrasi, skenario penggunaan, dan kualitas aplikasi.',
    email: 'qa@vibr.app',
    initials: 'QA',
    gradient: 'from-amber-500 to-orange-500',
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <PageHero
        tag="TENTANG VIBR"
        title={<>Satu ruang untuk<br />mengelola cerita brand.</>}
        desc="VIBR adalah social media studio yang menyatukan proses membuat, menjadwalkan, dan memahami performa konten—agar kreator bisa lebih fokus pada ide dan audiensnya."
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16 items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
                <Heart className="h-3.5 w-3.5" /> CERITA KAMI
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">
                Dibuat untuk mengurangi keribetan.
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-gray-400">
              <p>
                Mengelola konten media sosial sering berarti berpindah-pindah antara alat untuk
                menyiapkan materi, mengatur jadwal, dan memeriksa hasilnya. Dari kebutuhan itu,
                VIBR dikembangkan sebagai satu ruang kerja yang merangkum alur tersebut.
              </p>
              <p>
                VIBR tumbuh dari proyek capstone Semester 5. Kami mulai dengan membangun fondasi
                produk, lalu menyusun pengalaman mobile dan website agar ide ini dapat dicoba dan
                dipahami lebih banyak orang.
              </p>
              <p>
                Tujuan kami sederhana: membantu kreator Indonesia punya alur kerja yang lebih
                teratur, tanpa kehilangan ruang untuk berkarya dengan caranya sendiri.
              </p>
            </div>
          </div>

          <div className="mt-10 sm:mt-14 rounded-2xl border border-white/10 bg-white/[.04] p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-500/15 text-indigo-300">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Misi VIBR</div>
                <p className="mt-2 text-lg sm:text-xl font-medium leading-relaxed text-white">
                  Biar kreator fokus pada cerita dan komunitasnya—bukan sibuk berpindah-pindah tools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[.015] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">APA YANG BISA DILAKUKAN</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Dari ide sampai jadi insight.</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                Kenali alur utama VIBR. Detail modul dan dukungan platform tersedia di halaman fitur.
              </p>
            </div>
            <LinkButton href="/features" variant="outline" size="md" className="w-fit">
              Lihat semua fitur <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article key={feature.tag} className="h-full rounded-2xl border border-white/[.08] bg-white/[.035] p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className={`grid h-10 w-10 place-items-center rounded-xl ${feature.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-gray-600">0{index + 1}</span>
                  </div>
                  <div className="mt-5 text-[10px] font-bold tracking-[0.15em] text-gray-500">{feature.tag}</div>
                  <h3 className="mt-2 font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{feature.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="mb-9 text-center sm:mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">PERJALANAN</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Bagaimana VIBR terbentuk</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-400">
              Dari proyek capstone hingga menjadi produk yang bisa dikenali dan dicoba.
            </p>
          </div>

          <div className="relative space-y-4 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-px before:bg-white/10">
            {MILESTONES.map((milestone, index) => (
              <article key={milestone.date} className="relative pl-11">
                <span className={`absolute left-1.5 top-5 grid h-5 w-5 place-items-center rounded-full ring-4 ring-[#0A0A0F] ${
                  index === MILESTONES.length - 1 ? 'bg-indigo-400' : 'bg-gray-600'
                }`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <div className="rounded-2xl border border-white/[.07] bg-white/[.035] p-5 sm:p-6">
                  <div className="text-xs font-mono text-indigo-300">{milestone.date}</div>
                  <h3 className="mt-2 font-semibold text-white">{milestone.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{milestone.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-9 text-center sm:mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">DI BALIK VIBR</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Tim kecil, kerja bareng.</h2>
            <p className="mt-3 text-sm text-gray-400">Kenali orang-orang yang membangun VIBR dari sisi produk, teknis, dan kualitas.</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {TEAM.map((member) => (
              <article key={member.name} className="flex h-full flex-col rounded-2xl border border-white/[.08] bg-white/[.035] p-6">
                <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${member.gradient} text-sm font-bold text-white`}>
                  {member.initials}
                </div>
                <h3 className="mt-5 font-semibold text-white">{member.name}</h3>
                <div className="mt-1 text-xs font-medium text-indigo-300">{member.role}</div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{member.bio}</p>
                <a
                  href={`mailto:${member.email}`}
                  className="mt-5 inline-flex w-fit items-center gap-2 text-xs text-gray-400 transition hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" /> Hubungi tim
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-emerald-500/10 text-emerald-300">
            <Check className="h-5 w-5" />
          </div>
          <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">Lanjut kenalan dengan VIBR?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-400">
            Lihat detail fitur yang tersedia atau mulai jelajahi aplikasi VIBR.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <LinkButton href="/features" variant="outline" size="lg">Jelajahi fitur</LinkButton>
            <LinkButton href="/download" size="lg">Lihat halaman download</LinkButton>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

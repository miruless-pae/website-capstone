import { Instagram, Facebook, Youtube, Linkedin, AtSign, Music2 } from 'lucide-react';

type Platform = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  status: 'live' | 'beta' | 'soon';
};

const PLATFORMS: Platform[] = [
  { name: 'Instagram', icon: Instagram, color: 'text-pink-400',    status: 'live' },
  { name: 'Facebook',  icon: Facebook,  color: 'text-blue-400',    status: 'live' },
  { name: 'Threads',   icon: AtSign,    color: 'text-white',       status: 'live' },
  { name: 'TikTok',    icon: Music2,    color: 'text-fuchsia-400', status: 'soon' },
  { name: 'YouTube',   icon: Youtube,   color: 'text-rose-400',    status: 'soon' },
  { name: 'LinkedIn',  icon: Linkedin,  color: 'text-sky-400',     status: 'soon' },
];

const STATUS: Record<Platform['status'], { label: string; cls: string }> = {
  live: { label: 'Live',      cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20' },
  beta: { label: 'Beta',      cls: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/20' },
  soon: { label: 'Coming soon', cls: 'bg-white/5 text-gray-500 border-white/10' },
};

export function PlatformStrip() {
  return (
    <section id="platforms" className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
            CONNECTIONS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            One account. Every platform.
          </h2>
          <p className="text-gray-400 mt-3 text-sm">
            Hubungkan semua akun sosial kamu ke VIBR — jadwalkan satu konten ke banyak platform sekaligus.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PLATFORMS.map((p) => {
            const Icon = p.icon;
            const s = STATUS[p.status];
            return (
              <div key={p.name}
                className="group relative bg-white/5 border border-white/5 rounded-xl p-5 flex flex-col items-center justify-center text-center hover:bg-white/[.08] transition">
                <Icon className={`w-7 h-7 mb-3 ${p.color}`} />
                <span className="text-sm font-semibold mb-2">{p.name}</span>
                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium border ${s.cls}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          Platform support terus bertambah. Lihat roadmap lengkap di <a href="/platforms" className="text-indigo-400 hover:underline">halaman platforms</a>.
        </p>
      </div>
    </section>
  );
}

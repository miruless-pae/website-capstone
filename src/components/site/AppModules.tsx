'use client';
import { useState } from 'react';
import { Sparkles, Calendar, Send, BarChart3, FolderOpen, Settings, Check } from 'lucide-react';

type Category = 'All' | 'Creation' | 'Scheduling' | 'Insights' | 'Organize';

type Module = {
  tag: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  tagColor: string;
  category: Exclude<Category, 'All'>;
  features: string[];
};

const MODULES: Module[] = [
  {
    tag: 'CORE AI', title: 'AI Post & Caption Generator',
    desc: 'Draft caption dan visual yang di-tune untuk brand voice kamu.',
    icon: Sparkles, iconBg: 'bg-emerald-400', tagColor: 'text-emerald-300',
    category: 'Creation',
    features: ['Prompt → caption 2 detik', '4:5 · 1:1 · 9:16', 'Regenerate unlimited'],
  },
  {
    tag: 'SCHEDULING', title: 'Smart Monthly Calendar',
    desc: 'Rencana publish bulanan cepat untuk semua platform social.',
    icon: Calendar, iconBg: 'bg-indigo-400', tagColor: 'text-indigo-300',
    category: 'Scheduling',
    features: ['Drag-drop reschedule', 'Multi-platform single post', 'Best-time suggestion'],
  },
  {
    tag: 'PUBLISHING', title: 'Post Detail & Live Preview',
    desc: 'Preview tampilan post persis seperti di platform, sebelum tayang.',
    icon: Send, iconBg: 'bg-fuchsia-400', tagColor: 'text-fuchsia-300',
    category: 'Scheduling',
    features: ['Pixel-perfect preview per platform', 'Carousel reorder', 'Auto-retry kalau gagal'],
  },
  {
    tag: 'INSIGHTS', title: 'Content Performance',
    desc: 'Bandingkan metrics, interactions, engagement, dan reach per post.',
    icon: BarChart3, iconBg: 'bg-amber-400', tagColor: 'text-amber-300',
    category: 'Insights',
    features: ['Harian · mingguan · bulanan', 'Breakdown per post / brand', 'Sentiment komentar'],
  },
  {
    tag: 'ORGANIZE', title: 'Curated Media Library',
    desc: 'Simpan foto, Canva assets, dan hasil AI dalam satu tempat.',
    icon: FolderOpen, iconBg: 'bg-purple-400', tagColor: 'text-purple-300',
    category: 'Organize',
    features: ['Filter AI / Canva / upload', 'Reuse ke post baru', 'Background removal'],
  },
  {
    tag: 'SETTINGS', title: 'Connections & Appearance',
    desc: 'Connect semua akun sosial, personalisasi tampilan app.',
    icon: Settings, iconBg: 'bg-rose-400', tagColor: 'text-rose-300',
    category: 'Organize',
    features: ['OAuth resmi Meta', 'Multi-brand workspace', 'Dark + Light theme'],
  },
];

const TABS: Category[] = ['All', 'Creation', 'Scheduling', 'Insights', 'Organize'];

export function AppModules() {
  const [tab, setTab] = useState<Category>('All');
  const filtered = MODULES.filter((m) => tab === 'All' || m.category === tab);
  const counts: Record<Category, number> = {
    All: MODULES.length,
    Creation: MODULES.filter((m) => m.category === 'Creation').length,
    Scheduling: MODULES.filter((m) => m.category === 'Scheduling').length,
    Insights: MODULES.filter((m) => m.category === 'Insights').length,
    Organize: MODULES.filter((m) => m.category === 'Organize').length,
  };

  return (
    <section id="workflow" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
              APP MODULES
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Inside the víbr Android App</h2>
            <p className="text-gray-400 mt-3 text-sm max-w-md">
              {MODULES.length} modul utama, jalan di satu app. Filter per kategori untuk lihat yang relevan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {TABS.map((t) => {
              const active = t === tab;
              return (
                <button key={t} type="button" onClick={() => setTab(t)}
                  className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-medium transition ${
                    active ? 'bg-white text-gray-900' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}>
                  {t}
                  <span className={`text-[10px] font-semibold ${active ? 'text-gray-500' : 'text-gray-600'}`}>{counts[t]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="group bg-white/5 border border-white/5 rounded-2xl p-6 hover:bg-white/[.07] hover:border-white/10 transition flex flex-col">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-11 h-11 rounded-xl ${f.iconBg} grid place-items-center shadow-lg group-hover:scale-105 transition`}>
                    <Icon className="w-5 h-5 text-[#0A0A14]" />
                  </div>
                  <span className={`text-[10px] uppercase tracking-wider ${f.tagColor} font-bold`}>{f.tag}</span>
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">{f.desc}</p>
                <ul className="mt-auto pt-4 border-t border-white/5 space-y-1.5">
                  {f.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-[11px] text-gray-300">
                      <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-sm text-gray-500">
            Belum ada modul di kategori ini.
          </div>
        )}
      </div>
    </section>
  );
}

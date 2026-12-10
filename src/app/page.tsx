import Link from 'next/link';
import { Fragment } from 'react';
import { Sparkles, Download, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { PlatformStrip } from '@/components/site/PlatformStrip';
import { AppModules } from '@/components/site/AppModules';
import { LinkButton } from '@/components/ui/Button';
import { VibrLogo } from '@/components/brand/VibrLogo';
import { SplashPhone } from '@/components/site/phones/SplashPhone';
import { DashboardPhone } from '@/components/site/phones/DashboardPhone';
import { CalendarPhone } from '@/components/site/phones/CalendarPhone';
import { InsightsPhone } from '@/components/site/phones/InsightsPhone';

const CATEGORIES = [
  { label: 'AI MADE 4 CAPTION', href: '#features' },
  { label: 'POST SCHEDULING', href: '#features' },
  { label: 'CONTENT INSIGHTS', href: '#features' },
  { label: 'MEDIA LIBRARY', href: '#features' },
  { label: 'ACCOUNT CONNECTIONS', href: '#features' },
];

const WORKSPACE = [
  { tag: 'BRAND',         title: 'Set up your brand',        desc: 'Add your brand name, industry, and profile photo. Connect every social account you want to manage.',   quote: 'A voice that feels like you.' },
  { tag: 'COMMUNITY',     title: 'Keep the conversation going', desc: 'Review comments by post and platform. Filter positive, questions, and negative comments.',       quote: 'Find the feedback that matters.' },
  { tag: 'CREATIVE TOOLS', title: 'Create beyond the caption',  desc: 'Find image, Canva, and BG Remove tools together on your home dashboard.',                         quote: 'More ways to shape your content.' },
];

const STEPS = [
  { n: '01', title: 'Create your account',  desc: 'Sign up or sign in to your víbr workspace.' },
  { n: '02', title: 'Make it yours',         desc: 'Set up your brand and connect your social accounts.' },
  { n: '03', title: 'Create & schedule',     desc: 'Generate content, preview it, then post now or schedule.' },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-indigo-700/20 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-emerald-700/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              A SOCIAL STUDIO FOR EVERY PLATFORM
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Create content.<br />
              Schedule posts.<br />
              See what works.
            </h1>
            <p className="text-gray-400 mt-6 text-base leading-relaxed max-w-lg">
              Generate images and captions with AI, schedule posts across every social platform,
              and track how your content performs in víbr.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <LinkButton href="#download" size="lg">
                <Download className="w-4 h-4" /> Download for Android
              </LinkButton>
              <Link href="#screens" className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white px-5 h-12">
                Explore Screens <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <StatPill label="Create"   sub="AI IMAGES + CAPTIONS" color="text-indigo-400" />
              <StatPill label="Schedule" sub="EVERY SOCIAL PLATFORM" color="text-emerald-400" />
              <StatPill label="Measure"  sub="CONTENT PERFORMANCE"  color="text-fuchsia-400" />
            </div>
          </div>

          {/* 2-phone composition */}
          <div className="relative hidden lg:block">
            <div className="absolute -inset-10 bg-gradient-to-br from-indigo-600/30 via-fuchsia-600/15 to-emerald-600/15 blur-3xl rounded-full pointer-events-none" />
            <div className="relative flex items-end -space-x-6">
              <div className="translate-y-4">
                <SplashPhone size="sm" />
              </div>
              <div className="-translate-y-2 drop-shadow-2xl">
                <DashboardPhone size="md" />
              </div>
            </div>
          </div>

          {/* Mobile fallback */}
          <div className="lg:hidden flex justify-center">
            <DashboardPhone size="sm" />
          </div>
        </div>

        {/* Category strip */}
        <div className="border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-center gap-3 md:gap-5 overflow-x-auto">
            {CATEGORIES.map((c, i) => (
              <Fragment key={c.label}>
                {i > 0 && <span className="text-gray-700 shrink-0">·</span>}
                <a href={c.href}
                  className="text-[11px] tracking-[0.15em] text-gray-500 hover:text-gray-300 whitespace-nowrap">
                  {c.label}
                </a>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PLATFORMS ========== */}
      <PlatformStrip />

      {/* ========== FEATURES ========== */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
              CORE WORKFLOW
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Everything you need to run<br />your social presence.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <FeatureCard title="Create with AI"   desc="Generate images and edit AI captions for Instagram and Facebook." preview={<CreatePreview />} />
            <FeatureCard title="Smart Calendar"   desc="Choose a platform and set a time to publish from your calendar." preview={<CalendarPreview />} />
            <FeatureCard title="Content Insights" desc="Track views, interactions, engagement, and average reach."       preview={<ChartPreview />} />
            <FeatureCard title="Asset Library"    desc="Find your saved images, Canva creations, and background edits."  preview={<LibraryPreview />} />
          </div>
        </div>
      </section>

      {/* ========== SEE VIBR IN ACTION ========== */}
      <section id="screens" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white/[.03] border border-white/5 rounded-3xl p-10 md:p-14">
            <div className="mb-10">
              <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
                WALKTHROUGH
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">See víbr in action.</h2>
              <p className="text-gray-400 mt-3 max-w-xl">
                From your daily queue to content performance. App previews use demo data.
              </p>
            </div>

            {/* 3 numbered cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              <StepCard n="01" title="Home Dashboard"   desc="See scheduled posts, engagement, and new comments." />
              <StepCard n="02" title="Schedule Calendar" desc="Pick a platform and set a publishing time." />
              <StepCard n="03" title="Content Insights"  desc="See views, interactions, engagement, and average reach." />
            </div>

            {/* 3 phones */}
            <div className="flex flex-wrap items-end justify-center gap-6 lg:gap-10">
              <DashboardPhone size="md" />
              <CalendarPhone size="md" />
              <InsightsPhone size="md" />
            </div>
          </div>
        </div>
      </section>

      {/* ========== APP MODULES ========== */}
      <AppModules />

      {/* ========== ONE WORKSPACE ========== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
              BEYOND THE POST
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Your brand. Your community. One workspace.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {WORKSPACE.map((s) => (
              <div key={s.title} className="bg-white/5 border border-white/5 rounded-2xl p-7">
                <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-3">{s.tag}</div>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{s.desc}</p>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-xs italic text-indigo-300/80">&ldquo;{s.quote}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/5 border border-white/5 rounded-2xl p-7">
            <div className="text-sm text-gray-400 mb-4">From first sign-in to your first post</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((s) => (
                <div key={s.n}>
                  <div className="text-xs font-mono text-indigo-400 mb-2">{s.n}</div>
                  <div className="font-semibold mb-1.5">{s.title}</div>
                  <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section id="download" className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-900 p-14 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
            <div className="relative">
              <VibrLogo variant="mark" className="h-12 w-auto mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-5">Ready to plan your next post?</h2>
              <LinkButton href="#" size="lg" variant="ghost" className="bg-white text-gray-900 hover:bg-gray-100">
                <Download className="w-4 h-4" /> Download for Android
              </LinkButton>
              <div className="text-xs text-indigo-200/70 mt-4">Works with every major social platform</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

/* ====================== Small helpers ====================== */

function StatPill({ label, sub, color }: { label: string; sub: string; color: string }) {
  return (
    <div>
      <div className={`text-xl font-bold ${color}`}>{label}</div>
      <div className="text-[9px] tracking-wider text-gray-500 uppercase mt-0.5">{sub}</div>
    </div>
  );
}

function FeatureCard({ title, desc, preview }: { title: string; desc: string; preview: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/5 p-5 hover:bg-white/[.07] transition flex flex-col">
      <div className="h-48 mb-5 rounded-xl bg-gradient-to-br from-[#0F0F18] to-[#07070C] grid place-items-center overflow-hidden relative border border-white/5">
        {preview}
      </div>
      <h3 className="font-semibold mb-1.5">{title}</h3>
      <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function StepCard({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div className="bg-white/5 border border-white/5 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-6 h-6 rounded-md bg-indigo-500/20 grid place-items-center text-[10px] font-bold text-indigo-300">{n}</span>
        <span className="font-semibold text-sm">{title}</span>
      </div>
      <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}

/* ====== Feature card previews (styled like real app screens) ====== */

function CreatePreview() {
  return (
    <div className="w-full h-full p-4 flex flex-col">
      <div className="text-[9px] text-gray-500 mb-1.5">Create with AI</div>
      <div className="flex-1 flex items-center justify-center mb-3">
        <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-500 shadow-[0_0_30px_rgba(52,211,153,0.5)]">
          <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-white" />
        </div>
      </div>
      <div className="flex gap-1 mb-2">
        <span className="px-2 py-0.5 rounded text-[8px] bg-indigo-500/20 text-indigo-300">4:5</span>
        <span className="px-2 py-0.5 rounded text-[8px] bg-white/5 text-gray-500">1:1</span>
        <span className="px-2 py-0.5 rounded text-[8px] bg-white/5 text-gray-500">9:16</span>
      </div>
      <div className="h-6 rounded bg-indigo-500 text-white text-[9px] font-semibold grid place-items-center">Generate</div>
    </div>
  );
}

function CalendarPreview() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const marked = [8, 12, 15, 20, 24, 27];
  const today = 15;
  return (
    <div className="w-full h-full p-3 flex flex-col">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] font-semibold text-white">October 2026</span>
        <span className="text-[8px] text-indigo-300">6 scheduled</span>
      </div>
      <div className="grid grid-cols-7 gap-0.5 mb-0.5">
        {['S','M','T','W','T','F','S'].map((d, i) => (
          <span key={i} className="text-[7px] text-gray-600 text-center">{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5 flex-1">
        {days.map((d) => (
          <span key={d} className={`aspect-square text-[7px] grid place-items-center rounded relative ${
            d === today ? 'bg-indigo-500 text-white font-bold'
            : marked.includes(d) ? 'text-white font-medium'
            : 'text-gray-600'
          }`}>
            {d}
            {marked.includes(d) && d !== today && (
              <span className="absolute bottom-0.5 w-0.5 h-0.5 rounded-full bg-indigo-400" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

function ChartPreview() {
  const heights = [40, 55, 35, 70, 50, 85, 60];
  return (
    <div className="w-full h-full p-4 flex flex-col">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="text-[9px] text-gray-500">Views (last 7d)</div>
          <div className="text-xl font-bold text-white leading-tight">28.4k</div>
        </div>
        <span className="px-1.5 py-0.5 rounded text-[8px] bg-emerald-500/20 text-emerald-300 font-semibold">+18.4%</span>
      </div>
      <div className="flex items-end gap-1 flex-1 min-h-0">
        {heights.map((h, i) => (
          <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-indigo-500 to-emerald-400"
            style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="text-[8px] text-gray-500 mt-1.5 flex justify-between">
        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
      </div>
    </div>
  );
}

function LibraryPreview() {
  const tiles = [
    'bg-gradient-to-br from-emerald-400 to-emerald-700',
    'bg-gradient-to-br from-purple-400 to-purple-700',
    'bg-gradient-to-br from-rose-400 to-rose-700',
    'bg-gradient-to-br from-amber-400 to-amber-700',
    'bg-gradient-to-br from-sky-400 to-sky-700',
    'bg-gradient-to-br from-fuchsia-400 to-fuchsia-700',
  ];
  return (
    <div className="w-full h-full p-3 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-white">Library</span>
        <div className="flex gap-1">
          <span className="px-1.5 py-0.5 rounded text-[7px] bg-indigo-500/30 text-indigo-200">All</span>
          <span className="px-1.5 py-0.5 rounded text-[7px] bg-white/5 text-gray-500">AI</span>
          <span className="px-1.5 py-0.5 rounded text-[7px] bg-white/5 text-gray-500">Canva</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1 flex-1">
        {tiles.map((c, i) => (
          <div key={i} className={`rounded ${c} relative`}>
            {i === 0 && (
              <span className="absolute top-0.5 right-0.5 text-[6px] bg-black/50 text-white px-1 rounded">AI</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

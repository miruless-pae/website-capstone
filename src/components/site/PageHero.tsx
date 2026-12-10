import type { ReactNode } from 'react';

export function PageHero({ tag, title, desc, children }: {
  tag?: string;
  title: ReactNode;
  desc?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="absolute -top-40 -left-32 w-[500px] h-[500px] rounded-full bg-indigo-700/20 blur-3xl" />
      <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] rounded-full bg-emerald-700/10 blur-3xl" />
      <div className="relative max-w-5xl mx-auto px-6 pt-16 sm:pt-20 pb-12 sm:pb-16 text-center">
        {tag && (
          <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mb-4">
            {tag}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">{title}</h1>
        {desc && <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-relaxed">{desc}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-[color:var(--color-vibr-dark)]">{children}</main>;
}

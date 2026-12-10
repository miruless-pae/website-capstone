import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function LegalShell({ title, updated, children }: {
  title: string; updated: string; children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <section className="border-b border-white/5">
        <div className="max-w-3xl mx-auto px-6 pt-16 pb-10">
          <div className="text-xs text-gray-500 mb-3">Legal · Last updated {updated}</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        </div>
      </section>
      <article className="max-w-3xl mx-auto px-6 py-14 prose-invert text-sm text-gray-300 leading-relaxed space-y-6
        [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-3
        [&_p]:text-gray-400
        [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:text-gray-400
        [&_code]:bg-white/5 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-indigo-300 [&_code]:text-xs">
        {children}
      </article>
      <Footer />
    </>
  );
}

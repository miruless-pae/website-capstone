import Link from 'next/link';
import { Shield } from 'lucide-react';
import { VibrLogo } from '@/components/brand/VibrLogo';

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL ?? 'http://localhost:3200';

const COLS = [
  { title: 'Product', links: [
    { label: 'Features',     href: '/features' },
    { label: 'Platforms',    href: '/platforms' },
    { label: 'Download',     href: '/download' },
  ] },
  { title: 'Explore', links: [
    { label: 'About us',     href: '/about' },
    { label: 'FAQ',          href: '/faq' },
    { label: 'Contact',      href: 'mailto:support@vibr.app' },
  ] },
  { title: 'Platform & legal', links: [
    { label: 'Android app',         href: '/download' },
    { label: 'Supported platforms', href: '/platforms' },
    { label: 'Privacy Policy',      href: '/privacy' },
    { label: 'Terms of Service',    href: '/terms' },
  ] },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <VibrLogo variant="wordmark" className="h-6 w-auto mb-4" />
          <p className="text-xs text-gray-500 leading-relaxed max-w-xs mb-5">
            Your AI social studio for every platform. Create on-brand content, plan your posts, and understand your audience — all in one place.
          </p>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-gray-600">
            <span>CREATE</span>
            <span className="text-gray-700">·</span>
            <span>SCHEDULE</span>
            <span className="text-gray-700">·</span>
            <span>GROW</span>
          </div>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <div className="text-xs uppercase tracking-wider text-gray-500 mb-4">{c.title}</div>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-gray-300 hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5">
        <div className="px-6 py-5 max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-gray-500">
          <span>© 2026 víbr. All rights reserved.</span>
          <span className="text-gray-600">
            Built for creators & brands · One app, every platform
          </span>
          <div className="flex items-center gap-4">
            <a href="#">Status</a>
            <a href="#">Changelog</a>
            <a href={`${ADMIN_URL}/login`}
              className="inline-flex items-center gap-1 hover:text-gray-300"
              title="Internal — platform admin only">
              <Shield className="w-3 h-3" /> Workspace
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

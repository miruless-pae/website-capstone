'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VibrLogo } from '@/components/brand/VibrLogo';
import { LinkButton } from '@/components/ui/Button';

const NAV = [
  { label: 'Features',  href: '/features' },
  { label: 'Platforms', href: '/platforms' },
  { label: 'About',     href: '/about' },
  { label: 'FAQ',       href: '/faq' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-[color:var(--color-vibr-dark)] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <VibrLogo variant="wordmark" className="h-6 w-auto" priority />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className="text-sm text-gray-300 hover:text-white transition">{n.label}</Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <LinkButton href="/download" size="sm">Download App</LinkButton>
        </div>
        <button className="md:hidden text-gray-300" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/5 px-6 py-4 bg-[color:var(--color-vibr-dark)]">
          <nav className="flex items-center justify-between gap-4">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="text-sm text-gray-300"
                onClick={() => setOpen(false)}>{n.label}</Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-white/5">
            <Link href="/download" onClick={() => setOpen(false)}
              className="block text-center h-10 bg-indigo-500 rounded-full text-sm leading-10 font-semibold">
              Download App
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

const VARIANT: Record<Variant, string> = {
  primary: 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20',
  ghost:   'bg-white/5 hover:bg-white/10 text-white border border-white/10',
  outline: 'bg-transparent hover:bg-white/5 text-white border border-white/20',
};
const SIZE: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function Button({ variant = 'primary', size = 'md', className, children, ...rest }:
  CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn('inline-flex items-center justify-center gap-2 rounded-full font-semibold transition',
        VARIANT[variant], SIZE[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function LinkButton({ href, variant = 'primary', size = 'md', className, children }:
  CommonProps & { href: string }) {
  return (
    <Link href={href}
      className={cn('inline-flex items-center justify-center gap-2 rounded-full font-semibold transition',
        VARIANT[variant], SIZE[size], className)}>
      {children}
    </Link>
  );
}

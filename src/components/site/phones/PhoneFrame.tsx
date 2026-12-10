import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type Size = 'sm' | 'md' | 'lg';

const SIZE: Record<Size, string> = {
  sm: 'w-[220px] h-[450px]',
  md: 'w-[260px] h-[540px]',
  lg: 'w-[290px] h-[600px]',
};

export function PhoneFrame({ size = 'md', className, children, bare = false }: {
  size?: Size; className?: string; children: ReactNode; bare?: boolean;
}) {
  return (
    <div className={cn('relative rounded-[42px] bg-[#0A0A14] border border-white/10 shadow-[0_30px_60px_-20px_rgba(99,102,241,0.3)] overflow-hidden',
      SIZE[size], className)}>
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10" />
      {!bare && <StatusBar />}
      <div className={cn('h-full w-full overflow-hidden', !bare && 'pt-8')}>{children}</div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute top-0 inset-x-0 h-8 flex items-center justify-between px-5 text-[9px] text-white/80 font-semibold z-10">
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <span className="w-3 h-1.5 border border-white/60 rounded-sm" />
        <span className="w-2.5 h-1.5 bg-white/60 rounded-sm" />
      </div>
    </div>
  );
}

import { Instagram, Facebook } from 'lucide-react';
import { VibrLogo } from '@/components/brand/VibrLogo';
import { PhoneFrame } from './PhoneFrame';

export function SplashPhone({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <PhoneFrame size={size}>
      <div className="h-full flex flex-col items-center justify-between py-20 bg-gradient-to-br from-[#0A0A14] via-[#111130] to-[#0A0A14]">
        <div className="flex-1 flex flex-col items-center justify-center">
          <VibrLogo variant="mark" className="h-24 w-auto mb-3" priority />
          <div className="text-xl font-bold text-white tracking-tight">víbr</div>
          <div className="text-[9px] text-gray-500 mt-1">Instagram-ly design</div>
        </div>
        <div className="flex items-center gap-4">
          <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 grid place-items-center">
            <Instagram className="w-3.5 h-3.5 text-gray-400" />
          </span>
          <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 grid place-items-center">
            <Facebook className="w-3.5 h-3.5 text-gray-400" />
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}

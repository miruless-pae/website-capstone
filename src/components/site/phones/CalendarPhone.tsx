import { ChevronLeft, ChevronRight, Instagram, Facebook } from 'lucide-react';
import { PhoneFrame } from './PhoneFrame';
import { BottomNav } from './DashboardPhone';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
// Oct 2026 — 1st is a Thursday
const FIRST_OFFSET = 4;
const DAYS_IN_MONTH = 31;
const PURPLE_DAYS = [8, 12, 15, 20, 24, 27];
const TODAY = 27;

export function CalendarPhone({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const cells: (number | null)[] = [
    ...Array.from<null>({ length: FIRST_OFFSET }).fill(null),
    ...Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <PhoneFrame size={size}>
      <div className="h-full bg-[#0F0F1A] px-4 pt-3 pb-14 overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs font-bold text-white">Schedule</div>
          </div>
          <div className="flex gap-1">
            <span className="text-[9px] px-2 py-0.5 rounded bg-indigo-500 text-white font-semibold">Month</span>
            <span className="text-[9px] px-2 py-0.5 rounded bg-white/5 text-gray-500">Week</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-2">
          <div className="text-[11px] font-semibold text-white">October 2026</div>
          <div className="flex gap-1">
            <ChevronLeft className="w-3 h-3 text-gray-500" />
            <ChevronRight className="w-3 h-3 text-gray-500" />
          </div>
        </div>

        <div className="grid grid-cols-7 gap-0.5 mb-1">
          {WEEKDAYS.map((d, i) => (
            <div key={i} className="text-center text-[8px] text-gray-600 font-medium">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-0.5 mb-3">
          {cells.map((d, i) => (
            <div key={i} className="aspect-square flex items-center justify-center text-[9px] relative">
              {d && (
                <>
                  <span className={
                    d === TODAY ? 'w-5 h-5 rounded-full bg-indigo-500 text-white font-semibold grid place-items-center'
                    : PURPLE_DAYS.includes(d) ? 'text-white'
                    : 'text-gray-600'
                  }>{d}</span>
                  {PURPLE_DAYS.includes(d) && d !== TODAY && (
                    <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-indigo-400" />
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        <div className="text-[10px] text-gray-500 mb-1.5">Tue, October 27</div>
        <div className="bg-white/5 border border-white/5 rounded-lg p-2 mb-1.5">
          <div className="flex items-center gap-1.5 mb-1">
            <Instagram className="w-2.5 h-2.5 text-pink-400" />
            <span className="text-[10px] font-semibold text-white">Weekend set</span>
            <span className="ml-auto text-[8px] text-emerald-400">scheduled</span>
          </div>
          <div className="text-[8px] text-gray-500">Video shoot — 9:30 AM</div>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-lg p-2">
          <div className="flex items-center gap-1.5 mb-1">
            <Facebook className="w-2.5 h-2.5 text-blue-400" />
            <span className="text-[10px] font-semibold text-white">Promo launch</span>
            <span className="ml-auto text-[8px] text-amber-400">draft</span>
          </div>
          <div className="text-[8px] text-gray-500">Scheduled — 14:00 PM</div>
        </div>

        <BottomNav active="calendar" />
      </div>
    </PhoneFrame>
  );
}

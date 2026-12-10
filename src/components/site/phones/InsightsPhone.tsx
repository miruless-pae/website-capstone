import { PhoneFrame } from './PhoneFrame';
import { BottomNav } from './DashboardPhone';

export function InsightsPhone({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <PhoneFrame size={size}>
      <div className="h-full bg-[#0F0F1A] px-4 pt-3 pb-14 overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-bold text-white">Insights</div>
          <div className="flex gap-1">
            <span className="text-[9px] px-2 py-0.5 rounded bg-indigo-500 text-white font-semibold">Overview</span>
            <span className="text-[9px] px-2 py-0.5 rounded bg-white/5 text-gray-500">Comments</span>
          </div>
        </div>

        <div className="mb-3">
          <div className="text-[10px] font-semibold text-white mb-0.5">Kinerja konten</div>
          <div className="flex gap-1">
            <span className="text-[9px] px-2 py-0.5 rounded bg-white/10 text-white font-medium">Reels</span>
            <span className="text-[9px] px-2 py-0.5 rounded bg-white/5 text-gray-500">Post</span>
          </div>
        </div>

        {/* 4 KPI */}
        <div className="grid grid-cols-2 gap-1.5 mb-3">
          <Kpi label="Impressions" value="28.420" delta="+2.1k" positive />
          <Kpi label="Interactions" value="2.360" delta="−140" />
          <Kpi label="Engagement" value="8.3%" delta="+0.4" positive />
          <Kpi label="Engaged reach" value="1.842" delta="+96" positive />
        </div>

        <div className="mb-2">
          <div className="text-[10px] font-semibold text-white mb-1.5">Tayangan</div>
          <div className="relative h-20 bg-white/5 rounded-lg border border-white/5 p-2 overflow-hidden">
            <svg viewBox="0 0 200 60" className="absolute inset-0 w-full h-full">
              <defs>
                <linearGradient id="chartGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,45 L20,42 L40,38 L60,30 L80,25 L100,20 L120,25 L140,15 L160,10 L180,12 L200,8"
                fill="none" stroke="#8B5CF6" strokeWidth="1.5" />
              <path d="M0,45 L20,42 L40,38 L60,30 L80,25 L100,20 L120,25 L140,15 L160,10 L180,12 L200,8 L200,60 L0,60 Z"
                fill="url(#chartGrad)" />
            </svg>
            <div className="absolute top-1.5 right-2 text-[8px] text-gray-400">
              29 Oct · 26 Nov · <span className="text-white font-semibold">28.420</span>
            </div>
          </div>
        </div>

        <div className="text-[8px] text-gray-500 flex items-center justify-between">
          <span>Last 7 days</span>
          <span>Updated 2 min ago</span>
        </div>

        <BottomNav active="insights" />
      </div>
    </PhoneFrame>
  );
}

function Kpi({ label, value, delta, positive }: { label: string; value: string; delta: string; positive?: boolean }) {
  return (
    <div className="bg-white/5 border border-white/5 rounded-lg p-2">
      <div className="text-[8px] text-gray-500">{label}</div>
      <div className="text-[13px] font-bold text-white">{value}</div>
      <div className={`text-[8px] ${positive ? 'text-emerald-400' : 'text-rose-400'}`}>{delta}</div>
    </div>
  );
}

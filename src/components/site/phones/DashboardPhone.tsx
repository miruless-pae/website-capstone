import { MessageSquare, Sparkles, Image as ImageIcon, Sliders, Home, Calendar, BarChart3, User, PlusCircle } from 'lucide-react';
import { PhoneFrame } from './PhoneFrame';

export function DashboardPhone({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <PhoneFrame size={size}>
      <div className="h-full bg-[#0F0F1A] px-4 pt-3 pb-16 overflow-hidden">
        {/* Greeting */}
        <div className="mb-4">
          <div className="text-[11px] text-gray-500">Good morning,</div>
          <div className="font-bold text-sm text-white">Mirulessssm</div>
          <div className="text-[9px] text-gray-600 mt-0.5">Tuesday, October 21, 2026</div>
        </div>

        {/* 3 KPI cards */}
        <div className="grid grid-cols-3 gap-1.5 mb-4">
          <KpiCard label="Scheduled posts" value="12" color="text-white" />
          <KpiCard label="Engagement rate" value="+8.3%" color="text-emerald-400" />
          <KpiCard label="New comments" value="24" color="text-indigo-400" />
        </div>

        {/* Today's schedule */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[11px] font-semibold text-white">Today&apos;s Schedule</div>
            <div className="text-[9px] text-indigo-400">See all</div>
          </div>
          <ScheduleRow icon={ImageIcon} title="Instagram" sub="Make room for fresh ideas" badge="scheduled" />
          <ScheduleRow icon={ImageIcon} title="Facebook" sub="You beat the morning design" badge="scheduled" />
        </div>

        {/* Tools */}
        <div>
          <div className="text-[11px] font-semibold text-white mb-2">Tools</div>
          <div className="grid grid-cols-4 gap-1.5">
            <ToolTile icon={Sparkles} label="Draft" />
            <ToolTile icon={ImageIcon} label="Canva" />
            <ToolTile icon={Sliders} label="BG" />
            <ToolTile icon={MessageSquare} label="Reply" />
          </div>
        </div>

        {/* Bottom nav */}
        <BottomNav active="home" />
      </div>
    </PhoneFrame>
  );
}

function KpiCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-white/5 border border-white/5 rounded-lg p-2">
      <div className={`font-bold text-sm ${color}`}>{value}</div>
      <div className="text-[8px] text-gray-500 leading-tight mt-0.5">{label}</div>
    </div>
  );
}

function ScheduleRow({ icon: Icon, title, sub, badge }: {
  icon: React.ComponentType<{ className?: string }>; title: string; sub: string; badge: string;
}) {
  return (
    <div className="flex items-center gap-2 py-1.5">
      <span className="w-7 h-7 rounded-lg bg-indigo-500/20 grid place-items-center shrink-0">
        <Icon className="w-3 h-3 text-indigo-300" />
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-semibold text-white truncate">{title}</div>
        <div className="text-[8px] text-gray-500 truncate">{sub}</div>
      </div>
      <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">{badge}</span>
    </div>
  );
}

function ToolTile({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <div className="aspect-square bg-white/5 border border-white/5 rounded-lg flex flex-col items-center justify-center gap-0.5">
      <Icon className="w-3 h-3 text-indigo-300" />
      <span className="text-[7px] text-gray-500">{label}</span>
    </div>
  );
}

export function BottomNav({ active }: { active: 'home' | 'calendar' | 'create' | 'insights' | 'profile' }) {
  const items: { key: string; icon: React.ComponentType<{ className?: string }>; label: string; center?: boolean }[] = [
    { key: 'home',      icon: Home,       label: 'Beranda' },
    { key: 'calendar',  icon: Calendar,   label: 'Jadwal' },
    { key: 'create',    icon: PlusCircle, label: 'Buat',    center: true },
    { key: 'insights',  icon: BarChart3,  label: 'Wawasan' },
    { key: 'profile',   icon: User,       label: 'Profil' },
  ];
  return (
    <div className="absolute bottom-0 inset-x-0 bg-[#0A0A14]/95 backdrop-blur border-t border-white/5 h-12 flex items-center justify-around px-2">
      {items.map((i) => {
        const Icon = i.icon;
        const on = i.key === active;
        if (i.center) {
          return (
            <div key={i.key} className="flex flex-col items-center -mt-5">
              <span className="w-9 h-9 rounded-full bg-indigo-500 grid place-items-center shadow-lg shadow-indigo-500/40">
                <Icon className="w-4.5 h-4.5 text-white" />
              </span>
              <span className={`text-[7px] mt-0.5 ${on ? 'text-indigo-400' : 'text-gray-600'}`}>{i.label}</span>
            </div>
          );
        }
        return (
          <div key={i.key} className="flex flex-col items-center gap-0.5">
            <Icon className={`w-3.5 h-3.5 ${on ? 'text-indigo-400' : 'text-gray-600'}`} />
            <span className={`text-[7px] ${on ? 'text-indigo-400' : 'text-gray-600'}`}>{i.label}</span>
          </div>
        );
      })}
    </div>
  );
}

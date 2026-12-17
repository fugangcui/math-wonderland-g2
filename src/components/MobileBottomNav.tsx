import React from 'react';
import { BarChart3, Gamepad2, Map, PawPrint, Wrench } from 'lucide-react';
import { sound } from '../utils/sound';

export type MobileTabKey = 'home' | 'arena' | 'toolbox' | 'catcafe' | 'dashboard';

interface MobileBottomNavProps {
  active: MobileTabKey;
  onNavigate: (tab: MobileTabKey) => void;
}

const TABS: { key: MobileTabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'home', label: '首页', icon: Map },
  { key: 'arena', label: '亲子PK', icon: Gamepad2 },
  { key: 'toolbox', label: '教具箱', icon: Wrench },
  { key: 'catcafe', label: '萌宠', icon: PawPrint },
  { key: 'dashboard', label: '学情', icon: BarChart3 }
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ active, onNavigate }) => {
  return (
    <nav className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF8]/96 backdrop-blur-md border-t-2 border-[#EFE0C9] safe-bottom shadow-[0_-4px_16px_rgba(133,98,56,0.08)]">
      <div className="grid grid-cols-5 px-1.5 py-1.5">
        {TABS.map(({ key, label, icon: Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                sound.click();
                onNavigate(key);
              }}
              className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all whitespace-nowrap ${
                isActive ? 'bg-[#FFF0D8] text-[#D94C2C] font-black' : 'text-[#7A7168] font-bold'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 shrink-0 ${isActive ? 'text-[#FF7A59]' : 'text-[#8A7E72]'}`} />
              <span className="text-[11px] leading-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

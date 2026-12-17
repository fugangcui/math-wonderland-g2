import React, { useState } from 'react';
import { ArrowLeft, Lock, Sparkles } from 'lucide-react';
import { TREASURES } from '../data/treasures';
import type { ChildProfile, TreasureItem } from '../types';
import { sound } from '../utils/sound';
import { FoxMascot } from './FoxMascot';

interface TreehouseGalleryProps {
  profile: ChildProfile;
  onBack: () => void;
}

export const TreehouseGallery: React.FC<TreehouseGalleryProps> = ({ profile, onBack }) => {
  const [selected, setSelected] = useState<TreasureItem | null>(
    TREASURES.find((t) => profile.unlockedTreasures.includes(t.id)) ?? TREASURES[0]
  );

  const unlockedCount = profile.unlockedTreasures.length;

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> 返回奇境地图
        </button>

        <div className="px-4 py-1.5 rounded-full bg-[#FFF3D1] text-[#8A5000] font-black text-sm flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#E09600]" />
          <span>
            已点亮数学宝物：{unlockedCount} / {TREASURES.length}
          </span>
        </div>
      </div>

      {/* 树屋欢迎区 */}
      <div className="toy-card p-6 bg-gradient-to-br from-[#FFFDF7] via-[#FEF5E2] to-[#E8FBF8] flex flex-col md:flex-row items-center justify-between gap-5">
        <FoxMascot
          mood="cheer"
          size={94}
          message={`欢迎参观 ${profile.name} 的秘密数学树屋！每闯过一座魔法岛或奥数馆，就会点亮一件神奇的数学宝物，点击宝物还能听一段好玩的数学小百科哦！`}
        />

        {selected && (
          <div
            className="w-full md:w-96 rounded-2xl border-2 border-[#F0D9B5] p-5 bg-white shadow-sm space-y-2 animate-pop"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shrink-0"
                style={{ backgroundColor: selected.bgColor }}
              >
                {profile.unlockedTreasures.includes(selected.id) ? selected.emoji : '🔒'}
              </div>
              <div>
                <div className="text-xs font-black text-[#7D62C9]">{selected.unitLabel}</div>
                <div className="text-xl font-black text-[#2D2A32]">
                  {profile.unlockedTreasures.includes(selected.id) ? selected.name : '未解锁神秘宝物'}
                </div>
              </div>
            </div>
            <p className="text-sm font-bold text-[#5A5263] leading-relaxed">
              {profile.unlockedTreasures.includes(selected.id)
                ? `💡 数学小百科：${selected.funFact}`
                : `快去【${selected.unitLabel}】完成闯关或思维挑战，就能点亮这件宝物啦！`}
            </p>
          </div>
        )}
      </div>

      {/* 宝物陈列架 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
        {TREASURES.map((item) => {
          const unlocked = profile.unlockedTreasures.includes(item.id);
          const isSel = selected?.id === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                sound.click();
                setSelected(item);
              }}
              className={`rounded-2xl border-2 p-4 text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                isSel ? 'ring-4 ring-[#FFB703]/50 border-[#FF7A59] scale-[1.03]' : 'border-[#EAD9C3]'
              } ${unlocked ? 'bg-white shadow-sm hover:-translate-y-1' : 'bg-[#F5EFE6] opacity-75'}`}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                style={{ backgroundColor: unlocked ? item.bgColor : '#E7DFD3' }}
              >
                {unlocked ? item.emoji : <Lock className="w-6 h-6 text-[#A3988C]" />}
              </div>
              <div className="font-black text-xs text-[#2D2A32] truncate w-full">
                {unlocked ? item.name : '神秘宝物'}
              </div>
              <div className="text-[10px] font-bold text-[#8A7E72] truncate w-full">{item.unitLabel}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

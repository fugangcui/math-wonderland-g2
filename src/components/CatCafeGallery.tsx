import React from 'react';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { CAT_BUDDIES, getCatBuddyById } from '../data/cats';
import { TREASURES } from '../data/treasures';
import type { ChildProfile } from '../types';
import { sound } from '../utils/sound';

interface CatCafeGalleryProps {
  profile: ChildProfile;
  onSelectCat: (catId: string) => void;
  onBack: () => void;
}

export const CatCafeGallery: React.FC<CatCafeGalleryProps> = ({ profile, onSelectCat, onBack }) => {
  const activeCat = getCatBuddyById(profile.favoriteCatId);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 py-5 space-y-6">
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>返回</span>
        </button>

        <span className="px-3 py-1 rounded-full bg-[#FFF3D1] border border-[#F5CC66] text-xs font-black text-[#8A5A00] whitespace-nowrap">
          ⭐ 智慧星 {profile.stars}
        </span>
      </div>

      <section className="toy-card p-4 sm:p-5 bg-gradient-to-br from-[#FFFDF8] to-[#FFF2E4] flex items-center gap-4">
        <img
          src={`${import.meta.env.BASE_URL}${activeCat.photo}`}
          alt={activeCat.name}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-3 border-[#F5C582] shrink-0"
        />
        <div className="min-w-0 space-y-1">
          <div className="font-black text-base sm:text-lg text-[#2D2A32]">
            🐾 喵喵数学猫咖 · 当前伴学：{activeCat.breedCn}「{activeCat.name}」
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#6E6358]">{activeCat.cheerLine}</p>
        </div>
      </section>

      {/* 12 只真实萌猫任意挑选 */}
      <section className="space-y-3">
        <h2 className="font-black text-base sm:text-lg text-[#2D2A32]">
          🐱 12 只真实萌猫（点任意小猫立即换它陪你算题）
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {CAT_BUDDIES.map((cat) => {
            const isSelected = activeCat.id === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  sound.correct();
                  onSelectCat(cat.id);
                }}
                className={`toy-card-soft text-left p-2.5 flex flex-col gap-2 transition-all bg-white ${
                  isSelected ? 'ring-3 ring-[#FF7A59] border-[#FF7A59]' : 'hover:-translate-y-0.5'
                }`}
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FFF6EC]">
                  <img
                    src={`${import.meta.env.BASE_URL}${cat.photo}`}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {isSelected && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#FF7A59] text-white text-[10px] font-black inline-flex items-center gap-0.5 whitespace-nowrap">
                      <Check className="w-3 h-3" /> 陪伴中
                    </span>
                  )}
                </div>
                <div className="px-0.5 space-y-0.5">
                  <div className="font-black text-sm text-[#2D2A32] truncate">
                    {cat.name} <span className="text-[11px] font-bold text-[#8A7E72]">· {cat.breedCn}</span>
                  </div>
                  <div className="text-[11px] font-bold text-[#7A7168] line-clamp-1">{cat.personality}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 数学探险宝物架 */}
      <section className="space-y-3">
        <h2 className="font-black text-base sm:text-lg text-[#2D2A32] flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#FFB703]" />
          <span>数学宝物陈列架 ({profile.unlockedTreasures.length}/{TREASURES.length})</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {TREASURES.map((tr) => {
            const owned = profile.unlockedTreasures.includes(tr.id);
            return (
              <div
                key={tr.id}
                className={`rounded-2xl border-2 p-3 text-center space-y-1 ${
                  owned ? 'bg-white border-[#EFE0C9]' : 'bg-[#F6F1E9] border-dashed border-[#DFD2C0] opacity-55'
                }`}
              >
                <div className="text-3xl">{owned ? tr.emoji : '🔒'}</div>
                <div className="font-black text-xs text-[#2D2A32] truncate">{tr.name}</div>
                <div className="text-[10px] font-bold text-[#8A7E72] truncate">{tr.unitLabel}</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

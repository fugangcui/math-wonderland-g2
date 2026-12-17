import React, { useState } from 'react';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { CAT_BUDDIES, getCatBuddyById, getPetCategoryMeta, PET_CATEGORIES, type PetCategory } from '../data/cats';
import { TREASURES } from '../data/treasures';
import type { ChildProfile } from '../types';
import { sound } from '../utils/sound';

interface CatCafeGalleryProps {
  profile: ChildProfile;
  onSelectCat: (catId: string) => void;
  onBack: () => void;
}

export const CatCafeGallery: React.FC<CatCafeGalleryProps> = ({ profile, onSelectCat, onBack }) => {
  const activePet = getCatBuddyById(profile.favoriteCatId);
  const activeCatMeta = getPetCategoryMeta(activePet.category);
  const [filter, setFilter] = useState<'all' | PetCategory>('all');

  const filteredPets = filter === 'all' ? CAT_BUDDIES : CAT_BUDDIES.filter((p) => p.category === filter);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 py-5 space-y-6">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>返回首页</span>
        </button>

        <span className="px-3 py-1 rounded-full bg-[#FFF3D1] border border-[#F5CC66] text-xs font-black text-[#8A5A00] whitespace-nowrap">
          ⭐ 智慧星 {profile.stars}
        </span>
      </div>

      {/* 当前伴学萌宠主卡 */}
      <section className={`toy-card p-4 sm:p-5 bg-gradient-to-br ${activeCatMeta.heroGradient} flex items-center gap-4`}>
        <img
          src={`${import.meta.env.BASE_URL}${activePet.photo}`}
          alt={activePet.name}
          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-3 ${activePet.accentBorder} shrink-0`}
        />
        <div className="min-w-0 space-y-1">
          <div className="font-black text-base sm:text-lg text-[#2D2A32]">
            {activePet.emoji} 萌宠伴学馆 · 当前陪伴：{activePet.breedCn}「{activePet.name}」
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#6E6358]">{activePet.cheerLine}</p>
        </div>
      </section>

      {/* 动物主题分类筛选 */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-black text-base sm:text-lg text-[#2D2A32]">
            🐾 自由切换萌宠主题（{CAT_BUDDIES.length} 位真实小动物 & 小雪人）
          </h2>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setFilter('all');
            }}
            className={`toy-btn px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap shrink-0 ${
              filter === 'all' ? 'toy-btn-coral' : 'toy-btn-cream'
            }`}
          >
            ✨ 全部 ({CAT_BUDDIES.length})
          </button>
          {PET_CATEGORIES.map((cat) => {
            const cnt = CAT_BUDDIES.filter((p) => p.category === cat.id).length;
            const isSel = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  sound.click();
                  setFilter(cat.id);
                }}
                className={`toy-btn px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                  isSel ? cat.activeChipClass : 'toy-btn-cream'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.shortLabel} ({cnt})</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredPets.map((pet) => {
            const isSelected = activePet.id === pet.id;
            return (
              <button
                key={pet.id}
                type="button"
                onClick={() => {
                  sound.correct();
                  onSelectCat(pet.id);
                }}
                className={`toy-card-soft text-left p-2.5 flex flex-col gap-2 transition-all bg-white ${
                  isSelected ? 'ring-3 ring-[#FF7A59] border-[#FF7A59]' : 'hover:-translate-y-0.5'
                }`}
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FFF6EC]">
                  <img
                    src={`${import.meta.env.BASE_URL}${pet.photo}`}
                    alt={pet.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {isSelected && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#FF7A59] text-white text-[10px] font-black inline-flex items-center gap-0.5 whitespace-nowrap">
                      <Check className="w-3 h-3 shrink-0" /> 陪伴中
                    </span>
                  )}
                </div>
                <div className="px-0.5 space-y-0.5">
                  <div className="font-black text-sm text-[#2D2A32] truncate">
                    {pet.emoji} {pet.name}{' '}
                    <span className="text-[11px] font-bold text-[#8A7E72]">· {pet.breedCn}</span>
                  </div>
                  <div className="text-[11px] font-bold text-[#7A7168] line-clamp-1">{pet.personality}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 数学探险宝物架 */}
      <section className="space-y-3">
        <h2 className="font-black text-base sm:text-lg text-[#2D2A32] flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#FFB703] shrink-0" />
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

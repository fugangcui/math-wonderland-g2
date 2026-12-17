import React, { useState } from 'react';
import {
  BarChart3,
  Check,
  Flame,
  Gamepad2,
  Minus,
  PawPrint,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Star,
  Wrench
} from 'lucide-react';
import { getCatBuddyById, getPetCategoryMeta, PET_CATEGORIES, type PetCategory } from '../data/cats';
import { getMathBookById } from '../data/mathBooks';
import type { ChildProfile, OlympiadTopicId, UnitId } from '../types';
import { sound } from '../utils/sound';
import { getTodayStr } from '../utils/storage';
import { CatBuddyCard } from './CatBuddyCard';

interface WorldMapProps {
  profile: ChildProfile;
  parentMode: boolean;
  onSwitchCat: () => void;
  onSelectPetCategory: (category: PetCategory) => void;
  onToggleSkipUnit: (unitId: UnitId) => void;
  onUpdateCounts: (dailyCount: number, stageCount: number) => void;
  onSelectUnit: (unitId: UnitId) => void;
  onSelectOlympiadHall: (topic: OlympiadTopicId) => void;
  onOpenDaily: () => void;
  onRetryMistakes: () => void;
  onOpenArena: () => void;
  onOpenToolbox: () => void;
  onOpenCatCafe: () => void;
  onOpenParentDashboard: () => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  profile,
  parentMode,
  onSwitchCat,
  onSelectPetCategory,
  onToggleSkipUnit,
  onUpdateCounts,
  onSelectUnit,
  onSelectOlympiadHall,
  onOpenDaily,
  onRetryMistakes,
  onOpenArena,
  onOpenToolbox,
  onOpenCatCafe,
  onOpenParentDashboard
}) => {
  const [showCountPanel, setShowCountPanel] = useState(false);

  const book = getMathBookById(profile.activeBookId);
  const pet = getCatBuddyById(profile.favoriteCatId);
  const petTheme = getPetCategoryMeta(pet.category);
  const dailyDone = profile.dailyCompletedDate === getTodayStr();
  const dailyCount = profile.dailyQuestionCount ?? 5;
  const stageCount = profile.stageQuestionCount ?? 5;
  const skippedSet = new Set(profile.skippedUnits ?? []);
  const skippedInBook = book.units.filter((u) => skippedSet.has(u.id)).length;
  const unresolvedMistakesCount = profile.mistakes.filter((m) => !m.resolved).length;

  const getUnitStars = (unitId: UnitId) => {
    const p = profile.stageProgress[`${unitId}:practice`]?.bestStars ?? 0;
    const c = profile.stageProgress[`${unitId}:challenge`]?.bestStars ?? 0;
    const l = profile.stageProgress[`${unitId}:learn`]?.bestStars ?? 0;
    return p + c + l;
  };

  const getOlympiadStars = (topic: OlympiadTopicId) => {
    const p = profile.stageProgress[`olympiad:${topic}:practice`]?.bestStars ?? 0;
    const c = profile.stageProgress[`olympiad:${topic}:challenge`]?.bestStars ?? 0;
    return p + c;
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 py-5 space-y-6">
      {/* 顶部萌宠伴学主卡（配色随所选小动物主题自然切换） */}
      <section className={`toy-card p-4 sm:p-6 bg-gradient-to-br ${petTheme.heroGradient} space-y-4 transition-colors`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CatBuddyCard
            catId={profile.favoriteCatId}
            size={84}
            mood={parentMode ? 'teacher' : 'happy'}
            onSwitchCat={onSwitchCat}
            message={
              parentMode
                ? `家长伴学已开启！当前为北师大版${book.label}（${book.units.length}个单元 + ${book.olympiadHalls.length}座奥数馆），每题都配讲题要点与提问话术。`
                : `${pet.cheerLine} 今天和${pet.name}一起闯北师大${book.label}吧！`
            }
          />

          {/* 2 个核心主按钮 */}
          <div className="grid grid-cols-2 gap-2.5 shrink-0 md:w-72">
            <button
              type="button"
              onClick={() => {
                sound.pop();
                if (dailyCount === 0) {
                  setShowCountPanel(true);
                } else {
                  onOpenDaily();
                }
              }}
              className={`toy-btn px-3.5 py-3 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                dailyCount === 0 ? 'toy-btn-cream' : dailyDone ? 'toy-btn-mint' : 'toy-btn-coral'
              }`}
            >
              <Flame className="w-4 h-4 shrink-0" />
              <span>
                {dailyCount === 0
                  ? '每日热身 0题'
                  : dailyDone
                    ? '今日已打卡 ✓'
                    : `每日热身(${dailyCount}题)`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.pop();
                onOpenArena();
              }}
              className="toy-btn toy-btn-sun px-3.5 py-3 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span>亲子PK乐园</span>
            </button>
          </div>
        </div>

        {/* 一键切换萌宠小动物主题（小猫 / 小狗 / 小松鼠 / 小鸭子 / 小雪人 / 更多） */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {PET_CATEGORIES.map((cat) => {
            const isActive = pet.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  sound.pop();
                  onSelectPetCategory(cat.id);
                }}
                className={`px-2.5 py-1 rounded-full border text-xs font-black inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? `${cat.activeChipClass} shadow-xs`
                    : 'bg-white/80 border-[#E8D8C3] text-[#5C4E42] hover:bg-white'
                }`}
                title={`切换为${cat.label}主题（再点可换下一只）`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* 精简快捷工具条 + 调题数开关 */}
        <div className="pt-3 border-t border-black/8 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenToolbox();
              }}
              className="px-3 py-1.5 rounded-xl bg-white/85 border border-[#EBD6B7] text-xs font-black text-[#236CA8] inline-flex items-center gap-1 whitespace-nowrap hover:bg-white"
            >
              <Wrench className="w-3.5 h-3.5 shrink-0" />
              <span>教具白板</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenCatCafe();
              }}
              className="px-3 py-1.5 rounded-xl bg-white/85 border border-[#EBD6B7] text-xs font-black text-[#C93B1B] inline-flex items-center gap-1 whitespace-nowrap hover:bg-white"
            >
              <PawPrint className="w-3.5 h-3.5 shrink-0" />
              <span>萌宠馆({profile.stars}⭐)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenParentDashboard();
              }}
              className="px-3 py-1.5 rounded-xl bg-white/85 border border-[#EBD6B7] text-xs font-black text-[#533899] inline-flex items-center gap-1 whitespace-nowrap hover:bg-white"
            >
              <BarChart3 className="w-3.5 h-3.5 shrink-0" />
              <span>学情与打印</span>
            </button>
            {unresolvedMistakesCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  sound.pop();
                  onRetryMistakes();
                }}
                className="px-3 py-1.5 rounded-xl bg-[#FFF0EC] border border-[#FFB899] text-xs font-black text-[#C93B1B] inline-flex items-center gap-1 whitespace-nowrap hover:bg-[#FFE4DA]"
              >
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>重练错题({unresolvedMistakesCount})</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              sound.click();
              setShowCountPanel((s) => !s);
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-black inline-flex items-center gap-1 whitespace-nowrap ${
              showCountPanel
                ? 'bg-[#FF7A59] border-[#FF7A59] text-white'
                : 'bg-white/85 border-[#EBD6B7] text-[#6E522B]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>调题数</span>
          </button>
        </div>

        {/* 可折叠独立题量调节区（支持每日热身设为 0） */}
        {showCountPanel && (
          <div className="rounded-2xl bg-white/95 border-2 border-[#EFE0C9] p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3 animate-pop">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-black text-[#2D2A32]">🔥 每日热身题数</div>
                <div className="text-[11px] font-bold text-[#8A7E72]">可设 0 题休息，自动跳过已掌握单元</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={dailyCount <= 0}
                  onClick={() => {
                    sound.click();
                    onUpdateCounts(dailyCount - 1, stageCount);
                  }}
                  className="w-8 h-8 rounded-xl bg-[#FFF0E8] text-[#C93B1B] font-black flex items-center justify-center disabled:opacity-35"
                  aria-label="减少每日热身题数"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-black text-sm text-[#C93B1B]">{dailyCount}</span>
                <button
                  type="button"
                  disabled={dailyCount >= 20}
                  onClick={() => {
                    sound.click();
                    onUpdateCounts(dailyCount + 1, stageCount);
                  }}
                  className="w-8 h-8 rounded-xl bg-[#FFF0E8] text-[#C93B1B] font-black flex items-center justify-center disabled:opacity-35"
                  aria-label="增加每日热身题数"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-black text-[#2D2A32]">🎯 同步单关题数</div>
                <div className="text-[11px] font-bold text-[#8A7E72]">每进入一个同步/奥数关卡出几题</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={stageCount <= 3}
                  onClick={() => {
                    sound.click();
                    onUpdateCounts(dailyCount, stageCount - 1);
                  }}
                  className="w-8 h-8 rounded-xl bg-[#E8FBF8] text-[#127A71] font-black flex items-center justify-center disabled:opacity-35"
                  aria-label="减少单关题数"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-black text-sm text-[#127A71]">{stageCount}</span>
                <button
                  type="button"
                  disabled={stageCount >= 12}
                  onClick={() => {
                    sound.click();
                    onUpdateCounts(dailyCount, stageCount + 1);
                  }}
                  className="w-8 h-8 rounded-xl bg-[#E8FBF8] text-[#127A71] font-black flex items-center justify-center disabled:opacity-35"
                  aria-label="增加单关题数"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 区块一：当前册同步单元地图 */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#2D2A32] flex items-center gap-2">
              <span>🗺️</span>
              <span>北师大{book.label} · {book.units.length} 大同步单元</span>
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#7A7168] mt-0.5">
              {book.tagline}
              {skippedInBook > 0 ? ` · 已标记 ${skippedInBook} 个单元“不用练”` : ''}
            </p>
          </div>
          <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-[#FFF3D1] text-[#8A5000] whitespace-nowrap">
            {book.edition}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {book.units.map((unit) => {
            const earned = getUnitStars(unit.id);
            const maxStars = 7;
            const isSkipped = skippedSet.has(unit.id);

            return (
              <div
                key={unit.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  sound.pop();
                  onSelectUnit(unit.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    sound.pop();
                    onSelectUnit(unit.id);
                  }
                }}
                className={`toy-card text-left p-4 sm:p-5 bg-gradient-to-br ${unit.bgClass} hover:-translate-y-0.5 transition-all group relative cursor-pointer ${
                  isSkipped ? 'opacity-65' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-12 h-12 rounded-2xl bg-white/90 border-2 border-white shadow-sm flex items-center justify-center text-2xl shrink-0">
                      {unit.emoji}
                    </span>
                    <div className="min-w-0">
                      <span className="inline-block text-[11px] font-black px-2 py-0.5 rounded-full bg-white/80 text-[#5C4E42] mb-0.5 whitespace-nowrap">
                        第 {unit.order} 单元
                      </span>
                      <h3 className="text-lg font-black text-[#2D2A32] leading-tight truncate">{unit.title}</h3>
                      <p className="text-xs font-extrabold text-[#5B5263] truncate">{unit.subtitle}</p>
                    </div>
                  </div>

                  {/* 标记已掌握不用练 */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      sound.click();
                      onToggleSkipUnit(unit.id);
                    }}
                    className={`px-2 py-1 rounded-lg text-[11px] font-black inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 border transition-colors ${
                      isSkipped
                        ? 'bg-[#127A55] border-[#127A55] text-white'
                        : 'bg-white/85 border-[#E2D5C3] text-[#6E6358] hover:bg-white'
                    }`}
                    title={isSkipped ? '取消跳过，重新排入每日热身' : '已掌握，不排入每日热身'}
                  >
                    <Check className="w-3 h-3 shrink-0" />
                    <span>{isSkipped ? '已跳过' : '不用练'}</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {unit.skills.slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-white/75 text-[#4A424F]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>

                {parentMode && (
                  <div className="mt-2.5 text-[11px] font-bold text-[#533899] bg-white/85 rounded-lg px-2.5 py-1">
                    📖 {unit.textbookNew}
                  </div>
                )}

                <div className="mt-3.5 pt-2.5 border-t border-black/8 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-xs font-black text-[#8A5A00] whitespace-nowrap">
                    <Star className="w-4 h-4 fill-[#FFB703] text-[#FFB703] shrink-0" />
                    <span>
                      {earned} / {maxStars} 星
                    </span>
                  </div>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-white text-[#2D2A32] shadow-sm group-hover:bg-[#FF7A59] group-hover:text-white transition-colors whitespace-nowrap">
                    {isSkipped ? '随时复习 ➜' : '进入闯关 ➜'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 区块二：本册配套四维提优奥数馆 */}
      <section className="toy-card p-4 sm:p-6 bg-gradient-to-br from-[#F6F0FF] via-[#EFE5FF] to-[#E6F4FF] border-[#D5C3FA] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7D62C9] text-white text-xs font-black mb-1.5 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{book.label} · 四维提优奥数馆</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#38236E]">
              🌟 奥数星辰塔 · {book.olympiadHalls.length} 座思维魔法馆
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#5E4D82] mt-0.5">
              紧扣{book.label}课本拔高，配 3 层思考锦囊，让孩子爱上动脑筋！
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.pop();
              onSelectUnit('olympiad');
            }}
            className="toy-btn toy-btn-violet px-4 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0"
          >
            奥数馆总览 ➜
          </button>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            book.olympiadHalls.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-3`}
        >
          {book.olympiadHalls.map((hall) => {
            const stars = getOlympiadStars(hall.id);
            return (
              <button
                key={hall.id}
                type="button"
                onClick={() => {
                  sound.pop();
                  onSelectOlympiadHall(hall.id);
                }}
                className="bg-white/92 hover:bg-white border-2 border-[#E2D6FA] hover:border-[#7D62C9] rounded-2xl p-4 text-left shadow-sm hover:-translate-y-0.5 transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{hall.emoji}</span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-black text-[#B86E00] bg-[#FFF4D6] px-2 py-0.5 rounded-full whitespace-nowrap">
                    ⭐ {stars}/6
                  </span>
                </div>
                <div className="font-black text-base text-[#2D2A32]">{hall.title}</div>
                <div className="text-xs font-bold text-[#7D62C9] mt-0.5">{hall.subtitle}</div>
                <div className="text-[11px] font-medium text-[#6B6475] mt-1.5 line-clamp-2">{hall.coreIdea}</div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

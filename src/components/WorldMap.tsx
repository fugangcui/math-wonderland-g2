import React from 'react';
import { Award, BarChart3, Flame, Gamepad2, Sparkles, Star, Wrench } from 'lucide-react';
import { CURRICULUM_UNITS, OLYMPIAD_HALLS } from '../data/curriculum';
import type { ChildProfile, OlympiadTopicId, UnitId } from '../types';
import { sound } from '../utils/sound';
import { getTodayStr } from '../utils/storage';
import { FoxMascot } from './FoxMascot';

interface WorldMapProps {
  profile: ChildProfile;
  parentMode: boolean;
  onSelectUnit: (unitId: UnitId) => void;
  onSelectOlympiadHall: (topic: OlympiadTopicId) => void;
  onOpenDaily: () => void;
  onOpenArena: () => void;
  onOpenToolbox: () => void;
  onOpenTreehouse: () => void;
  onOpenParentDashboard: () => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  profile,
  parentMode,
  onSelectUnit,
  onSelectOlympiadHall,
  onOpenDaily,
  onOpenArena,
  onOpenToolbox,
  onOpenTreehouse,
  onOpenParentDashboard
}) => {
  const standardUnits = CURRICULUM_UNITS.filter((u) => u.id !== 'olympiad');
  const dailyDone = profile.dailyCompletedDate === getTodayStr();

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

  const totalTreasures = profile.unlockedTreasures.length;

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6 space-y-8">
      {/* 顶部绘本冒险欢迎横幅 */}
      <section className="toy-card p-5 sm:p-6 bg-gradient-to-br from-[#FFFDF7] via-[#FFF6E5] to-[#FFEAD0] relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <FoxMascot
            mood={parentMode ? 'teacher' : 'happy'}
            size={92}
            message={
              parentMode
                ? `欢迎来到【家长伴学模式】！每个岛屿都标注了 2025 新版 & 经典版北师大二上教材对照、易错点与提问话术，点“互动教具箱”或“亲子双人乐园”随时开玩！`
                : `嗨，${profile.name}！今天想先去哪座数学魔法岛探险呀？动手拖尺子、玩华容道、拆巧克力点子，数学原来这么好玩！`
            }
          />

          {/* 4大核心快捷功能入口 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 shrink-0">
            <button
              onClick={() => {
                sound.pop();
                onOpenDaily();
              }}
              className={`toy-btn px-4 py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 ${
                dailyDone ? 'toy-btn-mint' : 'toy-btn-coral'
              }`}
            >
              <Flame className="w-5 h-5" />
              <span>{dailyDone ? '今日已打卡 ✓' : '每日3分钟热身'}</span>
            </button>

            <button
              onClick={() => {
                sound.pop();
                onOpenArena();
              }}
              className="toy-btn toy-btn-sun px-4 py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2"
            >
              <Gamepad2 className="w-5 h-5" />
              <span>亲子双人乐园</span>
            </button>

            <button
              onClick={() => {
                sound.pop();
                onOpenToolbox();
              }}
              className="toy-btn toy-btn-sky px-4 py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2"
            >
              <Wrench className="w-5 h-5" />
              <span>互动教具白板</span>
            </button>

            <button
              onClick={() => {
                sound.pop();
                onOpenTreehouse();
              }}
              className="toy-btn toy-btn-violet px-4 py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2"
            >
              <Award className="w-5 h-5" />
              <span>树屋宝库 ({totalTreasures})</span>
            </button>
          </div>
        </div>

        {/* 家长伴学快捷提示条 */}
        <div className="mt-4 pt-3.5 border-t border-[#EED9B8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#6E563B]">
            <span className="px-2.5 py-1 rounded-full bg-white/80">📚 100% 同步北师大二上新/旧教材</span>
            <span className="px-2.5 py-1 rounded-full bg-white/80">🧠 含 8 大思维提优奥数馆</span>
            <span className="px-2.5 py-1 rounded-full bg-white/80">🔊 每题支持温柔语音读题</span>
          </div>
          <button
            onClick={() => {
              sound.click();
              onOpenParentDashboard();
            }}
            className="text-xs sm:text-sm font-black text-[#533899] hover:underline flex items-center gap-1"
          >
            <BarChart3 className="w-4 h-4" />
            <span>家长伴学报告 · 错题本 · A4纸面挑战卡打印 ➜</span>
          </button>
        </div>
      </section>

      {/* 区块一：北师大二年级上册 9 大同步奇境岛 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-black text-[#2D2A32] flex items-center gap-2">
              <span>🗺️</span>
              <span>北师大二年级上册 · 9 大数学奇境岛</span>
            </h2>
            <p className="text-sm font-bold text-[#7A7168] mt-0.5">
              每座岛都配【动手玩中学实验室】+【核心题型趣味闯关】+【高阶思考挑战】，按学校进度随便选！
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {standardUnits.map((unit) => {
            const earned = getUnitStars(unit.id);
            const maxStars = 7; // 1 learn + 3 practice + 3 challenge
            return (
              <button
                key={unit.id}
                onClick={() => {
                  sound.pop();
                  onSelectUnit(unit.id);
                }}
                className={`toy-card text-left p-5 bg-gradient-to-br ${unit.bgClass} hover:-translate-y-1 transition-all group relative overflow-hidden`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-14 h-14 rounded-2xl bg-white/90 border-2 border-white shadow-sm flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                      {unit.emoji}
                    </span>
                    <div>
                      <span className="inline-block text-[11px] font-black px-2 py-0.5 rounded-full bg-white/80 text-[#5C4E42] mb-0.5">
                        第 {unit.order} 岛
                      </span>
                      <h3 className="text-xl font-black text-[#2D2A32] leading-tight">{unit.title}</h3>
                      <p className="text-xs font-extrabold text-[#5B5263]">{unit.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {unit.skills.slice(0, 3).map((sk) => (
                    <span key={sk} className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-white/75 text-[#4A424F]">
                      {sk}
                    </span>
                  ))}
                </div>

                {parentMode && (
                  <div className="mt-2.5 text-[11px] font-bold text-[#533899] bg-white/85 rounded-lg px-2.5 py-1">
                    📖 {unit.textbookNew}
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-black/8 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-black text-[#8A5A00]">
                    <Star className="w-4 h-4 fill-[#FFB703] text-[#FFB703]" />
                    <span>
                      {earned} / {maxStars} 智慧星
                    </span>
                  </div>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-white text-[#2D2A32] shadow-sm group-hover:bg-[#FF7A59] group-hover:text-white transition-colors">
                    进入探索 ➜
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 区块二：奥数星辰塔 · 8 大思维提优馆 */}
      <section className="toy-card p-5 sm:p-6 bg-gradient-to-br from-[#F6F0FF] via-[#EFE5FF] to-[#E6F4FF] border-[#D5C3FA] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7D62C9] text-white text-xs font-black mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>思维提优 · 奥数启蒙专区</span>
            </div>
            <h2 className="text-2xl font-black text-[#38236E]">🌟 奥数星辰塔 · 8 座思维魔法馆</h2>
            <p className="text-sm font-bold text-[#5E4D82] mt-0.5">
              紧扣二年级上册知识点拔高！用天平称重、咔嚓锯木头、公平搬积木、数阵图让孩子爱上深度思考！
            </p>
          </div>
          <button
            onClick={() => {
              sound.pop();
              onSelectUnit('olympiad');
            }}
            className="toy-btn toy-btn-violet px-4 py-2.5 rounded-xl font-black text-sm"
          >
            查看全部奥数馆指南 ➜
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {OLYMPIAD_HALLS.map((hall) => {
            const stars = getOlympiadStars(hall.id);
            return (
              <button
                key={hall.id}
                onClick={() => {
                  sound.pop();
                  onSelectOlympiadHall(hall.id);
                }}
                className="bg-white/92 hover:bg-white border-2 border-[#E2D6FA] hover:border-[#7D62C9] rounded-2xl p-4 text-left shadow-sm hover:-translate-y-1 transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{hall.emoji}</span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-black text-[#B86E00] bg-[#FFF4D6] px-2 py-0.5 rounded-full">
                    ⭐ {stars}/6
                  </span>
                </div>
                <div className="font-black text-base text-[#2D2A32]">{hall.title}</div>
                <div className="text-xs font-bold text-[#7D62C9] mt-0.5">{hall.subtitle}</div>
                <div className="text-[11px] font-medium text-[#6B6475] mt-2 line-clamp-2">{hall.coreIdea}</div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lightbulb, Play, Sparkles, Star, Trophy } from 'lucide-react';
import { getAnyOlympiadHallById, getAnyUnitById, getMathBookById } from '../data/mathBooks';
import type { ChildProfile, LabType, OlympiadTopicId, StageKind, UnitId, UnitMeta } from '../types';
import { sound } from '../utils/sound';
import { ArrayDotLab } from './interactives/ArrayDotLab';
import { BaseTenLab } from './interactives/BaseTenLab';
import { CampusMapLab } from './interactives/CampusMapLab';
import { CashRegisterLab } from './interactives/CashRegisterLab';
import { FairShareLab } from './interactives/FairShareLab';
import {
  BalanceScaleLab,
  EqualizeLab,
  IntervalLab,
  MultiplicationTableLab,
  NumberGridLab,
  VerticalPuzzleLab
} from './interactives/OlympiadLabs';
import { RulerLab } from './interactives/RulerLab';
import { SymmetryHuarongLab } from './interactives/SymmetryHuarongLab';
import {
  ClockTimeLab,
  EquationBalanceLab,
  FractionPieLab,
  PerimeterAreaLab,
  SmartConceptLab
} from './interactives/UpperGradeLabs';
import { ParentGuideCard } from './ParentGuideDrawer';

interface UnitViewProps {
  unitId: UnitId;
  olympiadTopic?: OlympiadTopicId;
  profile: ChildProfile;
  parentMode: boolean;
  onBack: () => void;
  onSelectOlympiadHall: (topic: OlympiadTopicId) => void;
  onStartQuiz: (unitId: UnitId, stage: StageKind, olympiadTopic?: OlympiadTopicId) => void;
  onCompleteLearnLab: (key: string) => void;
}

export const renderInteractiveLab = (labType: LabType, unit?: UnitMeta) => {
  switch (labType) {
    case 'base-ten':
      return <BaseTenLab />;
    case 'ruler':
      return <RulerLab />;
    case 'array-dot':
      return <ArrayDotLab mode="intro" itemEmoji="🍫" />;
    case 'times-2to5-dots':
      return <ArrayDotLab mode="times-2to5" itemEmoji="🛞" />;
    case 'campus-map':
      return <CampusMapLab />;
    case 'fair-share':
      return <FairShareLab />;
    case 'symmetry-huarong':
      return <SymmetryHuarongLab />;
    case 'times-6to9-split':
      return (
        <div className="space-y-6">
          <ArrayDotLab mode="split-6to9" itemEmoji="⭐" />
          <MultiplicationTableLab />
        </div>
      );
    case 'cash-register':
      return <CashRegisterLab />;
    case 'balance-scale':
      return <BalanceScaleLab />;
    case 'interval-saw':
      return <IntervalLab />;
    case 'equalize-blocks':
      return <EqualizeLab />;
    case 'vertical-puzzle':
      return <VerticalPuzzleLab />;
    case 'number-grid':
      return <NumberGridLab />;
    case 'mult-table':
      return <MultiplicationTableLab />;
    case 'clock-time':
      return <ClockTimeLab />;
    case 'fraction-pie':
      return <FractionPieLab />;
    case 'perimeter-area':
      return <PerimeterAreaLab />;
    case 'equation-balance':
      return <EquationBalanceLab />;
    case 'concept-lab':
      return <SmartConceptLab unit={unit ?? getAnyUnitById('2B-u1')} />;
  }
};

export const UnitView: React.FC<UnitViewProps> = ({
  unitId,
  olympiadTopic,
  profile,
  parentMode,
  onBack,
  onSelectOlympiadHall,
  onStartQuiz,
  onCompleteLearnLab
}) => {
  const activeBook = getMathBookById(profile.activeBookId);
  const unit = getAnyUnitById(unitId);
  const hall = unitId === 'olympiad' && olympiadTopic ? getAnyOlympiadHallById(olympiadTopic) : null;
  const [showLab, setShowLab] = useState(true);
  const [showGuide, setShowGuide] = useState(parentMode);
  const stageCount = profile.stageQuestionCount ?? 5;

  // Olympiad Tower overview for active book
  if (unitId === 'olympiad' && !hall) {
    return (
      <div className="max-w-5xl mx-auto px-3 sm:px-5 py-5 space-y-5">
        <button
          type="button"
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>返回首页</span>
        </button>

        <div className="toy-card p-5 bg-gradient-to-br from-[#F5EDFF] to-[#E6F2FF] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#38236E]">
                🌟 {activeBook.label} · 奥数星辰塔
              </h1>
              <p className="text-xs sm:text-sm font-bold text-[#5E4D82] mt-1">
                挑选任意一座思维魔法馆，先玩互动实验室懂原理，再挑战闯关拿智慧星！
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowGuide((g) => !g)}
              className="toy-btn toy-btn-violet px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>{showGuide ? '收起辅导原则' : '家长奥数辅导'}</span>
            </button>
          </div>
          {showGuide && <ParentGuideCard title={unit.title} guide={unit.parentGuide} inline />}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {activeBook.olympiadHalls.map((h) => {
            const pStars = profile.stageProgress[`olympiad:${h.id}:practice`]?.bestStars ?? 0;
            const cStars = profile.stageProgress[`olympiad:${h.id}:challenge`]?.bestStars ?? 0;
            return (
              <div
                key={h.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  sound.pop();
                  onSelectOlympiadHall(h.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    sound.pop();
                    onSelectOlympiadHall(h.id);
                  }
                }}
                className="toy-card p-4 sm:p-5 cursor-pointer hover:-translate-y-0.5 transition-all flex items-start gap-3.5"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F3EEFF] flex items-center justify-center text-3xl shrink-0">
                  {h.emoji}
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-black text-[#2D2A32] truncate">{h.title}</h3>
                    <span className="text-xs font-black bg-[#FFF4D6] text-[#B86E00] px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0">
                      ⭐ {pStars + cStars}/6
                    </span>
                  </div>
                  <div className="text-xs font-black text-[#7D62C9]">
                    {h.subtitle} · {h.linkedUnit}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#635D6B]">{h.coreIdea}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const stagePrefix = hall ? `olympiad:${hall.id}` : unit.id;
  const learnDone = Boolean(profile.stageProgress[`${stagePrefix}:learn`]?.completed);
  const practiceProg = profile.stageProgress[`${stagePrefix}:practice`];
  const challengeProg = profile.stageProgress[`${stagePrefix}:challenge`];

  const activeTitle = hall ? `${hall.emoji} ${hall.title}` : `${unit.emoji} ${unit.title}`;
  const activeSubtitle = hall ? `${hall.subtitle}（${hall.linkedUnit}）` : `${unit.subtitle}`;
  const activeLabType = hall ? hall.labType : unit.labType;
  const activeGuide = hall ? hall.parentGuide : unit.parentGuide;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 py-5 space-y-5">
      {/* 顶部返回与家长辅导卡开关 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>{hall ? '返回奥数塔' : '返回首页'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.click();
            setShowGuide((g) => !g);
          }}
          className={`toy-btn px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap ${
            showGuide ? 'toy-btn-violet' : 'toy-btn-cream'
          }`}
        >
          <Lightbulb className="w-4 h-4 shrink-0" />
          <span>{showGuide ? '收起辅导卡' : '家长辅导卡'}</span>
        </button>
      </div>

      {/* 主题卡 */}
      <section className={`toy-card p-4 sm:p-6 bg-gradient-to-br ${unit.bgClass} space-y-3`}>
        <div>
          <h1 className="text-xl sm:text-3xl font-black text-[#2D2A32]">{activeTitle}</h1>
          <p className="text-sm sm:text-base font-extrabold text-[#574D61] mt-1">{activeSubtitle}</p>
          {!hall && (
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs font-bold text-[#6E563B]">
              <span className="px-2.5 py-1 rounded-full bg-white/80">📘 {unit.textbookNew}</span>
            </div>
          )}
        </div>

        {!hall && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {unit.lessons.map((l) => (
              <span key={l} className="text-xs font-bold px-2.5 py-1 rounded-xl bg-white/75 text-[#3F3A47]">
                • {l}
              </span>
            ))}
          </div>
        )}
      </section>

      {showGuide && <ParentGuideCard title={hall ? hall.title : unit.title} guide={activeGuide} inline />}

      {/* 三阶学习路径 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div
          className={`toy-card p-4 sm:p-5 flex flex-col justify-between space-y-3 ${
            showLab ? 'ring-3 ring-[#FFB703]/45 border-[#FFB703]' : ''
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3D1] text-[#8A5000] text-xs font-black whitespace-nowrap">
                第 1 步 · 玩中学
              </span>
              {learnDone && (
                <span className="text-xs font-black text-[#127A71] flex items-center gap-1 whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4 shrink-0" /> 已探索 ⭐
                </span>
              )}
            </div>
            <h3 className="text-base sm:text-lg font-black text-[#2D2A32]">
              {hall ? `${hall.title}互动台` : unit.labTitle}
            </h3>
            <p className="text-xs font-bold text-[#6B6475] mt-1">{hall ? hall.coreIdea : unit.labDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.click();
              setShowLab((s) => !s);
            }}
            className="toy-btn toy-btn-sun w-full py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap"
          >
            {showLab ? '👇 正在下方探索中' : '🔬 打开互动实验室'}
          </button>
        </div>

        <div className="toy-card p-4 sm:p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFE8DC] text-[#C93B1B] text-xs font-black whitespace-nowrap">
                第 2 步 · 趣味闯关
              </span>
              <div className="flex gap-0.5 shrink-0">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      (practiceProg?.bestStars ?? 0) >= s ? 'fill-[#FFB703] text-[#FFB703]' : 'text-[#DDD4C8]'
                    }`}
                  />
                ))}
              </div>
            </div>
            <h3 className="text-base sm:text-lg font-black text-[#2D2A32]">核心题型闯关（{stageCount}题）</h3>
            <p className="text-xs font-bold text-[#6B6475] mt-1">
              覆盖本课核心题型，配 3 层思考锦囊，每次进入自动换新题！
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.pop();
              onStartQuiz(unitId, 'practice', hall?.id);
            }}
            className="toy-btn toy-btn-coral w-full py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current shrink-0" />
            <span>{practiceProg?.completed ? '再玩一局' : '开始趣味闯关'}</span>
          </button>
        </div>

        <div className="toy-card p-4 sm:p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#533899] text-xs font-black whitespace-nowrap">
                第 3 步 · 思维提优
              </span>
              <div className="flex gap-0.5 shrink-0">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      (challengeProg?.bestStars ?? 0) >= s ? 'fill-[#FFB703] text-[#FFB703]' : 'text-[#DDD4C8]'
                    }`}
                  />
                ))}
              </div>
            </div>
            <h3 className="text-base sm:text-lg font-black text-[#2D2A32]">易错与拔高挑战（{stageCount}题）</h3>
            <p className="text-xs font-bold text-[#6B6475] mt-1">
              专克易错陷阱与逆向思考变式题，通关点亮稀有数学宝物！
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.pop();
              onStartQuiz(unitId, 'challenge', hall?.id);
            }}
            className="toy-btn toy-btn-violet w-full py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <Trophy className="w-4 h-4 shrink-0" />
            <span>{challengeProg?.completed ? '再次挑战高手题' : '挑战思维提优'}</span>
          </button>
        </div>
      </section>

      {/* 互动实验室 */}
      {showLab && (
        <section className="space-y-3 animate-pop">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-black text-[#2D2A32] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FFB703] shrink-0" />
              <span>动手玩中学：{hall ? `${hall.title}互动实验室` : unit.labTitle}</span>
            </h2>
            {!learnDone && (
              <button
                type="button"
                onClick={() => {
                  sound.fanfare();
                  onCompleteLearnLab(`${stagePrefix}:learn`);
                }}
                className="toy-btn toy-btn-mint px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap"
              >
                🎉 玩懂啦！领 1 颗星 ⭐
              </button>
            )}
          </div>
          <div className="toy-card p-4 sm:p-5 bg-white">
            {renderInteractiveLab(activeLabType, unit)}
          </div>
        </section>
      )}
    </div>
  );
};

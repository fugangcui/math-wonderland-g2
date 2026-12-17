import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lightbulb, Play, Sparkles, Star, Trophy } from 'lucide-react';
import { getOlympiadHallById, getUnitById, OLYMPIAD_HALLS } from '../data/curriculum';
import type { ChildProfile, LabType, OlympiadTopicId, StageKind, UnitId } from '../types';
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

export const renderInteractiveLab = (labType: LabType) => {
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
  const unit = getUnitById(unitId);
  const hall = unitId === 'olympiad' && olympiadTopic ? getOlympiadHallById(olympiadTopic) : null;
  const [showLab, setShowLab] = useState(true);
  const [showGuide, setShowGuide] = useState(parentMode);

  // If entering Olympiad Tower overview without specific hall
  if (unitId === 'olympiad' && !hall) {
    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6 space-y-6">
        <button
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> 返回奇境地图
        </button>

        <div className="toy-card p-6 bg-gradient-to-br from-[#F5EDFF] to-[#E6F2FF] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-black text-[#38236E]">🌟 奥数星辰塔 · 思维提优总览</h1>
              <p className="text-sm font-bold text-[#5E4D82] mt-1">
                挑选任意一座思维魔法馆，先玩互动实验室懂原理，再挑战闯关拿智慧星与奥数宝物！
              </p>
            </div>
            <button
              onClick={() => setShowGuide((g) => !g)}
              className="toy-btn toy-btn-violet px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5"
            >
              <Lightbulb className="w-4 h-4" />
              <span>{showGuide ? '收起家长奥数辅导原则' : '👨‍👩‍👧 家长如何带娃做思维提优'}</span>
            </button>
          </div>
          {showGuide && <ParentGuideCard title={unit.title} guide={unit.parentGuide} inline />}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {OLYMPIAD_HALLS.map((h) => {
            const pStars = profile.stageProgress[`olympiad:${h.id}:practice`]?.bestStars ?? 0;
            const cStars = profile.stageProgress[`olympiad:${h.id}:challenge`]?.bestStars ?? 0;
            return (
              <div
                key={h.id}
                onClick={() => {
                  sound.pop();
                  onSelectOlympiadHall(h.id);
                }}
                className="toy-card p-5 cursor-pointer hover:-translate-y-1 transition-all flex items-start gap-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#F3EEFF] flex items-center justify-center text-4xl shrink-0">
                  {h.emoji}
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black text-[#2D2A32]">{h.title}</h3>
                    <span className="text-xs font-black bg-[#FFF4D6] text-[#B86E00] px-2.5 py-0.5 rounded-full">
                      ⭐ {pStars + cStars} / 6
                    </span>
                  </div>
                  <div className="text-xs font-black text-[#7D62C9]">
                    {h.subtitle} · {h.linkedUnit}
                  </div>
                  <p className="text-sm font-bold text-[#635D6B]">{h.coreIdea}</p>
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
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6 space-y-6">
      {/* 顶部返回与标题卡 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> {hall ? '返回奥数星辰塔' : '返回奇境地图'}
        </button>

        <button
          onClick={() => {
            sound.click();
            setShowGuide((g) => !g);
          }}
          className={`toy-btn px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5 ${
            showGuide ? 'toy-btn-violet' : 'toy-btn-cream'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
          <span>{showGuide ? '收起本课家长辅导卡' : '👨‍👩‍👧 打开本课家长辅导卡'}</span>
        </button>
      </div>

      {/* 岛屿主题卡 */}
      <section className={`toy-card p-5 sm:p-6 bg-gradient-to-br ${unit.bgClass} space-y-3`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#2D2A32]">{activeTitle}</h1>
            <p className="text-sm sm:text-base font-extrabold text-[#574D61] mt-1">{activeSubtitle}</p>
            {!hall && (
              <div className="mt-2 flex flex-wrap gap-2 text-xs font-bold text-[#6E563B]">
                <span className="px-2.5 py-1 rounded-full bg-white/80">📘 {unit.textbookNew}</span>
                <span className="px-2.5 py-1 rounded-full bg-white/80">📙 {unit.textbookClassic}</span>
              </div>
            )}
          </div>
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

      {/* 可折叠家长伴学卡 */}
      {showGuide && <ParentGuideCard title={hall ? hall.title : unit.title} guide={activeGuide} inline />}

      {/* 三阶学习路径按钮卡：玩中学 / 趣味闯关 / 思考挑战 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 阶段 1：玩中学 */}
        <div
          className={`toy-card p-5 flex flex-col justify-between space-y-3 ${
            showLab ? 'ring-4 ring-[#FFB703]/40 border-[#FFB703]' : ''
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3D1] text-[#8A5000] text-xs font-black">
                第 1 步 · 玩中学
              </span>
              {learnDone && (
                <span className="text-xs font-black text-[#127A71] flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> 已探索 ⭐
                </span>
              )}
            </div>
            <h3 className="text-lg font-black text-[#2D2A32]">{hall ? `${hall.title}互动台` : unit.labTitle}</h3>
            <p className="text-xs font-bold text-[#6B6475] mt-1">
              {hall ? hall.coreIdea : unit.labDesc}
            </p>
          </div>
          <button
            onClick={() => {
              sound.click();
              setShowLab((s) => !s);
            }}
            className="toy-btn toy-btn-sun w-full py-2.5 rounded-xl font-black text-sm"
          >
            {showLab ? '👇 正在下方实验室探索中' : '🔬 打开互动实验室'}
          </button>
        </div>

        {/* 阶段 2：趣味闯关 */}
        <div className="toy-card p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFE8DC] text-[#C93B1B] text-xs font-black">
                第 2 步 · 趣味闯关
              </span>
              <div className="flex gap-0.5">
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
            <h3 className="text-lg font-black text-[#2D2A32]">核心题型大闯关</h3>
            <p className="text-xs font-bold text-[#6B6475] mt-1">
              结合动手操作题与趣味情境题，配 3 层温柔思考锦囊与语音读题，每次进入都会换新题！
            </p>
          </div>
          <button
            onClick={() => {
              sound.pop();
              onStartQuiz(unitId, 'practice', hall?.id);
            }}
            className="toy-btn toy-btn-coral w-full py-2.5 rounded-xl font-black text-sm inline-flex items-center justify-center gap-1.5"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{practiceProg?.completed ? '再玩一局（换新题）' : '开始趣味闯关！'}</span>
          </button>
        </div>

        {/* 阶段 3：思考挑战 */}
        <div className="toy-card p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#533899] text-xs font-black">
                第 3 步 · 思维提优
              </span>
              <div className="flex gap-0.5">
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
            <h3 className="text-lg font-black text-[#2D2A32]">高阶思考与易错挑战</h3>
            <p className="text-xs font-bold text-[#6B6475] mt-1">
              专克易错陷阱、逆向思维与奥数萌芽变式题！通关还能点亮本岛稀有数学宝物！
            </p>
          </div>
          <button
            onClick={() => {
              sound.pop();
              onStartQuiz(unitId, 'challenge', hall?.id);
            }}
            className="toy-btn toy-btn-violet w-full py-2.5 rounded-xl font-black text-sm inline-flex items-center justify-center gap-1.5"
          >
            <Trophy className="w-4 h-4" />
            <span>{challengeProg?.completed ? '再次挑战高手题' : '挑战思维提优！'}</span>
          </button>
        </div>
      </section>

      {/* 嵌入式互动玩中学实验室 */}
      {showLab && (
        <section className="space-y-3 animate-pop">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-black text-[#2D2A32] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FFB703]" />
              <span>动手玩中学：{hall ? `${hall.title}互动实验室` : unit.labTitle}</span>
            </h2>
            {!learnDone && (
              <button
                onClick={() => {
                  sound.fanfare();
                  onCompleteLearnLab(`${stagePrefix}:learn`);
                }}
                className="toy-btn toy-btn-mint px-4 py-2 rounded-xl font-black text-sm"
              >
                🎉 我玩懂原理啦！领取 1 颗探索星 ⭐
              </button>
            )}
          </div>
          {renderInteractiveLab(activeLabType)}
        </section>
      )}
    </div>
  );
};

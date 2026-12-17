import React, { useEffect, useState } from 'react';
import { getOlympiadHallById, getUnitById } from './data/curriculum';
import { generateDailyQuestions, generateStageQuestions } from './data/generators';
import type { MathQuestion, OlympiadTopicId, StageKind, UnitId } from './types';
import { sound } from './utils/sound';
import {
  createDefaultProfile,
  getTodayStr,
  loadAppState,
  recordMistake,
  saveAppState,
  type PersistedState
} from './utils/storage';
import { InstallGuideModal } from './components/InstallGuideModal';
import { MobileBottomNav, type MobileTabKey } from './components/MobileBottomNav';
import { ParentChildArena } from './components/ParentChildArena';
import { ParentDashboard } from './components/ParentDashboard';
import { QuizRunner } from './components/QuizRunner';
import { ToolboxHub } from './components/ToolboxHub';
import { TopNav } from './components/TopNav';
import { TreehouseGallery } from './components/TreehouseGallery';
import { UnitView } from './components/UnitView';
import { WorldMap } from './components/WorldMap';

type RouteView =
  | { name: 'home' }
  | { name: 'unit'; unitId: UnitId; olympiadTopic?: OlympiadTopicId }
  | {
      name: 'quiz';
      title: string;
      unitId: UnitId;
      olympiadTopic?: OlympiadTopicId;
      stage: StageKind;
      questions: MathQuestion[];
      isDaily?: boolean;
      quizKey: number;
    }
  | { name: 'arena' }
  | { name: 'toolbox' }
  | { name: 'treehouse' }
  | { name: 'dashboard' };

export const App: React.FC = () => {
  const [appState, setAppState] = useState<PersistedState>(() => loadAppState());
  const [view, setView] = useState<RouteView>({ name: 'home' });
  const [eyeCareAlert, setEyeCareAlert] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);

  const activeProfile =
    appState.profiles.find((p) => p.id === appState.activeProfileId) ?? appState.profiles[0];

  // Sync sound engine & localStorage
  useEffect(() => {
    sound.enabled = appState.settings.soundEnabled;
    saveAppState(appState);
  }, [appState]);

  // Gentle eye-care reminder timer
  useEffect(() => {
    const mins = appState.settings.eyeCareMinutes;
    if (!mins || mins <= 0) return;
    const id = window.setInterval(() => {
      setEyeCareAlert(true);
    }, mins * 60 * 1000);
    return () => window.clearInterval(id);
  }, [appState.settings.eyeCareMinutes]);

  const updateActiveProfile = (updater: (p: typeof activeProfile) => typeof activeProfile) => {
    setAppState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === prev.activeProfileId ? updater(p) : p))
    }));
  };

  const startStageQuiz = (unitId: UnitId, stage: StageKind, olympiadTopic?: OlympiadTopicId) => {
    const qs = generateStageQuestions(unitId, stage, olympiadTopic);
    const unitMeta = getUnitById(unitId);
    const hallMeta = olympiadTopic ? getOlympiadHallById(olympiadTopic) : null;
    const stageName = stage === 'practice' ? '趣味闯关' : '思维提优挑战';
    const title = hallMeta ? `${hallMeta.title} · ${stageName}` : `${unitMeta.title} · ${stageName}`;
    setView({
      name: 'quiz',
      title,
      unitId,
      olympiadTopic,
      stage,
      questions: qs,
      quizKey: Date.now()
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startDailyChallenge = () => {
    const qs = generateDailyQuestions();
    setView({
      name: 'quiz',
      title: '每日 3 分钟思维热身挑战',
      unitId: 'olympiad',
      stage: 'practice',
      questions: qs,
      isDaily: true,
      quizKey: Date.now()
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordAnswer = (
    q: MathQuestion,
    isCorrectFirstTry: boolean,
    usedHints: number,
    wrongAnswer?: string
  ) => {
    updateActiveProfile((p) => {
      const prevStat = p.unitStats[q.unitId] ?? { correct: 0, total: 0, independent: 0 };
      let next = {
        ...p,
        unitStats: {
          ...p.unitStats,
          [q.unitId]: {
            correct: prevStat.correct + (isCorrectFirstTry ? 1 : 0),
            total: prevStat.total + 1,
            independent: prevStat.independent + (isCorrectFirstTry && usedHints === 0 ? 1 : 0)
          }
        }
      };
      if (!isCorrectFirstTry && wrongAnswer) {
        next = recordMistake(next, {
          unitId: q.unitId,
          olympiadTopic: q.olympiadTopic,
          tag: q.tag,
          prompt: q.prompt,
          wrongAnswer,
          correctAnswer: q.answer,
          explanation: q.explanation,
          parentNote: q.parentNote
        });
      }
      return next;
    });
  };

  const handleQuizFinish = (earnedStars: number, newTreasureId?: string) => {
    if (view.name !== 'quiz') return;
    const stageKey = view.isDaily
      ? `daily:${getTodayStr()}`
      : view.olympiadTopic
        ? `olympiad:${view.olympiadTopic}:${view.stage}`
        : `${view.unitId}:${view.stage}`;

    updateActiveProfile((p) => {
      const prevProg = p.stageProgress[stageKey];
      const nextBest = Math.max(prevProg?.bestStars ?? 0, earnedStars);
      const unlocked =
        newTreasureId && !p.unlockedTreasures.includes(newTreasureId)
          ? [...p.unlockedTreasures, newTreasureId]
          : p.unlockedTreasures;

      return {
        ...p,
        stars: p.stars + earnedStars,
        lastActiveDate: getTodayStr(),
        dailyCompletedDate: view.isDaily ? getTodayStr() : p.dailyCompletedDate,
        unlockedTreasures: unlocked,
        stageProgress: {
          ...p.stageProgress,
          [stageKey]: {
            completed: true,
            bestStars: nextBest,
            attempts: (prevProg?.attempts ?? 0) + 1,
            lastPlayed: Date.now()
          }
        }
      };
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopNav
        profile={activeProfile}
        settings={appState.settings}
        showBackHome={view.name !== 'home'}
        eyeCareAlert={eyeCareAlert}
        onDismissEyeCare={() => setEyeCareAlert(false)}
        onGoHome={() => {
          setView({ name: 'home' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onToggleSound={() =>
          setAppState((prev) => ({
            ...prev,
            settings: { ...prev.settings, soundEnabled: !prev.settings.soundEnabled }
          }))
        }
        onToggleAutoSpeak={() =>
          setAppState((prev) => ({
            ...prev,
            settings: { ...prev.settings, autoSpeak: !prev.settings.autoSpeak }
          }))
        }
        onToggleParentMode={() =>
          setAppState((prev) => ({
            ...prev,
            settings: { ...prev.settings, parentMode: !prev.settings.parentMode }
          }))
        }
        onOpenParentDashboard={() => {
          setView({ name: 'dashboard' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenInstallGuide={() => setShowInstallModal(true)}
      />

      <main className={`flex-1 ${view.name === 'quiz' ? 'pb-10' : 'pb-24 md:pb-12'}`}>
        {view.name === 'home' && (
          <WorldMap
            profile={activeProfile}
            parentMode={appState.settings.parentMode}
            onSelectUnit={(unitId) => {
              setView({ name: 'unit', unitId });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectOlympiadHall={(topic) => {
              setView({ name: 'unit', unitId: 'olympiad', olympiadTopic: topic });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenDaily={startDailyChallenge}
            onOpenArena={() => {
              setView({ name: 'arena' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenToolbox={() => {
              setView({ name: 'toolbox' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenTreehouse={() => {
              setView({ name: 'treehouse' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenParentDashboard={() => {
              setView({ name: 'dashboard' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view.name === 'unit' && (
          <UnitView
            unitId={view.unitId}
            olympiadTopic={view.olympiadTopic}
            profile={activeProfile}
            parentMode={appState.settings.parentMode}
            onBack={() => {
              if (view.unitId === 'olympiad' && view.olympiadTopic) {
                setView({ name: 'unit', unitId: 'olympiad' });
              } else {
                setView({ name: 'home' });
              }
            }}
            onSelectOlympiadHall={(topic) => {
              setView({ name: 'unit', unitId: 'olympiad', olympiadTopic: topic });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartQuiz={startStageQuiz}
            onCompleteLearnLab={(key) => {
              updateActiveProfile((p) => {
                if (p.stageProgress[key]?.completed) return p;
                return {
                  ...p,
                  stars: p.stars + 1,
                  stageProgress: {
                    ...p.stageProgress,
                    [key]: { completed: true, bestStars: 1, attempts: 1, lastPlayed: Date.now() }
                  }
                };
              });
            }}
          />
        )}

        {view.name === 'quiz' && (
          <QuizRunner
            key={view.quizKey}
            title={view.title}
            unitId={view.unitId}
            olympiadTopic={view.olympiadTopic}
            stage={view.stage}
            questions={view.questions}
            autoSpeak={appState.settings.autoSpeak}
            parentMode={appState.settings.parentMode}
            unlockedTreasures={activeProfile.unlockedTreasures}
            onRecordAnswer={handleRecordAnswer}
            onFinish={handleQuizFinish}
            onExit={() => {
              if (view.isDaily) {
                setView({ name: 'home' });
              } else {
                setView({ name: 'unit', unitId: view.unitId, olympiadTopic: view.olympiadTopic });
              }
            }}
            onPlayAgain={() => {
              if (view.isDaily) startDailyChallenge();
              else startStageQuiz(view.unitId, view.stage, view.olympiadTopic);
            }}
          />
        )}

        {view.name === 'arena' && (
          <ParentChildArena
            childName={activeProfile.name}
            onBack={() => setView({ name: 'home' })}
            onAwardStar={(s) => updateActiveProfile((p) => ({ ...p, stars: p.stars + s }))}
          />
        )}

        {view.name === 'toolbox' && <ToolboxHub onBack={() => setView({ name: 'home' })} />}

        {view.name === 'treehouse' && (
          <TreehouseGallery profile={activeProfile} onBack={() => setView({ name: 'home' })} />
        )}

        {view.name === 'dashboard' && (
          <ParentDashboard
            profiles={appState.profiles}
            activeProfile={activeProfile}
            settings={appState.settings}
            onBack={() => setView({ name: 'home' })}
            onSwitchProfile={(id) => setAppState((prev) => ({ ...prev, activeProfileId: id }))}
            onAddProfile={(name, avatar) => {
              const created = createDefaultProfile(name, avatar);
              setAppState((prev) => ({
                ...prev,
                profiles: [...prev.profiles, created],
                activeProfileId: created.id
              }));
            }}
            onUpdateEyeCare={(mins) =>
              setAppState((prev) => ({
                ...prev,
                settings: { ...prev.settings, eyeCareMinutes: mins }
              }))
            }
            onResolveMistake={(id) =>
              updateActiveProfile((p) => ({
                ...p,
                mistakes: p.mistakes.map((m) => (m.id === id ? { ...m, resolved: true } : m))
              }))
            }
            onClearMistakes={() => updateActiveProfile((p) => ({ ...p, mistakes: [] }))}
          />
        )}
      </main>

      <footer className="no-print hidden md:block text-center py-4 text-xs font-bold text-[#9C9184] border-t border-[#F1E5D4] bg-[#FFFBF2]/70">
        🦊 数游奇境 · 北师大版小学数学二年级上册互动绘本与思维提优 · 寓教于乐，让每个孩子爱上思考
      </footer>

      {/* 手机端专属底部导航栏（答题闯关时自动隐藏防误触） */}
      {view.name !== 'quiz' && (
        <MobileBottomNav
          active={
            view.name === 'arena' ||
            view.name === 'toolbox' ||
            view.name === 'treehouse' ||
            view.name === 'dashboard'
              ? view.name
              : 'home'
          }
          onNavigate={(tab: MobileTabKey) => {
            if (tab === 'home') setView({ name: 'home' });
            else if (tab === 'arena') setView({ name: 'arena' });
            else if (tab === 'toolbox') setView({ name: 'toolbox' });
            else if (tab === 'treehouse') setView({ name: 'treehouse' });
            else setView({ name: 'dashboard' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* iPhone / iPad 添加到桌面安装指南弹窗 */}
      {showInstallModal && <InstallGuideModal onClose={() => setShowInstallModal(false)} />}
    </div>
  );
};

export default App;

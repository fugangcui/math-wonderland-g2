import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { getNextCatBuddy, pickBuddyForCategory } from './data/cats';
import { getAnyOlympiadHallById, getAnyUnitById, getMathBookById } from './data/mathBooks';
import type { MathBookId, MathQuestion, OlympiadTopicId, StageKind, UnitId } from './types';
import {
  extractSyncCodeFromHash,
  isPristineDefaultState,
  loadSyncConfig,
  mergePersistedStates,
  normalizeSyncCodeInput,
  pullCloudState,
  pushWithSmartMerge,
  saveSyncConfig,
  type CloudSyncConfig,
  type CloudSyncStatus
} from './utils/cloudSync';
import { sound } from './utils/sound';
import {
  clampDailyCount,
  clampStageCount,
  createDefaultProfile,
  getTodayStr,
  loadAppState,
  recordMistake,
  saveAppState,
  toggleUnitSkipped,
  type PersistedState
} from './utils/storage';
import { MobileBottomNav, type MobileTabKey } from './components/MobileBottomNav';
import { TopNav } from './components/TopNav';
import { WorldMap } from './components/WorldMap';

// Lazy-loaded routes & modals so the initial home bundle stays super lean on 4G/WeChat
const UnitView = lazy(() => import('./components/UnitView').then((m) => ({ default: m.UnitView })));
const QuizRunner = lazy(() => import('./components/QuizRunner').then((m) => ({ default: m.QuizRunner })));
const ParentChildArena = lazy(() =>
  import('./components/ParentChildArena').then((m) => ({ default: m.ParentChildArena }))
);
const ToolboxHub = lazy(() => import('./components/ToolboxHub').then((m) => ({ default: m.ToolboxHub })));
const CatCafeGallery = lazy(() =>
  import('./components/CatCafeGallery').then((m) => ({ default: m.CatCafeGallery }))
);
const ParentDashboard = lazy(() =>
  import('./components/ParentDashboard').then((m) => ({ default: m.ParentDashboard }))
);
const CloudSyncModal = lazy(() =>
  import('./components/CloudSyncModal').then((m) => ({ default: m.CloudSyncModal }))
);
const ProfileBookModal = lazy(() =>
  import('./components/ProfileBookModal').then((m) => ({ default: m.ProfileBookModal }))
);
const InstallGuideModal = lazy(() =>
  import('./components/InstallGuideModal').then((m) => ({ default: m.InstallGuideModal }))
);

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
      isMistakeRetry?: boolean;
      quizKey: number;
    }
  | { name: 'arena' }
  | { name: 'toolbox' }
  | { name: 'catcafe' }
  | { name: 'dashboard' };

const LoadingFallback: React.FC = () => (
  <div className="max-w-3xl mx-auto px-4 py-16 text-center text-sm font-black text-[#8A7E72]">
    🐾 萌宠正在准备页面…
  </div>
);

export const App: React.FC = () => {
  const [appState, setAppState] = useState<PersistedState>(() => loadAppState());
  const [view, setView] = useState<RouteView>({ name: 'home' });
  const [eyeCareAlert, setEyeCareAlert] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showCloudSync, setShowCloudSync] = useState(false);
  const [switcherTab, setSwitcherTab] = useState<null | 'textbook' | 'profiles'>(null);

  // Cloudflare D1 local-first cloud sync state
  const [syncConfig, setSyncConfig] = useState<CloudSyncConfig | null>(() => loadSyncConfig());
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>(() =>
    loadSyncConfig() ? 'synced' : 'disconnected'
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncBanner, setSyncBanner] = useState<string | null>(null);
  const stateRef = useRef<PersistedState>(appState);
  const syncConfigRef = useRef<CloudSyncConfig | null>(syncConfig);
  const skipNextPushRef = useRef<boolean>(true);
  const pushTimerRef = useRef<number | null>(null);

  useEffect(() => {
    stateRef.current = appState;
  }, [appState]);

  useEffect(() => {
    syncConfigRef.current = syncConfig;
    saveSyncConfig(syncConfig);
  }, [syncConfig]);

  const activeProfile =
    appState.profiles.find((p) => p.id === appState.activeProfileId) ?? appState.profiles[0];
  const activeBook = getMathBookById(activeProfile.activeBookId);

  const runCloudPullAndMerge = useCallback(async (cfg: CloudSyncConfig) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus('offline');
      return;
    }
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const pulled = await pullCloudState(cfg.syncCode);
      if (pulled.exists && pulled.state) {
        const merged = mergePersistedStates(stateRef.current, pulled.state, 'remote');
        const nextCfg: CloudSyncConfig = {
          syncCode: cfg.syncCode,
          cloudVersion: pulled.version,
          lastSyncedAt: pulled.updatedAt ?? new Date().toISOString()
        };
        skipNextPushRef.current = true;
        setAppState(merged);
        setSyncConfig(nextCfg);
        setSyncStatus('synced');
      } else {
        const res = await pushWithSmartMerge(cfg.syncCode, stateRef.current, 0);
        setSyncConfig({
          syncCode: cfg.syncCode,
          cloudVersion: res.version,
          lastSyncedAt: res.updatedAt
        });
        setSyncStatus('synced');
      }
    } catch (e) {
      setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      setSyncError(e instanceof Error ? e.message : '云端拉取失败');
    }
  }, []);

  const runCloudPush = useCallback(async (cfg: CloudSyncConfig, currentState: PersistedState) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus('offline');
      return;
    }
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const res = await pushWithSmartMerge(cfg.syncCode, currentState, cfg.cloudVersion);
      if (res.merged) {
        skipNextPushRef.current = true;
        setAppState(res.state);
      }
      setSyncConfig({
        syncCode: cfg.syncCode,
        cloudVersion: res.version,
        lastSyncedAt: res.updatedAt
      });
      setSyncStatus('synced');
    } catch (e) {
      setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      setSyncError(e instanceof Error ? e.message : '云端保存失败');
    }
  }, []);

  useEffect(() => {
    // Auto-bind seamlessly if navigated from English app via `#sync=CODE`
    const incomingCode =
      typeof window !== 'undefined' ? extractSyncCodeFromHash(window.location.hash) : null;
    if (incomingCode) {
      try {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch {
        // ignore
      }
      if (!syncConfigRef.current) {
        void (async () => {
          setSyncStatus('syncing');
          setSyncError(null);
          try {
            const pulled = await pullCloudState(incomingCode);
            if (pulled.exists && pulled.state) {
              const localWasPristine = isPristineDefaultState(stateRef.current);
              const merged = mergePersistedStates(stateRef.current, pulled.state, 'remote');
              if (localWasPristine) {
                skipNextPushRef.current = true;
                setAppState(merged);
                setSyncConfig({
                  syncCode: incomingCode,
                  cloudVersion: pulled.version,
                  lastSyncedAt: pulled.updatedAt ?? new Date().toISOString()
                });
              } else {
                const pushed = await pushWithSmartMerge(incomingCode, merged, pulled.version);
                skipNextPushRef.current = true;
                setAppState(pushed.state);
                setSyncConfig({
                  syncCode: incomingCode,
                  cloudVersion: pushed.version,
                  lastSyncedAt: pushed.updatedAt
                });
              }
            } else {
              const res = await pushWithSmartMerge(incomingCode, stateRef.current, 0);
              setSyncConfig({
                syncCode: incomingCode,
                cloudVersion: res.version,
                lastSyncedAt: res.updatedAt
              });
            }
            setSyncStatus('synced');
            setSyncBanner(`☁️ 已自动同步家庭口令「${incomingCode}」，英语和数学现已共用同一个码！`);
            window.setTimeout(() => setSyncBanner(null), 5000);
          } catch (e) {
            setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
            setSyncError(e instanceof Error ? e.message : '自动同步失败');
          }
        })();
      } else if (syncConfigRef.current.syncCode === incomingCode) {
        void runCloudPullAndMerge(syncConfigRef.current);
      }
    } else if (syncConfigRef.current) {
      void runCloudPullAndMerge(syncConfigRef.current);
    }
    const onOnline = () => {
      if (syncConfigRef.current) void runCloudPullAndMerge(syncConfigRef.current);
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible' && syncConfigRef.current) {
        void runCloudPullAndMerge(syncConfigRef.current);
      }
    };
    window.addEventListener('online', onOnline);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('online', onOnline);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [runCloudPullAndMerge]);

  useEffect(() => {
    sound.enabled = appState.settings.soundEnabled;
    saveAppState(appState);

    if (skipNextPushRef.current) {
      skipNextPushRef.current = false;
      return;
    }
    const cfg = syncConfigRef.current;
    if (!cfg) return;

    if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
    pushTimerRef.current = window.setTimeout(() => {
      if (syncConfigRef.current) {
        void runCloudPush(syncConfigRef.current, stateRef.current);
      }
    }, 1200);

    return () => {
      if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
    };
  }, [appState, runCloudPush]);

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

  const handleCreateCloudSync = async (code: string) => {
    const cleaned = normalizeSyncCodeInput(code);
    setSyncStatus('syncing');
    setSyncError(null);
    const res = await pushWithSmartMerge(cleaned, stateRef.current, 0);
    if (res.merged) {
      skipNextPushRef.current = true;
      setAppState(res.state);
    }
    setSyncConfig({
      syncCode: cleaned,
      cloudVersion: res.version,
      lastSyncedAt: res.updatedAt
    });
    setSyncStatus('synced');
  };

  const handleJoinCloudSync = async (code: string): Promise<{ createdNew: boolean }> => {
    const cleaned = normalizeSyncCodeInput(code);
    setSyncStatus('syncing');
    setSyncError(null);
    const pulled = await pullCloudState(cleaned);
    if (pulled.exists && pulled.state) {
      const localWasPristine = isPristineDefaultState(stateRef.current);
      const merged = mergePersistedStates(stateRef.current, pulled.state, 'remote');
      if (localWasPristine) {
        skipNextPushRef.current = true;
        setAppState(merged);
        setSyncConfig({
          syncCode: cleaned,
          cloudVersion: pulled.version,
          lastSyncedAt: pulled.updatedAt ?? new Date().toISOString()
        });
        setSyncStatus('synced');
        return { createdNew: false };
      }
      const pushed = await pushWithSmartMerge(cleaned, merged, pulled.version);
      skipNextPushRef.current = true;
      setAppState(pushed.state);
      setSyncConfig({
        syncCode: cleaned,
        cloudVersion: pushed.version,
        lastSyncedAt: pushed.updatedAt
      });
      setSyncStatus('synced');
      return { createdNew: false };
    }

    const res = await pushWithSmartMerge(cleaned, stateRef.current, 0);
    setSyncConfig({
      syncCode: cleaned,
      cloudVersion: res.version,
      lastSyncedAt: res.updatedAt
    });
    setSyncStatus('synced');
    return { createdNew: true };
  };

  const handleManualSyncNow = async () => {
    const cfg = syncConfigRef.current;
    if (!cfg) return;
    await runCloudPullAndMerge(cfg);
    if (syncConfigRef.current) {
      await runCloudPush(syncConfigRef.current, stateRef.current);
    }
  };

  const handleDisconnectCloudSync = () => {
    if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
    setSyncConfig(null);
    setSyncStatus('disconnected');
    setSyncError(null);
  };

  const handleChangeBook = (bookId: MathBookId) => {
    updateActiveProfile((p) => ({ ...p, activeBookId: bookId }));
    if (view.name === 'unit') {
      setView({ name: 'home' });
    }
  };

  const handleUpdateCounts = (dailyCount: number, stageCount: number) => {
    updateActiveProfile((p) => ({
      ...p,
      dailyQuestionCount: clampDailyCount(dailyCount),
      stageQuestionCount: clampStageCount(stageCount)
    }));
  };

  const computeWeakUnitIds = (): string[] => {
    const weakSet = new Set<string>();
    for (const m of activeProfile.mistakes) {
      if (!m.resolved && m.unitId && m.unitId !== 'olympiad') {
        weakSet.add(m.unitId);
      }
    }
    for (const u of activeBook.units) {
      const stat = activeProfile.unitStats[u.id];
      if (stat && stat.total >= 2 && stat.correct / stat.total < 0.8) {
        weakSet.add(u.id);
      }
    }
    return Array.from(weakSet);
  };

  const startStageQuiz = async (unitId: UnitId, stage: StageKind, olympiadTopic?: OlympiadTopicId) => {
    const { generateStageQuestions } = await import('./data/generators');
    const count = activeProfile.stageQuestionCount ?? 5;
    const qs = generateStageQuestions(unitId, stage, olympiadTopic, count);
    const unitMeta = getAnyUnitById(unitId);
    const hallMeta = olympiadTopic ? getAnyOlympiadHallById(olympiadTopic) : null;
    const stageName = stage === 'practice' ? '趣味闯关' : '思维提优';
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

  const startDailyChallenge = async () => {
    const count = activeProfile.dailyQuestionCount ?? 5;
    if (count <= 0) return;
    const { generateDailyQuestions } = await import('./data/generators');
    const weakUnitIds = computeWeakUnitIds();
    const qs = generateDailyQuestions(activeBook.id, count, activeProfile.skippedUnits ?? [], weakUnitIds);
    if (qs.length === 0) return;
    setView({
      name: 'quiz',
      title: `${activeBook.label} · 每日热身`,
      unitId: 'olympiad',
      stage: 'practice',
      questions: qs,
      isDaily: true,
      quizKey: Date.now()
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startMistakeRetry = async () => {
    const { buildMistakeRetryQuestions } = await import('./data/generators');
    const qs = buildMistakeRetryQuestions(activeProfile.mistakes, 10);
    if (qs.length === 0) return;
    setView({
      name: 'quiz',
      title: `错题专项重练（${qs.length}题）`,
      unitId: qs[0].unitId,
      stage: 'practice',
      questions: qs,
      isMistakeRetry: true,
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

      // If solved during Mistake Retry, automatically mark the source mistake resolved!
      if (!wrongAnswer && q.sourceMistakeId) {
        next = {
          ...next,
          mistakes: next.mistakes.map((m) =>
            m.id === q.sourceMistakeId ? { ...m, resolved: true } : m
          )
        };
      }

      if (!isCorrectFirstTry && wrongAnswer && !q.sourceMistakeId) {
        const snapshot: MathQuestion = { ...q };
        delete snapshot.sourceMistakeId;
        next = recordMistake(next, {
          bookId: activeBook.id,
          unitId: q.unitId,
          olympiadTopic: q.olympiadTopic,
          tag: q.tag,
          prompt: q.prompt,
          wrongAnswer,
          correctAnswer: q.answer,
          explanation: q.explanation,
          parentNote: q.parentNote,
          questionSnapshot: snapshot
        });
      }
      return next;
    });
  };

  const handleQuizFinish = (earnedStars: number, newTreasureId?: string) => {
    if (view.name !== 'quiz') return;
    const stageKey = view.isMistakeRetry
      ? `mistake-retry:${getTodayStr()}`
      : view.isDaily
        ? `daily:${activeBook.id}:${getTodayStr()}`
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
        profileCount={appState.profiles.length}
        settings={appState.settings}
        showBackHome={view.name !== 'home'}
        eyeCareAlert={eyeCareAlert}
        syncStatus={syncStatus}
        syncCode={syncConfig?.syncCode ?? null}
        onDismissEyeCare={() => setEyeCareAlert(false)}
        onGoHome={() => {
          setView({ name: 'home' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSwitcher={(tab) => setSwitcherTab(tab)}
        onOpenCloudSync={() => setShowCloudSync(true)}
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
        onUpdateCounts={handleUpdateCounts}
        onOpenInstallGuide={() => setShowInstallModal(true)}
      />

      <main className={`flex-1 ${view.name === 'quiz' ? 'pb-10' : 'pb-24 md:pb-12'}`}>
        {syncBanner && (
          <div className="no-print max-w-5xl mx-auto px-3 sm:px-5 pt-3">
            <div className="rounded-2xl bg-[#E8FBF2] border-2 border-[#8EE0B8] px-4 py-2.5 text-xs sm:text-sm font-black text-[#126142] flex items-center justify-between gap-2 animate-pop">
              <span>{syncBanner}</span>
              <button
                type="button"
                onClick={() => setSyncBanner(null)}
                className="text-xs px-2 py-0.5 rounded-lg bg-white/80 text-[#126142] whitespace-nowrap shrink-0"
              >
                知道了
              </button>
            </div>
          </div>
        )}
        {view.name === 'home' && (
          <WorldMap
            profile={activeProfile}
            parentMode={appState.settings.parentMode}
            onSwitchCat={() => {
              const nextCat = getNextCatBuddy(activeProfile.favoriteCatId);
              updateActiveProfile((p) => ({ ...p, favoriteCatId: nextCat.id }));
            }}
            onSelectPetCategory={(category) => {
              const nextPet = pickBuddyForCategory(category, activeProfile.favoriteCatId);
              updateActiveProfile((p) => ({ ...p, favoriteCatId: nextPet.id }));
            }}
            onToggleSkipUnit={(unitId) => updateActiveProfile((p) => toggleUnitSkipped(p, unitId))}
            onUpdateCounts={handleUpdateCounts}
            onSelectUnit={(unitId) => {
              setView({ name: 'unit', unitId });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectOlympiadHall={(topic) => {
              setView({ name: 'unit', unitId: 'olympiad', olympiadTopic: topic });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenDaily={() => void startDailyChallenge()}
            onRetryMistakes={() => void startMistakeRetry()}
            onOpenArena={() => {
              setView({ name: 'arena' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenToolbox={() => {
              setView({ name: 'toolbox' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenCatCafe={() => {
              setView({ name: 'catcafe' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenParentDashboard={() => {
              setView({ name: 'dashboard' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        <Suspense fallback={<LoadingFallback />}>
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
              onStartQuiz={(uId, st, topic) => void startStageQuiz(uId, st, topic)}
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
              favoriteCatId={activeProfile.favoriteCatId}
              autoSpeak={appState.settings.autoSpeak}
              parentMode={appState.settings.parentMode}
              unlockedTreasures={activeProfile.unlockedTreasures}
              onRecordAnswer={handleRecordAnswer}
              onFinish={handleQuizFinish}
              onExit={() => {
                if (view.isMistakeRetry) {
                  setView({ name: 'dashboard' });
                } else if (view.isDaily) {
                  setView({ name: 'home' });
                } else {
                  setView({ name: 'unit', unitId: view.unitId, olympiadTopic: view.olympiadTopic });
                }
              }}
              onPlayAgain={() => {
                if (view.isMistakeRetry) {
                  if (activeProfile.mistakes.some((m) => !m.resolved)) {
                    void startMistakeRetry();
                  } else {
                    setView({ name: 'home' });
                  }
                } else if (view.isDaily) {
                  void startDailyChallenge();
                } else {
                  void startStageQuiz(view.unitId, view.stage, view.olympiadTopic);
                }
              }}
            />
          )}

          {view.name === 'arena' && (
            <ParentChildArena
              childName={activeProfile.name}
              grade={activeBook.grade}
              onBack={() => setView({ name: 'home' })}
              onAwardStar={(s) => updateActiveProfile((p) => ({ ...p, stars: p.stars + s }))}
            />
          )}

          {view.name === 'toolbox' && <ToolboxHub onBack={() => setView({ name: 'home' })} />}

          {view.name === 'catcafe' && (
            <CatCafeGallery
              profile={activeProfile}
              onSelectCat={(catId) => updateActiveProfile((p) => ({ ...p, favoriteCatId: catId }))}
              onBack={() => setView({ name: 'home' })}
            />
          )}

          {view.name === 'dashboard' && (
            <ParentDashboard
              profiles={appState.profiles}
              activeProfile={activeProfile}
              settings={appState.settings}
              onBack={() => setView({ name: 'home' })}
              onOpenCloudSync={() => setShowCloudSync(true)}
              onRetryMistakes={() => void startMistakeRetry()}
              onSwitchProfile={(id) => setAppState((prev) => ({ ...prev, activeProfileId: id }))}
              onAddProfile={(name, avatar, bookId) => {
                const created = createDefaultProfile(name, avatar, bookId);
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
        </Suspense>
      </main>

      <footer className="no-print hidden md:block text-center py-4 text-xs font-bold text-[#9C9184] border-t border-[#F1E5D4] bg-[#FFFBF2]/70">
        🐾 喵喵数学乐园 · 北师大版小学数学 2~6 年级同步互动与思维提优 · 萌宠伴学，爱上思考
      </footer>

      {view.name !== 'quiz' && (
        <MobileBottomNav
          active={
            view.name === 'arena' ||
            view.name === 'toolbox' ||
            view.name === 'catcafe' ||
            view.name === 'dashboard'
              ? view.name
              : 'home'
          }
          onNavigate={(tab: MobileTabKey) => {
            if (tab === 'home') setView({ name: 'home' });
            else if (tab === 'arena') setView({ name: 'arena' });
            else if (tab === 'toolbox') setView({ name: 'toolbox' });
            else if (tab === 'catcafe') setView({ name: 'catcafe' });
            else setView({ name: 'dashboard' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      <Suspense fallback={null}>
        {switcherTab && (
          <ProfileBookModal
            initialTab={switcherTab}
            profiles={appState.profiles}
            activeProfile={activeProfile}
            onChangeBook={handleChangeBook}
            onSwitchProfile={(id) => setAppState((prev) => ({ ...prev, activeProfileId: id }))}
            onAddProfile={(name, avatar, bookId) => {
              const created = createDefaultProfile(name, avatar, bookId);
              setAppState((prev) => ({
                ...prev,
                profiles: [...prev.profiles, created],
                activeProfileId: created.id
              }));
            }}
            onEditProfile={(id, name, avatar) =>
              setAppState((prev) => ({
                ...prev,
                profiles: prev.profiles.map((p) => (p.id === id ? { ...p, name, avatar } : p))
              }))
            }
            onDeleteProfile={(id) =>
              setAppState((prev) => {
                if (prev.profiles.length <= 1) return prev;
                const nextProfiles = prev.profiles.filter((p) => p.id !== id);
                const nextActive = prev.activeProfileId === id ? nextProfiles[0].id : prev.activeProfileId;
                return { ...prev, profiles: nextProfiles, activeProfileId: nextActive };
              })
            }
            onClose={() => setSwitcherTab(null)}
          />
        )}

        {showCloudSync && (
          <CloudSyncModal
            config={syncConfig}
            status={syncStatus}
            errorMessage={syncError}
            onCreateAndBind={handleCreateCloudSync}
            onJoinExisting={handleJoinCloudSync}
            onSyncNow={handleManualSyncNow}
            onDisconnect={handleDisconnectCloudSync}
            onClose={() => setShowCloudSync(false)}
          />
        )}

        {showInstallModal && <InstallGuideModal onClose={() => setShowInstallModal(false)} />}
      </Suspense>
    </div>
  );
};

export default App;

import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Cloud,
  CloudOff,
  Eye,
  Home,
  Minus,
  Plus,
  RefreshCw,
  Settings,
  Smartphone,
  Users,
  Volume2,
  VolumeX
} from 'lucide-react';
import { getCatBuddyById } from '../data/cats';
import { getMathBookById } from '../data/mathBooks';
import type { AppSettings, ChildProfile } from '../types';
import { buildCrossAppSyncUrl, type CloudSyncStatus } from '../utils/cloudSync';
import { sound } from '../utils/sound';

interface TopNavProps {
  profile: ChildProfile;
  profileCount: number;
  settings: AppSettings;
  showBackHome: boolean;
  eyeCareAlert: boolean;
  syncStatus: CloudSyncStatus;
  syncCode?: string | null;
  onDismissEyeCare: () => void;
  onGoHome: () => void;
  onOpenSwitcher: (tab: 'textbook' | 'profiles') => void;
  onOpenCloudSync: () => void;
  onToggleSound: () => void;
  onToggleAutoSpeak: () => void;
  onToggleParentMode: () => void;
  onUpdateCounts: (dailyCount: number, stageCount: number) => void;
  onOpenInstallGuide: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  profile,
  profileCount,
  settings,
  showBackHome,
  eyeCareAlert,
  syncStatus,
  syncCode,
  onDismissEyeCare,
  onGoHome,
  onOpenSwitcher,
  onOpenCloudSync,
  onToggleSound,
  onToggleAutoSpeak,
  onToggleParentMode,
  onUpdateCounts,
  onOpenInstallGuide
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeBook = getMathBookById(profile.activeBookId);
  const activeCat = getCatBuddyById(profile.favoriteCatId);
  const dailyCount = profile.dailyQuestionCount ?? 5;
  const stageCount = profile.stageQuestionCount ?? 5;

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFBF2]/95 backdrop-blur-md border-b-2 border-[#F1E2CC] safe-top">
      <div className="max-w-5xl mx-auto px-3 sm:px-5 py-2 flex items-center justify-between gap-2">
        {/* 左侧：首页返回 + 小猫档案 + 北师大年级切换 */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          {showBackHome && (
            <button
              type="button"
              onClick={() => {
                sound.click();
                onGoHome();
              }}
              className="toy-btn toy-btn-cream px-2.5 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Home className="w-4 h-4 text-[#FF7A59] shrink-0" />
              <span>首页</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sound.pop();
              onOpenSwitcher('profiles');
            }}
            className="toy-btn bg-[#FFF4DC] border-2 border-[#F3C969] px-2.5 py-1.5 rounded-xl font-black text-xs sm:text-sm text-[#6E4400] inline-flex items-center gap-1.5 min-w-0 max-w-[125px] sm:max-w-[180px] whitespace-nowrap"
            title="切换孩子档案或新增档案"
          >
            <img
              src={`${import.meta.env.BASE_URL}${activeCat.photo}`}
              alt={activeCat.name}
              className="w-5 h-5 rounded-full object-cover border border-[#E5B84B] shrink-0"
            />
            <span className="truncate">{profile.name}</span>
            {profileCount > 1 && (
              <span className="hidden sm:inline text-[10px] bg-white/80 px-1.5 py-0.5 rounded-full text-[#B86E00] shrink-0">
                {profileCount}人
              </span>
            )}
            <ChevronDown className="w-3.5 h-3.5 text-[#B86E00] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              sound.pop();
              onOpenSwitcher('textbook');
            }}
            className="toy-btn bg-[#FFF0E2] border-2 border-[#FFB899] px-2.5 py-1.5 rounded-xl font-black text-xs sm:text-sm text-[#C93B1B] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            title="选择北师大版 2~6 年级教材"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#FF7A59] shrink-0" />
            <span className="sm:hidden">{activeBook.shortLabel}</span>
            <span className="hidden sm:inline">北师大 {activeBook.label}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#C93B1B] shrink-0" />
          </button>
        </div>

        {/* 右侧：云同步 + 极简设置收纳菜单 */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.pop();
              onOpenCloudSync();
            }}
            className={`toy-btn px-2.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
              syncStatus === 'synced'
                ? 'bg-[#E6F9F1] border-2 border-[#7EDAB7] text-[#127A55]'
                : syncStatus === 'syncing'
                  ? 'bg-[#EAF4FF] border-2 border-[#9CC8FA] text-[#1D5F96]'
                  : syncStatus === 'offline' || syncStatus === 'error'
                    ? 'bg-[#FFF3D1] border-2 border-[#F5C656] text-[#9A5B00]'
                    : 'toy-btn-cream'
            }`}
            aria-label="云端同步"
            title="手机与 iPad 云端同步"
          >
            {syncStatus === 'syncing' ? (
              <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
            ) : syncStatus === 'offline' || syncStatus === 'error' ? (
              <CloudOff className="w-4 h-4 shrink-0" />
            ) : (
              <Cloud className="w-4 h-4 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {syncStatus === 'synced'
                ? '已同步'
                : syncStatus === 'syncing'
                  ? '同步中'
                  : syncStatus === 'offline' || syncStatus === 'error'
                    ? '待同步'
                    : '云同步'}
            </span>
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setMenuOpen((o) => !o);
              }}
              className={`toy-btn p-2 rounded-xl whitespace-nowrap shrink-0 ${
                menuOpen ? 'bg-[#FFF0DB] border-2 border-[#FFB899] text-[#C93B1B]' : 'toy-btn-cream'
              }`}
              aria-label="更多设置"
              title="读题、家长伴学、题量与安装到桌面"
            >
              <Settings className="w-4 h-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border-2 border-[#EAD9C3] shadow-xl p-2 space-y-1 z-50 animate-pop">
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onToggleAutoSpeak();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF8EC] flex items-center justify-between text-xs font-black text-[#2D2A32] whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {settings.autoSpeak ? (
                      <Volume2 className="w-4 h-4 text-[#FF7A59]" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-[#9A8F83]" />
                    )}
                    <span>切题自动读题</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      settings.autoSpeak
                        ? 'bg-[#FFF0DB] text-[#C93B1B]'
                        : 'bg-[#F3ECE1] text-[#6E6358]'
                    }`}
                  >
                    {settings.autoSpeak ? '自动读' : '点再读'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.pop();
                    onToggleParentMode();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF8EC] flex items-center justify-between text-xs font-black text-[#2D2A32] whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#7D62C9]" />
                    <span>家长伴学提示</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      settings.parentMode
                        ? 'bg-[#F3EEFF] text-[#533899]'
                        : 'bg-[#F3ECE1] text-[#6E6358]'
                    }`}
                  >
                    {settings.parentMode ? '已开启' : '已关闭'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onToggleSound}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF8EC] flex items-center justify-between text-xs font-black text-[#2D2A32] whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {settings.soundEnabled ? (
                      <Volume2 className="w-4 h-4 text-[#20B2A6]" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-[#9A8F83]" />
                    )}
                    <span>游戏音效</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F3ECE1] text-[#6E6358]">
                    {settings.soundEnabled ? '已开启' : '已关闭'}
                  </span>
                </button>

                <div className="border-t border-[#F1E4D1] my-1" />

                <div className="px-3 py-1.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-black text-[#2D2A32]">
                    <span className="whitespace-nowrap">🔥 每日热身题数</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateCounts(dailyCount - 1, stageCount);
                        }}
                        disabled={dailyCount <= 0}
                        className="w-6 h-6 rounded-lg bg-[#FFF0E8] text-[#C93B1B] flex items-center justify-center disabled:opacity-35"
                        aria-label="减少每日热身题数"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-[#C93B1B]">{dailyCount}</span>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateCounts(dailyCount + 1, stageCount);
                        }}
                        disabled={dailyCount >= 20}
                        className="w-6 h-6 rounded-lg bg-[#FFF0E8] text-[#C93B1B] flex items-center justify-center disabled:opacity-35"
                        aria-label="增加每日热身题数"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs font-black text-[#2D2A32]">
                    <span className="whitespace-nowrap">🎯 单关闯关题数</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateCounts(dailyCount, stageCount - 1);
                        }}
                        disabled={stageCount <= 3}
                        className="w-6 h-6 rounded-lg bg-[#E8FBF8] text-[#127A71] flex items-center justify-center disabled:opacity-35"
                        aria-label="减少单关题数"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-[#127A71]">{stageCount}</span>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateCounts(dailyCount, stageCount + 1);
                        }}
                        disabled={stageCount >= 12}
                        className="w-6 h-6 rounded-lg bg-[#E8FBF8] text-[#127A71] flex items-center justify-center disabled:opacity-35"
                        aria-label="增加单关题数"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#F1E4D1] my-1" />

                <button
                  type="button"
                  onClick={() => {
                    sound.pop();
                    setMenuOpen(false);
                    onOpenInstallGuide();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#EAF4FF] flex items-center gap-2 text-xs font-black text-[#1D5F96] whitespace-nowrap"
                >
                  <Smartphone className="w-4 h-4 shrink-0" />
                  <span>安装到手机 / iPad 桌面</span>
                </button>

                <a
                  href={buildCrossAppSyncUrl('https://meow.thebesttools.net', syncCode)}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF5E8] flex items-center justify-between text-xs font-black text-[#B84A07] whitespace-nowrap"
                >
                  <span>🇬🇧 切换到喵喵英语乐园</span>
                  <span className="text-[11px] opacity-80">{syncCode ? '带码直连 →' : '→'}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 温柔护眼提醒横幅 */}
      {eyeCareAlert && (
        <div className="bg-[#E8FBF8] border-t border-[#A9E8DF] px-4 py-2 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-bold text-[#127A71] animate-pop">
          <Eye className="w-4 h-4 shrink-0" />
          <span>🐱 已经探索 {settings.eyeCareMinutes} 分钟啦！看看窗外远处 20 秒让眼睛充个电吧！</span>
          <button
            type="button"
            onClick={onDismissEyeCare}
            className="px-3 py-1 rounded-lg bg-[#20B2A6] text-white font-black text-xs whitespace-nowrap"
          >
            休息好啦
          </button>
        </div>
      )}
    </header>
  );
};

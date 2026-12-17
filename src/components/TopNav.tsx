import React from 'react';
import { BookOpen, Eye, Home, Mic, MicOff, Smartphone, Sparkles, Users, Volume2, VolumeX } from 'lucide-react';
import type { AppSettings, ChildProfile } from '../types';
import { sound } from '../utils/sound';

interface TopNavProps {
  profile: ChildProfile;
  settings: AppSettings;
  showBackHome: boolean;
  eyeCareAlert: boolean;
  onDismissEyeCare: () => void;
  onGoHome: () => void;
  onToggleSound: () => void;
  onToggleAutoSpeak: () => void;
  onToggleParentMode: () => void;
  onOpenParentDashboard: () => void;
  onOpenInstallGuide: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  profile,
  settings,
  showBackHome,
  eyeCareAlert,
  onDismissEyeCare,
  onGoHome,
  onToggleSound,
  onToggleAutoSpeak,
  onToggleParentMode,
  onOpenParentDashboard,
  onOpenInstallGuide
}) => {
  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFBF2]/94 backdrop-blur-md border-b-2 border-[#F1E2CC] safe-top">
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-2 flex items-center justify-between gap-2">
        {/* 左侧：返回 / 品牌 */}
        <div className="flex items-center gap-2 min-w-0">
          {showBackHome ? (
            <button
              onClick={() => {
                sound.click();
                onGoHome();
              }}
              className="toy-btn toy-btn-cream px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 shrink-0"
            >
              <Home className="w-4 h-4 text-[#FF7A59]" />
              <span>奇境地图</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
                alt="数游奇境"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <div className="font-black text-sm sm:text-lg leading-tight text-[#2D2A32] whitespace-nowrap">
                  <span>数游奇境</span>
                  <span className="hidden sm:inline"> · 二年级上册</span>
                </div>
                <div className="hidden sm:block text-[11px] font-bold text-[#8A7E72] truncate">
                  北师大版同步互动 + 思维提优奥数
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 右侧：手机紧凑、平板/电脑完整 */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* 孩子自玩 / 家长伴学 一键切换 */}
          <button
            onClick={() => {
              sound.pop();
              onToggleParentMode();
            }}
            className={`toy-btn px-2.5 sm:px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1 ${
              settings.parentMode ? 'toy-btn-violet' : 'toy-btn-cream'
            }`}
            title="开启家长辅导模式后，每道题会提供教材对应、易错点和亲子提问话术"
          >
            {settings.parentMode ? <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7D62C9]" />}
            <span className="sm:hidden">{settings.parentMode ? '家长' : '自玩'}</span>
            <span className="hidden sm:inline">{settings.parentMode ? '👨‍👩‍👧 家长伴学中' : '🦊 孩子自玩模式'}</span>
          </button>

          {/* 语音朗读开关 */}
          <button
            onClick={() => {
              sound.click();
              onToggleAutoSpeak();
            }}
            className={`toy-btn p-2 sm:px-2.5 sm:py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 ${
              settings.autoSpeak ? 'bg-[#E8FBF8] text-[#127A71] border-2 border-[#20B2A6]' : 'toy-btn-cream'
            }`}
            title="开启后进入新题目会自动温柔朗读"
            aria-label="切换自动读题"
          >
            {settings.autoSpeak ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4 text-[#8A7E72]" />}
            <span className="hidden lg:inline">{settings.autoSpeak ? '自动读题开' : '点按读题'}</span>
          </button>

          {/* 音效开关 */}
          <button
            onClick={onToggleSound}
            className="toy-btn toy-btn-cream p-2 rounded-xl"
            title={settings.soundEnabled ? '关闭音效' : '开启音效'}
            aria-label="切换音效"
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#20B2A6]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#9A8F83]" />
            )}
          </button>

          {/* 安装到手机 / iPad 桌面按钮 */}
          <button
            onClick={() => {
              sound.pop();
              onOpenInstallGuide();
            }}
            className="toy-btn bg-[#EAF6FF] border-2 border-[#BFE0FF] text-[#1D5F96] p-2 sm:px-2.5 sm:py-1.5 rounded-xl font-black text-xs flex items-center gap-1"
            title="安装到 iPhone / iPad 主屏幕全屏离线游玩"
            aria-label="安装到手机或iPad"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden md:inline">装到桌面</span>
          </button>

          {/* 智慧星 & 档案入口 */}
          <button
            onClick={() => {
              sound.click();
              onOpenParentDashboard();
            }}
            className="toy-btn bg-[#FFF4D6] border-2 border-[#F5CC66] px-2.5 sm:px-3 py-1.5 rounded-xl flex items-center gap-1 font-black text-xs sm:text-sm text-[#6E4400]"
            title="点击查看学情报告与切换小探险家档案"
          >
            <span className="hidden sm:inline">{profile.avatar}</span>
            <span className="hidden md:inline max-w-[76px] truncate">{profile.name}</span>
            <span className="inline-flex items-center gap-0.5 bg-white px-1.5 sm:px-2 py-0.5 rounded-full text-xs text-[#D97706]">
              <Sparkles className="w-3.5 h-3.5 fill-[#FFB703] text-[#FFB703]" />
              {profile.stars}
            </span>
          </button>
        </div>
      </div>

      {/* 温柔护眼提醒横幅 */}
      {eyeCareAlert && (
        <div className="bg-[#E8FBF8] border-t border-[#A9E8DF] px-4 py-2 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-bold text-[#127A71] animate-pop">
          <Eye className="w-4 h-4 shrink-0" />
          <span>🦊 已经探索 {settings.eyeCareMinutes} 分钟啦！看看窗外远处 20 秒让眼睛充个电吧！</span>
          <button
            onClick={onDismissEyeCare}
            className="px-3 py-1 rounded-lg bg-[#20B2A6] text-white font-black text-xs"
          >
            休息好啦
          </button>
        </div>
      )}
    </header>
  );
};

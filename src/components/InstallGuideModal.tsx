import React, { useState } from 'react';
import { Check, Copy, Smartphone, Tablet, Wifi, X } from 'lucide-react';
import { sound } from '../utils/sound';

interface InstallGuideModalProps {
  onClose: () => void;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'http://localhost:5178/';

  const copyUrl = () => {
    sound.pop();
    navigator.clipboard?.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-[#FFFDF8] border-t-3 sm:border-3 border-[#F0D9B5] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto animate-pop safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <img
              src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
              alt="数游奇境图标"
              className="w-12 h-12 rounded-2xl shadow-sm"
            />
            <div>
              <h3 className="text-lg font-black text-[#2D2A32]">📱 安装到手机 & iPad 桌面</h3>
              <p className="text-xs font-bold text-[#7A7168]">全屏无地址栏、离线也能玩，像原生 App 一样顺手！</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#FFF3DF] text-[#6E563B] hover:bg-[#FFE4BD]"
            aria-label="关闭弹窗"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 苹果 iPhone / iPad Safari 教程 */}
        <div className="rounded-2xl bg-[#EAF6FF] border-2 border-[#C2E2FF] p-4 space-y-2.5">
          <div className="font-black text-sm text-[#1D5F96] flex items-center gap-1.5">
            <Tablet className="w-4 h-4" />
            <span>iPhone / iPad（推荐用 Safari 浏览器打开）</span>
          </div>
          <ol className="space-y-1.5 text-xs sm:text-sm font-bold text-[#2D3E50]">
            <li>1. 用 iPhone 或 iPad 的 <strong>Safari</strong> 打开本页面网址。</li>
            <li>2. 点击浏览器底部（iPad 在右上角）的 <strong>分享按钮 ⬆️</strong>。</li>
            <li>3. 往下滑点击 <strong>「添加到主屏幕」</strong> → 点右上角「添加」。</li>
            <li>4. 桌面会出现 🦊「数游奇境」图标，点开即可<strong>全屏离线畅玩</strong>！</li>
          </ol>
        </div>

        {/* 安卓手机 / 平板教程 */}
        <div className="rounded-2xl bg-[#E8FBF8] border-2 border-[#B0EAE1] p-4 space-y-1.5">
          <div className="font-black text-sm text-[#127A71] flex items-center gap-1.5">
            <Smartphone className="w-4 h-4" />
            <span>安卓手机 / 华为 / 小米平板</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#26544E]">
            用 Chrome / Edge / 系统浏览器打开后，点右上角菜单 <strong>「⋮」→「安装应用 / 添加到主屏幕」</strong>即可全屏使用。
          </p>
        </div>

        {/* iPad 特色玩法小彩蛋 */}
        <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-3.5 text-xs sm:text-sm font-bold text-[#6E4400] space-y-1">
          <div className="font-black text-[#C93B1B]">✨ iPad / 手机专属优化亮点：</div>
          <div>• <strong>触控大数字盘</strong>：填数字题不弹系统键盘，绝不挡住尺子和题目！</div>
          <div>• <strong>华容道直接手指划</strong>：在木块上往上下左右一划就能平移！</div>
          <div>• <strong>iPad 面对面双人 PK</strong>：把 iPad 平放桌上，点「面对面翻转」，家长坐对面也能正着看题对战！</div>
        </div>

        {/* 当前访问地址复制 */}
        <div className="rounded-2xl bg-white border-2 border-[#EFE0C9] p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Wifi className="w-4 h-4 text-[#20B2A6] shrink-0" />
            <span className="text-xs font-mono font-bold text-[#5C5464] truncate">{currentUrl}</span>
          </div>
          <button
            onClick={copyUrl}
            className="toy-btn toy-btn-coral px-3 py-1.5 rounded-xl font-black text-xs shrink-0 inline-flex items-center gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? '已复制' : '复制网址'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Check, Copy, Smartphone, Tablet, Wifi, X } from 'lucide-react';
import { sound } from '../utils/sound';

interface InstallGuideModalProps {
  onClose: () => void;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://math.thebesttools.net/';

  const copyUrl = () => {
    sound.pop();
    navigator.clipboard
      ?.writeText(currentUrl)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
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
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
              alt="喵喵数学乐园图标"
              className="w-12 h-12 rounded-2xl shadow-sm shrink-0"
            />
            <div className="min-w-0">
              <h3 className="text-lg font-black text-[#2D2A32]">📱 安装到手机 & iPad 桌面</h3>
              <p className="text-xs font-bold text-[#7A7168]">全屏无地址栏、离线也能练，像原生 App 一样顺手！</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-[#FFF3DF] text-[#6E563B] hover:bg-[#FFE4BD] shrink-0"
            aria-label="关闭弹窗"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-2xl bg-[#EAF6FF] border-2 border-[#C2E2FF] p-4 space-y-2.5">
          <div className="font-black text-sm text-[#1D5F96] flex items-center gap-1.5">
            <Tablet className="w-4 h-4 shrink-0" />
            <span>iPhone / iPad（推荐用 Safari 浏览器打开）</span>
          </div>
          <ol className="space-y-1.5 text-xs sm:text-sm font-bold text-[#2D3E50]">
            <li>1. 用 iPhone 或 iPad 的 <strong>Safari</strong> 打开本页面网址。</li>
            <li>2. 点击浏览器底部（iPad 在右上角）的 <strong>分享按钮 ⬆️</strong>。</li>
            <li>3. 往下滑点击 <strong>「添加到主屏幕」</strong> → 点右上角「添加」。</li>
            <li>4. 桌面会出现 🐱「喵喵数学乐园」图标，点开即可<strong>全屏畅玩</strong>！</li>
          </ol>
        </div>

        <div className="rounded-2xl bg-[#E8FBF8] border-2 border-[#B0EAE1] p-4 space-y-1.5">
          <div className="font-black text-sm text-[#127A71] flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 shrink-0" />
            <span>安卓手机 / 华为 / 小米平板</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#26544E]">
            用 Chrome / Edge / 系统浏览器打开后，点右上角菜单 <strong>「⋮」→「安装应用 / 添加到主屏幕」</strong>即可全屏使用。
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-3.5 text-xs sm:text-sm font-bold text-[#6E4400] space-y-1">
          <div className="font-black text-[#C93B1B]">✨ 手机 / iPad 专属亮点：</div>
          <div>• <strong>触控大数字盘</strong>：支持整数、小数点、负号与分数，不弹系统键盘挡题！</div>
          <div>• <strong>多设备云同步</strong>：点右上角「☁️ 云同步」即可让家长手机和孩子 iPad 实时共享进度。</div>
          <div>• <strong>默认安静不打扰</strong>：需要听题时再点「🔊 读给我听」，也可以在设置里开启自动读题。</div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-[#EFE0C9] p-3 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <Wifi className="w-4 h-4 text-[#20B2A6] shrink-0" />
            <span className="text-xs font-mono font-bold text-[#5C5464] truncate">{currentUrl}</span>
          </div>
          <button
            type="button"
            onClick={copyUrl}
            className="toy-btn toy-btn-coral px-3 py-1.5 rounded-xl font-black text-xs shrink-0 inline-flex items-center gap-1 whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
            <span>{copied ? '已复制' : '复制网址'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

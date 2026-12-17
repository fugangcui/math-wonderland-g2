import React, { useState } from 'react';
import { formatMoneyJiao } from '../../data/generators/helpers';
import { sound } from '../../utils/sound';

interface CashRegisterLabProps {
  quizMode?: boolean;
  itemName?: string;
  itemEmoji?: string;
  targetJiao?: number;
  onSubmitMoney?: (totalJiao: number) => void;
}

interface Denomination {
  jiao: number;
  label: string;
  kind: 'bill' | 'coin';
  style: string;
}

const DENOMS: Denomination[] = [
  { jiao: 100, label: '10元', kind: 'bill', style: 'bg-gradient-to-r from-[#5EA8E6] to-[#3B82C4] text-white border-[#225C94]' },
  { jiao: 50, label: '5元', kind: 'bill', style: 'bg-gradient-to-r from-[#A97FD6] to-[#845BB3] text-white border-[#5A3782]' },
  { jiao: 20, label: '2元', kind: 'bill', style: 'bg-gradient-to-r from-[#4CC29B] to-[#2B9A76] text-white border-[#1B6E52]' },
  { jiao: 10, label: '1元', kind: 'coin', style: 'bg-gradient-to-b from-[#F5F7FA] to-[#D8DEE9] text-[#2D3748] border-[#9AA5B8]' },
  { jiao: 5, label: '5角', kind: 'coin', style: 'bg-gradient-to-b from-[#FFE27A] to-[#E5B22E] text-[#4A3200] border-[#B38312]' },
  { jiao: 1, label: '1角', kind: 'coin', style: 'bg-gradient-to-b from-[#E9EEF5] to-[#CBD5E1] text-[#334155] border-[#94A3B8]' }
];

const SHOP_SAMPLES = [
  { name: '彩铅盒', emoji: '🖍️', jiao: 75 },
  { name: '绘本故事书', emoji: '📘', jiao: 125 },
  { name: '小恐龙模型', emoji: '🦖', jiao: 88 },
  { name: '毛绒小熊', emoji: '🧸', jiao: 165 }
];

export const CashRegisterLab: React.FC<CashRegisterLabProps> = ({
  quizMode = false,
  itemName,
  itemEmoji,
  targetJiao,
  onSubmitMoney
}) => {
  const [sampleIdx, setSampleIdx] = useState(0);
  const [tray, setTray] = useState<number[]>([]);

  const activeName = quizMode ? itemName ?? '商品' : SHOP_SAMPLES[sampleIdx].name;
  const activeEmoji = quizMode ? itemEmoji ?? '🎁' : SHOP_SAMPLES[sampleIdx].emoji;
  const activeTarget = quizMode ? targetJiao ?? 75 : SHOP_SAMPLES[sampleIdx].jiao;

  const currentJiao = tray.reduce((s, v) => s + v, 0);
  const diff = currentJiao - activeTarget;

  const addMoney = (jiao: number) => {
    sound.coin();
    setTray((prev) => [...prev, jiao]);
  };

  const removeAt = (idx: number) => {
    sound.click();
    setTray((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-4">
      {!quizMode && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#8A7E72]">挑选商品练凑钱：</span>
          {SHOP_SAMPLES.map((s, idx) => (
            <button
              key={s.name}
              onClick={() => {
                sound.click();
                setSampleIdx(idx);
                setTray([]);
              }}
              className={`toy-btn px-3 py-1.5 rounded-xl font-bold text-xs ${
                sampleIdx === idx ? 'toy-btn-sky' : 'toy-btn-cream'
              }`}
            >
              {s.emoji} {s.name}（{formatMoneyJiao(s.jiao)}）
            </button>
          ))}
        </div>
      )}

      <div className="toy-card p-5 space-y-4 bg-[#FFFDF9]">
        {/* 商品价签 + 实时对比 */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B0] p-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-white border-2 border-[#EAD6B7] flex items-center justify-center text-3xl shadow-sm">
              {activeEmoji}
            </div>
            <div>
              <div className="text-xs font-bold text-[#8A6D45]">目标商品</div>
              <div className="text-lg font-black text-[#2D2A32]">{activeName}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-[#8A6D45]">商品标价</div>
            <div className="text-2xl font-black text-[#D94C2C]">{formatMoneyJiao(activeTarget)}</div>
          </div>
        </div>

        {/* 钱袋区：点击拿钱 */}
        <div>
          <div className="text-xs font-black text-[#635D6B] mb-2">
            👛 点击下面的纸币或硬币，放进付款托盘（记住：1 元 = 10 角）：
          </div>
          <div className="flex flex-wrap gap-2.5">
            {DENOMS.map((d) => (
              <button
                key={d.jiao}
                onClick={() => addMoney(d.jiao)}
                className={`toy-btn border-2 font-black shadow-md flex items-center justify-center ${d.style} ${
                  d.kind === 'bill' ? 'px-5 py-3 rounded-xl text-base min-w-[82px]' : 'w-14 h-14 rounded-full text-sm'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* 付款托盘 */}
        <div className="rounded-2xl bg-[#F4FAFF] border-2 border-dashed border-[#9ACBF5] p-4 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="font-black text-base text-[#236CA8]">
              🪙 付款托盘当前总计：<span className="text-2xl text-[#2D2A32]">{formatMoneyJiao(currentJiao)}</span>
            </div>
            <button
              onClick={() => {
                sound.click();
                setTray([]);
              }}
              className="toy-btn toy-btn-cream px-3 py-1 rounded-lg font-bold text-xs"
            >
              ↺ 清空重放
            </button>
          </div>

          <div className="flex flex-wrap gap-2 min-h-[48px] items-center">
            {tray.length === 0 && (
              <span className="text-sm font-bold text-[#8FA8BF]">托盘还是空的，点上面的钱币放进来吧！（点托盘里的钱可以退回）</span>
            )}
            {tray.map((j, idx) => {
              const meta = DENOMS.find((d) => d.jiao === j)!;
              return (
                <button
                  key={`${j}-${idx}`}
                  onClick={() => removeAt(idx)}
                  title="点击退回"
                  className={`border-2 font-black text-xs shadow-sm animate-pop hover:scale-95 ${meta.style} ${
                    meta.kind === 'bill' ? 'px-3 py-1.5 rounded-lg' : 'w-10 h-10 rounded-full'
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D8ECFC]">
            {diff === 0 ? (
              <span className="font-black text-[#127A71] text-base">
                🎉 刚刚好！不多不少正好 {formatMoneyJiao(activeTarget)}！
              </span>
            ) : diff < 0 ? (
              <span className="font-bold text-[#8A6D45] text-sm">
                还差 <span className="text-[#D94C2C] font-black">{formatMoneyJiao(-diff)}</span> 哦，继续添钱吧！
              </span>
            ) : (
              <span className="font-bold text-[#236CA8] text-sm">
                多付了 <span className="text-[#D94C2C] font-black">{formatMoneyJiao(diff)}</span>（如果直接结账，收银员要找回你 {formatMoneyJiao(diff)}！）
              </span>
            )}

            {quizMode && onSubmitMoney && (
              <button
                onClick={() => onSubmitMoney(currentJiao)}
                disabled={tray.length === 0}
                className="toy-btn toy-btn-coral px-5 py-2 rounded-xl font-black text-sm disabled:opacity-40"
              >
                确认付款 ✓
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { sound } from '../../utils/sound';

interface FairShareLabProps {
  quizMode?: boolean;
  total?: number;
  groups?: number;
  itemEmoji?: string;
  itemName?: string;
  onSubmitFairShare?: (perPlate: number) => void;
}

export const FairShareLab: React.FC<FairShareLabProps> = ({
  quizMode = false,
  total: propTotal = 12,
  groups: propGroups = 3,
  itemEmoji = '🍓',
  itemName = '草莓',
  onSubmitFairShare
}) => {
  const [tab, setTab] = useState<'share' | 'multiples'>('share');
  const [total, setTotal] = useState(propTotal);
  const [groups, setGroups] = useState(propGroups);
  const [plates, setPlates] = useState<number[]>(() => Array(propGroups).fill(0));

  // Multiples lab state
  const [smallCount, setSmallCount] = useState(2);
  const [multipleFactor, setMultipleFactor] = useState(4);

  const used = plates.reduce((acc, n) => acc + n, 0);
  const remaining = total - used;
  const allEqual = remaining === 0 && plates.every((n) => n === plates[0]) && plates[0] > 0;

  const resetPlates = (newTotal: number, newGroups: number) => {
    setTotal(newTotal);
    setGroups(newGroups);
    setPlates(Array(newGroups).fill(0));
  };

  const addToPlate = (idx: number) => {
    if (remaining <= 0) {
      sound.encourage();
      return;
    }
    sound.pop();
    setPlates((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)));
  };

  const removeFromPlate = (idx: number) => {
    if (plates[idx] <= 0) return;
    sound.click();
    setPlates((prev) => prev.map((v, i) => (i === idx ? v - 1 : v)));
  };

  const dealOneRound = () => {
    if (remaining < groups) {
      sound.encourage();
      return;
    }
    sound.coin();
    setPlates((prev) => prev.map((v) => v + 1));
  };

  return (
    <div className="space-y-4">
      {!quizMode && (
        <div className="flex gap-2">
          <button
            onClick={() => {
              sound.click();
              setTab('share');
            }}
            className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${
              tab === 'share' ? 'toy-btn-coral' : 'toy-btn-cream'
            }`}
          >
            🍓 公平平均分（除法意义）
          </button>
          <button
            onClick={() => {
              sound.click();
              setTab('multiples');
            }}
            className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${
              tab === 'multiples' ? 'toy-btn-mint' : 'toy-btn-cream'
            }`}
          >
            🐵 圈一圈认“倍”（快乐的动物）
          </button>
        </div>
      )}

      {tab === 'share' || quizMode ? (
        <div className="toy-card p-5 space-y-4 bg-[#FFFDF9]">
          {!quizMode && (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs font-bold text-[#8A7E72]">换一题试试：</span>
              {[
                { t: 12, g: 3 },
                { t: 12, g: 4 },
                { t: 15, g: 3 },
                { t: 16, g: 4 }
              ].map((p) => (
                <button
                  key={`${p.t}-${p.g}`}
                  onClick={() => {
                    sound.click();
                    resetPlates(p.t, p.g);
                  }}
                  className="toy-btn toy-btn-cream px-3 py-1 rounded-xl text-xs font-bold"
                >
                  {p.t} 颗分给 {p.g} 盘
                </button>
              ))}
            </div>
          )}

          {/* 篮子里剩余的糖果 */}
          <div className="rounded-2xl bg-[#FFF3F6] border-2 border-[#FFD2DF] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-black text-[#B83254]">
                🧺 篮子里还有 <span className="text-2xl">{remaining}</span> 颗{itemName}（共 {total} 颗）
              </span>
              <div className="flex gap-2">
                <button
                  onClick={dealOneRound}
                  disabled={remaining < groups}
                  className="toy-btn toy-btn-sun px-3 py-1.5 rounded-xl font-black text-xs disabled:opacity-40"
                >
                  ✨ 每盘各发 1 颗
                </button>
                <button
                  onClick={() => {
                    sound.click();
                    setPlates(Array(groups).fill(0));
                  }}
                  className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-bold text-xs"
                >
                  ↺ 清空盘子
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 min-h-[36px]">
              {Array.from({ length: remaining }).map((_, i) => (
                <span key={i} className="text-2xl animate-pop">
                  {itemEmoji}
                </span>
              ))}
              {remaining === 0 && (
                <span className="text-sm font-black text-[#18A979]">全部发完啦！快检查每个盘子是不是一样多！</span>
              )}
            </div>
          </div>

          {/* 盘子区 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {plates.map((count, idx) => (
              <div
                key={idx}
                onClick={() => addToPlate(idx)}
                className={`cursor-pointer rounded-2xl border-2 p-3 text-center transition-all hover:scale-[1.02] ${
                  allEqual
                    ? 'bg-[#E8FBF8] border-[#20B2A6] shadow-md'
                    : 'bg-[#FFFBF2] border-[#EAD9C3] hover:border-[#FF7A59]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black text-[#635D6B]">第 {idx + 1} 盘</span>
                  {count > 0 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromPlate(idx);
                      }}
                      className="text-xs px-1.5 py-0.5 rounded bg-[#FFE8DC] text-[#D94C2C] font-bold"
                    >
                      −1
                    </button>
                  )}
                </div>
                <div className="min-h-[54px] flex flex-wrap items-center justify-center gap-1 py-1">
                  {Array.from({ length: count }).map((_, k) => (
                    <span key={k} className="text-2xl animate-pop">
                      {itemEmoji}
                    </span>
                  ))}
                  {count === 0 && <span className="text-xs font-bold text-[#B3A89C]">点我放 1 颗</span>}
                </div>
                <div className="mt-1 font-black text-base text-[#2D2A32]">{count} 颗</div>
              </div>
            ))}
          </div>

          {/* 状态总结 / 提交 */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FEF6E4] p-3.5">
            {allEqual ? (
              <div className="font-black text-[#127A71] text-base">
                🎉 太公平啦！每盘都是 {plates[0]} 颗！除法算式：{total} ÷ {groups} = {plates[0]}
              </div>
            ) : remaining === 0 ? (
              <div className="font-black text-[#D94C2C] text-sm">
                咦？每个盘子里的数量还不一样多哦！点“−1”拿回一些重新平均分吧！
              </div>
            ) : (
              <div className="font-bold text-[#635D6B] text-sm">
                点任意盘子往里放{itemName}，也可以点“每盘各发 1 颗”一轮一轮公平地分！
              </div>
            )}

            {quizMode && onSubmitFairShare && (
              <button
                onClick={() => onSubmitFairShare(allEqual ? plates[0] : -1)}
                disabled={remaining > 0}
                className="toy-btn toy-btn-coral px-5 py-2 rounded-xl font-black text-sm disabled:opacity-40"
              >
                分好啦！提交 ✓
              </button>
            )}
          </div>
        </div>
      ) : (
        /* 倍的认识实验室 */
        <div className="toy-card p-5 space-y-4 bg-[#FFFDF9]">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-[#635D6B]">小鸭只数（1份）：</span>
              {[2, 3, 4].map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    sound.click();
                    setSmallCount(n);
                  }}
                  className={`w-9 h-9 rounded-xl font-black ${
                    smallCount === n ? 'bg-[#FFB703] text-[#3D2800]' : 'bg-[#FFF3D1] text-[#8A6D45]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-[#635D6B]">小猴是小鸭的几倍：</span>
              {[2, 3, 4, 5].map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    sound.pop();
                    setMultipleFactor(m);
                  }}
                  className={`w-9 h-9 rounded-xl font-black ${
                    multipleFactor === m ? 'bg-[#20B2A6] text-white' : 'bg-[#E8FBF8] text-[#127A71]'
                  }`}
                >
                  {m}倍
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl bg-[#FFF8E1] p-3.5 flex items-center gap-3 flex-wrap">
              <span className="font-black text-sm text-[#8A5000] w-24">小鸭 ({smallCount} 只)</span>
              <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 border-dashed border-[#F59E0B] bg-white">
                {Array.from({ length: smallCount }).map((_, i) => (
                  <span key={i} className="text-2xl">
                    🦆
                  </span>
                ))}
              </div>
              <span className="text-xs font-black text-[#B86E00]">← 把它圈成标准的「 1 份 」</span>
            </div>

            <div className="rounded-2xl bg-[#E8FBF8] p-3.5 flex items-center gap-3 flex-wrap">
              <span className="font-black text-sm text-[#127A71] w-24">
                小猴 ({smallCount * multipleFactor} 只)
              </span>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: multipleFactor }).map((_, grp) => (
                  <div
                    key={grp}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 border-dashed border-[#20B2A6] bg-white animate-pop"
                  >
                    {Array.from({ length: smallCount }).map((_, i) => (
                      <span key={i} className="text-2xl">
                        🐵
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F3EEFF] p-4 text-center space-y-1">
            <div className="text-lg font-black text-[#533899]">
              {smallCount * multipleFactor} 里面正好圈出了 <span className="text-[#FF7A59] text-2xl">{multipleFactor}</span> 个 {smallCount}！
            </div>
            <div className="text-sm font-bold text-[#635D6B]">
              求几倍用除法：{smallCount * multipleFactor} ÷ {smallCount} = {multipleFactor}（倍）　｜　求 {smallCount} 的 {multipleFactor} 倍用乘法：{smallCount} × {multipleFactor} = {smallCount * multipleFactor}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

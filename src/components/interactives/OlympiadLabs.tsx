import React, { useState } from 'react';
import { getTimesKoujue } from '../../data/generators/helpers';
import { sound } from '../../utils/sound';

// =========================================================================
// 1. 奥数：天平代换互动台（等量代换）
// =========================================================================
export const BalanceScaleLab: React.FC = () => {
  const [rabbitsPerBear, setRabbitsPerBear] = useState(3);
  const [ducksPerRabbit, setDucksPerRabbit] = useState(2);
  const [transformed, setTransformed] = useState(false);

  const totalDucks = rabbitsPerBear * ducksPerRabbit;

  return (
    <div className="toy-card p-5 space-y-5 bg-[#FFFDF9]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-[#533899]">1只🐻 =</span>
            {[2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => {
                  sound.click();
                  setRabbitsPerBear(n);
                  setTransformed(false);
                }}
                className={`px-3 py-1 rounded-xl font-black text-sm ${
                  rabbitsPerBear === n ? 'bg-[#7D62C9] text-white' : 'bg-[#F3EEFF] text-[#533899]'
                }`}
              >
                {n}只🐰
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-[#127A71]">1只🐰 =</span>
            {[2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => {
                  sound.click();
                  setDucksPerRabbit(n);
                  setTransformed(false);
                }}
                className={`px-3 py-1 rounded-xl font-black text-sm ${
                  ducksPerRabbit === n ? 'bg-[#20B2A6] text-white' : 'bg-[#E8FBF8] text-[#127A71]'
                }`}
              >
                {n}只🦆
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            sound.correct();
            setTransformed((t) => !t);
          }}
          className={`toy-btn px-5 py-2 rounded-xl font-black text-sm ${
            transformed ? 'toy-btn-cream' : 'toy-btn-violet animate-bounce'
          }`}
        >
          {transformed ? '↺ 变回小兔' : '✨ 点击施法：把每只小兔变身成小鸭！'}
        </button>
      </div>

      {/* 视觉天平 */}
      <div className="rounded-2xl bg-gradient-to-b from-[#F9F6FF] to-[#FFF6E5] border-2 border-[#E4D9FA] p-6 flex flex-col items-center">
        <div className="w-full max-w-xl flex items-end justify-between gap-4 border-b-8 border-[#C48E4B] pb-2 px-4">
          {/* 左盘 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="px-6 py-4 rounded-2xl bg-white border-2 border-[#EAD9C3] shadow-sm text-5xl">
              🐻
            </div>
            <div className="mt-1 text-xs font-black text-[#8A5000]">1 只小熊</div>
          </div>

          <div className="text-3xl font-black text-[#7D62C9] pb-6">＝</div>

          {/* 右盘 */}
          <div className="flex-[2] flex flex-col items-center">
            <div className="px-4 py-3 rounded-2xl bg-white border-2 border-[#EAD9C3] shadow-sm flex flex-wrap justify-center gap-2 min-h-[84px] items-center">
              {!transformed
                ? Array.from({ length: rabbitsPerBear }).map((_, i) => (
                    <div key={i} className="text-3xl p-1.5 rounded-xl bg-[#F3EEFF] animate-pop">
                      🐰
                    </div>
                  ))
                : Array.from({ length: rabbitsPerBear }).map((_, g) => (
                    <div
                      key={g}
                      className="flex items-center gap-1 px-2 py-1 rounded-xl bg-[#E8FBF8] border-2 border-dashed border-[#20B2A6] animate-pop"
                    >
                      {Array.from({ length: ducksPerRabbit }).map((_, d) => (
                        <span key={d} className="text-2xl">
                          🦆
                        </span>
                      ))}
                    </div>
                  ))}
            </div>
            <div className="mt-1 text-xs font-black text-[#127A71]">
              {!transformed
                ? `${rabbitsPerBear} 只小兔`
                : `${rabbitsPerBear} 组 × 每组 ${ducksPerRabbit} 只小鸭 = ${totalDucks} 只小鸭！`}
            </div>
          </div>
        </div>
        {/* 天平底座三角 */}
        <div className="w-0 h-0 border-l-[24px] border-r-[24px] border-b-[30px] border-l-transparent border-r-transparent border-b-[#9E6A2D]" />

        <div className="mt-4 text-center font-black text-base text-[#533899]">
          {transformed
            ? `💡 发现奥秘：每只小兔都变身成 ${ducksPerRabbit} 只小鸭，所以用乘法 ${rabbitsPerBear} × ${ducksPerRabbit} = ${totalDucks} 只小鸭，绝不是加法哦！`
            : '点右上角“施法变身”按钮，亲眼看看小兔怎么变成小鸭！'}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 2. 奥数：锯木头 & 种小树 & 爬楼梯 3合1 间隔实验室
// =========================================================================
export const IntervalLab: React.FC = () => {
  const [sub, setSub] = useState<'saw' | 'trees' | 'stairs'>('saw');
  const [cuts, setCuts] = useState(0);
  const [treeMode, setTreeMode] = useState<'both' | 'one' | 'none'>('both');
  const [treeGaps, setTreeGaps] = useState(4);
  const [floor, setFloor] = useState(4);

  const treeCount = treeMode === 'both' ? treeGaps + 1 : treeMode === 'one' ? treeGaps : Math.max(0, treeGaps - 1);

  return (
    <div className="toy-card p-5 space-y-4 bg-[#FFFDF9]">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            sound.click();
            setSub('saw');
          }}
          className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${sub === 'saw' ? 'toy-btn-coral' : 'toy-btn-cream'}`}
        >
          🪵 咔嚓锯木头
        </button>
        <button
          onClick={() => {
            sound.click();
            setSub('trees');
          }}
          className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${sub === 'trees' ? 'toy-btn-mint' : 'toy-btn-cream'}`}
        >
          🌳 路边种小树
        </button>
        <button
          onClick={() => {
            sound.click();
            setSub('stairs');
          }}
          className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${sub === 'stairs' ? 'toy-btn-sky' : 'toy-btn-cream'}`}
        >
          🏢 爬楼梯数层数
        </button>
      </div>

      {sub === 'saw' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-sm text-[#635D6B]">
              点击锯子锯一刀，数数【锯的次数】和【木头段数】差几！
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (cuts < 6) {
                    sound.saw();
                    setCuts((c) => c + 1);
                  }
                }}
                disabled={cuts >= 6}
                className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-sm disabled:opacity-40"
              >
                🪚 咔嚓！再锯 1 刀
              </button>
              <button
                onClick={() => {
                  sound.click();
                  setCuts(0);
                }}
                className="toy-btn toy-btn-cream px-3 py-2 rounded-xl font-bold text-xs"
              >
                ↺ 还原整根木头
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-6 flex flex-wrap items-center justify-center gap-3 min-h-[120px]">
            {Array.from({ length: cuts + 1 }).map((_, idx) => (
              <React.Fragment key={idx}>
                <div className="h-14 min-w-[64px] px-4 rounded-xl bg-gradient-to-b from-[#D99152] to-[#B86E2E] border-2 border-[#8A4E1A] text-white font-black flex items-center justify-center shadow-md animate-pop">
                  第 {idx + 1} 段
                </div>
                {idx < cuts && (
                  <div className="flex flex-col items-center text-[#FF5722] font-black text-xs">
                    <span className="text-xl">✂️</span>
                    <span>第{idx + 1}刀</span>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="rounded-2xl bg-[#E8FBF8] p-4 text-center font-black text-lg text-[#127A71]">
            锯了 <span className="text-[#FF7A59] text-2xl">{cuts}</span> 刀 ➜ 分成了{' '}
            <span className="text-[#236CA8] text-2xl">{cuts + 1}</span> 段！
            <div className="text-sm font-bold text-[#635D6B] mt-1">
              黄金规律：段数 = 锯的次数 + 1，锯的次数 = 段数 − 1！
            </div>
          </div>
        </div>
      )}

      {sub === 'trees' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2 flex-wrap">
              {[
                { k: 'both' as const, label: '两端都种' },
                { k: 'one' as const, label: '只种一端' },
                { k: 'none' as const, label: '两端都不种' }
              ].map((m) => (
                <button
                  key={m.k}
                  onClick={() => {
                    sound.click();
                    setTreeMode(m.k);
                  }}
                  className={`toy-btn px-3 py-1.5 rounded-xl font-black text-xs ${
                    treeMode === m.k ? 'toy-btn-mint' : 'toy-btn-cream'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-[#635D6B]">间隔段数：</span>
              {[3, 4, 5, 6].map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    sound.pop();
                    setTreeGaps(g);
                  }}
                  className={`w-8 h-8 rounded-lg font-black text-sm ${
                    treeGaps === g ? 'bg-[#FFB703] text-[#3D2800]' : 'bg-[#FFF3D1] text-[#8A6D45]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#ECFBF0] border-2 border-[#B6E8C3] p-6 overflow-x-auto">
            <div className="flex items-end justify-center min-w-[420px]">
              {Array.from({ length: treeGaps + 1 }).map((_, idx) => {
                const hasTree =
                  treeMode === 'both' ||
                  (treeMode === 'one' && idx < treeGaps) ||
                  (treeMode === 'none' && idx > 0 && idx < treeGaps);
                return (
                  <React.Fragment key={idx}>
                    <div className="flex flex-col items-center w-10">
                      <span className="text-3xl">{hasTree ? '🌳' : '🚩'}</span>
                      <span className="text-[10px] font-bold text-[#4A6B52]">{hasTree ? '树' : '空端点'}</span>
                    </div>
                    {idx < treeGaps && (
                      <div className="flex-1 flex flex-col items-center pb-4 min-w-[44px]">
                        <span className="text-xs font-black text-[#20B2A6]">间隔{idx + 1}</span>
                        <div className="w-full h-2 bg-[#C89F72] rounded-full" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#FEF6E4] p-4 text-center font-black text-base text-[#5C3A00]">
            共有 <span className="text-[#20B2A6] text-xl">{treeGaps}</span> 个间隔，种了{' '}
            <span className="text-[#FF7A59] text-xl">{treeCount}</span> 棵树！（
            {treeMode === 'both'
              ? '两端都种：棵数 = 间隔数 + 1'
              : treeMode === 'one'
                ? '只种一端：棵数 = 间隔数'
                : '两端都不种：棵数 = 间隔数 − 1'}
            ）
          </div>
        </div>
      )}

      {sub === 'stairs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="font-black text-sm text-[#635D6B]">点击目标楼层，看看从 1 楼爬上去实际走了几层楼梯：</span>
            {[2, 3, 4, 5, 6].map((f) => (
              <button
                key={f}
                onClick={() => {
                  sound.pop();
                  setFloor(f);
                }}
                className={`toy-btn px-3.5 py-1.5 rounded-xl font-black text-sm ${
                  floor === f ? 'toy-btn-sky' : 'toy-btn-cream'
                }`}
              >
                {f} 楼
              </button>
            ))}
          </div>

          <div className="flex flex-col-reverse items-center gap-1.5 py-2">
            {Array.from({ length: 6 }).map((_, i) => {
              const fNum = i + 1;
              const isTarget = fNum === floor;
              const climbed = fNum < floor;
              return (
                <div key={fNum} className="flex items-center gap-3 w-full max-w-sm">
                  <div
                    className={`flex-1 py-2 px-4 rounded-xl border-2 font-black flex items-center justify-between ${
                      isTarget
                        ? 'bg-[#FFE4B5] border-[#FF7A59] text-[#B83B1A]'
                        : fNum === 1
                          ? 'bg-[#E8FBF8] border-[#20B2A6] text-[#127A71]'
                          : 'bg-white border-[#EAD9C3] text-[#635D6B]'
                    }`}
                  >
                    <span>🏢 {fNum} 楼</span>
                    <span>{isTarget ? '🦊 到达！' : fNum === 1 ? '🚩 起点' : ''}</span>
                  </div>
                  <div className="w-24 text-xs font-black text-[#236CA8]">
                    {climbed ? `⬆ 第 ${fNum} 段楼梯` : ''}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#EAF6FF] p-4 text-center font-black text-base text-[#236CA8]">
            从 1 楼走到 {floor} 楼，只需要爬 <span className="text-[#FF7A59] text-2xl">{floor - 1}</span> 段楼梯！（1 楼不用爬楼梯哦！）
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 3. 奥数：移多补少搬砖机（支持探索模式 & 嵌入闯关）
// =========================================================================
interface EqualizeLabProps {
  quizMode?: boolean;
  topCount?: number;
  bottomCount?: number;
  topLabel?: string;
  bottomLabel?: string;
  onSubmitMoves?: (moves: number) => void;
}

export const EqualizeLab: React.FC<EqualizeLabProps> = ({
  quizMode = false,
  topCount = 12,
  bottomCount = 4,
  topLabel = '哥哥',
  bottomLabel = '弟弟',
  onSubmitMoves
}) => {
  const [initTop, setInitTop] = useState(topCount);
  const [initBottom, setInitBottom] = useState(bottomCount);
  const [moved, setMoved] = useState(0);

  const curTop = initTop - moved;
  const curBottom = initBottom + moved;
  const isEqual = curTop === curBottom;
  const initDiff = initTop - initBottom;

  return (
    <div className="toy-card p-5 space-y-4 bg-[#FFFDF9]">
      {!quizMode && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-[#8A7E72]">换一组数玩：</span>
          {[
            { t: 10, b: 4 },
            { t: 12, b: 4 },
            { t: 14, b: 6 },
            { t: 13, b: 3 }
          ].map((p) => (
            <button
              key={`${p.t}-${p.b}`}
              onClick={() => {
                sound.click();
                setInitTop(p.t);
                setInitBottom(p.b);
                setMoved(0);
              }}
              className="toy-btn toy-btn-cream px-3 py-1 rounded-xl font-bold text-xs"
            >
              {p.t} 块 vs {p.b} 块
            </button>
          ))}
        </div>
      )}

      {/* 两排发光积木可视化 */}
      <div className="space-y-3 rounded-2xl bg-[#FFF8EC] border-2 border-[#F1DCB9] p-4">
        {/* 上排 */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-black text-sm text-[#D94C2C] w-20">
            {topLabel} ({curTop})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: curTop }).map((_, i) => {
              const isExtra = i >= initBottom;
              return (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center font-black text-xs transition-all ${
                    isEqual
                      ? 'bg-[#CCF4EE] border-[#20B2A6] text-[#127A71]'
                      : isExtra
                        ? 'bg-[#FF9F87] border-[#D94C2C] text-white'
                        : 'bg-[#FFE4B5] border-[#E0A13A] text-[#5C3A00]'
                  }`}
                >
                  🧱
                </div>
              );
            })}
          </div>
        </div>

        {/* 下排 */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-black text-sm text-[#236CA8] w-20">
            {bottomLabel} ({curBottom})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: curBottom }).map((_, i) => {
              const isReceived = i >= initBottom;
              return (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center font-black text-xs transition-all animate-pop ${
                    isEqual
                      ? 'bg-[#CCF4EE] border-[#20B2A6] text-[#127A71]'
                      : isReceived
                        ? 'bg-[#90D1FF] border-[#236CA8] text-white'
                        : 'bg-[#FFE4B5] border-[#E0A13A] text-[#5C3A00]'
                  }`}
                >
                  🧱
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 操作控制 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => {
              if (curTop > 1) {
                sound.pop();
                setMoved((m) => m + 1);
              }
            }}
            className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-sm"
          >
            ⬇ 搬 1 块给{bottomLabel}
          </button>
          <button
            onClick={() => {
              if (moved > 0) {
                sound.click();
                setMoved((m) => m - 1);
              }
            }}
            disabled={moved === 0}
            className="toy-btn toy-btn-cream px-3 py-2 rounded-xl font-bold text-sm disabled:opacity-40"
          >
            ⬆ 搬回 1 块
          </button>
          <button
            onClick={() => {
              sound.click();
              setMoved(0);
            }}
            className="toy-btn toy-btn-cream px-3 py-2 rounded-xl font-bold text-xs"
          >
            ↺ 重置
          </button>
        </div>

        <div className="text-sm font-black text-[#533899]">
          已搬动：<span className="text-2xl text-[#FF7A59]">{moved}</span> 块
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#E8FBF8] p-3.5">
        {isEqual ? (
          <div className="font-black text-[#127A71] text-base">
            🎉 齐平啦！现在两人都是 {curTop} 块！原来相差 {initDiff} 块，把多出来的平分一半：{initDiff} ÷ 2 = {moved} 块！
          </div>
        ) : (
          <div className="font-bold text-[#635D6B] text-sm">
            现在{curTop > curBottom ? `${topLabel}比${bottomLabel}多 ${curTop - curBottom} 块` : `${bottomLabel}反超啦！多出 ${curBottom - curTop} 块，退回一点试试`}
          </div>
        )}

        {quizMode && onSubmitMoves && (
          <button
            onClick={() => onSubmitMoves(isEqual ? moved : -1)}
            className="toy-btn toy-btn-mint px-5 py-2 rounded-xl font-black text-sm"
          >
            搬齐啦！提交 ✓
          </button>
        )}
      </div>
    </div>
  );
};

// =========================================================================
// 4. 奥数：交互竖式谜密码锁（支持嵌入闯关 & 独立游玩）
// =========================================================================
interface VerticalPuzzleLabProps {
  op?: '+' | '-';
  top?: [number | null, number | null];
  bottom?: [number | null, number | null];
  result?: [number | null, number | null];
  onSubmitFill?: (filled: Record<string, number>) => void;
}

export const VerticalPuzzleLab: React.FC<VerticalPuzzleLabProps> = ({
  op = '+',
  top = [3, null],
  bottom = [null, 8],
  result = [6, 5],
  onSubmitFill
}) => {
  const [filled, setFilled] = useState<Record<string, number>>({});
  const [activeSlot, setActiveSlot] = useState<string | null>(() => {
    if (top[1] === null) return 'top-1';
    if (top[0] === null) return 'top-0';
    if (bottom[1] === null) return 'bottom-1';
    if (bottom[0] === null) return 'bottom-0';
    return null;
  });

  const requiredSlots: string[] = [];
  if (top[0] === null) requiredSlots.push('top-0');
  if (top[1] === null) requiredSlots.push('top-1');
  if (bottom[0] === null) requiredSlots.push('bottom-0');
  if (bottom[1] === null) requiredSlots.push('bottom-1');
  if (result[0] === null) requiredSlots.push('res-0');
  if (result[1] === null) requiredSlots.push('res-1');

  const allFilled = requiredSlots.every((k) => filled[k] !== undefined);

  const renderCell = (val: number | null, slotKey: string) => {
    if (val !== null) {
      return <span className="w-14 h-14 flex items-center justify-center text-4xl font-black text-[#2D2A32]">{val}</span>;
    }
    const isSelected = activeSlot === slotKey;
    const chosen = filled[slotKey];
    return (
      <button
        onClick={() => {
          sound.click();
          setActiveSlot(slotKey);
        }}
        className={`w-14 h-14 rounded-2xl border-3 text-3xl font-black flex items-center justify-center transition-all ${
          isSelected
            ? 'bg-[#FFF3D1] border-[#FF7A59] ring-4 ring-[#FFD2C4] scale-105 text-[#D94C2C]'
            : chosen !== undefined
              ? 'bg-[#E8FBF8] border-[#20B2A6] text-[#127A71]'
              : 'bg-white border-dashed border-[#B5A99B] text-[#B5A99B]'
        }`}
      >
        {chosen !== undefined ? chosen : '?'}
      </button>
    );
  };

  return (
    <div className="toy-card p-5 bg-[#FFFDF9] flex flex-col items-center space-y-5">
      {/* 竖式展示 */}
      <div className="bg-[#FFF8EC] border-2 border-[#F0D9B5] rounded-2xl px-8 py-5 inline-flex flex-col items-end font-mono">
        <div className="flex items-center gap-2">
          <span className="w-10" />
          {renderCell(top[0], 'top-0')}
          {renderCell(top[1], 'top-1')}
        </div>
        <div className="flex items-center gap-2 border-b-4 border-[#2D2A32] pb-2 mt-2">
          <span className="w-10 text-center text-4xl font-black text-[#FF7A59]">{op}</span>
          {renderCell(bottom[0], 'bottom-0')}
          {renderCell(bottom[1], 'bottom-1')}
        </div>
        <div className="flex items-center gap-2 pt-2">
          <span className="w-10" />
          {renderCell(result[0], 'res-0')}
          {renderCell(result[1], 'res-1')}
        </div>
      </div>

      {/* 0~9 数字按键板 */}
      <div className="w-full max-w-sm space-y-2">
        <div className="text-xs font-bold text-center text-[#8A7E72]">
          先点上面的问号方框，再点下面数字键填入：
        </div>
        <div className="grid grid-cols-5 gap-2">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => {
                if (!activeSlot) return;
                sound.pop();
                const next = { ...filled, [activeSlot]: num };
                setFilled(next);
                // Auto advance to next empty slot
                const nextEmpty = requiredSlots.find((k) => next[k] === undefined);
                if (nextEmpty) setActiveSlot(nextEmpty);
              }}
              className="toy-btn toy-btn-cream h-12 rounded-xl font-black text-xl hover:bg-[#FFF0D4]"
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {onSubmitFill && (
        <button
          onClick={() => onSubmitFill(filled)}
          disabled={!allFilled}
          className="toy-btn toy-btn-coral px-7 py-2.5 rounded-xl font-black text-base disabled:opacity-40"
        >
          解锁密码竖式 ✓
        </button>
      )}
    </div>
  );
};

// =========================================================================
// 5. 奥数：交互三角形魔法数阵图（支持嵌入闯关 & 自由探索）
// =========================================================================
interface NumberGridLabProps {
  quizMode?: boolean;
  targetSum?: number;
  given?: (number | null)[]; // length 6: [top, leftMid, bottomLeft, bottomMid, bottomRight, rightMid]
  pool?: number[];
  onSubmitGrid?: (nodes: (number | null)[]) => void;
}

export const NumberGridLab: React.FC<NumberGridLabProps> = ({
  quizMode = false,
  targetSum = 9,
  given = [1, null, 2, null, 3, null],
  pool = [4, 5, 6],
  onSubmitGrid
}) => {
  const [nodes, setNodes] = useState<(number | null)[]>(() => [...given]);
  const [selectedNum, setSelectedNum] = useState<number | null>(pool[0] ?? null);

  const usedCustom = nodes.filter((v, idx) => given[idx] === null && v !== null) as number[];
  const availablePool = pool.filter((n) => !usedCustom.includes(n));

  // Triangle 3 sides:
  // Left: 0, 1, 2 | Bottom: 2, 3, 4 | Right: 4, 5, 0
  const sideSum = (idxs: [number, number, number]) => {
    const vals = idxs.map((i) => nodes[i]);
    if (vals.some((v) => v === null)) return null;
    return (vals[0] ?? 0) + (vals[1] ?? 0) + (vals[2] ?? 0);
  };

  const sLeft = sideSum([0, 1, 2]);
  const sBottom = sideSum([2, 3, 4]);
  const sRight = sideSum([4, 5, 0]);
  const allBalanced = sLeft === targetSum && sBottom === targetSum && sRight === targetSum;

  const handleNodeClick = (idx: number) => {
    if (given[idx] !== null) return; // locked given node
    if (nodes[idx] !== null) {
      // remove number back to pool
      sound.click();
      const removed = nodes[idx];
      setNodes((prev) => prev.map((v, i) => (i === idx ? null : v)));
      setSelectedNum(removed);
      return;
    }
    if (selectedNum !== null) {
      sound.pop();
      const next = nodes.map((v, i) => (i === idx ? selectedNum : v));
      setNodes(next);
      const nextAvail = pool.filter((n) => {
        const used = next.filter((val, ii) => given[ii] === null && val !== null);
        return !used.includes(n);
      });
      setSelectedNum(nextAvail[0] ?? null);
    }
  };

  const coords: [number, number][] = [
    [160, 32],   // 0: top vertex
    [95, 118],   // 1: left mid
    [30, 204],   // 2: bottom-left vertex
    [160, 204],  // 3: bottom mid
    [290, 204],  // 4: bottom-right vertex
    [225, 118]   // 5: right mid
  ];

  return (
    <div className="toy-card p-5 bg-[#FFFDF9] flex flex-col items-center space-y-4">
      <div className="text-center">
        <span className="px-4 py-1.5 rounded-full bg-[#F3EEFF] text-[#533899] font-black text-sm">
          🔮 目标：让三角形每条边上 3 个数相加都等于 {targetSum}
        </span>
      </div>

      {/* SVG 三角形连线 + 交互圆形节点 */}
      <div className="relative" style={{ width: 320, height: 245 }}>
        <svg width="320" height="245" className="absolute inset-0 pointer-events-none">
          <polygon
            points="160,32 30,204 290,204"
            fill="none"
            stroke={allBalanced ? '#20B2A6' : '#E2C9A6'}
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </svg>

        {/* 每条边实时和标签 */}
        <div
          className={`absolute left-3 top-20 px-2 py-0.5 rounded-full text-xs font-black ${
            sLeft === targetSum ? 'bg-[#20B2A6] text-white' : 'bg-[#FFF3D1] text-[#8A5000]'
          }`}
        >
          左边和: {sLeft ?? '?'}
        </div>
        <div
          className={`absolute right-3 top-20 px-2 py-0.5 rounded-full text-xs font-black ${
            sRight === targetSum ? 'bg-[#20B2A6] text-white' : 'bg-[#FFF3D1] text-[#8A5000]'
          }`}
        >
          右边和: {sRight ?? '?'}
        </div>
        <div
          className={`absolute left-1/2 -translate-x-1/2 bottom-0 px-2.5 py-0.5 rounded-full text-xs font-black ${
            sBottom === targetSum ? 'bg-[#20B2A6] text-white' : 'bg-[#FFF3D1] text-[#8A5000]'
          }`}
        >
          底边和: {sBottom ?? '?'}
        </div>

        {coords.map(([cx, cy], idx) => {
          const isLocked = given[idx] !== null;
          const val = nodes[idx];
          return (
            <button
              key={idx}
              onClick={() => handleNodeClick(idx)}
              style={{ left: cx - 26, top: cy - 26 }}
              className={`absolute w-[52px] h-[52px] rounded-full border-3 font-black text-2xl flex items-center justify-center transition-all shadow-md ${
                isLocked
                  ? 'bg-[#FFE4B5] border-[#D98218] text-[#5C3A00] cursor-default'
                  : val !== null
                    ? 'bg-[#E8FBF8] border-[#20B2A6] text-[#127A71] hover:scale-105'
                    : 'bg-white border-dashed border-[#7D62C9] text-[#7D62C9] hover:bg-[#F3EEFF] hover:scale-110'
              }`}
            >
              {val ?? '?'}
            </button>
          );
        })}
      </div>

      {/* 待放数字卡池 */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs font-bold text-[#635D6B]">数字卡（先点卡，再点空圈；点已放圆圈可收回）：</span>
        {availablePool.map((n) => (
          <button
            key={n}
            onClick={() => {
              sound.click();
              setSelectedNum(n);
            }}
            className={`toy-btn w-12 h-12 rounded-2xl font-black text-xl ${
              selectedNum === n ? 'toy-btn-violet ring-4 ring-[#DDD0FF]' : 'toy-btn-cream'
            }`}
          >
            {n}
          </button>
        ))}
        {availablePool.length === 0 && (
          <span className="text-xs font-black text-[#127A71]">全部数字卡已放完！</span>
        )}
        <button
          onClick={() => {
            sound.click();
            setNodes([...given]);
            setSelectedNum(pool[0] ?? null);
          }}
          className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-bold text-xs"
        >
          ↺ 重摆
        </button>
      </div>

      {allBalanced && !quizMode && (
        <div className="rounded-xl bg-[#E8FBF8] px-4 py-2 font-black text-[#127A71] animate-pop">
          🎉 太神奇啦！三条边全部亮绿灯，和都是 {targetSum}！
        </div>
      )}

      {quizMode && onSubmitGrid && (
        <button
          onClick={() => onSubmitGrid(nodes)}
          disabled={nodes.some((n) => n === null)}
          className="toy-btn toy-btn-coral px-6 py-2.5 rounded-xl font-black text-base disabled:opacity-40"
        >
          摆好啦！检验魔法三角形 ✓
        </button>
      )}
    </div>
  );
};

// =========================================================================
// 6. 9×9 乘法秘密探索表（第七单元《做个乘法表》+ 教具箱）
// =========================================================================
export const MultiplicationTableLab: React.FC = () => {
  const [selected, setSelected] = useState<[number, number]>([7, 8]);
  const [highlightMode, setHighlightMode] = useState<'none' | 'squares' | 'nines' | 'same24' | 'sym'>('none');

  const [sr, sc] = selected;
  const prod = sr * sc;

  return (
    <div className="toy-card p-5 space-y-4 bg-[#FFFDF9]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-black text-base text-[#2D2A32]">✨ 探索 9×9 乘法表里的神秘规律</div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { k: 'none' as const, label: '自由点击' },
            { k: 'squares' as const, label: '🌟 双胞胎数(斜对角)' },
            { k: 'nines' as const, label: '🔮 9的口诀秘密' },
            { k: 'same24' as const, label: '👯 积=24的好朋友' },
            { k: 'sym' as const, label: '🔄 交换律镜像' }
          ].map((btn) => (
            <button
              key={btn.k}
              onClick={() => {
                sound.pop();
                setHighlightMode(btn.k);
              }}
              className={`toy-btn px-3 py-1.5 rounded-xl font-black text-xs ${
                highlightMode === btn.k ? 'toy-btn-sun' : 'toy-btn-cream'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* 选中格子的即时解读 */}
      <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="font-black text-xl text-[#D94C2C]">
          {sr} × {sc} = {prod}
          <span className="ml-3 text-base text-[#533899]">口诀：【{getTimesKoujue(sr, sc)}】</span>
        </div>
        <div className="text-xs font-bold text-[#635D6B]">
          {highlightMode === 'squares'
            ? '看斜对角：1, 4, 9, 16, 25, 36, 49, 64, 81 都是两个相同数相乘，只能写一道乘法算式！'
            : highlightMode === 'nines'
              ? '9 的每一格，十位和个位加起来全都等于 9（如 1+8=9，2+7=9，7+2=9）！'
              : highlightMode === 'same24'
                ? '找到四个 24 了吗？三八二十四（3×8, 8×3）和四六二十四（4×6, 6×4）！'
                : highlightMode === 'sym'
                  ? `看！${sr}×${sc} 和 ${sc}×${sr} 关于斜对角线完全对称，积都是 ${prod}！`
                  : `它还能解开两道除法：${prod} ÷ ${sr} = ${sc}，${prod} ÷ ${sc} = ${sr}！`}
        </div>
      </div>

      {/* 9×9 网格（手机端紧凑全屏可见，iPad 端大格点按） */}
      <div className="overflow-x-auto -mx-1 px-1">
        <div className="grid grid-cols-10 gap-0.5 sm:gap-1 min-w-[300px]">
          <div className="h-8 sm:h-9 rounded-md sm:rounded-lg bg-[#FF7A59] text-white font-black text-xs sm:text-sm flex items-center justify-center">
            ×
          </div>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => (
            <div
              key={`h-${c}`}
              className="h-8 sm:h-9 rounded-md sm:rounded-lg bg-[#FFE8DC] text-[#B84A24] font-black text-xs sm:text-sm flex items-center justify-center"
            >
              {c}
            </div>
          ))}

          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((r) => (
            <React.Fragment key={`row-${r}`}>
              <div className="h-8 sm:h-9 rounded-md sm:rounded-lg bg-[#FFE8DC] text-[#B84A24] font-black text-xs sm:text-sm flex items-center justify-center">
                {r}
              </div>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => {
                const v = r * c;
                const isSel = r === sr && c === sc;
                const isMirror = highlightMode === 'sym' && r === sc && c === sr;
                const isSpecial =
                  (highlightMode === 'squares' && r === c) ||
                  (highlightMode === 'nines' && (r === 9 || c === 9)) ||
                  (highlightMode === 'same24' && v === 24);

                return (
                  <button
                    key={`${r}-${c}`}
                    onClick={() => {
                      sound.click();
                      setSelected([r, c]);
                    }}
                    className={`h-8 sm:h-9 rounded-md sm:rounded-lg font-black text-xs sm:text-sm transition-all ${
                      isSel
                        ? 'bg-[#FF7A59] text-white scale-105 shadow-md z-10'
                        : isMirror
                          ? 'bg-[#20B2A6] text-white scale-105 shadow-md'
                          : isSpecial
                            ? 'bg-[#FFD166] text-[#4A3100] ring-2 ring-[#E5A000]'
                            : 'bg-white border border-[#EFE3D0] text-[#3F3A47] hover:bg-[#FFF6E5]'
                    }`}
                  >
                    {v}
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

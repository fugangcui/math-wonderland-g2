import React, { useState } from 'react';
import { sound } from '../../utils/sound';

const PRESETS = [
  { label: '进位加：28 + 16', a: 28, b: 16, op: '+' as const },
  { label: '进位加：37 + 25', a: 37, b: 25, op: '+' as const },
  { label: '退位减：53 − 27', a: 53, b: 27, op: '-' as const },
  { label: '退位减：62 − 38', a: 62, b: 38, op: '-' as const }
];

export const BaseTenLab: React.FC = () => {
  const [op, setOp] = useState<'+' | '-'>('+');
  const [a, setA] = useState(28);
  const [b, setB] = useState(16);
  const [bundled, setBundled] = useState(false);
  const [borrowed, setBorrowed] = useState(false);

  const aT = Math.floor(a / 10);
  const aO = a % 10;
  const bT = Math.floor(b / 10);
  const bO = b % 10;

  const needsCarry = op === '+' && aO + bO >= 10;
  const needsBorrow = op === '-' && a >= b && aO < bO;
  const result = op === '+' ? a + b : Math.max(0, a - b);

  const selectPreset = (p: (typeof PRESETS)[number]) => {
    sound.click();
    setOp(p.op);
    setA(p.a);
    setB(p.b);
    setBundled(false);
    setBorrowed(false);
  };

  const resetAction = (nextA: number, nextB: number, nextOp: '+' | '-') => {
    setA(nextA);
    setB(nextB);
    setOp(nextOp);
    setBundled(false);
    setBorrowed(false);
  };

  const totalRawOnes = op === '+' ? aO + bO : aO;
  const displayTens =
    op === '+'
      ? aT + bT + (bundled && needsCarry ? 1 : 0)
      : borrowed && needsBorrow
        ? aT - 1
        : aT;
  const displayOnes =
    op === '+'
      ? bundled && needsCarry
        ? totalRawOnes - 10
        : totalRawOnes
      : borrowed && needsBorrow
        ? aO + 10
        : aO;

  return (
    <div className="space-y-5">
      {/* 顶部经典例题快捷切换 */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-[#635D6B]">课本例题：</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => selectPreset(p)}
            className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl text-sm font-bold hover:bg-[#FFF0D4]"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* 自由调数控制条 */}
      <div className="toy-card-soft p-4 flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#8A7E72]">第一个数</span>
          <button
            onClick={() => {
              sound.click();
              resetAction(Math.max(11, a - 1), b, op);
            }}
            className="w-8 h-8 rounded-lg bg-[#FFE8DC] font-black text-[#D94C2C]"
          >
            −
          </button>
          <span className="text-2xl font-black w-12 text-center text-[#2D2A32]">{a}</span>
          <button
            onClick={() => {
              sound.click();
              resetAction(Math.min(89, a + 1), b, op);
            }}
            className="w-8 h-8 rounded-lg bg-[#FFE8DC] font-black text-[#D94C2C]"
          >
            +
          </button>
        </div>

        <div className="flex rounded-xl overflow-hidden border-2 border-[#EAD9C3]">
          <button
            onClick={() => {
              sound.click();
              resetAction(a, b, '+');
            }}
            className={`px-4 py-1.5 font-black text-lg ${op === '+' ? 'bg-[#FF7A59] text-white' : 'bg-white text-[#635D6B]'}`}
          >
            ＋
          </button>
          <button
            onClick={() => {
              sound.click();
              const safeA = Math.max(a, b + 5);
              resetAction(Math.min(95, safeA), b, '-');
            }}
            className={`px-4 py-1.5 font-black text-lg ${op === '-' ? 'bg-[#3E9CE6] text-white' : 'bg-white text-[#635D6B]'}`}
          >
            −
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#8A7E72]">第二个数</span>
          <button
            onClick={() => {
              sound.click();
              resetAction(a, Math.max(1, b - 1), op);
            }}
            className="w-8 h-8 rounded-lg bg-[#DCF0FF] font-black text-[#236CA8]"
          >
            −
          </button>
          <span className="text-2xl font-black w-12 text-center text-[#2D2A32]">{b}</span>
          <button
            onClick={() => {
              sound.click();
              const maxB = op === '-' ? Math.max(1, a - 1) : Math.min(99 - a, 59);
              resetAction(a, Math.min(maxB, b + 1), op);
            }}
            className="w-8 h-8 rounded-lg bg-[#DCF0FF] font-black text-[#236CA8]"
          >
            +
          </button>
        </div>
      </div>

      {/* 核心互动舞台：左边小棒工坊，右边同步竖式 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 toy-card p-5 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="font-black text-lg text-[#2D2A32]">
              🪵 小棒操作台：{op === '+' ? '合起来满 10 根就能捆成 1 捆！' : `从 ${a} 根里拿走 ${b} 根`}
            </h4>
            {needsCarry && !bundled && (
              <button
                onClick={() => {
                  sound.correct();
                  setBundled(true);
                }}
                className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-sm animate-bounce"
              >
                ✨ 满十进一！把 10 根捆成 1 捆
              </button>
            )}
            {needsBorrow && !borrowed && (
              <button
                onClick={() => {
                  sound.pop();
                  setBorrowed(true);
                }}
                className="toy-btn toy-btn-sky px-4 py-2 rounded-xl font-black text-sm animate-bounce"
              >
                🪄 个位不够减！拆开 1 捆变 10 根
              </button>
            )}
            {(bundled || borrowed) && (
              <button
                onClick={() => {
                  sound.click();
                  setBundled(false);
                  setBorrowed(false);
                }}
                className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-bold text-xs"
              >
                ↺ 还原演示
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* 十位区 */}
            <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F5DDA9] p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-black text-[#B86E00]">十位（每捆 10 根）</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFB703] text-[#3D2800] font-black text-sm">
                  {displayTens} 捆
                </span>
              </div>
              <div className="flex flex-wrap gap-2 min-h-[74px] items-end">
                {Array.from({ length: displayTens }).map((_, idx) => {
                  const isNewBundle = op === '+' && bundled && idx === displayTens - 1;
                  const isRemoved = op === '-' && idx >= displayTens - bT;
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col items-center p-1.5 rounded-xl border-2 transition-all ${
                        isNewBundle
                          ? 'bg-[#FFE0B2] border-[#FF7A59] scale-110 animate-pop'
                          : isRemoved
                            ? 'bg-white/40 border-dashed border-[#D3C4B0] opacity-45'
                            : 'bg-[#FFE9B8] border-[#E8A938]'
                      }`}
                    >
                      <div className="flex gap-0.5">
                        <div className="w-1.5 h-10 bg-[#D98218] rounded-full" />
                        <div className="w-1.5 h-10 bg-[#F09A28] rounded-full" />
                        <div className="w-1.5 h-10 bg-[#D98218] rounded-full" />
                      </div>
                      <span className="text-[10px] font-black text-[#8A5000] mt-0.5">10</span>
                    </div>
                  );
                })}
              </div>
              {op === '-' && (
                <p className="text-xs font-bold text-[#8A6D45] mt-2">
                  虚线表示减去的 {bT} 捆，还剩 {Math.max(0, displayTens - bT)} 捆！
                </p>
              )}
            </div>

            {/* 个位区 */}
            <div className="rounded-2xl bg-[#ECF9F7] border-2 border-[#B8EAE4] p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-black text-[#127A71]">个位（单根小棒）</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#20B2A6] text-white font-black text-sm">
                  {displayOnes} 根
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 min-h-[74px] items-end">
                {Array.from({ length: displayOnes }).map((_, idx) => {
                  const isBorrowedStick = op === '-' && borrowed && idx >= aO;
                  const isRemoved = op === '-' && (borrowed || !needsBorrow) && idx >= displayOnes - bO;
                  return (
                    <div
                      key={idx}
                      className={`w-2.5 h-11 rounded-full transition-all ${
                        isRemoved
                          ? 'bg-[#C4DBD8] border border-dashed border-[#6D9D97] opacity-40'
                          : isBorrowedStick
                            ? 'bg-[#3E9CE6] animate-pop'
                            : 'bg-[#20B2A6]'
                      }`}
                    />
                  );
                })}
              </div>
              {op === '+' && needsCarry && !bundled && (
                <p className="text-xs font-black text-[#D94C2C] mt-2">
                  哇！个位有 {totalRawOnes} 根，超过 10 根啦！快点上面按钮捆成一捆！
                </p>
              )}
              {op === '-' && needsBorrow && !borrowed && (
                <p className="text-xs font-black text-[#236CA8] mt-2">
                  个位只有 {aO} 根，不够拿走 {bO} 根！快去十位借 1 捆拆开！
                </p>
              )}
              {op === '-' && (borrowed || !needsBorrow) && (
                <p className="text-xs font-bold text-[#127A71] mt-2">
                  {displayOnes} 根拿走 {bO} 根，还剩 {displayOnes - bO} 根！
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 右侧同步标准竖式 */}
        <div className="toy-card p-5 flex flex-col items-center justify-center bg-[#FFFDF8]">
          <div className="text-sm font-black text-[#8A7E72] mb-2">同步标准竖式</div>
          <div className="font-mono text-4xl font-black tracking-widest leading-tight text-[#2D2A32]">
            <div className="flex justify-end items-center relative">
              <span className="w-10 text-center relative">
                {op === '-' && borrowed && needsBorrow && (
                  <span className="absolute -top-4 left-3.5 text-xl text-[#3E9CE6] animate-pop">•</span>
                )}
                {aT}
              </span>
              <span className="w-10 text-center">{aO}</span>
            </div>
            <div className="flex justify-end items-center border-b-4 border-[#2D2A32] pb-2 relative">
              <span className="w-8 text-center text-[#FF7A59]">{op}</span>
              <span className="w-10 text-center relative">
                {bT > 0 ? bT : ''}
                {op === '+' && bundled && needsCarry && (
                  <span className="absolute -bottom-1 right-0 text-sm font-black text-[#FF5722] bg-[#FFE8DC] px-1 rounded animate-pop">
                    1
                  </span>
                )}
              </span>
              <span className="w-10 text-center">{bO}</span>
            </div>
            <div className="flex justify-end items-center pt-2 text-[#18A979]">
              <span className="w-10 text-center">{Math.floor(result / 10) || ''}</span>
              <span className="w-10 text-center">{result % 10}</span>
            </div>
          </div>
          <div className="mt-4 text-center text-xs font-bold text-[#635D6B] bg-[#FEF3DF] px-3 py-2 rounded-xl">
            {op === '+'
              ? needsCarry
                ? `满十进一：${aO}+${bO}=${aO + bO}，写 ${result % 10} 进 1！`
                : `个位不进位，十位直接相加得 ${result}！`
              : needsBorrow
                ? `退一当十：个位借 1 变 ${aO + 10}−${bO}=${result % 10}，十位 ${aT}−1−${bT}=${Math.floor(result / 10)}！`
                : `个位够减，直接相减得 ${result}！`}
          </div>
        </div>
      </div>
    </div>
  );
};

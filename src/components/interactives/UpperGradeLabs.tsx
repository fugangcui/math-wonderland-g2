import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { UnitMeta } from '../../types';
import { sound } from '../../utils/sound';

// =============== 1. Clock & Elapsed Time Lab (2B / 3A) ===============
export const ClockTimeLab: React.FC = () => {
  const [totalMin, setTotalMin] = useState(8 * 60 + 15); // 08:15
  const [is24h, setIs24h] = useState(true);

  const normalized = ((totalMin % 1440) + 1440) % 1440;
  const h24 = Math.floor(normalized / 60);
  const m = normalized % 60;
  const h12 = h24 % 12 || 12;
  const period = h24 < 6 ? '凌晨' : h24 < 12 ? '上午' : h24 < 18 ? '下午' : '晚上';

  const minAngle = m * 6;
  const hourAngle = (h24 % 12) * 30 + m * 0.5;

  const shift = (delta: number) => {
    sound.click();
    setTotalMin((v) => v + delta);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
        <svg viewBox="0 0 180 180" className="w-40 h-40 shrink-0">
          <circle cx="90" cy="90" r="82" fill="#FFFDF8" stroke="#E6C99E" strokeWidth="6" />
          {Array.from({ length: 12 }).map((_, i) => {
            const ang = ((i + 1) * 30 - 90) * (Math.PI / 180);
            const x = 90 + Math.cos(ang) * 63;
            const y = 90 + Math.sin(ang) * 63;
            return (
              <text key={i} x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="900" fill="#5C4D3C">
                {i + 1}
              </text>
            );
          })}
          {/* Hour hand */}
          <line
            x1="90"
            y1="90"
            x2={90 + Math.sin((hourAngle * Math.PI) / 180) * 42}
            y2={90 - Math.cos((hourAngle * Math.PI) / 180) * 42}
            stroke="#FF7A59"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Minute hand */}
          <line
            x1="90"
            y1="90"
            x2={90 + Math.sin((minAngle * Math.PI) / 180) * 58}
            y2={90 - Math.cos((minAngle * Math.PI) / 180) * 58}
            stroke="#20B2A6"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="90" cy="90" r="5" fill="#2D2A32" />
        </svg>

        <div className="space-y-3 text-center sm:text-left">
          <div className="text-3xl font-black text-[#2D2A32] font-mono">
            {is24h
              ? `${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')}`
              : `${period} ${h12}:${String(m).padStart(2, '0')}`}
          </div>
          <div className="text-xs font-bold text-[#7A7168]">
            对照：{is24h ? `${period} ${h12}:${String(m).padStart(2, '0')}` : `24时制 ${String(h24).padStart(2, '0')}:${String(m).padStart(2, '0')}`}
          </div>
          <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
            <button onClick={() => shift(-15)} className="toy-btn toy-btn-cream px-2.5 py-1.5 rounded-xl text-xs font-black whitespace-nowrap">−15分</button>
            <button onClick={() => shift(5)} className="toy-btn toy-btn-mint px-2.5 py-1.5 rounded-xl text-xs font-black whitespace-nowrap">+5分</button>
            <button onClick={() => shift(15)} className="toy-btn toy-btn-mint px-2.5 py-1.5 rounded-xl text-xs font-black whitespace-nowrap">+15分</button>
            <button onClick={() => shift(60)} className="toy-btn toy-btn-coral px-2.5 py-1.5 rounded-xl text-xs font-black whitespace-nowrap">+1小时</button>
            <button
              onClick={() => {
                sound.click();
                setIs24h((v) => !v);
              }}
              className="toy-btn toy-btn-violet px-2.5 py-1.5 rounded-xl text-xs font-black whitespace-nowrap"
            >
              切换{is24h ? '12时' : '24时'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// =============== 2. Fraction · Decimal · Percent Pie Lab (3B / 5A / 5B / 6A) ===============
export const FractionPieLab: React.FC = () => {
  const [den, setDen] = useState(4);
  const [num, setNum] = useState(3);

  const safeNum = Math.min(num, den);
  const pct = Math.round((safeNum / den) * 1000) / 10;
  const dec = Number((safeNum / den).toFixed(3));

  const slices = Array.from({ length: den }).map((_, i) => {
    const start = (i * 2 * Math.PI) / den - Math.PI / 2;
    const end = ((i + 1) * 2 * Math.PI) / den - Math.PI / 2;
    const x1 = 80 + 70 * Math.cos(start);
    const y1 = 80 + 70 * Math.sin(start);
    const x2 = 80 + 70 * Math.cos(end);
    const y2 = 80 + 70 * Math.sin(end);
    const largeArc = end - start > Math.PI ? 1 : 0;
    const d = `M 80 80 L ${x1} ${y1} A 70 70 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const filled = i < safeNum;
    return (
      <path
        key={i}
        d={d}
        fill={filled ? '#FF9F43' : '#FFF4E2'}
        stroke="#FFFFFF"
        strokeWidth="2.5"
        className="cursor-pointer transition-colors"
        onClick={() => {
          sound.click();
          setNum(i + 1 === safeNum ? Math.max(0, i) : i + 1);
        }}
      />
    );
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg viewBox="0 0 160 160" className="w-40 h-40 shrink-0">
          {slices}
          <circle cx="80" cy="80" r="70" fill="none" stroke="#E6C99E" strokeWidth="3" />
        </svg>

        <div className="space-y-3 flex-1 w-full max-w-xs">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[#FFF4E0] p-2">
              <div className="text-[11px] font-bold text-[#9C6400]">分数</div>
              <div className="text-xl font-black text-[#D4560A]">{safeNum}/{den}</div>
            </div>
            <div className="rounded-xl bg-[#E8FBF8] p-2">
              <div className="text-[11px] font-bold text-[#127A71]">小数</div>
              <div className="text-xl font-black text-[#127A71]">{dec}</div>
            </div>
            <div className="rounded-xl bg-[#F3EEFF] p-2">
              <div className="text-[11px] font-bold text-[#5C3EA8]">百分数</div>
              <div className="text-xl font-black text-[#5C3EA8]">{pct}%</div>
            </div>
          </div>

          <div className="space-y-2 text-xs font-black text-[#5C5464]">
            <label className="block">
              <div className="flex justify-between mb-1">
                <span>分母（平均分成几份）</span>
                <span className="text-[#20B2A6]">{den} 份</span>
              </div>
              <input
                type="range"
                min={2}
                max={12}
                value={den}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setDen(next);
                  if (num > next) setNum(next);
                }}
                className="w-full accent-[#20B2A6]"
              />
            </label>
            <label className="block">
              <div className="flex justify-between mb-1">
                <span>分子（点亮其中几份）</span>
                <span className="text-[#FF7A59]">{safeNum} 份</span>
              </div>
              <input
                type="range"
                min={0}
                max={den}
                value={safeNum}
                onChange={(e) => setNum(Number(e.target.value))}
                className="w-full accent-[#FF7A59]"
              />
            </label>
          </div>
          <div className="text-[11px] font-bold text-[#7A7168]">
            💡 等值分数：{safeNum}/{den} = {safeNum * 2}/{den * 2} = {safeNum * 3}/{den * 3}
          </div>
        </div>
      </div>
    </div>
  );
};

// =============== 3. Perimeter, Area & Circle Lab (3A / 3B / 5A / 6A) ===============
export const PerimeterAreaLab: React.FC = () => {
  const [shape, setShape] = useState<'rect' | 'tri' | 'circle'>('rect');
  const [a, setA] = useState(6);
  const [b, setB] = useState(4);

  const perimeter =
    shape === 'rect' ? (a + b) * 2 : shape === 'circle' ? Number((2 * 3.14 * a).toFixed(2)) : null;
  const area =
    shape === 'rect'
      ? a * b
      : shape === 'tri'
        ? Number(((a * b) / 2).toFixed(1))
        : Number((3.14 * a * a).toFixed(2));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-1.5">
        {[
          { k: 'rect' as const, label: '长方形' },
          { k: 'tri' as const, label: '三角形' },
          { k: 'circle' as const, label: '圆形 (π≈3.14)' }
        ].map((s) => (
          <button
            key={s.k}
            onClick={() => {
              sound.click();
              setShape(s.k);
            }}
            className={`toy-btn px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap ${
              shape === s.k ? 'toy-btn-mint' : 'toy-btn-cream'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
        <div className="w-44 h-36 rounded-2xl bg-[#FFFDF8] border-2 border-[#EFE0C9] flex items-center justify-center p-3">
          {shape === 'rect' && (
            <div
              className="border-3 border-[#20B2A6] bg-[#CCF4EE]/70 rounded-md flex items-center justify-center font-black text-xs text-[#127A71] transition-all"
              style={{ width: `${Math.min(130, a * 12)}px`, height: `${Math.min(100, b * 12)}px` }}
            >
              {a} × {b}
            </div>
          )}
          {shape === 'tri' && (
            <svg viewBox="0 0 140 110" className="w-36 h-28">
              <polygon
                points={`${70 - a * 5},95 ${70 + a * 5},95 70,${95 - b * 8}`}
                fill="#FFE1D4"
                stroke="#FF7A59"
                strokeWidth="3"
              />
              <line x1="70" y1={95 - b * 8} x2="70" y2="95" stroke="#7D62C9" strokeWidth="2" strokeDasharray="4 3" />
              <text x="70" y="108" textAnchor="middle" fontSize="11" fontWeight="900" fill="#5C5464">
                底={a} 高={b}
              </text>
            </svg>
          )}
          {shape === 'circle' && (
            <svg viewBox="0 0 140 120" className="w-36 h-28">
              <circle cx="70" cy="60" r={Math.min(50, a * 5)} fill="#E3D8FF" stroke="#7D62C9" strokeWidth="3" />
              <line x1="70" y1="60" x2={70 + Math.min(50, a * 5)} y2="60" stroke="#D94C2C" strokeWidth="2.5" />
              <text x="70" y="55" textAnchor="middle" fontSize="11" fontWeight="900" fill="#533899">
                r = {a}
              </text>
            </svg>
          )}
        </div>

        <div className="space-y-3 flex-1 w-full max-w-xs">
          <div className="grid grid-cols-2 gap-2 text-center">
            {perimeter !== null && (
              <div className="rounded-xl bg-[#FFF4E0] p-2.5">
                <div className="text-[11px] font-bold text-[#9C6400]">周长 C</div>
                <div className="text-xl font-black text-[#D4560A]">{perimeter}</div>
              </div>
            )}
            <div className={`rounded-xl bg-[#E8FBF8] p-2.5 ${perimeter === null ? 'col-span-2' : ''}`}>
              <div className="text-[11px] font-bold text-[#127A71]">面积 S</div>
              <div className="text-xl font-black text-[#127A71]">{area}</div>
            </div>
          </div>

          <div className="space-y-2 text-xs font-black text-[#5C5464]">
            <label className="block">
              <div className="flex justify-between mb-1">
                <span>{shape === 'circle' ? '半径 r' : shape === 'tri' ? '底 a' : '长 a'}</span>
                <span className="text-[#FF7A59]">{a}</span>
              </div>
              <input type="range" min={2} max={10} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-[#FF7A59]" />
            </label>
            {shape !== 'circle' && (
              <label className="block">
                <div className="flex justify-between mb-1">
                  <span>{shape === 'tri' ? '高 h' : '宽 b'}</span>
                  <span className="text-[#20B2A6]">{b}</span>
                </div>
                <input type="range" min={2} max={10} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-[#20B2A6]" />
              </label>
            )}
          </div>
          <div className="text-[11px] font-bold text-[#6E6358]">
            公式：
            {shape === 'rect'
              ? `C=(${a}+${b})×2=${perimeter}，S=${a}×${b}=${area}`
              : shape === 'tri'
                ? `S=${a}×${b}÷2=${area}`
                : `C=2×3.14×${a}=${perimeter}，S=3.14×${a}²=${area}`}
          </div>
        </div>
      </div>
    </div>
  );
};

// =============== 4. Interactive Equation Balance Lab (4B / 5B / 6A / 6B) ===============
const EQUATIONS = [
  { a: 3, b: 5, x: 4 },
  { a: 4, b: 6, x: 5 },
  { a: 2, b: 9, x: 7 },
  { a: 5, b: 3, x: 6 }
];

export const EquationBalanceLab: React.FC = () => {
  const [eqIdx, setEqIdx] = useState(0);
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const eq = EQUATIONS[eqIdx];
  const rhs = eq.a * eq.x + eq.b;

  const leftExpr = step === 0 ? `${eq.a}x + ${eq.b}` : step === 1 ? `${eq.a}x` : 'x';
  const rightExpr = step === 0 ? `${rhs}` : step === 1 ? `${eq.a * eq.x}` : `${eq.x}`;

  return (
    <div className="space-y-4 text-center">
      <div className="rounded-2xl bg-[#FFFDF8] border-2 border-[#E6D6F8] p-4 space-y-3">
        <div className="text-xs font-black text-[#6B4EC0]">
          ⚖️ 天平两边始终保持相等，一步步把未知数 x 单独留下来！
        </div>
        <div className="flex items-center justify-center gap-3">
          <div className="px-4 py-2.5 rounded-2xl bg-[#FFF3DF] border-2 border-[#F5C582] font-black text-xl sm:text-2xl text-[#C84E10] min-w-[110px]">
            {leftExpr}
          </div>
          <span className="text-2xl font-black text-[#7D62C9]">=</span>
          <div className="px-4 py-2.5 rounded-2xl bg-[#E8FBF8] border-2 border-[#8ADFD5] font-black text-xl sm:text-2xl text-[#127A71] min-w-[90px]">
            {rightExpr}
          </div>
        </div>

        {step === 2 && (
          <div className="text-xs font-black text-[#127A55] bg-[#E8FBF2] px-3 py-1.5 rounded-xl inline-block">
            🎉 解出来了！代入检验：{eq.a} × {eq.x} + {eq.b} = {rhs}，完全平衡！
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          disabled={step !== 0}
          onClick={() => {
            sound.pop();
            setStep(1);
          }}
          className="toy-btn toy-btn-coral px-3.5 py-2 rounded-xl font-black text-xs whitespace-nowrap disabled:opacity-40"
        >
          第一步：两边同减 {eq.b}
        </button>
        <button
          disabled={step !== 1}
          onClick={() => {
            sound.correct();
            setStep(2);
          }}
          className="toy-btn toy-btn-mint px-3.5 py-2 rounded-xl font-black text-xs whitespace-nowrap disabled:opacity-40"
        >
          第二步：两边同除以 {eq.a}
        </button>
        <button
          onClick={() => {
            sound.click();
            setEqIdx((i) => (i + 1) % EQUATIONS.length);
            setStep(0);
          }}
          className="toy-btn toy-btn-cream px-3 py-2 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>换一道方程</span>
        </button>
      </div>
    </div>
  );
};

// =============== 5. Smart Concept Card Lab (universal concise guide for any unit) ===============
export const SmartConceptLab: React.FC<{ unit: UnitMeta }> = ({ unit }) => {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl bg-[#FFFDF8] border-2 border-[#EFE0C9] p-4 space-y-2.5">
        <div className="text-xs font-black text-[#C84E10]">📌 本单元核心必会要点</div>
        <div className="flex flex-wrap gap-1.5">
          {unit.skills.map((sk) => (
            <span
              key={sk}
              className="px-2.5 py-1 rounded-xl bg-[#FFF4E0] border border-[#F2D7A8] text-xs font-black text-[#6E4D1F]"
            >
              ✓ {sk}
            </span>
          ))}
        </div>
        <p className="text-xs sm:text-sm font-bold text-[#4A4356] leading-relaxed">
          {unit.parentGuide.keyConcept}
        </p>
      </div>

      <div className="rounded-2xl bg-[#FFF4F6] border border-[#FFD2D9] p-3.5 text-xs font-bold text-[#9C2B3B] leading-relaxed">
        <strong>⚠️ 高频避坑提醒：</strong>
        {unit.parentGuide.commonPitfall}
      </div>
    </div>
  );
};

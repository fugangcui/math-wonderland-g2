import React from 'react';
import type { VisualDiagram } from '../../types';

export const QuestionDiagram: React.FC<{ visual: VisualDiagram }> = ({ visual }) => {
  const d = visual.data;

  switch (visual.type) {
    case 'vertical-calc': {
      const a = Number(d.a);
      const b = Number(d.b);
      const op = String(d.op);
      return (
        <div className="inline-flex flex-col items-end bg-[#FFF9EE] border-2 border-[#F0D9B5] rounded-2xl px-7 py-3 font-mono text-3xl font-black text-[#2D2A32]">
          <div>{a}</div>
          <div className="border-b-4 border-[#2D2A32] pb-1 w-full flex justify-between gap-4">
            <span className="text-[#FF7A59]">{op}</span>
            <span>{b}</span>
          </div>
          <div className="pt-1 text-[#B5A99B]">? ?</div>
        </div>
      );
    }

    case 'dot-array': {
      const rows = Number(d.rows);
      const cols = Number(d.cols);
      return (
        <div className="inline-flex flex-col gap-1.5 bg-[#FFF8EB] border-2 border-[#F0D9B5] rounded-2xl p-4">
          {Array.from({ length: rows }).map((_, r) => (
            <div key={r} className="flex gap-2">
              {Array.from({ length: cols }).map((_, c) => (
                <div key={c} className="w-5 h-5 rounded-full bg-[#FF7A59] shadow-sm" />
              ))}
            </div>
          ))}
        </div>
      );
    }

    case 'dot-split': {
      const rows = Number(d.rows);
      const splitA = Number(d.splitA);
      const splitB = Number(d.splitB);
      return (
        <div className="inline-flex items-center gap-3 bg-[#FFF8EB] border-2 border-[#F0D9B5] rounded-2xl p-4">
          <div className="flex flex-col gap-1.5">
            {Array.from({ length: rows }).map((_, r) => (
              <div key={r} className="flex gap-1.5">
                {Array.from({ length: splitA }).map((_, c) => (
                  <div key={c} className="w-4 h-4 rounded-full bg-[#FFB703]" />
                ))}
              </div>
            ))}
            <div className="text-xs font-black text-center text-[#B86E00] mt-1">{rows}×{splitA}</div>
          </div>
          <div className="h-28 border-l-2 border-dashed border-[#FF5722]" />
          <div className="flex flex-col gap-1.5">
            {Array.from({ length: rows }).map((_, r) => (
              <div key={r} className="flex gap-1.5">
                {Array.from({ length: splitB }).map((_, c) => (
                  <div key={c} className="w-4 h-4 rounded-full bg-[#20B2A6]" />
                ))}
              </div>
            ))}
            <div className="text-xs font-black text-center text-[#127A71] mt-1">{rows}×{splitB}</div>
          </div>
        </div>
      );
    }

    case 'ruler-static': {
      const start = Number(d.start);
      const end = Number(d.end);
      const hideEnd = Boolean(d.hideEnd);
      const len = Number(d.length);
      return (
        <div className="inline-flex flex-col items-center bg-[#F4FAFF] border-2 border-[#CBE6FF] rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 font-black text-sm text-[#236CA8]">
            <span>起点刻度 {start}cm</span>
            <span className="px-4 py-1 rounded-full bg-[#FFE4B5] text-[#8A5000]">长 {len} 厘米 ━━━━▸</span>
            <span>终点刻度 {hideEnd ? '？cm' : `${end}cm`}</span>
          </div>
        </div>
      );
    }

    case 'overlap-bars': {
      const a = Number(d.a);
      const b = Number(d.b);
      const overlap = Number(d.overlap);
      return (
        <div className="inline-flex flex-col items-center gap-1 bg-[#FFF9EE] border-2 border-[#F0D9B5] rounded-2xl p-4 w-full max-w-md">
          <div className="flex w-full items-center">
            <div className="h-7 rounded-l-lg bg-[#FFB703] flex-1 flex items-center justify-center text-xs font-black text-[#4A3100]">
              木条一 ({a}cm)
            </div>
            <div className="h-7 w-20 bg-[#FF7A59] flex items-center justify-center text-xs font-black text-white">
              重叠 {overlap}cm
            </div>
            <div className="h-7 rounded-r-lg bg-[#20B2A6] flex-1 flex items-center justify-center text-xs font-black text-white">
              木条二 ({b}cm)
            </div>
          </div>
        </div>
      );
    }

    case 'balance': {
      const left = String(d.left);
      const rightCount = Number(d.rightCount);
      const rightEmoji = String(d.rightEmoji);
      const subCount = Number(d.subCount);
      const subEmoji = String(d.subEmoji);
      return (
        <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-[#F6F2FF] border-2 border-[#DDD0FF] rounded-2xl px-5 py-3 font-black text-base">
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl">
            <span className="text-2xl">{left}</span>
            <span>=</span>
            <span>{Array(rightCount).fill(rightEmoji).join('')}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl">
            <span className="text-2xl">{rightEmoji}</span>
            <span>=</span>
            <span>{Array(subCount).fill(subEmoji).join('')}</span>
          </div>
        </div>
      );
    }

    case 'interval-saw': {
      const pieces = Number(d.pieces);
      return (
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-[#FFF6E5] border-2 border-[#F0D9B5] rounded-2xl px-4 py-3">
          {Array.from({ length: pieces }).map((_, i) => (
            <React.Fragment key={i}>
              <div className="px-3 py-2 rounded-lg bg-[#C9813F] text-white font-black text-xs">
                段{i + 1}
              </div>
              {i < pieces - 1 && <span className="text-base">✂️</span>}
            </React.Fragment>
          ))}
        </div>
      );
    }

    case 'interval-trees': {
      const trees = Number(d.trees);
      const gapMeters = Number(d.gapMeters);
      return (
        <div className="inline-flex flex-wrap items-center justify-center gap-1 bg-[#ECFBF0] border-2 border-[#B9E9C6] rounded-2xl px-4 py-3">
          {Array.from({ length: trees }).map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-2xl">🌳</span>
              {i < trees - 1 && (
                <span className="text-[11px] font-black text-[#127A71] border-b-2 border-[#20B2A6] px-1">
                  {gapMeters}m
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      );
    }

    case 'queue': {
      const front = Number(d.front);
      const back = Number(d.back);
      const inclusive = Boolean(d.inclusive);
      const leftCount = inclusive ? front - 1 : front;
      const rightCount = inclusive ? back - 1 : back;
      return (
        <div className="inline-flex flex-col items-center gap-1 bg-[#EAF6FF] border-2 border-[#C2E2FF] rounded-2xl px-4 py-3">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {Array.from({ length: leftCount }).map((_, i) => (
              <span key={`l-${i}`} className="w-6 h-6 rounded-full bg-[#90C9F9] flex items-center justify-center text-xs">
                ○
              </span>
            ))}
            <span className="w-8 h-8 rounded-full bg-[#FF7A59] text-white font-black flex items-center justify-center text-base shadow">
              🦊
            </span>
            {Array.from({ length: rightCount }).map((_, i) => (
              <span key={`r-${i}`} className="w-6 h-6 rounded-full bg-[#90C9F9] flex items-center justify-center text-xs">
                ○
              </span>
            ))}
          </div>
          <span className="text-[11px] font-bold text-[#236CA8]">
            {inclusive ? `← 从前数第 ${front}（含🦊） ｜ 从后数第 ${back}（含🦊） →` : `← 前面有 ${front} 人 ｜ 🦊自己 ｜ 后面有 ${back} 人 →`}
          </span>
        </div>
      );
    }

    case 'equalize-bars': {
      const move = Number(d.move);
      return (
        <div className="inline-flex flex-col gap-1.5 bg-[#FFF6E5] border-2 border-[#F0D9B5] rounded-2xl px-5 py-3 text-xs font-black">
          <div className="flex items-center gap-2">
            <span className="w-10 text-[#D94C2C]">姐姐</span>
            <div className="h-5 w-24 bg-[#FFE4B5] rounded" />
            <div className="h-5 w-14 bg-[#FF9F87] rounded text-white flex items-center justify-center">+{move}</div>
            <div className="h-5 w-14 bg-[#FF6B47] rounded text-white flex items-center justify-center">给妹妹{move}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-10 text-[#236CA8]">妹妹</span>
            <div className="h-5 w-24 bg-[#FFE4B5] rounded" />
            <div className="h-5 w-14 border-2 border-dashed border-[#3E9CE6] rounded text-[#236CA8] flex items-center justify-center">收到{move}</div>
          </div>
        </div>
      );
    }

    case 'multiples-animals': {
      const small = Number(d.small);
      const big = Number(d.big);
      const sE = String(d.smallEmoji);
      const bE = String(d.bigEmoji);
      return (
        <div className="inline-flex flex-col gap-2 bg-[#FFF9EE] border-2 border-[#F0D9B5] rounded-2xl px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-[#8A5000] w-14">({small}只)</span>
            <span className="text-2xl tracking-widest">{Array(small).fill(sE).join('')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-[#127A71] w-14">({big}只)</span>
            <span className="text-2xl tracking-wider">{Array(big).fill(bE).join('')}</span>
          </div>
        </div>
      );
    }

    case 'coins-display': {
      const yuan = Number(d.yuan);
      const jiao = Number(d.jiao);
      return (
        <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-[#FFF8EC] border-2 border-[#F0D9B5] rounded-2xl px-4 py-3">
          {Array.from({ length: yuan }).map((_, i) => (
            <span key={`y-${i}`} className="w-10 h-10 rounded-full bg-[#E2E8F0] border-2 border-[#94A3B8] font-black text-xs flex items-center justify-center">
              1元
            </span>
          ))}
          {Array.from({ length: jiao }).map((_, i) => (
            <span key={`j-${i}`} className="w-8 h-8 rounded-full bg-[#FFE27A] border-2 border-[#C78F12] font-black text-[10px] flex items-center justify-center">
              1角
            </span>
          ))}
        </div>
      );
    }

    case 'direction-compass': {
      const center = d.center ? String(d.center) : null;
      return (
        <div className="inline-grid grid-cols-3 gap-1.5 bg-[#F3EEFF] border-2 border-[#D4C2FF] rounded-2xl p-3 text-xs font-black text-[#533899]">
          <div />
          <div className="px-3 py-1.5 rounded-xl bg-white text-center">北↑ {d.N ? String(d.N) : ''}</div>
          <div />
          <div className="px-3 py-1.5 rounded-xl bg-white text-center">西← {d.W ? String(d.W) : ''}</div>
          <div className="px-3 py-1.5 rounded-xl bg-[#7D62C9] text-white text-center">{center ?? '🧭'}</div>
          <div className="px-3 py-1.5 rounded-xl bg-white text-center">{d.E ? String(d.E) : ''} 东→</div>
          <div />
          <div className="px-3 py-1.5 rounded-xl bg-white text-center">南↓ {d.S ? String(d.S) : ''}</div>
          <div />
        </div>
      );
    }

    case 'symmetry-card': {
      const shape = String(d.shape);
      return (
        <div className="inline-flex items-center gap-3 bg-[#ECFBF0] border-2 border-[#BCE8C8] rounded-2xl px-5 py-3">
          <div className="px-3 py-2 bg-white rounded-lg border-r-4 border-dashed border-[#E85D75] font-black text-sm text-[#127A71]">
            对折线 ┆ {shape === 'heart' ? '半颗爱心' : '半棵小树'}
          </div>
          <span className="text-xl">✂️ ➜ ❓</span>
        </div>
      );
    }
  }
};

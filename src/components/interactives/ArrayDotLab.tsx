import React, { useState } from 'react';
import { getTimesKoujue } from '../../data/generators/helpers';
import { sound } from '../../utils/sound';

interface ArrayDotLabProps {
  mode?: 'intro' | 'times-2to5' | 'split-6to9' | 'quiz-build';
  targetRows?: number;
  targetCols?: number;
  allowTranspose?: boolean;
  itemEmoji?: string;
  onSubmitBuild?: (rows: number, cols: number) => void;
}

export const ArrayDotLab: React.FC<ArrayDotLabProps> = ({
  mode = 'intro',
  targetRows,
  targetCols,
  allowTranspose = true,
  itemEmoji = '🍫',
  onSubmitBuild
}) => {
  const [rows, setRows] = useState(mode === 'split-6to9' ? 7 : mode === 'quiz-build' ? 2 : 3);
  const [cols, setCols] = useState(mode === 'split-6to9' ? 8 : mode === 'quiz-build' ? 2 : 5);
  const [splitAt, setSplitAt] = useState(mode === 'split-6to9' ? 5 : 0);
  const [rotated, setRotated] = useState(false);

  const maxRows = mode === 'times-2to5' ? 5 : 9;
  const maxCols = 9;
  const minRows = mode === 'split-6to9' ? 6 : 1;

  const total = rows * cols;
  const showSplit = mode === 'split-6to9' && splitAt > 0 && splitAt < cols;
  const rightCols = cols - splitAt;

  const handleRotate = () => {
    sound.pop();
    const prevR = rows;
    const prevC = cols;
    setRows(Math.min(maxRows, prevC));
    setCols(Math.min(maxCols, prevR));
    setRotated((r) => !r);
  };

  return (
    <div className="space-y-4">
      {/* 顶部控制面板 */}
      <div className="toy-card-soft p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-[#635D6B]">行数：</span>
            <button
              onClick={() => {
                sound.click();
                setRows((r) => Math.max(minRows, r - 1));
              }}
              className="w-9 h-9 rounded-xl bg-[#FFE8DC] font-black text-lg text-[#D94C2C]"
            >
              −
            </button>
            <span className="w-7 text-center text-xl font-black">{rows}</span>
            <button
              onClick={() => {
                sound.click();
                setRows((r) => Math.min(maxRows, r + 1));
              }}
              className="w-9 h-9 rounded-xl bg-[#FFE8DC] font-black text-lg text-[#D94C2C]"
            >
              +
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-[#635D6B]">每行个数：</span>
            <button
              onClick={() => {
                sound.click();
                setCols((c) => {
                  const next = Math.max(1, c - 1);
                  if (splitAt >= next) setSplitAt(Math.max(1, next - 1));
                  return next;
                });
              }}
              className="w-9 h-9 rounded-xl bg-[#DCF0FF] font-black text-lg text-[#236CA8]"
            >
              −
            </button>
            <span className="w-7 text-center text-xl font-black">{cols}</span>
            <button
              onClick={() => {
                sound.click();
                setCols((c) => Math.min(maxCols, c + 1));
              }}
              className="w-9 h-9 rounded-xl bg-[#DCF0FF] font-black text-lg text-[#236CA8]"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode !== 'split-6to9' && (
            <button
              onClick={handleRotate}
              className="toy-btn toy-btn-sun px-4 py-2 rounded-xl font-black text-sm"
            >
              🔄 旋转 90° 看行列互换
            </button>
          )}
          {mode === 'split-6to9' && (
            <div className="flex items-center gap-2 bg-[#FFF3D1] px-3 py-1.5 rounded-xl border border-[#F2CE6D]">
              <span className="text-xs font-black text-[#8A5A00]">✂️ 一刀切位置：</span>
              <input
                type="range"
                min={1}
                max={Math.max(1, cols - 1)}
                value={Math.min(splitAt, Math.max(1, cols - 1))}
                onChange={(e) => {
                  sound.click();
                  setSplitAt(Number(e.target.value));
                }}
                className="w-24 accent-[#FF7A59]"
              />
              <span className="text-xs font-black text-[#D94C2C]">
                {splitAt} + {Math.max(0, cols - splitAt)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 点子阵展示区 */}
      <div className="toy-card p-3.5 sm:p-5 flex flex-col items-center justify-center bg-[#FFFDF8] overflow-x-auto">
        <div
          className={`inline-flex flex-col gap-1.5 sm:gap-2 p-2.5 sm:p-4 rounded-2xl bg-[#FFF6E5] border-2 border-[#F1D9B0] transition-transform duration-300 ${
            rotated ? 'animate-pop' : ''
          }`}
        >
          {Array.from({ length: rows }).map((_, rIdx) => (
            <div key={rIdx} className="flex items-center gap-1 sm:gap-2">
              {Array.from({ length: cols }).map((_, cIdx) => {
                const isRightPart = showSplit && cIdx >= splitAt;
                return (
                  <React.Fragment key={cIdx}>
                    {showSplit && cIdx === splitAt && (
                      <div className="w-1 h-7 sm:h-8 border-l-2 border-dashed border-[#FF5722] mx-0.5 sm:mx-1" />
                    )}
                    <div
                      className={`w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center text-base sm:text-xl shadow-sm transition-all ${
                        isRightPart
                          ? 'bg-[#CCF4EE] border-2 border-[#20B2A6]'
                          : 'bg-[#FFE5B8] border-2 border-[#F0A830]'
                      }`}
                    >
                      {itemEmoji}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          ))}
        </div>

        {/* 底部算理说明 */}
        {mode === 'quiz-build' ? (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <div className="text-base font-black text-[#2D2A32]">
              当前摆出了：<span className="text-[#FF7A59] text-xl">{rows} 行 × 每行 {cols} 个</span>（共 {total} 个）
            </div>
            <button
              onClick={() => {
                if (onSubmitBuild) onSubmitBuild(rows, cols);
              }}
              className="toy-btn toy-btn-coral px-6 py-2.5 rounded-xl font-black text-base"
            >
              摆好啦！提交检查 ✓
            </button>
          </div>
        ) : showSplit ? (
          <div className="mt-4 w-full max-w-xl rounded-2xl bg-[#FFF9EC] border-2 border-[#F4DFAC] p-4 text-center space-y-2">
            <div className="text-lg font-black text-[#2D2A32]">
              忘记 <span className="text-[#FF7A59]">{rows} × {cols}</span> 怎么办？一刀切开就秒懂！
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-base font-black">
              <span className="px-3 py-1 rounded-xl bg-[#FFE5B8] text-[#8A5000]">
                左边：{rows} × {splitAt} = {rows * splitAt}
              </span>
              <span>＋</span>
              <span className="px-3 py-1 rounded-xl bg-[#CCF4EE] text-[#127A71]">
                右边：{rows} × {rightCols} = {rows * rightCols}
              </span>
              <span>＝</span>
              <span className="px-3 py-1 rounded-xl bg-[#FF7A59] text-white text-xl">
                {total}
              </span>
            </div>
            <div className="text-sm font-bold text-[#7D62C9]">
              对应乘法口诀：【{getTimesKoujue(rows, cols)}】
            </div>
          </div>
        ) : (
          <div className="mt-4 w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-[#FFF3DF] p-3">
              <div className="text-xs font-bold text-[#8A6D45]">横着看（{rows} 个 {cols} 相加）</div>
              <div className="text-sm font-bold text-[#635D6B] mt-1 truncate">
                {Array(rows).fill(cols).join(' + ')} = {total}
              </div>
              <div className="text-lg font-black text-[#D94C2C] mt-1">
                {cols} × {rows} = {total}
              </div>
            </div>
            <div className="rounded-xl bg-[#E8FBF8] p-3">
              <div className="text-xs font-bold text-[#127A71]">竖着看（{cols} 个 {rows} 相加）</div>
              <div className="text-sm font-bold text-[#635D6B] mt-1">
                乘法口诀：【{getTimesKoujue(rows, cols)}】
              </div>
              <div className="text-lg font-black text-[#127A71] mt-1">
                {rows} × {cols} = {total}
              </div>
            </div>
          </div>
        )}
      </div>

      {mode === 'quiz-build' && targetRows && targetCols && (
        <p className="text-xs text-center font-bold text-[#8A7E72]">
          小提示：{allowTranspose ? `摆出 ${targetRows}×${targetCols} 或 ${targetCols}×${targetRows} 都算对哦！` : `请摆出 ${targetRows} 行 ${targetCols} 列`}
        </p>
      )}
    </div>
  );
};

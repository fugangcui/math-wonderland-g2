import React, { useState } from 'react';
import { sound } from '../../utils/sound';

interface CampusMapLabProps {
  quizMode?: boolean;
  start?: [number, number];
  target?: [number, number];
  targetName?: string;
  targetEmoji?: string;
  instructions?: string;
  onReachTarget?: (pos: [number, number]) => void;
}

const LANDMARKS: Record<string, { name: string; emoji: string }> = {
  '0,2': { name: '教学楼', emoji: '🏫' },
  '0,3': { name: '图书馆', emoji: '📚' },
  '1,4': { name: '科学屋', emoji: '🔭' },
  '2,0': { name: '食堂', emoji: '🍱' },
  '2,2': { name: '操场', emoji: '⚽' },
  '2,4': { name: '体育馆', emoji: '🏀' },
  '3,0': { name: '小花园', emoji: '🌻' },
  '4,2': { name: '校门', emoji: '🚪' }
};

export const CampusMapLab: React.FC<CampusMapLabProps> = ({
  quizMode = false,
  start = [2, 2],
  target,
  targetName,
  targetEmoji,
  instructions,
  onReachTarget
}) => {
  const [pos, setPos] = useState<[number, number]>(start);
  const [trail, setTrail] = useState<string[]>([`${start[0]},${start[1]}`]);
  const [log, setLog] = useState<string[]>(['🦊 从操场出发啦！']);

  const move = (dr: number, dc: number, dirName: string) => {
    const nr = pos[0] + dr;
    const nc = pos[1] + dc;
    if (nr < 0 || nr > 4 || nc < 0 || nc > 4) {
      sound.encourage();
      return;
    }
    sound.pop();
    const nextPos: [number, number] = [nr, nc];
    setPos(nextPos);
    setTrail((t) => [...t, `${nr},${nc}`]);
    setLog((l) => [...l.slice(-3), `向【${dirName}】走 1 格`]);
  };

  const reset = () => {
    sound.click();
    setPos(start);
    setTrail([`${start[0]},${start[1]}`]);
    setLog(['↺ 回到起点重新出发！']);
  };

  const getRelativeSummary = () => {
    const dr = pos[0] - 2;
    const dc = pos[1] - 2;
    if (dr === 0 && dc === 0) return '狐小算现在正站在【操场】中央！';
    const parts: string[] = [];
    if (dr < 0) parts.push(`北面 ${Math.abs(dr)} 格`);
    if (dr > 0) parts.push(`南面 ${dr} 格`);
    if (dc > 0) parts.push(`东面 ${dc} 格`);
    if (dc < 0) parts.push(`西面 ${Math.abs(dc)} 格`);
    return `现在位于操场的：${parts.join('、')}`;
  };

  return (
    <div className="space-y-4">
      {instructions && (
        <div className="rounded-2xl bg-[#F3EEFF] border-2 border-[#D4C2FF] p-3 text-center font-black text-[#533899]">
          🗺️ 寻宝指令：{instructions}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* 5×5 校园网格地图 */}
        <div className="md:col-span-2 toy-card p-4 bg-[#F6FBF2] relative">
          {/* 指北针 */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black text-[#4B7A47] bg-[#E3F5DF] px-2.5 py-1 rounded-full">
              🧭 地图口诀：上北下南 · 左西右东
            </span>
            <span className="text-xs font-black text-[#533899] bg-[#EFE8FF] px-2.5 py-1 rounded-full">
              北 ↑
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5 sm:gap-2 max-w-[380px] mx-auto">
            {Array.from({ length: 5 }).map((_, r) =>
              Array.from({ length: 5 }).map((_, c) => {
                const key = `${r},${c}`;
                const isHere = pos[0] === r && pos[1] === c;
                const isTarget = target && target[0] === r && target[1] === c;
                const lm = isTarget
                  ? { name: targetName ?? '目标', emoji: targetEmoji ?? '💎' }
                  : LANDMARKS[key];
                const visited = trail.includes(key);

                return (
                  <div
                    key={key}
                    className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center p-1 relative transition-all ${
                      isHere
                        ? 'bg-[#FFE4B5] border-[#FF7A59] scale-105 shadow-md z-10'
                        : isTarget
                          ? 'bg-[#FFF0F6] border-[#E85D75] border-dashed'
                          : visited
                            ? 'bg-[#E5F7E3] border-[#9AD194]'
                            : 'bg-white border-[#DDECD8]'
                    }`}
                  >
                    {isHere ? (
                      <>
                        <span className="text-2xl sm:text-3xl animate-bounce">🦊</span>
                        {lm && <span className="text-[10px] font-black text-[#B84A24] leading-none">{lm.name}</span>}
                      </>
                    ) : lm ? (
                      <>
                        <span className="text-xl sm:text-2xl">{lm.emoji}</span>
                        <span className="text-[10px] font-bold text-[#4A5548] leading-tight text-center">{lm.name}</span>
                      </>
                    ) : visited ? (
                      <span className="text-xs opacity-50">🐾</span>
                    ) : null}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 右侧罗盘方向遥控器 */}
        <div className="toy-card p-4 flex flex-col items-center justify-center space-y-3">
          <div className="text-sm font-black text-[#533899]">点击方向遥控狐小算</div>

          <div className="grid grid-cols-3 gap-2 w-44">
            <div />
            <button
              onClick={() => move(-1, 0, '北')}
              className="toy-btn toy-btn-violet h-14 rounded-2xl flex flex-col items-center justify-center font-black"
            >
              <span className="text-lg leading-none">↑</span>
              <span className="text-xs">北</span>
            </button>
            <div />

            <button
              onClick={() => move(0, -1, '西')}
              className="toy-btn toy-btn-sky h-14 rounded-2xl flex flex-col items-center justify-center font-black"
            >
              <span className="text-lg leading-none">←</span>
              <span className="text-xs">西</span>
            </button>
            <button
              onClick={reset}
              className="toy-btn toy-btn-cream h-14 rounded-2xl flex flex-col items-center justify-center font-black text-xs"
              title="回到起点"
            >
              ↺<br />重走
            </button>
            <button
              onClick={() => move(0, 1, '东')}
              className="toy-btn toy-btn-sun h-14 rounded-2xl flex flex-col items-center justify-center font-black"
            >
              <span className="text-lg leading-none">→</span>
              <span className="text-xs">东</span>
            </button>

            <div />
            <button
              onClick={() => move(1, 0, '南')}
              className="toy-btn toy-btn-mint h-14 rounded-2xl flex flex-col items-center justify-center font-black"
            >
              <span className="text-lg leading-none">↓</span>
              <span className="text-xs">南</span>
            </button>
            <div />
          </div>

          <div className="w-full rounded-xl bg-[#FEF7EC] p-2.5 text-center text-xs font-bold text-[#635D6B]">
            <div>{getRelativeSummary()}</div>
            <div className="text-[#8A7E72] mt-1">{log[log.length - 1]}</div>
          </div>

          {quizMode && onReachTarget && (
            <button
              onClick={() => onReachTarget(pos)}
              className="toy-btn toy-btn-coral w-full py-2.5 rounded-xl font-black text-base"
            >
              我走到目标啦！检查 ✓
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { sound } from '../../utils/sound';

// ---------- Symmetry Craft Presets (4 cols x 6 rows half-grid) ----------
const HALF_COLS = 4;
const HALF_ROWS = 6;

const SYM_PRESETS: Record<string, { label: string; emoji: string; cells: string[] }> = {
  heart: {
    label: '对称爱心',
    emoji: '❤️',
    cells: ['0,2', '0,3', '1,1', '1,2', '1,3', '2,1', '2,2', '2,3', '3,2', '3,3', '4,3']
  },
  tree: {
    label: '圣诞小树',
    emoji: '🎄',
    cells: ['0,3', '1,2', '1,3', '2,1', '2,2', '2,3', '3,2', '3,3', '4,0', '4,1', '4,2', '4,3', '5,3']
  },
  butterfly: {
    label: '对称蓝蝶',
    emoji: '🦋',
    cells: ['0,1', '0,2', '1,0', '1,1', '1,2', '1,3', '2,1', '2,2', '2,3', '3,2', '3,3', '4,1', '4,2', '4,3', '5,2']
  }
};

// ---------- Playable Child-Friendly Huarong Dao (4 cols x 5 rows) ----------
export interface HuarongBlock {
  id: string;
  name: string;
  x: number; // col 0..3
  y: number; // row 0..4
  w: number;
  h: number;
  color: string;
  isCaoCao?: boolean;
}

export interface HuarongLevel {
  title: string;
  desc: string;
  blocks: HuarongBlock[];
}

export const HUARONG_LEVELS: HuarongLevel[] = [
  {
    title: '第 1 关：初试锋芒（入门 4 步）',
    desc: '把挡在出口前的两个小兵左右平移开，让红色【曹操】顺利滑到最下面出口！',
    blocks: [
      { id: 'cc', name: '曹操', x: 1, y: 1, w: 2, h: 2, color: 'bg-[#FF6B47] border-[#C93B1B] text-white', isCaoCao: true },
      { id: 's1', name: '兵甲', x: 1, y: 3, w: 1, h: 1, color: 'bg-[#FFD166] border-[#C98E12] text-[#4A3100]' },
      { id: 's2', name: '兵乙', x: 2, y: 3, w: 1, h: 1, color: 'bg-[#FFD166] border-[#C98E12] text-[#4A3100]' },
      { id: 'zy', name: '赵云', x: 0, y: 1, w: 1, h: 2, color: 'bg-[#3E9CE6] border-[#216AA6] text-white' },
      { id: 'zf', name: '张飞', x: 3, y: 1, w: 1, h: 2, color: 'bg-[#7D62C9] border-[#533899] text-white' }
    ]
  },
  {
    title: '第 2 关：巧移关羽（进阶 11 步）',
    desc: '把挡路的关羽和小兵依次平移到两边空位，替曹操打开通往底部的道路！',
    blocks: [
      { id: 'cc', name: '曹操', x: 1, y: 0, w: 2, h: 2, color: 'bg-[#FF6B47] border-[#C93B1B] text-white', isCaoCao: true },
      { id: 'gy', name: '关羽', x: 1, y: 2, w: 2, h: 1, color: 'bg-[#20B2A6] border-[#117A71] text-white' },
      { id: 'zy', name: '赵云', x: 0, y: 1, w: 1, h: 2, color: 'bg-[#3E9CE6] border-[#216AA6] text-white' },
      { id: 's1', name: '兵甲', x: 1, y: 3, w: 1, h: 1, color: 'bg-[#FFD166] border-[#C98E12] text-[#4A3100]' },
      { id: 's2', name: '兵乙', x: 2, y: 3, w: 1, h: 1, color: 'bg-[#FFD166] border-[#C98E12] text-[#4A3100]' }
    ]
  },
  {
    title: '第 3 关：小小军师（高手 19 步）',
    desc: '经典三国华容道简化阵型！左右腾挪巧用空位，把曹操护送到最底部中间出口！',
    blocks: [
      { id: 'cc', name: '曹操', x: 0, y: 0, w: 2, h: 2, color: 'bg-[#FF6B47] border-[#C93B1B] text-white', isCaoCao: true },
      { id: 'gy', name: '关羽', x: 0, y: 2, w: 2, h: 1, color: 'bg-[#20B2A6] border-[#117A71] text-white' },
      { id: 'zy', name: '赵云', x: 2, y: 0, w: 1, h: 2, color: 'bg-[#3E9CE6] border-[#216AA6] text-white' },
      { id: 'zf', name: '张飞', x: 3, y: 0, w: 1, h: 2, color: 'bg-[#7D62C9] border-[#533899] text-white' },
      { id: 'mc', name: '马超', x: 2, y: 2, w: 1, h: 2, color: 'bg-[#43AA8B] border-[#25745C] text-white' },
      { id: 's1', name: '兵甲', x: 0, y: 3, w: 1, h: 1, color: 'bg-[#FFD166] border-[#C98E12] text-[#4A3100]' },
      { id: 's2', name: '兵乙', x: 1, y: 3, w: 1, h: 1, color: 'bg-[#FFD166] border-[#C98E12] text-[#4A3100]' },
      { id: 's3', name: '兵丙', x: 3, y: 2, w: 1, h: 1, color: 'bg-[#FFD166] border-[#C98E12] text-[#4A3100]' }
    ]
  }
];

function cloneBlocks(blocks: HuarongBlock[]): HuarongBlock[] {
  return blocks.map((b) => ({ ...b }));
}

export const SymmetryHuarongLab: React.FC = () => {
  const [tab, setTab] = useState<'symmetry' | 'huarong'>('symmetry');

  // Symmetry state
  const [painted, setPainted] = useState<Set<string>>(() => new Set(SYM_PRESETS.heart.cells));
  const [unfolded, setUnfolded] = useState(true);

  // Huarong Dao state
  const [levelIdx, setLevelIdx] = useState(0);
  const [blocks, setBlocks] = useState<HuarongBlock[]>(() => cloneBlocks(HUARONG_LEVELS[0].blocks));
  const [selectedId, setSelectedId] = useState<string>('s1');
  const [steps, setSteps] = useState(0);
  const [moveHint, setMoveHint] = useState('直接用手指滑动任意木块，或点选木块后用方向键平移！');
  const swipeStartRef = useRef<{ id: string; x: number; y: number } | null>(null);

  const caoCao = blocks.find((b) => b.isCaoCao);
  const wonHuarong = caoCao ? caoCao.x === 1 && caoCao.y === 3 : false;

  const toggleCell = (r: number, c: number) => {
    sound.click();
    const key = `${r},${c}`;
    setPainted((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const canMoveBlock = (block: HuarongBlock, dx: number, dy: number): boolean => {
    const nx = block.x + dx;
    const ny = block.y + dy;
    if (nx < 0 || ny < 0 || nx + block.w > 4 || ny + block.h > 5) return false;
    for (const other of blocks) {
      if (other.id === block.id) continue;
      const overlapX = nx < other.x + other.w && nx + block.w > other.x;
      const overlapY = ny < other.y + other.h && ny + block.h > other.y;
      if (overlapX && overlapY) return false;
    }
    return true;
  };

  const slideBlockById = (blockId: string, dx: number, dy: number, dirLabel: string) => {
    const blk = blocks.find((b) => b.id === blockId);
    if (!blk) return;
    setSelectedId(blockId);
    if (!canMoveBlock(blk, dx, dy)) {
      sound.encourage();
      setMoveHint(`【${blk.name}】往${dirLabel}被挡住啦！先移开旁边的木块吧！`);
      return;
    }
    const nextBlocks = blocks.map((b) => (b.id === blk.id ? { ...b, x: b.x + dx, y: b.y + dy } : b));
    setBlocks(nextBlocks);
    setSteps((s) => s + 1);
    setMoveHint(`✅ 【${blk.name}】向${dirLabel}平移了 1 格！`);
    const nextCC = nextBlocks.find((b) => b.isCaoCao);
    if (nextCC && nextCC.x === 1 && nextCC.y === 3) {
      sound.fanfare();
      setMoveHint('🎉 太棒啦！曹操顺利到达华容道出口！你真是平移小军师！');
    } else {
      sound.pop();
    }
  };

  const slideSelected = (dx: number, dy: number, dirLabel: string) => {
    slideBlockById(selectedId, dx, dy, dirLabel);
  };

  const switchLevel = (idx: number) => {
    sound.click();
    setLevelIdx(idx);
    const lv = HUARONG_LEVELS[idx];
    setBlocks(cloneBlocks(lv.blocks));
    setSelectedId(lv.blocks[1]?.id ?? 'cc');
    setSteps(0);
    setMoveHint(lv.desc);
  };

  const selectedBlock = blocks.find((b) => b.id === selectedId);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            sound.click();
            setTab('symmetry');
          }}
          className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${
            tab === 'symmetry' ? 'toy-btn-mint' : 'toy-btn-cream'
          }`}
        >
          ✂️ 折一折 · 对称剪纸魔术
        </button>
        <button
          onClick={() => {
            sound.click();
            setTab('huarong');
          }}
          className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${
            tab === 'huarong' ? 'toy-btn-coral' : 'toy-btn-cream'
          }`}
        >
          🏯 玩一玩 · 好玩的华容道（课本原版游戏！）
        </button>
      </div>

      {tab === 'symmetry' ? (
        <div className="toy-card p-5 space-y-4 bg-[#FFFDF9]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {Object.entries(SYM_PRESETS).map(([k, p]) => (
                <button
                  key={k}
                  onClick={() => {
                    sound.pop();
                    setPainted(new Set(p.cells));
                    setUnfolded(true);
                  }}
                  className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-bold text-xs"
                >
                  {p.emoji} {p.label}
                </button>
              ))}
              <button
                onClick={() => {
                  sound.click();
                  setPainted(new Set());
                }}
                className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-bold text-xs"
              >
                🧹 清空自己画
              </button>
            </div>
            <button
              onClick={() => {
                sound.pop();
                setUnfolded((u) => !u);
              }}
              className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${
                unfolded ? 'toy-btn-sun' : 'toy-btn-mint'
              }`}
            >
              {unfolded ? '📄 对折起来（只看左半边）' : '✨ 展开彩纸看对称奇迹！'}
            </button>
          </div>

          <div className="flex flex-col items-center">
            <div className="text-xs font-bold text-[#635D6B] mb-2">
              点左边彩纸格子画半边图案，中间红色虚线就是【对称轴 / 折痕】！
            </div>
            <div className="inline-flex items-stretch bg-[#FFF6E5] p-3 rounded-2xl border-2 border-[#EAD6B7] shadow-inner">
              {/* 左半纸（可点击绘画） */}
              <div className="grid grid-cols-4 gap-1">
                {Array.from({ length: HALF_ROWS }).map((_, r) =>
                  Array.from({ length: HALF_COLS }).map((_, c) => {
                    const active = painted.has(`${r},${c}`);
                    return (
                      <button
                        key={`L-${r}-${c}`}
                        onClick={() => toggleCell(r, c)}
                        className={`w-7 h-7 sm:w-10 sm:h-10 rounded-md sm:rounded-lg border transition-all ${
                          active
                            ? 'bg-[#FF7A59] border-[#D94C2C] scale-95 shadow-sm'
                            : 'bg-white border-[#EFE1CC] hover:bg-[#FFF0E6]'
                        }`}
                      />
                    );
                  })
                )}
              </div>

              {/* 中间折痕对称轴 */}
              <div className="w-3 sm:w-4 flex flex-col items-center justify-center relative">
                <div className="h-full border-l-4 border-dashed border-[#E85D75]" />
                <span className="absolute -top-5 text-[10px] font-black text-[#E85D75] whitespace-nowrap">
                  对称轴
                </span>
              </div>

              {/* 右半纸（展开镜像） */}
              <div
                className={`grid grid-cols-4 gap-1 transition-all duration-500 origin-left ${
                  unfolded ? 'opacity-100 scale-x-100' : 'opacity-15 scale-x-0 w-0 overflow-hidden'
                }`}
              >
                {Array.from({ length: HALF_ROWS }).map((_, r) =>
                  Array.from({ length: HALF_COLS }).map((_, c) => {
                    const mirrorCol = HALF_COLS - 1 - c;
                    const active = painted.has(`${r},${mirrorCol}`);
                    return (
                      <div
                        key={`R-${r}-${c}`}
                        className={`w-7 h-7 sm:w-10 sm:h-10 rounded-md sm:rounded-lg border transition-all ${
                          active ? 'bg-[#20B2A6] border-[#117A71] scale-95 shadow-sm' : 'bg-white/70 border-[#EFE1CC]'
                        }`}
                      />
                    );
                  })
                )}
              </div>
            </div>
            <p className="mt-3 text-sm font-bold text-[#127A71]">
              {unfolded
                ? '看！左边橙色和右边绿色沿着红色对称轴对折后，每一格都能严丝合缝地重合！'
                : '猜一猜：如果现在把彩纸展开，右边会出现什么对称图案？点上面按钮揭晓吧！'}
            </p>
          </div>
        </div>
      ) : (
        /* 真正可玩的《好玩的华容道》 */
        <div className="toy-card p-5 space-y-4 bg-[#FFFDF9]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {HUARONG_LEVELS.map((lv, idx) => (
                <button
                  key={lv.title}
                  onClick={() => switchLevel(idx)}
                  className={`toy-btn px-3 py-1.5 rounded-xl font-black text-xs ${
                    levelIdx === idx ? 'toy-btn-coral' : 'toy-btn-cream'
                  }`}
                >
                  第 {idx + 1} 关
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-black text-sm text-[#8A5000] bg-[#FFF3D1] px-3 py-1 rounded-full">
                已平移：{steps} 步
              </span>
              <button
                onClick={() => switchLevel(levelIdx)}
                className="toy-btn toy-btn-cream px-3 py-1 rounded-xl font-bold text-xs"
              >
                ↺ 重来本关
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* 4x5 华容道木盘 */}
            <div className="flex flex-col items-center">
              <div
                className="relative bg-[#D8B384] border-8 border-[#8C5A2B] rounded-2xl shadow-xl"
                style={{ width: 256, height: 316 }}
              >
                {/* 网格背景 */}
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute border border-[#C69C6D]/60"
                    style={{
                      left: (i % 4) * 60,
                      top: Math.floor(i / 4) * 60,
                      width: 60,
                      height: 60
                    }}
                  />
                ))}

                {/* 底部华容道出口标记 */}
                <div
                  className="absolute -bottom-3 left-[60px] w-[120px] h-5 bg-[#FFF6E5] border-x-4 border-[#8C5A2B] flex items-center justify-center text-[11px] font-black text-[#D94C2C]"
                >
                  ⬇ 华容道出口 ⬇
                </div>

                {/* 可手指直接滑动的武将木块 */}
                {blocks.map((b) => {
                  const isSel = b.id === selectedId;
                  return (
                    <button
                      key={b.id}
                      onPointerDown={(e) => {
                        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                        swipeStartRef.current = { id: b.id, x: e.clientX, y: e.clientY };
                      }}
                      onPointerUp={(e) => {
                        const start = swipeStartRef.current;
                        swipeStartRef.current = null;
                        if (!start || start.id !== b.id) return;
                        const dx = e.clientX - start.x;
                        const dy = e.clientY - start.y;
                        const dist = Math.hypot(dx, dy);
                        if (dist >= 18) {
                          if (Math.abs(dx) > Math.abs(dy)) {
                            slideBlockById(b.id, dx > 0 ? 1 : -1, 0, dx > 0 ? '右' : '左');
                          } else {
                            slideBlockById(b.id, 0, dy > 0 ? 1 : -1, dy > 0 ? '下' : '上');
                          }
                        } else {
                          sound.click();
                          setSelectedId(b.id);
                          setMoveHint(`已选中【${b.name}】，可以直接用手指滑动它，或点旁边方向键！`);
                        }
                      }}
                      className={`absolute rounded-xl border-2 font-black shadow-md transition-all duration-150 flex flex-col items-center justify-center touch-none select-none ${b.color} ${
                        isSel ? 'ring-4 ring-[#FFE066] scale-[1.03] z-20' : 'z-10 opacity-95 hover:opacity-100'
                      }`}
                      style={{
                        left: b.x * 60 + 3,
                        top: b.y * 60 + 3,
                        width: b.w * 60 - 6,
                        height: b.h * 60 - 6
                      }}
                    >
                      <span className={b.isCaoCao ? 'text-2xl' : 'text-base'}>{b.isCaoCao ? '👑' : ''}</span>
                      <span className={b.isCaoCao ? 'text-lg' : 'text-sm'}>{b.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 右侧平移控制盘 */}
            <div className="space-y-4 text-center">
              <div className="rounded-2xl bg-[#FEF6E4] border-2 border-[#F0D9B5] p-4">
                <div className="font-black text-base text-[#5C3A00] mb-1">
                  {HUARONG_LEVELS[levelIdx].title}
                </div>
                <div className="text-sm font-bold text-[#635D6B]">{moveHint}</div>
              </div>

              {wonHuarong ? (
                <div className="rounded-2xl bg-[#E8FBF8] border-2 border-[#20B2A6] p-5 space-y-3 animate-pop">
                  <div className="text-4xl">🏆🎉</div>
                  <div className="font-black text-xl text-[#127A71]">恭喜通关！共用 {steps} 步！</div>
                  {levelIdx < HUARONG_LEVELS.length - 1 && (
                    <button
                      onClick={() => switchLevel(levelIdx + 1)}
                      className="toy-btn toy-btn-coral px-5 py-2.5 rounded-xl font-black text-sm"
                    >
                      挑战下一关 ➜
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-2">
                  <div className="text-xs font-black text-[#8A7E72]">
                    当前选中木块：<span className="text-[#FF7A59] text-base">{selectedBlock?.name ?? '无'}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 w-48">
                    <div />
                    <button
                      onClick={() => slideSelected(0, -1, '上')}
                      disabled={!selectedBlock || !canMoveBlock(selectedBlock, 0, -1)}
                      className="toy-btn toy-btn-sky h-14 rounded-2xl font-black text-lg disabled:opacity-30"
                    >
                      ↑ 上
                    </button>
                    <div />
                    <button
                      onClick={() => slideSelected(-1, 0, '左')}
                      disabled={!selectedBlock || !canMoveBlock(selectedBlock, -1, 0)}
                      className="toy-btn toy-btn-sky h-14 rounded-2xl font-black text-lg disabled:opacity-30"
                    >
                      ← 左
                    </button>
                    <div className="h-14 rounded-2xl bg-[#FFF6E5] border-2 border-[#EAD9C3] flex items-center justify-center text-xs font-black text-[#8A6D45]">
                      平移
                    </div>
                    <button
                      onClick={() => slideSelected(1, 0, '右')}
                      disabled={!selectedBlock || !canMoveBlock(selectedBlock, 1, 0)}
                      className="toy-btn toy-btn-sky h-14 rounded-2xl font-black text-lg disabled:opacity-30"
                    >
                      右 →
                    </button>
                    <div />
                    <button
                      onClick={() => slideSelected(0, 1, '下')}
                      disabled={!selectedBlock || !canMoveBlock(selectedBlock, 0, 1)}
                      className="toy-btn toy-btn-sky h-14 rounded-2xl font-black text-lg disabled:opacity-30"
                    >
                      ↓ 下
                    </button>
                    <div />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

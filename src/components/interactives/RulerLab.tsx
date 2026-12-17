import React, { useEffect, useRef, useState } from 'react';
import { sound } from '../../utils/sound';
import { TouchNumPad } from '../TouchNumPad';

interface RulerLabProps {
  quizMode?: boolean;
  objectName?: string;
  objectEmoji?: string;
  startCm?: number;
  lengthCm?: number;
  brokenRuler?: boolean;
  onSubmitAnswer?: (cm: number) => void;
}

const DEMO_OBJECTS = [
  { name: '彩色铅笔', emoji: '✏️', len: 7 },
  { name: '小恐龙化石', emoji: '🦴', len: 5 },
  { name: '毛毛虫', emoji: '🐛', len: 4 },
  { name: '橡皮擦', emoji: '🧽', len: 3 },
  { name: '魔法魔杖', emoji: '🪄', len: 9 }
];

const TOTAL_STAGE_CM = 14;

export const RulerLab: React.FC<RulerLabProps> = ({
  quizMode = false,
  objectName,
  objectEmoji,
  startCm = 0,
  lengthCm,
  brokenRuler: initialBroken = false,
  onSubmitAnswer
}) => {
  const [selectedDemo, setSelectedDemo] = useState(0);
  const [broken, setBroken] = useState(initialBroken);
  const [rulerShiftCm, setRulerShiftCm] = useState(quizMode ? (initialBroken ? 0 : 1) : 0);
  const [answerInput, setAnswerInput] = useState('');
  const [stageWidth, setStageWidth] = useState(520);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ startX: number; startShift: number } | null>(null);

  // Auto-scale ruler to fit iPhone (390px), iPad (768px+), and Desktop with ZERO horizontal scroll!
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const update = () => {
      if (el.clientWidth > 0) setStageWidth(el.clientWidth);
    };
    update();
    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const pxPerCm = Math.max(20, Math.min(40, (stageWidth - 24) / TOTAL_STAGE_CM));
  const isCompact = pxPerCm < 28;

  const activeName = quizMode ? objectName ?? '物体' : DEMO_OBJECTS[selectedDemo].name;
  const activeEmoji = quizMode ? objectEmoji ?? '✏️' : DEMO_OBJECTS[selectedDemo].emoji;
  const activeLen = quizMode ? lengthCm ?? 6 : DEMO_OBJECTS[selectedDemo].len;
  const minTick = broken ? Math.max(2, startCm || 3) : 0;
  const rulerSpanCm = Math.max(11, activeLen + 2);
  const maxTick = minTick + rulerSpanCm;

  // Object fixed left offset inside stage (in cm)
  const OBJ_LEFT_CM = 2;
  const alignedLeftTick = Number((OBJ_LEFT_CM - rulerShiftCm + minTick).toFixed(1));
  const alignedRightTick = Number((alignedLeftTick + activeLen).toFixed(1));
  const isCleanlyAligned =
    Number.isInteger(alignedLeftTick) && alignedLeftTick >= minTick && alignedRightTick <= maxTick;

  const handlePointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startShift: rulerShiftCm };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const rawShift = dragRef.current.startShift + dx / pxPerCm;
    const snapped = Math.round(rawShift * 2) / 2;
    const clamped = Math.max(-2, Math.min(OBJ_LEFT_CM + 2, snapped));
    setRulerShiftCm(clamped);
  };

  const handlePointerUp = () => {
    if (dragRef.current) {
      sound.click();
      setRulerShiftCm((prev) => Math.round(prev));
      dragRef.current = null;
    }
  };

  return (
    <div className="space-y-4">
      {!quizMode && (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {DEMO_OBJECTS.map((obj, idx) => (
              <button
                key={obj.name}
                onClick={() => {
                  sound.click();
                  setSelectedDemo(idx);
                }}
                className={`toy-btn px-2.5 sm:px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm ${
                  selectedDemo === idx ? 'toy-btn-sky' : 'toy-btn-cream'
                }`}
              >
                {obj.emoji} {obj.name}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              sound.pop();
              setBroken((b) => !b);
              setRulerShiftCm(OBJ_LEFT_CM);
            }}
            className={`toy-btn px-3.5 py-1.5 rounded-xl font-black text-xs sm:text-sm ${
              broken ? 'toy-btn-coral' : 'toy-btn-sun'
            }`}
          >
            {broken ? '🔨 当前：魔法断尺模式' : '✂️ 切换成“断尺”试试'}
          </button>
        </div>
      )}

      {/* 自适应测量画布（iPhone 无需横向滚动！） */}
      <div className="toy-card p-3.5 sm:p-5 bg-gradient-to-b from-[#FFFDF9] to-[#F4FAFF]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
          <span className="text-xs sm:text-sm font-bold text-[#3D6A99]">
            👆 手指左右拖动尺子（或点微调按钮），把刻度对齐{activeName}左端！
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setRulerShiftCm((v) => Math.max(-2, Math.round(v) - 1));
              }}
              className="toy-btn toy-btn-cream px-2.5 sm:px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm"
            >
              ◀ 左移
            </button>
            <button
              type="button"
              onClick={() => {
                sound.pop();
                setRulerShiftCm(OBJ_LEFT_CM);
              }}
              className="toy-btn toy-btn-mint px-2.5 sm:px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm"
            >
              🎯 对齐左端
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setRulerShiftCm((v) => Math.min(OBJ_LEFT_CM + 2, Math.round(v) + 1));
              }}
              className="toy-btn toy-btn-cream px-2.5 sm:px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm"
            >
              右移 ▶
            </button>
          </div>
        </div>

        <div ref={stageRef} className="relative select-none w-full overflow-hidden" style={{ height: 186 }}>
          {/* 垂直对齐参考虚线 */}
          <div
            className="absolute top-4 bottom-2 border-l-2 border-dashed border-[#FF7A59]/75 pointer-events-none z-10"
            style={{ left: 12 + OBJ_LEFT_CM * pxPerCm }}
          />
          <div
            className="absolute top-4 bottom-2 border-l-2 border-dashed border-[#20B2A6]/85 pointer-events-none z-10"
            style={{ left: 12 + (OBJ_LEFT_CM + activeLen) * pxPerCm }}
          />

          {/* 被测量的物体 */}
          <div
            className="absolute top-6 h-12 rounded-2xl border-2 border-[#E0A95B] bg-gradient-to-r from-[#FFE7A8] via-[#FFD470] to-[#FFC04D] shadow-md flex items-center justify-between px-2 sm:px-3 font-black text-[#5C3A00]"
            style={{
              left: 12 + OBJ_LEFT_CM * pxPerCm,
              width: activeLen * pxPerCm
            }}
          >
            <span className={isCompact ? 'text-lg' : 'text-xl'}>{activeEmoji}</span>
            <span className="text-[11px] sm:text-xs truncate px-1">{activeName}</span>
            <span className="text-xs opacity-60">▸</span>
          </div>

          {/* 可手指拖动的真实刻度尺 */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="absolute top-[90px] h-[84px] cursor-grab active:cursor-grabbing touch-none transition-[left] duration-75"
            style={{
              left: 12 + rulerShiftCm * pxPerCm - 12,
              width: rulerSpanCm * pxPerCm + 28
            }}
          >
            <div
              className={`relative w-full h-full rounded-r-xl border-2 shadow-lg flex flex-col justify-start ${
                broken
                  ? 'bg-gradient-to-b from-[#FFE3B3] to-[#F7C77B] border-[#C9862B] rounded-l-none'
                  : 'bg-gradient-to-b from-[#FFF3C4] to-[#FFD86B] border-[#D99B26] rounded-l-xl'
              }`}
              style={
                broken
                  ? { clipPath: 'polygon(8px 0%, 100% 0%, 100% 100%, 2px 100%, 10px 72%, 1px 48%, 9px 24%)' }
                  : undefined
              }
            >
              <div className="relative h-full">
                {Array.from({ length: rulerSpanCm + 1 }).map((_, idx) => {
                  const cmVal = minTick + idx;
                  const x = 12 + idx * pxPerCm;
                  return (
                    <React.Fragment key={cmVal}>
                      <div className="absolute top-0 w-[2px] h-6 bg-[#4A3614]" style={{ left: x }} />
                      <span
                        className={`absolute top-7 -translate-x-1/2 font-black text-[#4A3614] ${
                          isCompact ? 'text-xs' : 'text-sm sm:text-base'
                        }`}
                        style={{ left: x }}
                      >
                        {cmVal}
                      </span>
                      {idx < rulerSpanCm && (
                        <div
                          className="absolute top-0 w-[1.5px] h-3.5 bg-[#8A6B32]"
                          style={{ left: x + pxPerCm / 2 }}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
                <span className="absolute bottom-1 right-2 text-[10px] sm:text-[11px] font-black text-[#8A6218] opacity-85">
                  单位：cm（厘米）
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 实时读数 / 触控大数字盘答题 */}
        {!quizMode ? (
          <div className="mt-2 rounded-2xl bg-white border-2 border-[#D4EDFF] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
            {isCleanlyAligned ? (
              <>
                <div className="text-xs sm:text-sm font-bold text-[#2D2A32]">
                  左端对齐 <span className="text-[#FF7A59] font-black text-base sm:text-lg">{alignedLeftTick} cm</span>，
                  右端对齐 <span className="text-[#20B2A6] font-black text-base sm:text-lg">{alignedRightTick} cm</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-[#E8FBF8] text-[#127A71] font-black text-base sm:text-lg">
                  {alignedLeftTick === 0
                    ? `长度 = ${alignedRightTick} 厘米！`
                    : `长度 = ${alignedRightTick} − ${alignedLeftTick} = ${activeLen} 厘米！`}
                </div>
              </>
            ) : (
              <div className="text-xs sm:text-sm font-bold text-[#8A7E72]">
                试着手指拖动尺子，让整厘米刻度线稳稳对准红色虚线（物体左端）吧！
              </div>
            )}
          </div>
        ) : (
          <div className="mt-3 pt-3 border-t border-[#DCEEFF]">
            <TouchNumPad
              value={answerInput}
              onChange={setAnswerInput}
              label={`${activeName}长`}
              unit="厘米"
              maxLength={2}
              onSubmit={() => {
                if (answerInput.trim() && onSubmitAnswer) {
                  onSubmitAnswer(Number(answerInput));
                }
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

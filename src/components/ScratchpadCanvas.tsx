import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Trash2, Undo2 } from 'lucide-react';
import { sound } from '../utils/sound';

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  color: string;
  width: number;
  points: Point[];
  isEraser: boolean;
}

interface ScratchpadCanvasProps {
  resetKey: string;
}

const PEN_COLORS = [
  { id: 'ink', hex: '#2D2A32', label: '黑笔' },
  { id: 'coral', hex: '#E85334', label: '红笔' },
  { id: 'sky', hex: '#1E78C2', label: '蓝笔' }
];

export const ScratchpadCanvas: React.FC<ScratchpadCanvasProps> = ({ resetKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const [penColor, setPenColor] = useState('#2D2A32');
  const [isEraser, setIsEraser] = useState(false);
  const [strokeCount, setStrokeCount] = useState(0);

  const redraw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    // Subtle grid paper lines
    ctx.strokeStyle = 'rgba(210, 190, 162, 0.25)';
    ctx.lineWidth = 1;
    const step = 24;
    ctx.beginPath();
    for (let x = step; x < rect.width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, rect.height);
    }
    for (let y = step; y < rect.height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
    }
    ctx.stroke();

    const allStrokes = activeStrokeRef.current
      ? [...strokesRef.current, activeStrokeRef.current]
      : strokesRef.current;

    for (const s of allStrokes) {
      if (s.points.length === 0) continue;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = s.width;
      ctx.strokeStyle = s.isEraser ? '#FFFDF8' : s.color;
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      if (s.points.length === 1) {
        ctx.lineTo(s.points[0].x + 0.5, s.points[0].y + 0.5);
      } else {
        for (let i = 1; i < s.points.length; i++) {
          ctx.lineTo(s.points[i].x, s.points[i].y);
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  };

  // Clear automatically when moving to the next question
  useEffect(() => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setStrokeCount(0);
    redraw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  useEffect(() => {
    redraw();
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => redraw());
    ro.observe(canvas);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    activeStrokeRef.current = {
      color: penColor,
      width: isEraser ? 18 : 3,
      points: [getPoint(e)],
      isEraser
    };
    redraw();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    activeStrokeRef.current.points.push(getPoint(e));
    redraw();
  };

  const finishStroke = () => {
    if (!activeStrokeRef.current) return;
    strokesRef.current = [...strokesRef.current, activeStrokeRef.current];
    activeStrokeRef.current = null;
    setStrokeCount(strokesRef.current.length);
    redraw();
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    sound.click();
    strokesRef.current = strokesRef.current.slice(0, -1);
    setStrokeCount(strokesRef.current.length);
    redraw();
  };

  const handleClear = () => {
    if (strokesRef.current.length === 0) return;
    sound.click();
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setStrokeCount(0);
    redraw();
  };

  return (
    <div className="rounded-2xl bg-[#FFFDF8] border-2 border-[#E8D7BE] p-3 space-y-2 animate-pop">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-black text-[#6E563B] whitespace-nowrap">✏️ 手写草稿纸</span>
          <div className="flex items-center gap-1 ml-1">
            {PEN_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  sound.click();
                  setPenColor(c.hex);
                  setIsEraser(false);
                }}
                aria-label={c.label}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${
                  !isEraser && penColor === c.hex ? 'scale-115 border-[#FFB703] ring-2 ring-[#FFE59E]' : 'border-white shadow-xs'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setIsEraser((v) => !v);
            }}
            className={`px-2.5 py-1 rounded-lg border text-xs font-black inline-flex items-center gap-1 whitespace-nowrap ${
              isEraser
                ? 'bg-[#FF7A59] border-[#FF7A59] text-white'
                : 'bg-white border-[#E5D5BE] text-[#5C4E42]'
            }`}
          >
            <Eraser className="w-3.5 h-3.5 shrink-0" />
            <span>橡皮</span>
          </button>
          <button
            type="button"
            disabled={strokeCount === 0}
            onClick={handleUndo}
            className="px-2.5 py-1 rounded-lg bg-white border border-[#E5D5BE] text-xs font-black text-[#5C4E42] inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-35"
          >
            <Undo2 className="w-3.5 h-3.5 shrink-0" />
            <span>撤销</span>
          </button>
          <button
            type="button"
            disabled={strokeCount === 0}
            onClick={handleClear}
            className="px-2.5 py-1 rounded-lg bg-[#FFF0EC] border border-[#F5C5B2] text-xs font-black text-[#C93B1B] inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-35"
          >
            <Trash2 className="w-3.5 h-3.5 shrink-0" />
            <span>清空</span>
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        className="w-full h-44 sm:h-52 rounded-xl border border-[#EFE2CE] bg-[#FFFDF8] cursor-crosshair touch-none block"
      />
    </div>
  );
};

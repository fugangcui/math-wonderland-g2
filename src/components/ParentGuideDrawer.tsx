import React from 'react';
import { Lightbulb, Sparkles, X } from 'lucide-react';
import type { ParentTip } from '../types';

interface ParentGuideDrawerProps {
  title: string;
  guide: ParentTip;
  extraQuestionNote?: string;
  onClose?: () => void;
  inline?: boolean;
}

export const ParentGuideCard: React.FC<ParentGuideDrawerProps> = ({
  title,
  guide,
  extraQuestionNote,
  onClose,
  inline = false
}) => {
  return (
    <div
      className={`rounded-2xl border-2 border-[#D4C2FF] bg-gradient-to-br from-[#FBF9FF] to-[#F3ECFF] p-4 sm:p-5 space-y-3 ${
        inline ? '' : 'shadow-xl'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-[#7D62C9] text-white flex items-center justify-center">
            <Lightbulb className="w-4 h-4" />
          </span>
          <div>
            <div className="font-black text-base text-[#462E87]">👨‍👩‍👧 家长伴学辅导卡 · {title}</div>
            <div className="text-xs font-bold text-[#7D62C9]">{guide.textbookRef}</div>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#E7DCFF] text-[#533899]">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {extraQuestionNote && (
        <div className="rounded-xl bg-[#FFF6E5] border border-[#F0D39A] p-3 text-sm font-bold text-[#704400]">
          <span className="font-black text-[#D94C2C]">🎯 本题辅导关键点：</span>
          {extraQuestionNote}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-white/90 p-3 border border-[#E7DCFF]">
          <div className="font-black text-[#533899] mb-1">📌 核心知识点</div>
          <p className="text-[#4A4356] leading-relaxed font-medium">{guide.keyConcept}</p>
        </div>
        <div className="rounded-xl bg-white/90 p-3 border border-[#FFD6CC]">
          <div className="font-black text-[#C93B1B] mb-1">⚠️ 孩子最容易踩的坑</div>
          <p className="text-[#4A4356] leading-relaxed font-medium">{guide.commonPitfall}</p>
        </div>
      </div>

      <div className="rounded-xl bg-white/90 p-3.5 border border-[#E7DCFF] space-y-1.5">
        <div className="font-black text-sm text-[#127A71]">💬 建议家长这样启发提问（不直接灌输公式！）</div>
        <ul className="space-y-1 text-sm font-bold text-[#3D3542]">
          {guide.guidingQuestions.map((q, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="shrink-0 w-5 h-5 rounded-full bg-[#E8FBF8] text-[#127A71] text-xs font-black flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl bg-[#E8FBF8] border border-[#B2E8E0] p-3 text-sm font-bold text-[#125E57] flex items-start gap-2">
        <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#20B2A6]" />
        <div>
          <span className="font-black">🎲 生活中的 1 分钟亲子延伸游戏：</span>
          {guide.realLifeGame}
        </div>
      </div>
    </div>
  );
};

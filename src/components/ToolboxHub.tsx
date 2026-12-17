import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { LabType } from '../types';
import { sound } from '../utils/sound';
import { renderInteractiveLab } from './UnitView';

interface ToolboxHubProps {
  onBack: () => void;
}

const TOOLS: { id: LabType; name: string; emoji: string; grade: string; desc: string }[] = [
  { id: 'clock-time', name: '钟面与24时制', emoji: '⏰', grade: '2下–3上', desc: '拨动时针分针，秒懂经过时间与24时计时法' },
  { id: 'fraction-pie', name: '分数小数百分数', emoji: '🥧', grade: '3下–6上', desc: '点切圆盘同步换算分数、小数与百分数' },
  { id: 'perimeter-area', name: '周长与面积板', emoji: '📐', grade: '3上–6上', desc: '自由调长宽，直观区分周长与面积' },
  { id: 'equation-balance', name: '方程天平演示', emoji: '⚖️', grade: '4下–6下', desc: '两边同加减同乘除，一步步解出未知数 x' },
  { id: 'base-ten', name: '小棒与竖式', emoji: '🪵', grade: '2上–2下', desc: '100以内进位捆十、退位借十动态演示' },
  { id: 'ruler', name: '直尺与断尺台', emoji: '📏', grade: '2上–3上', desc: '任意拖动直尺/断尺理解“终点−起点”' },
  { id: 'array-dot', name: '点子图乘法板', emoji: '🍫', grade: '2上–3上', desc: '横竖旋转看交换律，理解几个几' },
  { id: 'times-6to9-split', name: '一刀切拆口诀', emoji: '✂️', grade: '2上–4上', desc: '拆分大口诀，铺垫乘法分配律' },
  { id: 'mult-table', name: '9×9秘密乘法表', emoji: '✨', grade: '2上–5上', desc: '点亮正方形数、9的规律与倍数因数' },
  { id: 'fair-share', name: '平均分与余数', emoji: '🍓', grade: '2上–2下', desc: '分盘子懂除法、余数与倍的关系' },
  { id: 'cash-register', name: '元角分收银台', emoji: '🪙', grade: '2上–3上', desc: '纸币硬币任意凑钱与找零' },
  { id: 'campus-map', name: '方向路线图', emoji: '🧭', grade: '2上–4上', desc: '走格子辨东南西北与路线位置' },
  { id: 'symmetry-huarong', name: '对称与华容道', emoji: '🏯', grade: '2上–5上', desc: '轴对称展开魔术 + 3关华容道平移' },
  { id: 'balance-scale', name: '奥数天平代换', emoji: '🐻', grade: '2~4奥数', desc: '等量代换一键变身推理' },
  { id: 'interval-saw', name: '锯木植树爬楼', emoji: '🌳', grade: '2~5奥数', desc: '可视化间隔数与物体数差 1 规律' },
  { id: 'equalize-blocks', name: '移多补少搬砖', emoji: '🧱', grade: '2~4奥数', desc: '一块一块搬积木懂平分相差数' },
  { id: 'number-grid', name: '魔法三角形数阵', emoji: '🔮', grade: '2~4奥数', desc: '互动摆数字卡让三条边和相等' }
];

export const ToolboxHub: React.FC<ToolboxHubProps> = ({ onBack }) => {
  const [activeTool, setActiveTool] = useState<LabType>('fraction-pie');
  const current = TOOLS.find((t) => t.id === activeTool) ?? TOOLS[0];

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 py-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>返回首页</span>
        </button>
        <div className="text-xs sm:text-sm font-black text-[#533899] bg-[#F3EEFF] px-3.5 py-1.5 rounded-full whitespace-nowrap">
          🧰 2~6 年级 17 大互动教具白板
        </div>
      </div>

      {/* 教具选择栏 */}
      <div className="toy-card p-3 sm:p-4">
        <div className="flex md:flex-wrap gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-1 md:pb-0">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                sound.pop();
                setActiveTool(t.id);
              }}
              className={`toy-btn px-3 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
                activeTool === t.id ? 'toy-btn-sky' : 'toy-btn-cream'
              }`}
            >
              <span>{t.emoji}</span>
              <span>{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 当前教具舞台 */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-[#2D2A32]">
              {current.emoji} {current.name}
            </h2>
            <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-[#FFF3D1] text-[#8A5000] whitespace-nowrap">
              {current.grade}
            </span>
          </div>
          <span className="text-xs sm:text-sm font-bold text-[#635D6B]">{current.desc}</span>
        </div>
        <div className="toy-card p-4 sm:p-5 bg-white">{renderInteractiveLab(activeTool)}</div>
      </div>
    </div>
  );
};

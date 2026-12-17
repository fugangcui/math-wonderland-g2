import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { LabType } from '../types';
import { sound } from '../utils/sound';
import { renderInteractiveLab } from './UnitView';

interface ToolboxHubProps {
  onBack: () => void;
}

const TOOLS: { id: LabType; name: string; emoji: string; desc: string }[] = [
  { id: 'base-ten', name: '小棒与竖式工坊', emoji: '🪵', desc: '100以内进位捆十、退位借十动态演示' },
  { id: 'ruler', name: '直尺与断尺台', emoji: '📏', desc: '任意拖动直尺/断尺理解“终点−起点”' },
  { id: 'array-dot', name: '点子图乘法板', emoji: '🍫', desc: '横竖旋转看交换律，理解几个几' },
  { id: 'times-6to9-split', name: '一刀切拆口诀', emoji: '✂️', desc: '忘记大口诀？一刀拆开秒推算+9×9表' },
  { id: 'mult-table', name: '9×9秘密乘法表', emoji: '✨', desc: '点亮正方形数、9的规律、同积好朋友' },
  { id: 'fair-share', name: '平均分与倍', emoji: '🍓', desc: '分盘子懂除法 + 圈一圈懂几倍' },
  { id: 'cash-register', name: '元角分收银台', emoji: '🪙', desc: '纸币硬币任意凑钱与找零' },
  { id: 'campus-map', name: '东南西北路线图', emoji: '🧭', desc: '走格子辨方向与参照物' },
  { id: 'symmetry-huarong', name: '折纸与华容道', emoji: '🏯', desc: '对称轴展开魔术 + 3关华容道' },
  { id: 'balance-scale', name: '奥数天平代换', emoji: '⚖️', desc: '小熊小兔小鸭一键变身替换' },
  { id: 'interval-saw', name: '锯木植树爬楼', emoji: '🌳', desc: '可视化间隔数与物体数差 1 规律' },
  { id: 'equalize-blocks', name: '移多补少搬砖', emoji: '🧱', desc: '一块一块搬积木直观懂平分相差数' },
  { id: 'number-grid', name: '魔法三角形数阵', emoji: '🔮', desc: '互动摆数字卡让三条边和相等' }
];

export const ToolboxHub: React.FC<ToolboxHubProps> = ({ onBack }) => {
  const [activeTool, setActiveTool] = useState<LabType>('base-ten');
  const current = TOOLS.find((t) => t.id === activeTool) ?? TOOLS[0];

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> 返回奇境地图
        </button>
        <div className="text-sm font-black text-[#533899] bg-[#F3EEFF] px-4 py-1.5 rounded-full">
          🧰 家长辅导作业万能互动教具白板 · 13 大教具随点随演示！
        </div>
      </div>

      {/* 教具选择栏（手机可左右丝滑横滑，iPad/桌面自然铺开） */}
      <div className="toy-card p-3 sm:p-4">
        <div className="flex md:flex-wrap gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-1 md:pb-0">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                sound.pop();
                setActiveTool(t.id);
              }}
              className={`toy-btn px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 shrink-0 ${
                activeTool === t.id ? 'toy-btn-sky' : 'toy-btn-cream'
              }`}
            >
              <span>{t.emoji}</span>
              <span>{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 当前教具说明 + 舞台 */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <h2 className="text-2xl font-black text-[#2D2A32]">
            {current.emoji} {current.name}
          </h2>
          <span className="text-sm font-bold text-[#635D6B]">{current.desc}</span>
        </div>
        {renderInteractiveLab(activeTool)}
      </div>
    </div>
  );
};

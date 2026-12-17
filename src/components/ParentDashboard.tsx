import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, Plus, Printer, RefreshCw, Trash2, UserPlus } from 'lucide-react';
import { CURRICULUM_UNITS } from '../data/curriculum';
import { generatePrintableWorksheet } from '../data/generators';
import type { AppSettings, ChildProfile, MathQuestion, UnitId } from '../types';
import { sound } from '../utils/sound';

interface ParentDashboardProps {
  profiles: ChildProfile[];
  activeProfile: ChildProfile;
  settings: AppSettings;
  onBack: () => void;
  onSwitchProfile: (id: string) => void;
  onAddProfile: (name: string, avatar: string) => void;
  onUpdateEyeCare: (minutes: number) => void;
  onResolveMistake: (mistakeId: string) => void;
  onClearMistakes: () => void;
}

const AVATARS = ['🦊', '🐼', '🐰', '🦁', '🐸', '🦄', '🐻', '🐱'];

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  profiles,
  activeProfile,
  settings,
  onBack,
  onSwitchProfile,
  onAddProfile,
  onUpdateEyeCare,
  onResolveMistake,
  onClearMistakes
}) => {
  const [tab, setTab] = useState<'report' | 'mistakes' | 'print' | 'profiles'>('report');
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState('🐼');
  const [printFocus, setPrintFocus] = useState<UnitId | 'all'>('all');
  const [worksheet, setWorksheet] = useState<MathQuestion[]>(() => generatePrintableWorksheet());

  const unresolvedMistakes = activeProfile.mistakes.filter((m) => !m.resolved);

  // Compute accuracy per unit for radar / bar chart
  const unitMetrics = CURRICULUM_UNITS.map((u) => {
    const stat = activeProfile.unitStats[u.id] ?? { correct: 0, total: 0, independent: 0 };
    const rate = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
    const indieRate = stat.total > 0 ? Math.round((stat.independent / stat.total) * 100) : 0;
    return { unit: u, ...stat, rate, indieRate };
  });

  const totalAnswered = unitMetrics.reduce((s, m) => s + m.total, 0);
  const totalCorrect = unitMetrics.reduce((s, m) => s + m.correct, 0);
  const overallRate = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  // Weakest unit recommendation
  const attempted = unitMetrics.filter((m) => m.total > 0);
  const weakest = attempted.length > 0 ? [...attempted].sort((a, b) => a.rate - b.rate)[0] : null;

  const regenerateSheet = (focus: UnitId | 'all') => {
    sound.pop();
    setPrintFocus(focus);
    setWorksheet(generatePrintableWorksheet(focus === 'all' ? undefined : focus));
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6 space-y-5">
      {/* 顶部导航（打印时隐藏） */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="toy-btn toy-btn-cream px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> 返回奇境地图
        </button>

        <div className="flex flex-wrap gap-2">
          {[
            { k: 'report' as const, label: '📊 学情分析报告' },
            { k: 'mistakes' as const, label: `📝 错题反思本 (${unresolvedMistakes.length})` },
            { k: 'print' as const, label: '🖨️ A4 亲子纸面挑战卡' },
            { k: 'profiles' as const, label: '👤 档案与护眼设置' }
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => {
                sound.click();
                setTab(t.k);
              }}
              className={`toy-btn px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm ${
                tab === t.k ? 'toy-btn-violet' : 'toy-btn-cream'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================== 1. 学情分析报告 ================== */}
      {tab === 'report' && (
        <div className="space-y-5">
          {/* 总览指标 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            <div className="toy-card p-4 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">当前宝贝</div>
              <div className="text-2xl font-black text-[#2D2A32] mt-1">
                {activeProfile.avatar} {activeProfile.name}
              </div>
            </div>
            <div className="toy-card p-4 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">累计智慧星</div>
              <div className="text-3xl font-black text-[#E09600] mt-1">⭐ {activeProfile.stars}</div>
            </div>
            <div className="toy-card p-4 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">总思考题量</div>
              <div className="text-3xl font-black text-[#236CA8] mt-1">{totalAnswered} 题</div>
            </div>
            <div className="toy-card p-4 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">一次独立答对率</div>
              <div className="text-3xl font-black text-[#127A71] mt-1">{overallRate}%</div>
            </div>
          </div>

          {/* 家长今晚伴学建议卡 */}
          <div className="toy-card p-5 bg-gradient-to-r from-[#F6F0FF] to-[#EAF6FF] border-[#D4C2FF] space-y-2">
            <div className="font-black text-lg text-[#462E87]">💡 给爸爸妈妈的今晚 5 分钟辅导建议</div>
            {weakest ? (
              <p className="text-sm font-bold text-[#3D3542] leading-relaxed">
                宝贝在【{weakest.unit.emoji} {weakest.unit.title}（{weakest.unit.subtitle}）】一次正确率为 {weakest.rate}%，建议今晚打开【互动教具白板 → {weakest.unit.labTitle}】陪孩子动手操作 2 分钟，再一起玩课本生活游戏：「{weakest.unit.parentGuide.realLifeGame}」
              </p>
            ) : (
              <p className="text-sm font-bold text-[#3D3542] leading-relaxed">
                还没有做题记录哦！建议先陪孩子从第一岛【🍎 丰收算术谷】或【📏 巨人尺子国】的“玩中学实验室”开始体验，感受用小棒和魔法尺子学数学的快乐！
              </p>
            )}
          </div>

          {/* 10 大知识领域掌握进度条 */}
          <div className="toy-card p-5 space-y-3.5">
            <h3 className="font-black text-lg text-[#2D2A32]">📚 北师大二年级上册 10 大领域能力图谱</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {unitMetrics.map((m) => (
                <div key={m.unit.id} className="rounded-2xl bg-[#FFFDF8] border border-[#EFE3D0] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-black text-[#2D2A32]">
                      {m.unit.emoji} {m.unit.title}
                      <span className="text-xs font-bold text-[#8A7E72] ml-1.5">{m.unit.subtitle}</span>
                    </span>
                    <span className="font-black text-xs text-[#533899]">
                      {m.total > 0 ? `${m.rate}%（${m.correct}/${m.total}）` : '暂未探索'}
                    </span>
                  </div>
                  <div className="h-3 bg-[#F1E8DA] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${m.total > 0 ? Math.max(8, m.rate) : 0}%`,
                        backgroundColor: m.unit.accentHex
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================== 2. 错题反思本 ================== */}
      {tab === 'mistakes' && (
        <div className="toy-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-black text-[#2D2A32]">📝 思维卡点与错题反思本</h2>
              <p className="text-xs font-bold text-[#7A7168]">
                记录孩子第一次答错的题目与家长讲题要点，陪孩子把错题讲通后点“已掌握”消除！
              </p>
            </div>
            {activeProfile.mistakes.length > 0 && (
              <button
                onClick={() => {
                  sound.click();
                  onClearMistakes();
                }}
                className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-bold text-xs text-[#C93B1B] inline-flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> 清空全部记录
              </button>
            )}
          </div>

          {unresolvedMistakes.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <div className="text-5xl">🌟</div>
              <div className="font-black text-lg text-[#127A71]">太棒啦！目前没有待攻克的错题！</div>
              <p className="text-sm font-bold text-[#8A7E72]">继续保持边画图边思考的好习惯！</p>
            </div>
          ) : (
            <div className="space-y-3">
              {unresolvedMistakes.map((m) => (
                <div key={m.id} className="rounded-2xl bg-[#FFFDF8] border-2 border-[#F0DFC8] p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFE8DC] text-[#C93B1B] text-xs font-black">
                      {m.tag}
                    </span>
                    <button
                      onClick={() => {
                        sound.correct();
                        onResolveMistake(m.id);
                      }}
                      className="toy-btn toy-btn-mint px-3 py-1 rounded-xl font-black text-xs inline-flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> 讲懂啦，标记已掌握
                    </button>
                  </div>
                  <div className="font-black text-base text-[#2D2A32]">{m.prompt}</div>
                  <div className="flex flex-wrap gap-3 text-xs font-bold">
                    <span className="text-[#C93B1B]">孩子当时作答：{m.wrongAnswer}</span>
                    <span className="text-[#127A71]">正确答案：{m.correctAnswer}</span>
                  </div>
                  <div className="text-xs font-bold text-[#4A4356] bg-[#E8FBF8] rounded-xl p-2.5">
                    🧠 解析：{m.explanation}
                  </div>
                  <div className="text-xs font-bold text-[#533899] bg-[#F3EEFF] rounded-xl p-2.5">
                    👨‍👩‍👧 家长引导建议：{m.parentNote}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================== 3. 可打印 A4 亲子纸面挑战卡 ================== */}
      {tab === 'print' && (
        <div className="space-y-4">
          <div className="no-print toy-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-black text-[#2D2A32]">选题范围：</span>
              <select
                id="print-focus-unit"
                name="printFocus"
                value={printFocus}
                onChange={(e) => regenerateSheet(e.target.value as UnitId | 'all')}
                className="px-3 py-2 rounded-xl border-2 border-[#EAD9C3] bg-white font-bold text-sm"
              >
                <option value="all">二年级上册全册综合 + 1道奥数提优</option>
                {CURRICULUM_UNITS.filter((u) => u.id !== 'olympiad').map((u) => (
                  <option key={u.id} value={u.id}>
                    专练：{u.title}（{u.subtitle}）
                  </option>
                ))}
              </select>
              <button
                onClick={() => regenerateSheet(printFocus)}
                className="toy-btn toy-btn-cream px-3.5 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1"
              >
                <RefreshCw className="w-4 h-4" /> 换一套新题
              </button>
            </div>
            <button
              onClick={() => window.print()}
              className="toy-btn toy-btn-coral px-5 py-2.5 rounded-xl font-black text-sm inline-flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> 一键打印 / 另存为 PDF
            </button>
          </div>

          {/* A4 纸面排版预览区 */}
          <div className="print-sheet bg-white border-2 border-[#EAD9C3] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="border-b-2 border-[#2D2A32] pb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h1 className="text-2xl font-black text-[#2D2A32]">
                  🦊 数游奇境 · 北师大版二年级上册亲子思维挑战卡
                </h1>
                <p className="text-xs font-bold text-[#635D6B] mt-1">
                  保护视力，屏幕学原理 + 纸面练画图！鼓励孩子先在空白区画图思考再写算式。
                </p>
              </div>
              <div className="text-sm font-bold text-[#2D2A32] space-x-4">
                <span>小探险家：{activeProfile.name}</span>
                <span>用时：_____ 分钟</span>
                <span>亲子小红花：☆☆☆☆☆</span>
              </div>
            </div>

            <div className="space-y-5">
              {worksheet.map((q, i) => (
                <div key={q.id} className="border-b border-dashed border-[#D8CFC2] pb-4 space-y-2">
                  <div className="font-black text-base text-[#2D2A32]">
                    <span className="inline-block px-2 py-0.5 mr-2 rounded bg-[#FFF3D1] text-xs">
                      第 {i + 1} 题 · {q.tag}
                    </span>
                    {q.prompt}
                  </div>
                  {q.interaction.kind === 'choice' && (
                    <div className="grid grid-cols-2 gap-2 text-sm font-bold text-[#4A4356] pl-4">
                      {q.interaction.options.map((opt, idx) => (
                        <div key={opt}>
                          {['A', 'B', 'C', 'D'][idx]}. {opt}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="h-14 rounded-lg border border-dashed border-[#E2D8C8] px-3 py-1 text-[11px] text-[#A89E92]">
                    画图 / 算式思考区：
                  </div>
                </div>
              ))}
            </div>

            {/* 底部撕下/折叠家长参考答案区 */}
            <div className="pt-2 border-t-2 border-dotted border-[#B8AEA0] text-xs text-[#635D6B] space-y-1">
              <div className="font-black text-[#462E87]">✂️ 家长核对参考答案与引导点：</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {worksheet.map((q, i) => (
                  <div key={`ans-${q.id}`}>
                    <strong>第 {i + 1} 题：</strong>
                    {q.answer}（{q.parentNote}）
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================== 4. 多档案管理与护眼设置 ================== */}
      {tab === 'profiles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 孩子档案切换与新增 */}
          <div className="toy-card p-5 space-y-4">
            <h3 className="font-black text-lg text-[#2D2A32] flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#FF7A59]" />
              <span>小探险家档案（支持家有二宝切换）</span>
            </h3>
            <div className="space-y-2">
              {profiles.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    sound.pop();
                    onSwitchProfile(p.id);
                  }}
                  className={`w-full p-3.5 rounded-2xl border-2 flex items-center justify-between transition-all ${
                    p.id === activeProfile.id
                      ? 'bg-[#FFF6E5] border-[#FF7A59] shadow-sm'
                      : 'bg-white border-[#EAD9C3] hover:bg-[#FFFDF8]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{p.avatar}</span>
                    <div className="text-left">
                      <div className="font-black text-base text-[#2D2A32]">{p.name}</div>
                      <div className="text-xs font-bold text-[#8A7E72]">
                        ⭐ {p.stars} 颗智慧星 · 宝物 {p.unlockedTreasures.length} 件
                      </div>
                    </div>
                  </div>
                  {p.id === activeProfile.id && (
                    <span className="px-2.5 py-1 rounded-full bg-[#FF7A59] text-white text-xs font-black">当前使用</span>
                  )}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#EFE3D0] space-y-2.5">
              <div className="text-xs font-black text-[#635D6B]">添加新宝贝档案：</div>
              <div className="flex flex-wrap gap-1.5">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    onClick={() => setNewAvatar(av)}
                    className={`w-10 h-10 rounded-xl text-2xl flex items-center justify-center border-2 ${
                      newAvatar === av ? 'bg-[#FFF3D1] border-[#FF7A59]' : 'bg-white border-[#EAD9C3]'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  id="new-child-name"
                  name="childName"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="输入孩子昵称（如 乐乐）"
                  maxLength={12}
                  className="flex-1 px-3.5 py-2 rounded-xl border-2 border-[#EAD9C3] font-bold text-sm"
                />
                <button
                  onClick={() => {
                    if (!newName.trim()) return;
                    sound.correct();
                    onAddProfile(newName.trim(), newAvatar);
                    setNewName('');
                  }}
                  className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> 添加
                </button>
              </div>
            </div>
          </div>

          {/* 护眼休息提醒设置 */}
          <div className="toy-card p-5 space-y-4">
            <h3 className="font-black text-lg text-[#2D2A32] flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#20B2A6]" />
              <span>护眼健康提醒设置</span>
            </h3>
            <p className="text-sm font-bold text-[#635D6B] leading-relaxed">
              开启后，孩子连续探索达到设定时间，狐小算会弹出温和的远眺护眼提醒（20-20-20 护眼法则），保护视力同时培养自律好习惯。
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { mins: 15, label: '每 15 分钟提醒' },
                { mins: 20, label: '每 20 分钟（推荐）' },
                { mins: 30, label: '每 30 分钟提醒' },
                { mins: 0, label: '暂不提醒' }
              ].map((opt) => (
                <button
                  key={opt.mins}
                  onClick={() => {
                    sound.click();
                    onUpdateEyeCare(opt.mins);
                  }}
                  className={`toy-btn py-3 rounded-xl font-black text-sm ${
                    settings.eyeCareMinutes === opt.mins ? 'toy-btn-mint' : 'toy-btn-cream'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

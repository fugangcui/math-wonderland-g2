import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Cloud, Eye, Flame, Plus, Printer, RefreshCw, Trash2, UserPlus } from 'lucide-react';
import { generatePrintableWorksheet } from '../data/generators';
import { getMathBookById, MATH_BOOKS } from '../data/mathBooks';
import type { AppSettings, ChildProfile, MathBookId, MathQuestion, UnitId } from '../types';
import { sound } from '../utils/sound';

interface ParentDashboardProps {
  profiles: ChildProfile[];
  activeProfile: ChildProfile;
  settings: AppSettings;
  onBack: () => void;
  onOpenCloudSync: () => void;
  onRetryMistakes: () => void;
  onSwitchProfile: (id: string) => void;
  onAddProfile: (name: string, avatar: string, bookId: MathBookId) => void;
  onUpdateEyeCare: (minutes: number) => void;
  onResolveMistake: (mistakeId: string) => void;
  onClearMistakes: () => void;
}

const AVATARS = ['🐱', '🐈', '🐾', '🐼', '🐰', '🦁', '🦊', '🦄'];

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  profiles,
  activeProfile,
  settings,
  onBack,
  onOpenCloudSync,
  onRetryMistakes,
  onSwitchProfile,
  onAddProfile,
  onUpdateEyeCare,
  onResolveMistake,
  onClearMistakes
}) => {
  const activeBook = getMathBookById(activeProfile.activeBookId);
  const [tab, setTab] = useState<'report' | 'mistakes' | 'print' | 'profiles'>('report');
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState('🐱');
  const [newBookId, setNewBookId] = useState<MathBookId>(activeBook.id);
  const [printFocus, setPrintFocus] = useState<UnitId | 'all'>('all');
  const [worksheet, setWorksheet] = useState<MathQuestion[]>(() =>
    generatePrintableWorksheet(undefined, activeBook.id)
  );

  useEffect(() => {
    setPrintFocus('all');
    setWorksheet(generatePrintableWorksheet(undefined, activeBook.id));
    setNewBookId(activeBook.id);
  }, [activeBook.id]);

  const unresolvedMistakes = activeProfile.mistakes.filter((m) => !m.resolved);

  const unitMetrics = activeBook.units.map((u) => {
    const stat = activeProfile.unitStats[u.id] ?? { correct: 0, total: 0, independent: 0 };
    const rate = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
    const indieRate = stat.total > 0 ? Math.round((stat.independent / stat.total) * 100) : 0;
    return { unit: u, ...stat, rate, indieRate };
  });

  const allStats = Object.values(activeProfile.unitStats);
  const totalAnswered = allStats.reduce((s, m) => s + m.total, 0);
  const totalCorrect = allStats.reduce((s, m) => s + m.correct, 0);
  const overallRate = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const attempted = unitMetrics.filter((m) => m.total > 0);
  const weakest = attempted.length > 0 ? [...attempted].sort((a, b) => a.rate - b.rate)[0] : null;

  const regenerateSheet = (focus: UnitId | 'all') => {
    sound.pop();
    setPrintFocus(focus);
    setWorksheet(generatePrintableWorksheet(focus === 'all' ? undefined : focus, activeBook.id));
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 py-5 space-y-5">
      {/* 顶部导航 */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2">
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

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { k: 'report' as const, label: '📊 学情' },
            { k: 'mistakes' as const, label: `📝 错题 (${unresolvedMistakes.length})` },
            { k: 'print' as const, label: '🖨️ 打印卡' },
            { k: 'profiles' as const, label: '👤 档案护眼' }
          ].map((t) => (
            <button
              key={t.k}
              type="button"
              onClick={() => {
                sound.click();
                setTab(t.k);
              }}
              className={`toy-btn px-3 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0 ${
                tab === t.k ? 'toy-btn-violet' : 'toy-btn-cream'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. 学情分析报告 */}
      {tab === 'report' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="toy-card p-3.5 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">当前档案</div>
              <div className="text-lg sm:text-xl font-black text-[#2D2A32] mt-1 truncate">
                {activeProfile.avatar} {activeProfile.name}
              </div>
              <div className="text-[11px] font-bold text-[#C93B1B] mt-0.5">北师大 {activeBook.label}</div>
            </div>
            <div className="toy-card p-3.5 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">累计智慧星</div>
              <div className="text-2xl sm:text-3xl font-black text-[#E09600] mt-1">⭐ {activeProfile.stars}</div>
            </div>
            <div className="toy-card p-3.5 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">总练习题量</div>
              <div className="text-2xl sm:text-3xl font-black text-[#236CA8] mt-1">{totalAnswered} 题</div>
            </div>
            <div className="toy-card p-3.5 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">一次答对率</div>
              <div className="text-2xl sm:text-3xl font-black text-[#127A71] mt-1">{overallRate}%</div>
            </div>
          </div>

          <div className="toy-card p-4 sm:p-5 bg-gradient-to-r from-[#F6F0FF] to-[#EAF6FF] border-[#D4C2FF] space-y-2">
            <div className="font-black text-base sm:text-lg text-[#462E87]">💡 给家长的今晚 5 分钟辅导建议</div>
            {weakest ? (
              <p className="text-xs sm:text-sm font-bold text-[#3D3542] leading-relaxed">
                宝贝在【{weakest.unit.emoji} {weakest.unit.title}（{weakest.unit.subtitle}）】一次正确率为 {weakest.rate}%，建议先打开「{weakest.unit.labTitle}」操作 2 分钟，再试试生活小游戏：「{weakest.unit.parentGuide.realLifeGame}」
              </p>
            ) : (
              <p className="text-xs sm:text-sm font-bold text-[#3D3542] leading-relaxed">
                {activeBook.label}还没有做题记录哦！建议先从第 1 单元【{activeBook.units[0].emoji} {activeBook.units[0].title}】或首页「每日热身」开始，边玩互动教具边学更轻松！
              </p>
            )}
            {unresolvedMistakes.length > 0 && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    sound.pop();
                    onRetryMistakes();
                  }}
                  className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>重练 {unresolvedMistakes.length} 道未掌握错题</span>
                </button>
              </div>
            )}
          </div>

          <div className="toy-card p-4 sm:p-5 space-y-3">
            <h3 className="font-black text-base sm:text-lg text-[#2D2A32]">
              📚 北师大{activeBook.label} · {activeBook.units.length} 单元掌握度
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {unitMetrics.map((m) => (
                <div key={m.unit.id} className="rounded-2xl bg-[#FFFDF8] border border-[#EFE3D0] p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-black text-[#2D2A32] truncate">
                      {m.unit.emoji} {m.unit.title}
                      <span className="text-xs font-bold text-[#8A7E72] ml-1">{m.unit.subtitle}</span>
                    </span>
                    <span className="font-black text-xs text-[#533899] whitespace-nowrap shrink-0">
                      {m.total > 0 ? `${m.rate}% (${m.correct}/${m.total})` : '未练'}
                    </span>
                  </div>
                  <div className="h-2.5 bg-[#F1E8DA] rounded-full overflow-hidden">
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

      {/* 2. 错题反思本 */}
      {tab === 'mistakes' && (
        <div className="toy-card p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#2D2A32]">📝 错题反思本</h2>
              <p className="text-xs font-bold text-[#7A7168]">
                记录孩子第一次答错的题目与讲题要点，讲通后点“已掌握”消除！
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {unresolvedMistakes.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.pop();
                    onRetryMistakes();
                  }}
                  className="toy-btn toy-btn-coral px-3.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <Flame className="w-3.5 h-3.5 shrink-0" />
                  <span>一键重练 ({unresolvedMistakes.length})</span>
                </button>
              )}
              {activeProfile.mistakes.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onClearMistakes();
                  }}
                  className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-bold text-xs text-[#C93B1B] inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5 shrink-0" />
                  <span>清空记录</span>
                </button>
              )}
            </div>
          </div>

          {unresolvedMistakes.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <div className="text-4xl">🌟</div>
              <div className="font-black text-base text-[#127A71]">太棒啦！目前没有待攻克的错题！</div>
              <p className="text-xs sm:text-sm font-bold text-[#8A7E72]">继续保持边画图边思考的好习惯！</p>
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
                      type="button"
                      onClick={() => {
                        sound.correct();
                        onResolveMistake(m.id);
                      }}
                      className="toy-btn toy-btn-mint px-3 py-1 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>已掌握</span>
                    </button>
                  </div>
                  <div className="font-black text-sm sm:text-base text-[#2D2A32]">{m.prompt}</div>
                  <div className="flex flex-wrap gap-3 text-xs font-bold">
                    <span className="text-[#C93B1B]">当时作答：{m.wrongAnswer}</span>
                    <span className="text-[#127A71]">正确答案：{m.correctAnswer}</span>
                  </div>
                  <div className="text-xs font-bold text-[#4A4356] bg-[#E8FBF8] rounded-xl p-2.5">
                    🧠 解析：{m.explanation}
                  </div>
                  <div className="text-xs font-bold text-[#533899] bg-[#F3EEFF] rounded-xl p-2.5">
                    👨‍👩‍👧 家长引导：{m.parentNote}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. A4 亲子纸面挑战卡 */}
      {tab === 'print' && (
        <div className="space-y-4">
          <div className="no-print toy-card p-4 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <select
                id="print-focus-unit"
                name="printFocus"
                value={printFocus}
                onChange={(e) => regenerateSheet(e.target.value as UnitId | 'all')}
                className="max-w-full px-3 py-2 rounded-xl border-2 border-[#EAD9C3] bg-white font-bold text-xs sm:text-sm"
              >
                <option value="all">{activeBook.label}全册综合 + 1道奥数提优</option>
                {activeBook.units.map((u) => (
                  <option key={u.id} value={u.id}>
                    专练：{u.title}（{u.subtitle}）
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => regenerateSheet(printFocus)}
                className="toy-btn toy-btn-cream px-3 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4 shrink-0" />
                <span>换一套</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>打印 / PDF</span>
            </button>
          </div>

          <div className="print-sheet bg-white border-2 border-[#EAD9C3] rounded-2xl p-5 sm:p-8 shadow-md space-y-5">
            <div className="border-b-2 border-[#2D2A32] pb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-[#2D2A32]">
                  🐱 喵喵数学乐园 · 北师大版{activeBook.label}纸面挑战卡
                </h1>
                <p className="text-xs font-bold text-[#635D6B] mt-1">
                  屏幕玩懂原理 + 纸面练画图！鼓励孩子先在空白区画图思考再写算式。
                </p>
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#2D2A32] space-x-3">
                <span>姓名：{activeProfile.name}</span>
                <span>用时：____ 分</span>
                <span>小红花：☆☆☆☆☆</span>
              </div>
            </div>

            <div className="space-y-4">
              {worksheet.map((q, i) => (
                <div key={q.id} className="border-b border-dashed border-[#D8CFC2] pb-4 space-y-2">
                  <div className="font-black text-sm sm:text-base text-[#2D2A32]">
                    <span className="inline-block px-2 py-0.5 mr-2 rounded bg-[#FFF3D1] text-xs">
                      第 {i + 1} 题 · {q.tag}
                    </span>
                    {q.prompt}
                  </div>
                  {q.interaction.kind === 'choice' && (
                    <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm font-bold text-[#4A4356] pl-4">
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

      {/* 4. 档案、云同步与护眼设置 */}
      {tab === 'profiles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="toy-card p-4 sm:p-5 space-y-4">
            <h3 className="font-black text-base sm:text-lg text-[#2D2A32] flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#FF7A59] shrink-0" />
              <span>孩子档案（多娃独立年级）</span>
            </h3>
            <div className="space-y-2">
              {profiles.map((p) => {
                const pBook = getMathBookById(p.activeBookId);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      sound.pop();
                      onSwitchProfile(p.id);
                    }}
                    className={`w-full p-3 rounded-2xl border-2 flex items-center justify-between gap-2 transition-all ${
                      p.id === activeProfile.id
                        ? 'bg-[#FFF6E5] border-[#FF7A59] shadow-sm'
                        : 'bg-white border-[#EAD9C3] hover:bg-[#FFFDF8]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-2xl shrink-0">{p.avatar}</span>
                      <div className="text-left min-w-0">
                        <div className="font-black text-sm sm:text-base text-[#2D2A32] truncate">{p.name}</div>
                        <div className="text-xs font-bold text-[#8A7E72] truncate">
                          北师大 {pBook.label} · ⭐ {p.stars}
                        </div>
                      </div>
                    </div>
                    {p.id === activeProfile.id && (
                      <span className="px-2.5 py-1 rounded-full bg-[#FF7A59] text-white text-xs font-black whitespace-nowrap shrink-0">
                        当前
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#EFE3D0] space-y-2.5">
              <div className="text-xs font-black text-[#635D6B]">添加新宝贝档案：</div>
              <div className="flex flex-wrap gap-1.5">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setNewAvatar(av)}
                    className={`w-9 h-9 rounded-xl text-xl flex items-center justify-center border-2 ${
                      newAvatar === av ? 'bg-[#FFF3D1] border-[#FF7A59]' : 'bg-white border-[#EAD9C3]'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                <select
                  value={newBookId}
                  onChange={(e) => setNewBookId(e.target.value as MathBookId)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#EAD9C3] bg-white font-bold text-sm"
                >
                  {MATH_BOOKS.map((b) => (
                    <option key={b.id} value={b.id}>
                      北师大版 · {b.label}（{b.shortLabel}）
                    </option>
                  ))}
                </select>
                <div className="flex items-center gap-2 min-w-0">
                  <input
                    id="new-child-name"
                    name="childName"
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="输入孩子昵称（如 乐乐）"
                    maxLength={12}
                    className="flex-1 min-w-0 w-full px-3 py-2 rounded-xl border-2 border-[#EAD9C3] font-bold text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newName.trim()) return;
                      sound.correct();
                      onAddProfile(newName.trim(), newAvatar, newBookId);
                      setNewName('');
                    }}
                    className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    <span>添加</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="toy-card p-4 sm:p-5 space-y-3">
              <h3 className="font-black text-base sm:text-lg text-[#2D2A32] flex items-center gap-2">
                <Cloud className="w-5 h-5 text-[#1D5F96] shrink-0" />
                <span>手机 & iPad 云端同步</span>
              </h3>
              <p className="text-xs sm:text-sm font-bold text-[#635D6B] leading-relaxed">
                使用家庭同步码连接 Cloudflare D1 云端数据库，家长手机和孩子 iPad 实时双向同步进度与错题本。
              </p>
              <button
                type="button"
                onClick={() => {
                  sound.pop();
                  onOpenCloudSync();
                }}
                className="toy-btn toy-btn-sky px-4 py-2.5 rounded-xl font-black text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Cloud className="w-4 h-4 shrink-0" />
                <span>打开云同步设置</span>
              </button>
            </div>

            <div className="toy-card p-4 sm:p-5 space-y-3">
              <h3 className="font-black text-base sm:text-lg text-[#2D2A32] flex items-center gap-2">
                <Eye className="w-5 h-5 text-[#20B2A6] shrink-0" />
                <span>护眼休息提醒</span>
              </h3>
              <p className="text-xs sm:text-sm font-bold text-[#635D6B] leading-relaxed">
                连续练题达到设定时间后，小猫会温和提醒孩子远眺 20 秒保护视力。
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { mins: 15, label: '15 分钟' },
                  { mins: 20, label: '20 分钟(推荐)' },
                  { mins: 30, label: '30 分钟' },
                  { mins: 0, label: '暂不提醒' }
                ].map((opt) => (
                  <button
                    key={opt.mins}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onUpdateEyeCare(opt.mins);
                    }}
                    className={`toy-btn py-2.5 px-3 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap ${
                      settings.eyeCareMinutes === opt.mins ? 'toy-btn-mint' : 'toy-btn-cream'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

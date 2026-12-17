import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Lightbulb, RotateCcw, Sparkles, Star, Volume2 } from 'lucide-react';
import { getOlympiadHallById, getUnitById } from '../data/curriculum';
import { TREASURES } from '../data/treasures';
import type { MathQuestion, OlympiadTopicId, StageKind, UnitId } from '../types';
import { sound } from '../utils/sound';
import { speech } from '../utils/speech';
import { FoxMascot } from './FoxMascot';
import { ArrayDotLab } from './interactives/ArrayDotLab';
import { CampusMapLab } from './interactives/CampusMapLab';
import { CashRegisterLab } from './interactives/CashRegisterLab';
import { FairShareLab } from './interactives/FairShareLab';
import { EqualizeLab, NumberGridLab, VerticalPuzzleLab } from './interactives/OlympiadLabs';
import { QuestionDiagram } from './interactives/QuestionDiagram';
import { RulerLab } from './interactives/RulerLab';
import { ParentGuideCard } from './ParentGuideDrawer';
import { TouchNumPad } from './TouchNumPad';

interface QuizRunnerProps {
  title: string;
  unitId: UnitId;
  olympiadTopic?: OlympiadTopicId;
  stage: StageKind;
  questions: MathQuestion[];
  autoSpeak: boolean;
  parentMode: boolean;
  unlockedTreasures: string[];
  onRecordAnswer: (q: MathQuestion, isCorrectFirstTry: boolean, usedHints: number, wrongAnswer?: string) => void;
  onFinish: (earnedStars: number, newTreasureId?: string) => void;
  onExit: () => void;
  onPlayAgain: () => void;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  title,
  unitId,
  olympiadTopic,
  stage,
  questions,
  autoSpeak,
  parentMode,
  unlockedTreasures,
  onRecordAnswer,
  onFinish,
  onExit,
  onPlayAgain
}) => {
  const [idx, setIdx] = useState(0);
  const [status, setStatus] = useState<'answering' | 'correct' | 'tryagain'>('answering');
  const [hintLevel, setHintLevel] = useState(0); // 0..3
  const [wrongCountOnCurrent, setWrongCountOnCurrent] = useState(0);
  const [numberInput, setNumberInput] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [firstTryCorrectTotal, setFirstTryCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showParentDrawer, setShowParentDrawer] = useState(false);
  const [awardedTreasure, setAwardedTreasure] = useState<string | undefined>(undefined);

  const q = questions[idx];
  const unitMeta = getUnitById(q?.unitId ?? unitId);
  const hallMeta = (q?.olympiadTopic ?? olympiadTopic) ? getOlympiadHallById((q?.olympiadTopic ?? olympiadTopic)!) : null;

  useEffect(() => {
    if (q && autoSpeak && !finished) {
      speech.speak(q.speechText ?? q.prompt);
    }
    return () => speech.stop();
  }, [idx, q, autoSpeak, finished]);

  if (!q) return null;

  const handleCorrect = () => {
    sound.correct();
    const isFirstTry = wrongCountOnCurrent === 0;
    if (isFirstTry) setFirstTryCorrectTotal((c) => c + 1);
    onRecordAnswer(q, isFirstTry, hintLevel);
    setStatus('correct');
    setFeedbackMsg(
      isFirstTry && hintLevel === 0
        ? '太棒啦！你自己独立想出来了，真像小小数学家！'
        : '耶！动脑筋想明白了，这就是最厉害的成长！'
    );
  };

  const handleWrong = (submitted: string, customNudge?: string) => {
    sound.encourage();
    if (wrongCountOnCurrent === 0) {
      onRecordAnswer(q, false, hintLevel, submitted);
    }
    setWrongCountOnCurrent((c) => c + 1);
    setStatus('tryagain');
    setFeedbackMsg(
      customNudge ?? '差一点点哦！别着急，狐小算给你准备了思考小锦囊，我们再试一次吧！'
    );
    if (hintLevel < 1) setHintLevel(1);
  };

  const checkTextAnswer = (val: string) => {
    if (status === 'correct') return;
    const cleaned = val.trim();
    if (!cleaned) return;
    const valid = cleaned === q.answer || (q.acceptableAnswers?.includes(cleaned) ?? false);
    if (valid) handleCorrect();
    else handleWrong(cleaned);
  };

  const handleNext = () => {
    sound.click();
    speech.stop();
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setStatus('answering');
      setHintLevel(0);
      setWrongCountOnCurrent(0);
      setNumberInput('');
      setFeedbackMsg('');
      setShowParentDrawer(false);
    } else {
      // Finish celebration!
      sound.fanfare();
      const ratio = firstTryCorrectTotal / questions.length;
      const stars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : 1;

      // Pick a newly unlocked treasure if available
      const candidatePool = hallMeta ? [hallMeta.treasureId] : unitMeta.treasureIds;
      const newTreasure = candidatePool.find((id) => !unlockedTreasures.includes(id));
      setAwardedTreasure(newTreasure);
      setFinished(true);
      onFinish(stars, newTreasure);
    }
  };

  // ---------- 通关庆祝页 ----------
  if (finished) {
    const ratio = firstTryCorrectTotal / questions.length;
    const stars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : 1;
    const treasureObj = awardedTreasure ? TREASURES.find((t) => t.id === awardedTreasure) : null;

    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="toy-card p-6 sm:p-8 text-center space-y-6 bg-gradient-to-b from-[#FFFDF7] to-[#FFF4DF] animate-pop">
          <div className="flex justify-center">
            <FoxMascot mood="cheer" size={110} />
          </div>

          <div>
            <h2 className="text-3xl font-black text-[#D94C2C]">🎉 闯关成功！</h2>
            <p className="text-base font-bold text-[#635D6B] mt-1">
              完成了【{title}】全部 {questions.length} 道思维关卡，一次答对 {firstTryCorrectTotal} 题！
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-14 h-14 transition-transform ${
                  stars >= s ? 'fill-[#FFB703] text-[#E09600] scale-110 animate-bounce' : 'text-[#E3D8C8]'
                }`}
              />
            ))}
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FFF0C2] text-[#7A4900] font-black text-lg">
            <Sparkles className="w-5 h-5 text-[#E09600]" />
            <span>获得 +{stars} 颗智慧星！</span>
          </div>

          {treasureObj && (
            <div className="rounded-2xl bg-white border-2 border-[#FFD166] p-5 space-y-2 shadow-sm animate-pop">
              <div className="text-xs font-black text-[#7D62C9]">🎁 解锁全新树屋数学宝物！</div>
              <div className="text-5xl">{treasureObj.emoji}</div>
              <div className="text-xl font-black text-[#2D2A32]">{treasureObj.name}</div>
              <p className="text-xs sm:text-sm font-bold text-[#635D6B] leading-relaxed">{treasureObj.funFact}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                sound.click();
                onExit();
              }}
              className="toy-btn toy-btn-cream px-5 py-3 rounded-2xl font-black text-sm"
            >
              返回本岛主页
            </button>
            <button
              onClick={() => {
                sound.pop();
                onPlayAgain();
              }}
              className="toy-btn toy-btn-coral px-6 py-3 rounded-2xl font-black text-sm inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>再玩一局（换新题）</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- 答题主界面 ----------
  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 py-5 space-y-4">
      {/* 顶部进度条与操作 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            sound.click();
            speech.stop();
            onExit();
          }}
          className="toy-btn toy-btn-cream px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" /> 退出闯关
        </button>

        <div className="flex-1 max-w-md flex items-center gap-2">
          <div className="flex-1 h-4 bg-[#EFE4D4] rounded-full overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FF8F70] to-[#FFB703] transition-all duration-300"
              style={{ width: `${((idx + (status === 'correct' ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>
          <span className="font-black text-sm text-[#6E563B] shrink-0">
            第 {idx + 1} / {questions.length} 题
          </span>
        </div>

        {parentMode && (
          <button
            onClick={() => {
              sound.click();
              setShowParentDrawer((v) => !v);
            }}
            className="toy-btn toy-btn-violet px-3.5 py-2 rounded-xl font-black text-xs inline-flex items-center gap-1"
          >
            <Lightbulb className="w-4 h-4" />
            <span>{showParentDrawer ? '收起讲题卡' : '💡 家长怎么讲'}</span>
          </button>
        )}
      </div>

      {/* 家长即时讲题卡（仅在家长伴学模式下可展开） */}
      {parentMode && showParentDrawer && (
        <ParentGuideCard
          title={hallMeta ? hallMeta.title : unitMeta.title}
          guide={hallMeta ? hallMeta.parentGuide : unitMeta.parentGuide}
          extraQuestionNote={q.parentNote}
          onClose={() => setShowParentDrawer(false)}
          inline
        />
      )}

      {/* 题目主卡片 */}
      <div className="toy-card p-5 sm:p-7 space-y-5 bg-white">
        {/* 题目标签 + 朗读按钮 */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-[#FFF3D1] text-[#8A5000] font-black text-xs">
            ✨ {q.tag}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => speech.speak(q.speechText ?? q.prompt)}
              className="toy-btn bg-[#E8FBF8] border-2 border-[#A6E6DC] text-[#127A71] px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4" />
              <span>🔊 读给我听</span>
            </button>
            <button
              onClick={() => {
                sound.click();
                setHintLevel((h) => Math.min(3, h + 1));
              }}
              disabled={hintLevel >= 3 || status === 'correct'}
              className="toy-btn bg-[#F3EEFF] border-2 border-[#D4C2FF] text-[#533899] px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 disabled:opacity-40"
            >
              <HelpCircle className="w-4 h-4" />
              <span>思考锦囊 ({hintLevel}/3)</span>
            </button>
          </div>
        </div>

        {/* 题干 */}
        <div className="text-xl sm:text-2xl font-black text-[#2D2A32] leading-relaxed">
          {q.prompt}
        </div>

        {/* 可选辅助图解 */}
        {q.visual && (
          <div className="flex justify-center py-1">
            <QuestionDiagram visual={q.visual} />
          </div>
        )}

        {/* ========== 10 种互动答题区 ========== */}
        <div key={q.id} className={status === 'correct' ? 'pointer-events-none opacity-80' : ''}>
          {q.interaction.kind === 'choice' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.interaction.options.map((opt, oIdx) => {
                const isAns = opt === q.answer;
                const letters = ['A', 'B', 'C', 'D'];
                return (
                  <button
                    key={opt}
                    onClick={() => checkTextAnswer(opt)}
                    className={`toy-btn text-left px-5 py-4 rounded-2xl border-2 font-black text-lg flex items-center gap-3 transition-all ${
                      status === 'correct' && isAns
                        ? 'bg-[#E8FBF8] border-[#20B2A6] text-[#127A71] ring-4 ring-[#B9EFE7]'
                        : 'bg-[#FFFDF8] border-[#EAD9C3] hover:border-[#FF7A59] hover:bg-[#FFF6EB] text-[#2D2A32] shadow-[0_4px_0_#EAD9C3]'
                    }`}
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#FFE8DC] text-[#C93B1B] font-black text-base flex items-center justify-center shrink-0">
                      {letters[oIdx] ?? oIdx + 1}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {q.interaction.kind === 'number-input' && (
            <div className="py-1">
              <TouchNumPad
                value={numberInput}
                onChange={setNumberInput}
                unit={q.interaction.unit}
                disabled={status === 'correct'}
                onSubmit={() => checkTextAnswer(numberInput)}
              />
            </div>
          )}

          {q.interaction.kind === 'ruler-measure' && (
            <RulerLab
              quizMode
              objectName={q.interaction.objectName}
              objectEmoji={q.interaction.objectEmoji}
              startCm={q.interaction.startCm}
              lengthCm={q.interaction.lengthCm}
              brokenRuler={q.interaction.brokenRuler}
              onSubmitAnswer={(cm) => checkTextAnswer(String(cm))}
            />
          )}

          {q.interaction.kind === 'cash-pay' && (
            <CashRegisterLab
              quizMode
              itemName={q.interaction.itemName}
              itemEmoji={q.interaction.itemEmoji}
              targetJiao={q.interaction.targetJiao}
              onSubmitMoney={(jiao) => checkTextAnswer(String(jiao))}
            />
          )}

          {q.interaction.kind === 'array-build' && (
            <ArrayDotLab
              mode="quiz-build"
              targetRows={q.interaction.targetRows}
              targetCols={q.interaction.targetCols}
              allowTranspose={q.interaction.allowTranspose}
              itemEmoji={q.interaction.itemEmoji}
              onSubmitBuild={(r, c) => {
                const targetR = q.interaction.kind === 'array-build' ? q.interaction.targetRows : 0;
                const targetC = q.interaction.kind === 'array-build' ? q.interaction.targetCols : 0;
                const ok =
                  (r === targetR && c === targetC) ||
                  (q.interaction.kind === 'array-build' && q.interaction.allowTranspose && r === targetC && c === targetR);
                if (ok) handleCorrect();
                else handleWrong(`${r}×${c}`, `你现在摆的是 ${r} 行每行 ${c} 个，再调一调让它变成 ${targetR}×${targetC}（或 ${targetC}×${targetR}）吧！`);
              }}
            />
          )}

          {q.interaction.kind === 'fair-share' && (
            <FairShareLab
              quizMode
              total={q.interaction.total}
              groups={q.interaction.groups}
              itemEmoji={q.interaction.itemEmoji}
              itemName={q.interaction.itemName}
              onSubmitFairShare={(perPlate) => {
                if (perPlate === Number(q.answer)) handleCorrect();
                else handleWrong(perPlate === -1 ? '未平均分' : String(perPlate), '每个盘子的数量必须一模一样多才算平均分哦，再调整看看！');
              }}
            />
          )}

          {q.interaction.kind === 'campus-walk' && (
            <CampusMapLab
              quizMode
              start={q.interaction.start}
              target={q.interaction.target}
              targetName={q.interaction.targetName}
              targetEmoji={q.interaction.targetEmoji}
              instructions={q.interaction.instructions}
              onReachTarget={(pos) => {
                const posKey = `${pos[0]},${pos[1]}`;
                if (posKey === q.answer) handleCorrect();
                else handleWrong(posKey, '还没走到目标格子哦！对照“上北下南左西右东”继续点方向键走吧！');
              }}
            />
          )}

          {q.interaction.kind === 'equalize-move' && (
            <EqualizeLab
              quizMode
              topCount={q.interaction.topCount}
              bottomCount={q.interaction.bottomCount}
              topLabel={q.interaction.topLabel}
              bottomLabel={q.interaction.bottomLabel}
              onSubmitMoves={(moves) => {
                if (moves === Number(q.answer)) handleCorrect();
                else handleWrong(String(moves), '两排积木还没对齐一样高哦！继续一块一块搬直到两排数量相等！');
              }}
            />
          )}

          {q.interaction.kind === 'vertical-fill' && (
            <VerticalPuzzleLab
              op={q.interaction.op}
              top={q.interaction.top}
              bottom={q.interaction.bottom}
              result={q.interaction.result}
              onSubmitFill={(filled) => {
                if (q.interaction.kind !== 'vertical-fill') return;
                const ansMap = q.interaction.answers;
                const allRight = Object.entries(ansMap).every(([k, v]) => filled[k] === v);
                if (allRight) handleCorrect();
                else handleWrong(JSON.stringify(filled), '竖式里有个数字还没对上哦！点方框换个数字，特别检查有没有进位 1 或退位借 1！');
              }}
            />
          )}

          {q.interaction.kind === 'number-grid-tri' && (
            <NumberGridLab
              quizMode
              targetSum={q.interaction.targetSum}
              given={q.interaction.given}
              pool={q.interaction.pool}
              onSubmitGrid={(nodes) => {
                if (q.interaction.kind !== 'number-grid-tri') return;
                const s1 = (nodes[0] ?? 0) + (nodes[1] ?? 0) + (nodes[2] ?? 0);
                const s2 = (nodes[2] ?? 0) + (nodes[3] ?? 0) + (nodes[4] ?? 0);
                const s3 = (nodes[4] ?? 0) + (nodes[5] ?? 0) + (nodes[0] ?? 0);
                const target = q.interaction.targetSum;
                if (s1 === target && s2 === target && s3 === target) handleCorrect();
                else handleWrong(nodes.join(','), `三条边的和现在是 ${s1}、${s2}、${s3}，交换两个数字卡让三条边全都亮绿灯等于 ${target} 吧！`);
              }}
            />
          )}
        </div>

        {/* 三阶苏格拉底思考锦囊区 */}
        {hintLevel > 0 && status !== 'correct' && (
          <div className="rounded-2xl bg-[#F7F3FF] border-2 border-[#DDD0FF] p-4 space-y-2 animate-pop">
            <div className="font-black text-sm text-[#533899]">💡 狐小算的思考小锦囊</div>
            {q.hints.slice(0, hintLevel).map((h, i) => (
              <div key={i} className="text-sm font-bold text-[#3D3542] flex items-start gap-2">
                <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#7D62C9] text-white text-xs font-black">
                  线索 {i + 1}
                </span>
                <span>{h}</span>
              </div>
            ))}
          </div>
        )}

        {/* 温和试错反馈 */}
        {status === 'tryagain' && (
          <div className="rounded-2xl bg-[#FFF4EE] border-2 border-[#FFD2C4] p-4 flex items-center gap-3 animate-wiggle">
            <FoxMascot mood="encourage" size={62} />
            <div className="text-sm sm:text-base font-bold text-[#9C3518]">{feedbackMsg}</div>
          </div>
        )}

        {/* 答对讲解 + 下一题按钮 */}
        {status === 'correct' && (
          <div className="rounded-2xl bg-[#E8FBF8] border-2 border-[#20B2A6] p-5 space-y-3 animate-pop">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-[#18A979] shrink-0" />
                <div>
                  <div className="font-black text-lg text-[#127A71]">{feedbackMsg}</div>
                  <div className="text-sm font-bold text-[#2D5E58] mt-0.5">
                    🧠 算理小总结：{q.explanation}
                  </div>
                </div>
              </div>
              <button
                onClick={handleNext}
                className="toy-btn toy-btn-mint px-6 py-3 rounded-2xl font-black text-base inline-flex items-center gap-1.5 shrink-0"
              >
                <span>{idx + 1 < questions.length ? '下一题' : '领取奖励！'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            {parentMode && (
              <div className="text-xs font-bold text-[#533899] bg-white/80 rounded-xl px-3 py-2">
                👨‍👩‍👧 家长加分追问提示：{q.parentNote}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

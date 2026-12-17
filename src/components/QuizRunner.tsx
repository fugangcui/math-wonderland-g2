import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Lightbulb, PenTool, RotateCcw, Sparkles, Star, Volume2 } from 'lucide-react';
import { getCatBuddyById } from '../data/cats';
import { getAnyOlympiadHallById, getAnyUnitById } from '../data/mathBooks';
import { TREASURES } from '../data/treasures';
import type { MathQuestion, OlympiadTopicId, StageKind, UnitId } from '../types';
import { sound } from '../utils/sound';
import { speech } from '../utils/speech';
import { CatBuddyCard } from './CatBuddyCard';
import { ArrayDotLab } from './interactives/ArrayDotLab';
import { CampusMapLab } from './interactives/CampusMapLab';
import { CashRegisterLab } from './interactives/CashRegisterLab';
import { FairShareLab } from './interactives/FairShareLab';
import { EqualizeLab, NumberGridLab, VerticalPuzzleLab } from './interactives/OlympiadLabs';
import { QuestionDiagram } from './interactives/QuestionDiagram';
import { RulerLab } from './interactives/RulerLab';
import { ParentGuideCard } from './ParentGuideDrawer';
import { ScratchpadCanvas } from './ScratchpadCanvas';
import { TouchNumPad } from './TouchNumPad';

interface QuizRunnerProps {
  title: string;
  unitId: UnitId;
  olympiadTopic?: OlympiadTopicId;
  stage: StageKind;
  questions: MathQuestion[];
  favoriteCatId?: string;
  autoSpeak: boolean;
  parentMode: boolean;
  unlockedTreasures: string[];
  onRecordAnswer: (q: MathQuestion, isCorrectFirstTry: boolean, usedHints: number, wrongAnswer?: string) => void;
  onFinish: (earnedStars: number, newTreasureId?: string) => void;
  onExit: () => void;
  onPlayAgain: () => void;
}

function normalizeMathText(raw: string): string {
  return raw
    .trim()
    .replace(/−/g, '-')
    .replace(/\s*\/\s*/g, '/')
    .replace(/\s+/g, '');
}

function answersMatch(submitted: string, target: string, acceptable?: string[]): boolean {
  const s = normalizeMathText(submitted);
  const candidates = [target, ...(acceptable ?? [])].map(normalizeMathText);
  if (candidates.includes(s)) return true;

  // Numeric equivalence (e.g., 3.50 === 3.5, -0 === 0)
  if (!s.includes('/') && !s.includes(':')) {
    const sNum = Number(s);
    if (Number.isFinite(sNum)) {
      for (const c of candidates) {
        if (!c.includes('/') && !c.includes(':')) {
          const cNum = Number(c);
          if (Number.isFinite(cNum) && Math.abs(sNum - cNum) < 1e-6) {
            return true;
          }
        }
      }
    }
  }
  return false;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  title,
  unitId,
  olympiadTopic,
  questions,
  favoriteCatId,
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
  const [hintLevel, setHintLevel] = useState(0);
  const [wrongCountOnCurrent, setWrongCountOnCurrent] = useState(0);
  const [numberInput, setNumberInput] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [firstTryCorrectTotal, setFirstTryCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showParentDrawer, setShowParentDrawer] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [awardedTreasure, setAwardedTreasure] = useState<string | undefined>(undefined);

  const q = questions[idx];
  const cat = getCatBuddyById(favoriteCatId);
  const unitMeta = getAnyUnitById(q?.unitId ?? unitId);
  const hallMeta = (q?.olympiadTopic ?? olympiadTopic)
    ? getAnyOlympiadHallById((q?.olympiadTopic ?? olympiadTopic)!)
    : null;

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
        ? `太棒啦！${cat.name}给你鼓掌，独立一次想出来啦！`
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
      customNudge ?? `差一点点哦！别着急，${cat.name}给你准备了思考锦囊，再试一次吧！`
    );
    if (hintLevel < 1) setHintLevel(1);
  };

  const checkTextAnswer = (val: string) => {
    if (status === 'correct') return;
    const cleaned = val.trim();
    if (!cleaned) return;
    if (answersMatch(cleaned, q.answer, q.acceptableAnswers)) handleCorrect();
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
      sound.fanfare();
      const ratio = firstTryCorrectTotal / questions.length;
      const stars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : 1;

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
        <div className="toy-card p-6 sm:p-8 text-center space-y-5 bg-gradient-to-b from-[#FFFDF7] to-[#FFF4DF] animate-pop">
          <div className="flex justify-center">
            <CatBuddyCard catId={favoriteCatId} mood="cheer" size={102} />
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#D94C2C]">🎉 闯关成功！</h2>
            <p className="text-sm sm:text-base font-bold text-[#635D6B] mt-1">
              完成了【{title}】全部 {questions.length} 题，一次答对 {firstTryCorrectTotal} 题！
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-12 h-12 sm:w-14 sm:h-14 transition-transform ${
                  stars >= s ? 'fill-[#FFB703] text-[#E09600] scale-110' : 'text-[#E3D8C8]'
                }`}
              />
            ))}
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FFF0C2] text-[#7A4900] font-black text-base sm:text-lg whitespace-nowrap">
            <Sparkles className="w-5 h-5 text-[#E09600] shrink-0" />
            <span>获得 +{stars} 颗智慧星！</span>
          </div>

          {treasureObj && (
            <div className="rounded-2xl bg-white border-2 border-[#FFD166] p-4 space-y-1.5 shadow-sm animate-pop">
              <div className="text-xs font-black text-[#7D62C9]">🎁 解锁全新数学宝物！</div>
              <div className="text-4xl">{treasureObj.emoji}</div>
              <div className="text-lg font-black text-[#2D2A32]">{treasureObj.name}</div>
              <p className="text-xs font-bold text-[#635D6B] leading-relaxed">{treasureObj.funFact}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onExit();
              }}
              className="toy-btn toy-btn-cream px-5 py-3 rounded-2xl font-black text-sm whitespace-nowrap"
            >
              返回主页
            </button>
            <button
              type="button"
              onClick={() => {
                sound.pop();
                onPlayAgain();
              }}
              className="toy-btn toy-btn-coral px-5 py-3 rounded-2xl font-black text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>再来一局</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- 答题主界面 ----------
  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 py-4 space-y-4">
      {/* 顶部进度条 */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            sound.click();
            speech.stop();
            onExit();
          }}
          className="toy-btn toy-btn-cream px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>退出</span>
        </button>

        <div className="flex-1 max-w-md flex items-center gap-2 min-w-0">
          <div className="flex-1 h-3.5 bg-[#EFE4D4] rounded-full overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FF8F70] to-[#FFB703] transition-all duration-300"
              style={{ width: `${((idx + (status === 'correct' ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>
          <span className="font-black text-xs sm:text-sm text-[#6E563B] shrink-0 whitespace-nowrap">
            {idx + 1} / {questions.length}
          </span>
        </div>

        {parentMode && (
          <button
            type="button"
            onClick={() => {
              sound.click();
              setShowParentDrawer((v) => !v);
            }}
            className="toy-btn toy-btn-violet px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
            <span>{showParentDrawer ? '收起' : '讲题'}</span>
          </button>
        )}
      </div>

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
      <div className="toy-card p-4 sm:p-7 space-y-5 bg-white">
        {/* 题目标签 + 点按朗读 + 锦囊 */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-[#FFF3D1] text-[#8A5000] font-black text-xs whitespace-nowrap">
            ✨ {q.tag}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => speech.speak(q.speechText ?? q.prompt)}
              className="toy-btn bg-[#E8FBF8] border-2 border-[#A6E6DC] text-[#127A71] px-2.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5 shrink-0" />
              <span>读题</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setShowScratchpad((v) => !v);
              }}
              className={`toy-btn px-2.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap ${
                showScratchpad
                  ? 'bg-[#FFE8DC] border-2 border-[#FF7A59] text-[#C93B1B]'
                  : 'bg-[#FFF8EC] border-2 border-[#EAD9C3] text-[#6E563B]'
              }`}
            >
              <PenTool className="w-3.5 h-3.5 shrink-0" />
              <span>草稿纸</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setHintLevel((h) => Math.min(3, h + 1));
              }}
              disabled={hintLevel >= 3 || status === 'correct'}
              className="toy-btn bg-[#F3EEFF] border-2 border-[#D4C2FF] text-[#533899] px-2.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-40"
            >
              <HelpCircle className="w-3.5 h-3.5 shrink-0" />
              <span>锦囊 ({hintLevel}/3)</span>
            </button>
          </div>
        </div>

        {/* 题干 */}
        <div className="text-lg sm:text-2xl font-black text-[#2D2A32] leading-relaxed">
          {q.prompt}
        </div>

        {/* 可折叠手写草稿纸白板 */}
        {showScratchpad && <ScratchpadCanvas resetKey={q.id} />}

        {q.visual && (
          <div className="flex justify-center py-1">
            <QuestionDiagram visual={q.visual} />
          </div>
        )}

        {/* 互动答题区 */}
        <div key={q.id} className={status === 'correct' ? 'pointer-events-none opacity-80' : ''}>
          {q.interaction.kind === 'choice' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.interaction.options.map((opt, oIdx) => {
                const isAns = opt === q.answer;
                const letters = ['A', 'B', 'C', 'D'];
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => checkTextAnswer(opt)}
                    className={`toy-btn text-left px-4 py-3.5 rounded-2xl border-2 font-black text-base sm:text-lg flex items-center gap-3 transition-all ${
                      status === 'correct' && isAns
                        ? 'bg-[#E8FBF8] border-[#20B2A6] text-[#127A71] ring-4 ring-[#B9EFE7]'
                        : 'bg-[#FFFDF8] border-[#EAD9C3] hover:border-[#FF7A59] hover:bg-[#FFF6EB] text-[#2D2A32] shadow-[0_4px_0_#EAD9C3]'
                    }`}
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#FFE8DC] text-[#C93B1B] font-black text-sm flex items-center justify-center shrink-0">
                      {letters[oIdx] ?? oIdx + 1}
                    </span>
                    <span className="break-words">{opt}</span>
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
                allowDecimal={q.interaction.allowDecimal}
                allowNegative={q.interaction.allowNegative}
                allowFraction={q.interaction.allowFraction}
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
                else
                  handleWrong(
                    `${r}×${c}`,
                    `现在摆的是 ${r} 行每行 ${c} 个，再调一调让它变成 ${targetR}×${targetC} 吧！`
                  );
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
                else
                  handleWrong(
                    perPlate === -1 ? '未平均分' : String(perPlate),
                    '每个盘子的数量必须一模一样多才算平均分哦，再调整看看！'
                  );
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
                else handleWrong(posKey, '还没走到目标格子哦！对照“上北下南左西右东”继续走吧！');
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
                else handleWrong(String(moves), '两排积木还没对齐一样高哦！继续一块一块搬直到相等！');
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
                else handleWrong(JSON.stringify(filled), '竖式里有个数字还没对上，检查一下进位 1 或退位借 1！');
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
                else
                  handleWrong(
                    nodes.join(','),
                    `三条边的和现在是 ${s1}、${s2}、${s3}，交换数字卡让每条边都等于 ${target} 吧！`
                  );
              }}
            />
          )}
        </div>

        {/* 三阶思考锦囊 */}
        {hintLevel > 0 && status !== 'correct' && (
          <div className="rounded-2xl bg-[#F7F3FF] border-2 border-[#DDD0FF] p-4 space-y-2 animate-pop">
            <div className="font-black text-sm text-[#533899]">💡 {cat.name}的思考小锦囊</div>
            {q.hints.slice(0, hintLevel).map((h, i) => (
              <div key={i} className="text-sm font-bold text-[#3D3542] flex items-start gap-2">
                <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#7D62C9] text-white text-xs font-black whitespace-nowrap">
                  线索 {i + 1}
                </span>
                <span>{h}</span>
              </div>
            ))}
          </div>
        )}

        {/* 温和试错反馈 */}
        {status === 'tryagain' && (
          <div className="rounded-2xl bg-[#FFF4EE] border-2 border-[#FFD2C4] p-3.5 flex items-center gap-3 animate-wiggle">
            <img
              src={`${import.meta.env.BASE_URL}${cat.photo}`}
              alt={cat.name}
              className="w-12 h-12 rounded-2xl object-cover border-2 border-[#FFB899] shrink-0"
            />
            <div className="text-sm font-bold text-[#9C3518]">{feedbackMsg}</div>
          </div>
        )}

        {/* 答对讲解 + 下一题 */}
        {status === 'correct' && (
          <div className="rounded-2xl bg-[#E8FBF8] border-2 border-[#20B2A6] p-4 sm:p-5 space-y-3 animate-pop">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 flex-1 min-w-0">
                <CheckCircle2 className="w-7 h-7 text-[#18A979] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="font-black text-base sm:text-lg text-[#127A71]">{feedbackMsg}</div>
                  <div className="text-xs sm:text-sm font-bold text-[#2D5E58] mt-0.5">
                    🧠 算理小总结：{q.explanation}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="toy-btn toy-btn-mint px-5 py-3 rounded-2xl font-black text-sm sm:text-base inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>{idx + 1 < questions.length ? '下一题' : '领奖励'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
            {parentMode && (
              <div className="text-xs font-bold text-[#533899] bg-white/80 rounded-xl px-3 py-2">
                👨‍👩‍👧 家长追问提示：{q.parentNote}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

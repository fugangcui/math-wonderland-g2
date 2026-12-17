import React, { useEffect, useState } from 'react';
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { formatMoneyJiao, makeNumericOptions, randInt } from '../data/generators/helpers';
import { sound } from '../utils/sound';

interface ParentChildArenaProps {
  childName: string;
  grade: 2 | 3 | 4 | 5 | 6;
  onBack: () => void;
  onAwardStar: (stars: number) => void;
}

interface PkProblem {
  prompt: string;
  answer: string;
  options: string[];
}

function makePkProblem(grade: 2 | 3 | 4 | 5 | 6, hard: boolean): PkProblem {
  if (grade === 2) {
    if (!hard) {
      if (Math.random() > 0.3) {
        const a = randInt(2, 9);
        const b = randInt(2, 9);
        const ans = a * b;
        return {
          prompt: `${a} × ${b} = ?`,
          answer: String(ans),
          options: makeNumericOptions(ans, [ans + a, ans - a, ans + b], 4, 90)
        };
      }
      const a = randInt(2, 6);
      const b = randInt(2, 8);
      return {
        prompt: `${a * b} ÷ ${a} = ?`,
        answer: String(b),
        options: makeNumericOptions(b, [b + 1, b - 1, a], 1, 12)
      };
    }
    const a = randInt(6, 9);
    const b = randInt(6, 9);
    const c = randInt(5, 19);
    const ans = a * b + c;
    return {
      prompt: `${a} × ${b} + ${c} = ?`,
      answer: String(ans),
      options: makeNumericOptions(ans, [ans + 10, ans - 10, ans + 2], 20, 120)
    };
  }

  if (grade === 3) {
    if (!hard) {
      const a = randInt(12, 39);
      const b = randInt(3, 7);
      const ans = a * b;
      return {
        prompt: `${a} × ${b} = ?`,
        answer: String(ans),
        options: makeNumericOptions(ans, [ans + 10, ans - 10, ans + b], 20, 320)
      };
    }
    const a = randInt(18, 45);
    const b = randInt(4, 8);
    const c = randInt(12, 48);
    const ans = a * b - c;
    return {
      prompt: `${a} × ${b} − ${c} = ?`,
      answer: String(ans),
      options: makeNumericOptions(ans, [ans + 10, ans - 10, ans + 6], 10, 400)
    };
  }

  if (grade === 4) {
    if (!hard) {
      const k = randInt(2, 9);
      const ans = k * 25;
      return {
        prompt: `25 × ${k} = ?`,
        answer: String(ans),
        options: makeNumericOptions(ans, [ans + 25, ans - 25, ans + 10], 25, 280)
      };
    }
    const a = randInt(12, 28);
    const b = randInt(3, 9);
    const c = 10 - b;
    const ans = a * 10;
    return {
      prompt: `${a}×${b} + ${a}×${c} = ?`,
      answer: String(ans),
      options: makeNumericOptions(ans, [ans + a, ans - a, ans + 10], 50, 350)
    };
  }

  if (grade === 5) {
    if (!hard) {
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      const ans = Number(((a * b) / 10).toFixed(1));
      const opts = Array.from(
        new Set([
          String(ans),
          String(Number((ans + 0.6).toFixed(1))),
          String(Number(Math.max(0.2, ans - 0.6).toFixed(1))),
          String(a * b)
        ])
      ).slice(0, 4);
      while (opts.length < 4) opts.push(String(Number((ans + opts.length * 0.4).toFixed(1))));
      return {
        prompt: `${(a / 10).toFixed(1)} × ${b} = ?`,
        answer: String(ans),
        options: opts.sort(() => Math.random() - 0.5)
      };
    }
    const base = randInt(3, 9) * 4;
    const ans = base * 25;
    return {
      prompt: `${base} × 25 = ?`,
      answer: String(ans),
      options: makeNumericOptions(ans, [ans + 100, ans - 100, ans + 25], 100, 1200)
    };
  }

  // Grade 6: squares, percents & ratios
  if (!hard) {
    const pct = [10, 20, 25, 50][randInt(0, 3)];
    const total = randInt(2, 9) * 20;
    const ans = (total * pct) / 100;
    return {
      prompt: `${total} 的 ${pct}% = ?`,
      answer: String(ans),
      options: makeNumericOptions(ans, [ans + 5, Math.max(1, ans - 5), ans * 2], 1, 200)
    };
  }
  const n = randInt(11, 19);
  const ans = n * n;
  return {
    prompt: `${n} × ${n} = ?`,
    answer: String(ans),
    options: makeNumericOptions(ans, [ans + 10, ans - 10, ans + 2], 100, 420)
  };
}

const SHOP_SHELF = [
  { name: '彩色铅笔', emoji: '✏️', jiao: 35 },
  { name: '卡通橡皮', emoji: '🧽', jiao: 15 },
  { name: '故事绘本', emoji: '📘', jiao: 85 },
  { name: '草莓蛋糕', emoji: '🍰', jiao: 65 },
  { name: '魔方玩具', emoji: '🧊', jiao: 55 },
  { name: '贴纸礼包', emoji: '🌟', jiao: 25 }
];

export const ParentChildArena: React.FC<ParentChildArenaProps> = ({
  childName,
  grade,
  onBack,
  onAwardStar
}) => {
  const [gameTab, setGameTab] = useState<'pk' | 'guess' | 'shop'>('pk');

  const [handicap, setHandicap] = useState(true);
  const [faceToFace, setFaceToFace] = useState(false);
  const [pkActive, setPkActive] = useState(false);
  const [childScore, setChildScore] = useState(0);
  const [parentScore, setParentScore] = useState(0);
  const [childQ, setChildQ] = useState<PkProblem>(() => makePkProblem(grade, false));
  const [parentQ, setParentQ] = useState<PkProblem>(() => makePkProblem(grade, true));
  const [pkWinner, setPkWinner] = useState<'child' | 'parent' | null>(null);
  const TARGET_WIN = 7;

  useEffect(() => {
    setChildQ(makePkProblem(grade, false));
    setParentQ(makePkProblem(grade, handicap));
  }, [grade, handicap]);

  const startPk = () => {
    sound.pop();
    setChildScore(0);
    setParentScore(0);
    setPkWinner(null);
    setChildQ(makePkProblem(grade, false));
    setParentQ(makePkProblem(grade, handicap));
    setPkActive(true);
  };

  const answerPk = (side: 'child' | 'parent', opt: string) => {
    if (!pkActive || pkWinner) return;
    const targetQ = side === 'child' ? childQ : parentQ;
    if (opt === targetQ.answer) {
      sound.correct();
      if (side === 'child') {
        const next = childScore + 1;
        setChildScore(next);
        if (next >= TARGET_WIN) {
          sound.fanfare();
          setPkWinner('child');
          onAwardStar(2);
        } else {
          setChildQ(makePkProblem(grade, false));
        }
      } else {
        const next = parentScore + 1;
        setParentScore(next);
        if (next >= TARGET_WIN) {
          sound.fanfare();
          setPkWinner('parent');
          onAwardStar(1);
        } else {
          setParentQ(makePkProblem(grade, handicap));
        }
      }
    } else {
      sound.encourage();
    }
  };

  // Game 2: 猜数大侦探 1~100
  const [guessMode, setGuessMode] = useState<'ai' | 'parent-secret'>('ai');
  const [secretNum, setSecretNum] = useState<number>(() => randInt(1, 100));
  const [parentInputSecret, setParentInputSecret] = useState('');
  const [secretReady, setSecretReady] = useState(true);
  const [minRange, setMinRange] = useState(1);
  const [maxRange, setMaxRange] = useState(100);
  const [guessCount, setGuessCount] = useState(0);
  const [guessMsg, setGuessMsg] = useState('在下面的 1~100 百数表里点一个数来猜！试试先点正中间的 50？');
  const [guessWon, setGuessWon] = useState(false);

  const resetGuess = (mode: 'ai' | 'parent-secret') => {
    sound.click();
    setGuessMode(mode);
    setMinRange(1);
    setMaxRange(100);
    setGuessCount(0);
    setGuessWon(false);
    if (mode === 'ai') {
      setSecretNum(randInt(1, 100));
      setSecretReady(true);
      setGuessMsg('小猫藏好了一个 1~100 的秘密数字！点百数表里的数字来猜吧！');
    } else {
      setSecretReady(false);
      setParentInputSecret('');
      setGuessMsg('请家长趁宝贝闭眼时，悄悄输入一个 1~100 的秘密数字！');
    }
  };

  const makeGuess = (n: number) => {
    if (!secretReady || guessWon) return;
    if (n < minRange || n > maxRange) return;
    const nextTries = guessCount + 1;
    setGuessCount(nextTries);
    if (n === secretNum) {
      sound.fanfare();
      setGuessWon(true);
      setGuessMsg(`🎉 猜中啦！秘密数字就是 ${secretNum}！一共只用了 ${nextTries} 次！（${nextTries <= 7 ? '神级二分侦探！' : '太棒啦！'}）`);
      onAwardStar(1);
    } else if (n > secretNum) {
      sound.pop();
      setMaxRange(n - 1);
      setGuessMsg(`第 ${nextTries} 次猜 ${n}：太大了！秘密数字比 ${n} 小`);
    } else {
      sound.pop();
      setMinRange(n + 1);
      setGuessMsg(`第 ${nextTries} 次猜 ${n}：太小了！秘密数字比 ${n} 大`);
    }
  };

  // Game 3: 亲子小小商店
  const [cart, setCart] = useState<number[]>([0, 3]);
  const [paidYuan, setPaidYuan] = useState(10);
  const [childTotalYuan, setChildTotalYuan] = useState('');
  const [childTotalJiao, setChildTotalJiao] = useState('');
  const [childChangeYuan, setChildChangeYuan] = useState('');
  const [childChangeJiao, setChildChangeJiao] = useState('');
  const [shopResult, setShopResult] = useState<string | null>(null);

  const cartTotalJiao = cart.reduce((s, idx) => s + SHOP_SHELF[idx].jiao, 0);
  const paidTotalJiao = paidYuan * 10;
  const expectedChangeJiao = paidTotalJiao - cartTotalJiao;

  const checkShopRoleplay = () => {
    const uTotal = Number(childTotalYuan || 0) * 10 + Number(childTotalJiao || 0);
    const uChange = Number(childChangeYuan || 0) * 10 + Number(childChangeJiao || 0);
    if (uTotal === cartTotalJiao && uChange === expectedChangeJiao) {
      sound.fanfare();
      setShopResult(
        `🌺 结账完全正确！总价 ${formatMoneyJiao(cartTotalJiao)}，找零 ${formatMoneyJiao(expectedChangeJiao)}！快给小老板一个击掌！`
      );
      onAwardStar(1);
    } else {
      sound.encourage();
      setShopResult(
        uTotal !== cartTotalJiao
          ? '咦？商品总价再加一遍看看哦（满 10 角变 1 元）！'
          : `总价算对啦！再检查一下找零：付了 ${paidYuan} 元，买 ${formatMoneyJiao(cartTotalJiao)}，应找回多少？`
      );
    }
  };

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

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setGameTab('pk');
            }}
            className={`toy-btn px-3 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0 ${
              gameTab === 'pk' ? 'toy-btn-coral' : 'toy-btn-cream'
            }`}
          >
            ⚡ 口算PK
          </button>
          <button
            type="button"
            onClick={() => {
              sound.click();
              setGameTab('guess');
            }}
            className={`toy-btn px-3 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0 ${
              gameTab === 'guess' ? 'toy-btn-violet' : 'toy-btn-cream'
            }`}
          >
            🔍 猜数侦探
          </button>
          <button
            type="button"
            onClick={() => {
              sound.click();
              setGameTab('shop');
            }}
            className={`toy-btn px-3 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0 ${
              gameTab === 'shop' ? 'toy-btn-mint' : 'toy-btn-cream'
            }`}
          >
            🏪 小小商店
          </button>
        </div>
      </div>

      {/* 1. 双人同屏口算 PK */}
      {gameTab === 'pk' && (
        <div className="toy-card p-4 sm:p-6 space-y-4 bg-gradient-to-b from-[#FFFDF8] to-[#FFF5E8]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#2D2A32]">
                ⚡ {grade}年级亲子双人口算 PK（先得 {TARGET_WIN} 分胜）
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#635D6B]">
                题库自动匹配当前 {grade} 年级，手机/iPad 可一键开启面对面平放分屏！
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.pop();
                  setFaceToFace((f) => !f);
                }}
                className={`toy-btn px-3 py-2 rounded-xl font-black text-xs whitespace-nowrap ${
                  faceToFace ? 'toy-btn-violet' : 'toy-btn-cream'
                }`}
              >
                {faceToFace ? '🔄 面对面：开' : '📱 面对面分屏'}
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setHandicap((h) => !h);
                }}
                className={`toy-btn px-3 py-2 rounded-xl font-black text-xs whitespace-nowrap ${
                  handicap ? 'toy-btn-sun' : 'toy-btn-cream'
                }`}
              >
                {handicap ? '🛡️ 家长让步' : '⚖️ 同难度'}
              </button>
              <button
                type="button"
                onClick={startPk}
                className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap"
              >
                {pkActive ? '↺ 重开' : '🏁 开始对战'}
              </button>
            </div>
          </div>

          {pkWinner && (
            <div className="rounded-2xl bg-[#FFF3C8] border-2 border-[#FFB703] p-4 text-center space-y-2 animate-pop">
              <div className="text-3xl">🏆🎉</div>
              <div className="text-base sm:text-xl font-black text-[#8A4F00]">
                {pkWinner === 'child'
                  ? `哇！${childName} 战胜家长荣登家庭口算冠军！（+2⭐）`
                  : `家长险胜！${childName} 得了 ${childScore} 分也很棒，再来翻盘！（+1⭐）`}
              </div>
              <button
                type="button"
                onClick={startPk}
                className="toy-btn toy-btn-coral px-5 py-2 rounded-xl font-black text-sm whitespace-nowrap"
              >
                再来一局
              </button>
            </div>
          )}

          <div className={faceToFace ? 'flex flex-col-reverse gap-3.5' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
            <div className={`rounded-3xl border-3 border-[#FFB299] bg-[#FFF4EE] ${faceToFace ? 'p-3.5 space-y-2.5' : 'p-4 space-y-3.5'}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="font-black text-base sm:text-lg text-[#C93B1B]">🐱 {childName} 阵营</div>
                <div className="px-3 py-0.5 rounded-full bg-[#FF7A59] text-white font-black text-sm whitespace-nowrap">
                  {childScore} / {TARGET_WIN}
                </div>
              </div>
              <div className="h-2.5 bg-white rounded-full overflow-hidden">
                <div className="h-full bg-[#FF7A59] transition-all" style={{ width: `${(childScore / TARGET_WIN) * 100}%` }} />
              </div>

              {pkActive ? (
                <>
                  <div className="bg-white rounded-2xl text-center font-black text-[#2D2A32] shadow-sm py-4 text-2xl sm:text-3xl">
                    {childQ.prompt}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {childQ.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => answerPk('child', opt)}
                        className="toy-btn toy-btn-cream rounded-2xl text-xl sm:text-2xl font-black py-3 hover:bg-[#FFE6DA]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="py-8 text-center font-black text-sm text-[#B57662]">点上方“开始对战”准备起跑！</div>
              )}
            </div>

            <div
              className={`rounded-3xl border-3 border-[#9CE5DC] bg-[#EBFBF8] transition-transform duration-300 ${
                faceToFace ? 'rotate-180 p-3.5 space-y-2.5' : 'p-4 space-y-3.5'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="font-black text-base sm:text-lg text-[#127A71]">
                  👨‍👩‍👧 家长阵营 {handicap ? '(升级题)' : ''}
                </div>
                <div className="px-3 py-0.5 rounded-full bg-[#20B2A6] text-white font-black text-sm whitespace-nowrap">
                  {parentScore} / {TARGET_WIN}
                </div>
              </div>
              <div className="h-2.5 bg-white rounded-full overflow-hidden">
                <div className="h-full bg-[#20B2A6] transition-all" style={{ width: `${(parentScore / TARGET_WIN) * 100}%` }} />
              </div>

              {pkActive ? (
                <>
                  <div className="bg-white rounded-2xl text-center font-black text-[#2D2A32] shadow-sm py-4 text-2xl sm:text-3xl">
                    {parentQ.prompt}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {parentQ.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => answerPk('parent', opt)}
                        className="toy-btn toy-btn-cream rounded-2xl text-xl sm:text-2xl font-black py-3 hover:bg-[#D5F5F0]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="py-8 text-center font-black text-sm text-[#589992]">家长准备好迎接孩子的挑战了吗？</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. 猜数大侦探 */}
      {gameTab === 'guess' && (
        <div className="toy-card p-4 sm:p-6 space-y-4 bg-[#FFFDF9]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#38236E]">🔍 猜数大侦探 1~100</h2>
              <p className="text-xs sm:text-sm font-bold text-[#635D6B]">
                体会【二分法每次猜中间】——最多 7 次就能猜中任意数字！
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => resetGuess('ai')}
                className={`toy-btn px-3 py-2 rounded-xl font-black text-xs whitespace-nowrap ${
                  guessMode === 'ai' ? 'toy-btn-violet' : 'toy-btn-cream'
                }`}
              >
                🐱 电脑出题
              </button>
              <button
                type="button"
                onClick={() => resetGuess('parent-secret')}
                className={`toy-btn px-3 py-2 rounded-xl font-black text-xs whitespace-nowrap ${
                  guessMode === 'parent-secret' ? 'toy-btn-coral' : 'toy-btn-cream'
                }`}
              >
                👨‍👩‍👧 家长出题
              </button>
            </div>
          </div>

          {!secretReady ? (
            <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-5 text-center space-y-3">
              <div className="font-black text-sm sm:text-base text-[#8A5000]">
                🤫 请宝贝闭眼！家长悄悄输入 1~100 的秘密数字：
              </div>
              <div className="flex items-center justify-center gap-2 max-w-xs mx-auto min-w-0">
                <input
                  type="password"
                  inputMode="numeric"
                  value={parentInputSecret}
                  onChange={(e) => setParentInputSecret(e.target.value)}
                  placeholder="1~100"
                  className="flex-1 min-w-0 w-full text-center text-xl font-black py-2 rounded-xl border-2 border-[#FF7A59] bg-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    const n = Number(parentInputSecret);
                    if (Number.isInteger(n) && n >= 1 && n <= 100) {
                      sound.pop();
                      setSecretNum(n);
                      setSecretReady(true);
                      setGuessMsg('秘密数字藏好啦！宝贝快睁开眼点百数表开始推理吧！');
                    }
                  }}
                  className="toy-btn toy-btn-coral px-4 py-2 rounded-xl font-black text-sm whitespace-nowrap shrink-0"
                >
                  藏好啦
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-2xl bg-[#F3EEFF] border-2 border-[#D4C2FF] p-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-black text-xs sm:text-sm text-[#462E87]">{guessMsg}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-1 rounded-full bg-white font-black text-xs text-[#7D62C9] whitespace-nowrap">
                    {minRange}~{maxRange} · 已猜 {guessCount} 次
                  </span>
                  <button
                    type="button"
                    onClick={() => resetGuess(guessMode)}
                    className="toy-btn toy-btn-cream px-2.5 py-1 rounded-xl font-bold text-xs inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>重玩</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
                {Array.from({ length: 100 }).map((_, i) => {
                  const num = i + 1;
                  const eliminated = num < minRange || num > maxRange;
                  const isSecretHit = guessWon && num === secretNum;
                  return (
                    <button
                      key={num}
                      type="button"
                      disabled={eliminated || guessWon}
                      onClick={() => makeGuess(num)}
                      className={`h-8 sm:h-10 rounded-lg font-black text-xs sm:text-sm transition-all ${
                        isSecretHit
                          ? 'bg-[#FF7A59] text-white scale-105 ring-3 ring-[#FFD2C4] shadow-md'
                          : eliminated
                            ? 'bg-[#F2ECE4] text-[#C8BFB3] line-through opacity-50 cursor-not-allowed'
                            : 'bg-white border border-[#E5D8C5] text-[#2D2A32] hover:bg-[#FFF0D4] hover:border-[#FF7A59]'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* 3. 亲子小小商店 */}
      {gameTab === 'shop' && (
        <div className="toy-card p-4 sm:p-6 space-y-4 bg-[#FFFDF9]">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#127A71]">🏪 亲子小小商店收银台</h2>
            <p className="text-xs sm:text-sm font-bold text-[#635D6B]">
              家长当顾客选商品付钱，{childName}当小老板算总价和找零！
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-4 space-y-3">
              <div className="font-black text-sm text-[#8A5000]">👨‍👩‍👧 第 1 步：点选商品</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SHOP_SHELF.map((item, idx) => {
                  const inCart = cart.includes(idx);
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setShopResult(null);
                        setCart((prev) =>
                          prev.includes(idx)
                            ? prev.length > 1
                              ? prev.filter((x) => x !== idx)
                              : prev
                            : [...prev, idx]
                        );
                      }}
                      className={`p-2.5 rounded-xl border-2 text-left transition-all ${
                        inCart ? 'bg-white border-[#FF7A59] shadow-sm' : 'bg-white/60 border-[#EAD9C3]'
                      }`}
                    >
                      <div className="text-2xl">{item.emoji}</div>
                      <div className="font-black text-xs text-[#2D2A32]">{item.name}</div>
                      <div className="font-black text-sm text-[#D94C2C]">{formatMoneyJiao(item.jiao)}</div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[#EAD6B7] flex flex-wrap items-center justify-between gap-2">
                <span className="font-black text-xs sm:text-sm text-[#6E4400]">顾客付款：</span>
                <div className="flex gap-2">
                  {[10, 20, 30].map((y) => (
                    <button
                      key={y}
                      type="button"
                      disabled={y * 10 < cartTotalJiao}
                      onClick={() => {
                        sound.coin();
                        setPaidYuan(y);
                        setShopResult(null);
                      }}
                      className={`toy-btn px-3.5 py-1.5 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap disabled:opacity-30 ${
                        paidYuan === y ? 'toy-btn-sky' : 'toy-btn-cream'
                      }`}
                    >
                      {y}元
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#E8FBF8] border-2 border-[#A8E6DC] p-4 space-y-3.5">
              <div className="font-black text-sm text-[#127A71]">🐱 第 2 步：小老板 {childName} 来算账</div>
              <div className="bg-white rounded-xl p-3 text-xs sm:text-sm font-bold text-[#3D3542]">
                已选：{cart.map((i) => `${SHOP_SHELF[i].emoji}${SHOP_SHELF[i].name}(${formatMoneyJiao(SHOP_SHELF[i].jiao)})`).join(' ＋ ')}
                <div className="mt-1 text-[#236CA8] font-black">顾客递过来一张 {paidYuan} 元纸币！</div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 font-black text-xs sm:text-sm">
                  <span className="w-20 shrink-0">总价：</span>
                  <input
                    type="number"
                    value={childTotalYuan}
                    onChange={(e) => setChildTotalYuan(e.target.value)}
                    placeholder="0"
                    className="w-16 text-center text-lg py-1.5 rounded-xl border-2 border-[#20B2A6] bg-white"
                  />
                  <span>元</span>
                  <input
                    type="number"
                    value={childTotalJiao}
                    onChange={(e) => setChildTotalJiao(e.target.value)}
                    placeholder="0"
                    className="w-16 text-center text-lg py-1.5 rounded-xl border-2 border-[#20B2A6] bg-white"
                  />
                  <span>角</span>
                </div>

                <div className="flex items-center gap-2 font-black text-xs sm:text-sm">
                  <span className="w-20 shrink-0">找零：</span>
                  <input
                    type="number"
                    value={childChangeYuan}
                    onChange={(e) => setChildChangeYuan(e.target.value)}
                    placeholder="0"
                    className="w-16 text-center text-lg py-1.5 rounded-xl border-2 border-[#FF7A59] bg-white"
                  />
                  <span>元</span>
                  <input
                    type="number"
                    value={childChangeJiao}
                    onChange={(e) => setChildChangeJiao(e.target.value)}
                    placeholder="0"
                    className="w-16 text-center text-lg py-1.5 rounded-xl border-2 border-[#FF7A59] bg-white"
                  />
                  <span>角</span>
                </div>
              </div>

              <button
                type="button"
                onClick={checkShopRoleplay}
                className="toy-btn toy-btn-coral w-full py-3 rounded-xl font-black text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>结账收银</span>
              </button>

              {shopResult && (
                <div className="rounded-xl bg-white border-2 border-[#FFB703] p-3 font-black text-xs sm:text-sm text-[#5C3A00] animate-pop">
                  {shopResult}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

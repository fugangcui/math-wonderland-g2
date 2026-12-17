import React, { useState } from 'react';
import { ArrowLeft, Crown, RotateCcw, Sparkles } from 'lucide-react';
import { formatMoneyJiao, makeNumericOptions, randInt } from '../data/generators/helpers';
import { sound } from '../utils/sound';

interface ParentChildArenaProps {
  childName: string;
  onBack: () => void;
  onAwardStar: (stars: number) => void;
}

interface PkProblem {
  prompt: string;
  answer: string;
  options: string[];
}

function makePkProblem(hard: boolean): PkProblem {
  if (!hard) {
    // Child level: 2~9 multiplication or easy division
    if (Math.random() > 0.3) {
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      const ans = a * b;
      return {
        prompt: `${a} × ${b} = ?`,
        answer: String(ans),
        options: makeNumericOptions(ans, [ans + a, ans - a, ans + b], 4, 90)
      };
    } else {
      const a = randInt(2, 6);
      const b = randInt(2, 8);
      return {
        prompt: `${a * b} ÷ ${a} = ?`,
        answer: String(b),
        options: makeNumericOptions(b, [b + 1, b - 1, a], 1, 12)
      };
    }
  } else {
    // Parent handicap mode: 2-step mental math or bigger add/sub
    const kind = randInt(1, 3);
    if (kind === 1) {
      const a = randInt(6, 9);
      const b = randInt(6, 9);
      const c = randInt(5, 19);
      const ans = a * b + c;
      return {
        prompt: `${a} × ${b} + ${c} = ?`,
        answer: String(ans),
        options: makeNumericOptions(ans, [ans + 10, ans - 10, ans + 2], 20, 120)
      };
    } else if (kind === 2) {
      const a = randInt(52, 94);
      const b = randInt(17, 46);
      const ans = a - b;
      return {
        prompt: `${a} − ${b} = ?`,
        answer: String(ans),
        options: makeNumericOptions(ans, [ans + 10, ans - 10, ans + 2], 5, 90)
      };
    } else {
      const a = randInt(6, 9);
      const b = randInt(7, 9);
      const c = randInt(4, 15);
      const ans = a * b - c;
      return {
        prompt: `${a} × ${b} − ${c} = ?`,
        answer: String(ans),
        options: makeNumericOptions(ans, [ans + 10, ans - 2, ans + 4], 10, 90)
      };
    }
  }
}

const SHOP_SHELF = [
  { name: '彩色铅笔', emoji: '✏️', jiao: 35 },
  { name: '卡通橡皮', emoji: '🧽', jiao: 15 },
  { name: '故事绘本', emoji: '📘', jiao: 85 },
  { name: '草莓蛋糕', emoji: '🍰', jiao: 65 },
  { name: '魔方玩具', emoji: '🧊', jiao: 55 },
  { name: '贴纸礼包', emoji: '🌟', jiao: 25 }
];

export const ParentChildArena: React.FC<ParentChildArenaProps> = ({ childName, onBack, onAwardStar }) => {
  const [gameTab, setGameTab] = useState<'pk' | 'guess' | 'shop'>('pk');

  // ---------- Game 1: 双人同屏口诀 PK ----------
  const [handicap, setHandicap] = useState(true);
  const [faceToFace, setFaceToFace] = useState(false);
  const [pkActive, setPkActive] = useState(false);
  const [childScore, setChildScore] = useState(0);
  const [parentScore, setParentScore] = useState(0);
  const [childQ, setChildQ] = useState<PkProblem>(() => makePkProblem(false));
  const [parentQ, setParentQ] = useState<PkProblem>(() => makePkProblem(true));
  const [pkWinner, setPkWinner] = useState<'child' | 'parent' | null>(null);
  const TARGET_WIN = 7;

  const startPk = () => {
    sound.pop();
    setChildScore(0);
    setParentScore(0);
    setPkWinner(null);
    setChildQ(makePkProblem(false));
    setParentQ(makePkProblem(handicap));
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
          setChildQ(makePkProblem(false));
        }
      } else {
        const next = parentScore + 1;
        setParentScore(next);
        if (next >= TARGET_WIN) {
          sound.fanfare();
          setPkWinner('parent');
          onAwardStar(1);
        } else {
          setParentQ(makePkProblem(handicap));
        }
      }
    } else {
      sound.encourage();
    }
  };

  // ---------- Game 2: 课本原版《猜数大侦探》1~100 百数表 ----------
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
      setGuessMsg('狐小算已经藏好了一个 1~100 的秘密数字！点百数表里的数字来猜吧！');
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
      setGuessMsg(`第 ${nextTries} 次猜 ${n}：太大了！秘密数字比 ${n} 小（已自动划掉 ${n}~100）`);
    } else {
      sound.pop();
      setMinRange(n + 1);
      setGuessMsg(`第 ${nextTries} 次猜 ${n}：太小了！秘密数字比 ${n} 大（已自动划掉 1~${n}）`);
    }
  };

  // ---------- Game 3: 亲子小小商店角色扮演 ----------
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
    const uTotal = (Number(childTotalYuan || 0) * 10) + Number(childTotalJiao || 0);
    const uChange = (Number(childChangeYuan || 0) * 10) + Number(childChangeJiao || 0);
    if (uTotal === cartTotalJiao && uChange === expectedChangeJiao) {
      sound.fanfare();
      setShopResult(`🌺 结账完全正确！总价 ${formatMoneyJiao(cartTotalJiao)}，找零 ${formatMoneyJiao(expectedChangeJiao)}！爸爸妈妈快给小收银员一个击掌吧！`);
      onAwardStar(1);
    } else {
      sound.encourage();
      setShopResult(
        uTotal !== cartTotalJiao
          ? `咦？商品总价再加一遍看看哦（提示：把“元”和“角”分别加起来，满 10 角变 1 元）！`
          : `总价算对啦！再检查一下找零：付了 ${paidYuan} 元，买 ${formatMoneyJiao(cartTotalJiao)}，应该找回多少？`
      );
    }
  };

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

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              sound.click();
              setGameTab('pk');
            }}
            className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${gameTab === 'pk' ? 'toy-btn-coral' : 'toy-btn-cream'}`}
          >
            ⚡ 口诀双人同屏 PK
          </button>
          <button
            onClick={() => {
              sound.click();
              setGameTab('guess');
            }}
            className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${gameTab === 'guess' ? 'toy-btn-violet' : 'toy-btn-cream'}`}
          >
            🔍 课本原版 · 猜数大侦探
          </button>
          <button
            onClick={() => {
              sound.click();
              setGameTab('shop');
            }}
            className={`toy-btn px-4 py-2 rounded-xl font-black text-sm ${gameTab === 'shop' ? 'toy-btn-mint' : 'toy-btn-cream'}`}
          >
            🏪 亲子小小商店
          </button>
        </div>
      </div>

      {/* ================== 1. 双人同屏口诀 PK ================== */}
      {gameTab === 'pk' && (
        <div className="toy-card p-5 sm:p-6 space-y-5 bg-gradient-to-b from-[#FFFDF8] to-[#FFF5E8]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-[#2D2A32]">⚡ 亲子双人同屏口算 PK（先得 {TARGET_WIN} 分获胜！）</h2>
              <p className="text-sm font-bold text-[#635D6B]">
                把平板或电脑放中间，孩子点左边、家长点右边，欢乐比拼谁先冲线！
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  sound.pop();
                  setFaceToFace((f) => !f);
                }}
                className={`toy-btn px-3.5 py-2 rounded-xl font-black text-xs ${
                  faceToFace ? 'toy-btn-violet' : 'toy-btn-cream'
                }`}
              >
                {faceToFace ? '🔄 面对面分屏：开（平放桌面）' : '📱 切换面对面平放模式'}
              </button>
              <button
                onClick={() => {
                  sound.click();
                  setHandicap((h) => !h);
                }}
                className={`toy-btn px-3.5 py-2 rounded-xl font-black text-xs ${
                  handicap ? 'toy-btn-sun' : 'toy-btn-cream'
                }`}
              >
                {handicap ? '🛡️ 家长让步难度：开' : '⚖️ 双方同难度'}
              </button>
              <button onClick={startPk} className="toy-btn toy-btn-coral px-5 py-2 rounded-xl font-black text-sm">
                {pkActive ? '↺ 重新开赛' : '🏁 开始对战！'}
              </button>
            </div>
          </div>

          {pkWinner && (
            <div className="rounded-2xl bg-[#FFF3C8] border-2 border-[#FFB703] p-5 text-center space-y-2 animate-pop">
              <div className="text-4xl">🏆🎉</div>
              <div className="text-xl sm:text-2xl font-black text-[#8A4F00]">
                {pkWinner === 'child'
                  ? `哇！${childName} 战胜了爸爸/妈妈，荣登家庭口算冠军！（奖励 +2 智慧星⭐）`
                  : `爸爸/妈妈险胜啦！${childName} 也得了 ${childScore} 分超厉害，再来一局翻盘！（奖励 +1 智慧星⭐）`}
              </div>
              <button onClick={startPk} className="toy-btn toy-btn-coral px-5 py-2 rounded-xl font-black text-sm mt-2">
                再来一局！
              </button>
            </div>
          )}

          <div className={faceToFace ? 'flex flex-col-reverse gap-3.5' : 'grid grid-cols-1 md:grid-cols-2 gap-5'}>
            {/* 孩子赛道（面对面模式在下方正向） */}
            <div className={`rounded-3xl border-3 border-[#FFB299] bg-[#FFF4EE] ${faceToFace ? 'p-3.5 space-y-2.5' : 'p-4 sm:p-5 space-y-4'}`}>
              <div className="flex items-center justify-between">
                <div className="font-black text-lg sm:text-xl text-[#C93B1B]">🦊 {childName} 阵营</div>
                <div className="px-3.5 py-1 rounded-full bg-[#FF7A59] text-white font-black text-base sm:text-lg">
                  {childScore} / {TARGET_WIN}
                </div>
              </div>
              <div className="h-2.5 bg-white rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FF7A59] transition-all"
                  style={{ width: `${(childScore / TARGET_WIN) * 100}%` }}
                />
              </div>

              {pkActive ? (
                <>
                  <div className={`bg-white rounded-2xl text-center font-black text-[#2D2A32] shadow-sm ${faceToFace ? 'py-3.5 text-3xl' : 'py-5 sm:py-6 text-3xl sm:text-4xl'}`}>
                    {childQ.prompt}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {childQ.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => answerPk('child', opt)}
                        className={`toy-btn toy-btn-cream rounded-2xl text-2xl font-black hover:bg-[#FFE6DA] ${faceToFace ? 'py-3' : 'py-3.5 sm:py-4'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="py-10 text-center font-black text-[#B57662]">点上方“开始对战”准备起跑！</div>
              )}
            </div>

            {/* 家长赛道（面对面模式在上方 180° 翻转！） */}
            <div
              className={`rounded-3xl border-3 border-[#9CE5DC] bg-[#EBFBF8] transition-transform duration-300 ${
                faceToFace ? 'rotate-180 p-3.5 space-y-2.5' : 'p-4 sm:p-5 space-y-4'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="font-black text-lg sm:text-xl text-[#127A71]">
                  👨‍👩‍👧 家长阵营 {handicap ? '(升级题)' : ''}
                </div>
                <div className="px-3.5 py-1 rounded-full bg-[#20B2A6] text-white font-black text-base sm:text-lg">
                  {parentScore} / {TARGET_WIN}
                </div>
              </div>
              <div className="h-2.5 bg-white rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#20B2A6] transition-all"
                  style={{ width: `${(parentScore / TARGET_WIN) * 100}%` }}
                />
              </div>

              {pkActive ? (
                <>
                  <div className={`bg-white rounded-2xl text-center font-black text-[#2D2A32] shadow-sm ${faceToFace ? 'py-3.5 text-3xl' : 'py-5 sm:py-6 text-3xl sm:text-4xl'}`}>
                    {parentQ.prompt}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {parentQ.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => answerPk('parent', opt)}
                        className={`toy-btn toy-btn-cream rounded-2xl text-2xl font-black hover:bg-[#D5F5F0] ${faceToFace ? 'py-3' : 'py-3.5 sm:py-4'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="py-10 text-center font-black text-[#589992]">家长准备好迎接孩子的挑战了吗？</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================== 2. 课本原版《猜数大侦探》 ================== */}
      {gameTab === 'guess' && (
        <div className="toy-card p-5 sm:p-6 space-y-4 bg-[#FFFDF9]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-[#38236E]">🔍 北师大课本原版 ·《猜数游戏》1~100</h2>
              <p className="text-sm font-bold text-[#635D6B]">
                猜错的数字范围会自动变灰！引导孩子体会【每次猜中间】——最多 7 次就能猜中 1~100 任意一个数！
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => resetGuess('ai')}
                className={`toy-btn px-3.5 py-2 rounded-xl font-black text-xs ${
                  guessMode === 'ai' ? 'toy-btn-violet' : 'toy-btn-cream'
                }`}
              >
                🦊 电脑出题（合作猜）
              </button>
              <button
                onClick={() => resetGuess('parent-secret')}
                className={`toy-btn px-3.5 py-2 rounded-xl font-black text-xs ${
                  guessMode === 'parent-secret' ? 'toy-btn-coral' : 'toy-btn-cream'
                }`}
              >
                👨‍👩‍👧 家长偷偷出题 · 孩子猜
              </button>
            </div>
          </div>

          {!secretReady ? (
            <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-6 text-center space-y-4">
              <div className="font-black text-lg text-[#8A5000]">🤫 请宝贝先闭上眼睛！家长悄悄输入 1~100 的秘密数字：</div>
              <div className="flex justify-center gap-3">
                <input
                  type="password"
                  inputMode="numeric"
                  value={parentInputSecret}
                  onChange={(e) => setParentInputSecret(e.target.value)}
                  placeholder="1~100"
                  className="w-32 text-center text-2xl font-black py-2 rounded-xl border-2 border-[#FF7A59] bg-white"
                />
                <button
                  onClick={() => {
                    const n = Number(parentInputSecret);
                    if (Number.isInteger(n) && n >= 1 && n <= 100) {
                      sound.pop();
                      setSecretNum(n);
                      setSecretReady(true);
                      setGuessMsg('秘密数字藏好啦！宝贝快睁开眼，点下面的百数表开始推理吧！');
                    }
                  }}
                  className="toy-btn toy-btn-coral px-5 py-2 rounded-xl font-black"
                >
                  藏好秘密数字！
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-2xl bg-[#F3EEFF] border-2 border-[#D4C2FF] p-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-black text-sm sm:text-base text-[#462E87]">{guessMsg}</span>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white font-black text-xs text-[#7D62C9]">
                    当前可能范围：{minRange} ~ {maxRange}（已猜 {guessCount} 次）
                  </span>
                  <button
                    onClick={() => resetGuess(guessMode)}
                    className="toy-btn toy-btn-cream px-3 py-1 rounded-xl font-bold text-xs inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> 再来一局
                  </button>
                </div>
              </div>

              {/* 10x10 互动百数表 */}
              <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
                {Array.from({ length: 100 }).map((_, i) => {
                  const num = i + 1;
                  const eliminated = num < minRange || num > maxRange;
                  const isSecretHit = guessWon && num === secretNum;
                  return (
                    <button
                      key={num}
                      disabled={eliminated || guessWon}
                      onClick={() => makeGuess(num)}
                      className={`h-9 sm:h-10 rounded-lg font-black text-xs sm:text-sm transition-all ${
                        isSecretHit
                          ? 'bg-[#FF7A59] text-white scale-110 ring-4 ring-[#FFD2C4] shadow-md'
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

      {/* ================== 3. 亲子小小商店角色扮演 ================== */}
      {gameTab === 'shop' && (
        <div className="toy-card p-5 sm:p-6 space-y-5 bg-[#FFFDF9]">
          <div>
            <h2 className="text-2xl font-black text-[#127A71]">🏪 亲子角色扮演 · 小小商店收银台</h2>
            <p className="text-sm font-bold text-[#635D6B]">
              爸爸妈妈当顾客选商品和付钱，{childName}当小老板算总价和找零！（对应课本《参加欢乐购物活动》）
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* 家长顾客选物区 */}
            <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-4 space-y-3">
              <div className="font-black text-base text-[#8A5000]">👨‍👩‍👧 第 1 步：家长顾客点选要买的商品（2~3 件）</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SHOP_SHELF.map((item, idx) => {
                  const inCart = cart.includes(idx);
                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        sound.click();
                        setShopResult(null);
                        setCart((prev) =>
                          prev.includes(idx) ? (prev.length > 1 ? prev.filter((x) => x !== idx) : prev) : [...prev, idx]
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
                <span className="font-black text-sm text-[#6E4400]">顾客付给小老板：</span>
                <div className="flex gap-2">
                  {[10, 20, 30].map((y) => (
                    <button
                      key={y}
                      disabled={y * 10 < cartTotalJiao}
                      onClick={() => {
                        sound.coin();
                        setPaidYuan(y);
                        setShopResult(null);
                      }}
                      className={`toy-btn px-4 py-1.5 rounded-xl font-black text-sm disabled:opacity-30 ${
                        paidYuan === y ? 'toy-btn-sky' : 'toy-btn-cream'
                      }`}
                    >
                      {y} 元
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 孩子收银员结账区 */}
            <div className="rounded-2xl bg-[#E8FBF8] border-2 border-[#A8E6DC] p-4 space-y-4">
              <div className="font-black text-base text-[#127A71]">🦊 第 2 步：小老板 {childName} 来算账啦！</div>
              <div className="bg-white rounded-xl p-3 text-sm font-bold text-[#3D3542]">
                顾客买了：{cart.map((i) => `${SHOP_SHELF[i].emoji}${SHOP_SHELF[i].name}(${formatMoneyJiao(SHOP_SHELF[i].jiao)})`).join(' ＋ ')}
                <div className="mt-1 text-[#236CA8] font-black">顾客递过来一张 {paidYuan} 元纸币！</div>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 font-black text-sm">
                  <span className="w-24">一共多少钱：</span>
                  <input
                    type="number"
                    value={childTotalYuan}
                    onChange={(e) => setChildTotalYuan(e.target.value)}
                    placeholder="0"
                    className="w-16 text-center text-xl py-1.5 rounded-xl border-2 border-[#20B2A6] bg-white"
                  />
                  <span>元</span>
                  <input
                    type="number"
                    value={childTotalJiao}
                    onChange={(e) => setChildTotalJiao(e.target.value)}
                    placeholder="0"
                    className="w-16 text-center text-xl py-1.5 rounded-xl border-2 border-[#20B2A6] bg-white"
                  />
                  <span>角</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-black text-sm">
                  <span className="w-24">应找回多少：</span>
                  <input
                    type="number"
                    value={childChangeYuan}
                    onChange={(e) => setChildChangeYuan(e.target.value)}
                    placeholder="0"
                    className="w-16 text-center text-xl py-1.5 rounded-xl border-2 border-[#FF7A59] bg-white"
                  />
                  <span>元</span>
                  <input
                    type="number"
                    value={childChangeJiao}
                    onChange={(e) => setChildChangeJiao(e.target.value)}
                    placeholder="0"
                    className="w-16 text-center text-xl py-1.5 rounded-xl border-2 border-[#FF7A59] bg-white"
                  />
                  <span>角</span>
                </div>
              </div>

              <button
                onClick={checkShopRoleplay}
                className="toy-btn toy-btn-coral w-full py-3 rounded-xl font-black text-base inline-flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-5 h-5" />
                <span>结账收银！请家长验收 🌺</span>
              </button>

              {shopResult && (
                <div className="rounded-xl bg-white border-2 border-[#FFB703] p-3 font-black text-sm text-[#5C3A00] animate-pop">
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

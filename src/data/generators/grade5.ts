import type { MathQuestion, StageKind } from '../../types';
import {
  fmtDec,
  formatFrac,
  gcd,
  lcm,
  makeUniqueOptions,
  pick,
  randInt,
  shuffle,
  uid
} from './helpers';

type QBuilder = () => MathQuestion;

function runPool(builders: QBuilder[], count = 5): MathQuestion[] {
  const picked = shuffle(builders);
  const out: MathQuestion[] = [];
  for (let i = 0; i < count; i++) out.push(picked[i % picked.length]());
  return out;
}

function choiceQ(
  unitId: string,
  stage: StageKind,
  tag: string,
  prompt: string,
  answer: string,
  options: string[],
  hints: [string, string, string],
  explanation: string,
  parentNote: string,
  olympiadTopic?: string
): MathQuestion {
  return {
    id: uid(olympiadTopic ?? unitId),
    unitId,
    ...(olympiadTopic ? { olympiadTopic } : {}),
    stage,
    tag,
    prompt,
    interaction: { kind: 'choice', options },
    answer,
    hints,
    explanation,
    parentNote
  };
}

function numQ(
  unitId: string,
  stage: StageKind,
  tag: string,
  prompt: string,
  answer: string,
  hints: [string, string, string],
  explanation: string,
  parentNote: string,
  opts?: {
    unit?: string;
    allowDecimal?: boolean;
    allowFraction?: boolean;
    olympiadTopic?: string;
  }
): MathQuestion {
  return {
    id: uid(opts?.olympiadTopic ?? unitId),
    unitId,
    ...(opts?.olympiadTopic ? { olympiadTopic: opts.olympiadTopic } : {}),
    stage,
    tag,
    prompt,
    interaction: {
      kind: 'number-input',
      unit: opts?.unit,
      allowDecimal: opts?.allowDecimal,
      allowFraction: opts?.allowFraction
    },
    answer,
    hints,
    explanation,
    parentNote
  };
}

// ======================= 5A 五年级上册 =======================
export function generateGrade5AUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '5A-u1': {
      // 小数除法
      const pool: QBuilder[] = [
        () => {
          const d = pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5]);
          const q = randInt(4, 18);
          const n = Number((d * q).toFixed(2));
          return numQ(
            unitId, stage, '除数是小数的除法',
            `计算：${fmtDec(n, 2)} ÷ ${fmtDec(d, 1)} = ?`,
            String(q),
            ['先把除数变成整数！被除数和除数的小数点同时向右移 1 位！', `转化成整数除法：${fmtDec(n * 10, 1)} ÷ ${Math.round(d * 10)}。`, `答案是 ${q}！`],
            `同乘 10 转化为 ${fmtDec(n * 10, 1)} ÷ ${Math.round(d * 10)} = ${q}。`,
            '核心口诀：看除数移几位，被除数也同步移几位，位数不够补 0！',
            { allowDecimal: true }
          );
        },
        () => {
          const cap = pick([2.5, 4.5, 3.5]);
          const bottles = randInt(4, 9);
          const total = Number((cap * (bottles - 1) + 1.2).toFixed(1));
          return numQ(
            unitId, stage, '小数除法进一法',
            `阿姨把 ${total.toFixed(1)} 千克香油分装在最多装 ${cap.toFixed(1)} 千克的玻璃瓶里，至少需要几个瓶子？`,
            String(bottles),
            [`先算 ${total.toFixed(1)} ÷ ${cap.toFixed(1)}，能装满 ${bottles - 1} 瓶还多出 1.2 千克！`, '多出来的香油也需要再拿 1 个瓶子装！', `至少需要 ${bottles} 个瓶子（进一法）！`],
            `${total.toFixed(1)} ÷ ${cap.toFixed(1)} ≈ ${(total / cap).toFixed(2)}，采用进一法至少需 ${bottles} 个瓶子。`,
            '分清“装油/租车用进一法”和“做衣服/买东西用去尾法”！',
            { unit: '个' }
          );
        },
        () => choiceQ(
          unitId, stage, '商与被除数的大小规律',
          '不计算，下面算式中得数「大于」8.4 的是（ ）。',
          '8.4 ÷ 0.7',
          ['8.4 ÷ 0.7', '8.4 ÷ 1.2', '8.4 × 0.7', '8.4 ÷ 1'],
          ['一个正数除以大于 1 的数商变小，除以小于 1 的数商反而变大！', '0.7 < 1，所以 8.4 ÷ 0.7 > 8.4！', '答案是 8.4 ÷ 0.7！'],
          '因为除数 0.7 < 1，所以 8.4 ÷ 0.7 = 12 > 8.4。',
          '五上期中必考比大小规律！'
        )
      ];
      return runPool(pool, 5);
    }

    case '5A-u2': {
      // 轴对称和平移
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '轴对称图形辨析',
          '下面四个平面图形中，「不是」轴对称图形的是（ ）。',
          '一般平行四边形',
          ['一般平行四边形', '等腰梯形', '等边三角形', '长方形'],
          ['想象沿直线对折，看两边能否完全重合！', '等腰梯形有 1 条、长方形有 2 条、等边三角形有 3 条对称轴。', '一般平行四边形怎么折都不重合，0 条对称轴！'],
          '一般平行四边形不是轴对称图形（菱形和长方形等特殊平行四边形才是）。',
          '剪一张平行四边形纸片亲手折一折最直观！'
        ),
        () => {
          const dist = randInt(2, 6);
          return numQ(
            unitId, stage, '对称点距离性质',
            `轴对称图形中，点 A 到对称轴的距离是 ${dist} 格，点 A 与它的对称点 A' 之间的距离一共是几格？`,
            String(dist * 2),
            ['对称点到对称轴的距离相等！', `A 到对称轴 ${dist} 格，对称轴到 A' 也是 ${dist} 格！`, `总距离 = ${dist} × 2 = ${dist * 2} 格！`],
            `对称点分居对称轴两侧且等距，故总距离 = ${dist} + ${dist} = ${dist * 2}（格）。`,
            '画对称图形时记住“垂直、等距”四字口诀！',
            { unit: '格' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5A-u3': {
      // 倍数与因数
      const pool: QBuilder[] = [
        () => {
          const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
          const traps = [1, 9, 15, 21, 27, 33, 39, 51, 57, 87, 91];
          const p = pick(primes);
          const wrong = shuffle(traps).slice(0, 3);
          return choiceQ(
            unitId, stage, '火眼金睛找质数',
            '下面四个数中，哪一个是「质数」（只有 1 和它本身两个因数）？',
            String(p),
            shuffle([String(p), ...wrong.map(String)]),
            ['记住：1 既不是质数也不是合数！', '检查各位数字之和是不是 3 的倍数（如 51=3×17, 57=3×19, 91=7×13）！', `${p} 是质数！`],
            `${p} 只有 1 和 ${p} 两个因数，是质数；其余均可分解（如 51=3×17，91=7×13）。`,
            '重点防雷四大“假质数”：51、57、87、91！'
          );
        },
        () => {
          const base = randInt(1, 8) * 10; // e.g., 40
          // Find smallest digit d such that (base*10 + d*10 + 0) wait: 3-digit multiple of 2,3,5 -> ends in 0, sum divisible by 3
          const h = randInt(1, 8);
          const minT = (3 - (h % 3)) % 3;
          const ans = h * 100 + minT * 10;
          return numQ(
            unitId, stage, '2/3/5公共倍数特征',
            `三位数「${h}□0」同时是 2、3、5 的倍数，□ 里最小填几？`,
            String(minT),
            ['个位已经是 0，自动满足 2 和 5 的倍数特征！', `只需让各位数字之和 (${h} + □ + 0) 是 3 的倍数！`, `□ 最小填 ${minT}（组成 ${ans}）！`],
            `因为 ${h} + ${minT} + 0 = ${h + minT} 是 3 的倍数，且个位为 0，故最小填 ${minT}。`,
            '同时是 2、3、5 的倍数 ⇒ 个位必为 0 且各位之和是 3 的倍数！'
          );
        },
        () => {
          const n = pick([12, 16, 18, 20, 24, 28, 30, 36]);
          let cnt = 0;
          for (let i = 1; i <= n; i++) if (n % i === 0) cnt++;
          return numQ(
            unitId, stage, '找全所有因数',
            `自然数 ${n} 一共有多少个因数？（包括 1 和 ${n} 本身）`,
            String(cnt),
            ['一对一对地找：从 1 × 本身、2 × ……依次试到两数相遇！', `注意平方数中间重复的因数只数 1 次！`, `${n} 一共有 ${cnt} 个因数！`],
            `成对列举 ${n} 的所有因数，共 ${cnt} 个。`,
            '养成“从小到大成对找因数”习惯，绝不会漏掉任何一个！',
            { unit: '个' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5A-u4': {
      // 多边形的面积
      const pool: QBuilder[] = [
        () => {
          const base = randInt(6, 16);
          const h = randInt(4, 12);
          const area = (base * h) / 2;
          const evenBase = base % 2 === 0 ? base : base + 1;
          const triArea = (evenBase * h) / 2;
          return numQ(
            unitId, stage, hard ? '已知三角形面积求高' : '三角形面积',
            hard
              ? `一块三角形草坪面积是 ${triArea} 平方米，底长 ${evenBase} 米，对应的高是多少米？`
              : `一个三角形底是 ${evenBase} 厘米、高是 ${h} 厘米，它的面积是多少平方厘米？`,
            String(hard ? h : triArea),
            hard
              ? ['反求三角形的高，千万别忘第一步先 × 2！', `高 = 面积 × 2 ÷ 底 = ${triArea} × 2 ÷ ${evenBase}。`, `高 = ${triArea * 2} ÷ ${evenBase} = ${h} 米！`]
              : ['三角形面积 = 底 × 高 ÷ 2！', `${evenBase} × ${h} ÷ 2 = ?`, `答案是 ${triArea} 平方厘米！`],
            hard
              ? `h = 2S ÷ a = ${triArea} × 2 ÷ ${evenBase} = ${h}（米）。`
              : `S = ${evenBase} × ${h} ÷ 2 = ${triArea}（平方厘米）。`,
            '求三角形和梯形的高/底，永远记住“先乘 2 再除”！',
            { unit: hard ? '米' : '平方厘米' }
          );
        },
        () => {
          const a = randInt(4, 10);
          const b = a + randInt(2, 8);
          const h = randInt(2, 6) * 2;
          const s = ((a + b) * h) / 2;
          return numQ(
            unitId, stage, '梯形面积',
            `一个梯形的上底是 ${a} 厘米，下底是 ${b} 厘米，高是 ${h} 厘米，它的面积是多少平方厘米？`,
            String(s),
            ['梯形面积 = (上底 + 下底) × 高 ÷ 2！', `先算上下底之和：${a} + ${b} = ${a + b}。`, `${a + b} × ${h} ÷ 2 = ${s} 平方厘米！`],
            `S = (${a} + ${b}) × ${h} ÷ 2 = ${s}（平方厘米）。`,
            '可以延伸联系：堆成梯形的圆木总根数 = (顶层+底层)×层数÷2！',
            { unit: '平方厘米' }
          );
        },
        () => {
          const base = randInt(7, 15);
          const h = randInt(4, 10);
          return numQ(
            unitId, stage, '平行四边形面积',
            `一个平行四边形底边长 ${base} 分米，对应的高是 ${h} 分米，面积是多少平方分米？`,
            String(base * h),
            ['平行四边形沿着高剪拼可以变成长方形！', '面积 = 底 × 高（不要除以 2！）。', `${base} × ${h} = ${base * h} 平方分米！`],
            `S = a × h = ${base} × ${h} = ${base * h}（平方分米）。`,
            '提醒孩子：底和高必须互相垂直对应！',
            { unit: '平方分米' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5A-u5': {
      // 分数的意义（约分/通分/公因数/公倍数）
      const pool: QBuilder[] = [
        () => {
          const k = randInt(2, 6);
          const a = pick([2, 3, 4, 5]);
          const b = pick([3, 5, 7, 8]);
          if (a === b) return numQ(unitId, stage, '最大公因数', '求 12 和 18 的最大公因数。', '6', ['用短除法或列举法找公因数！', '12=2×6, 18=3×6。', '最大公因数是 6！'], '12 和 18 的最大公因数是 6。', '短除法一步找到最大公因数和最小公倍数！');
          const n1 = a * k;
          const n2 = b * k;
          const g = gcd(n1, n2);
          return numQ(
            unitId, stage, '求最大公因数',
            `求 ${n1} 和 ${n2} 的最大公因数是多少？`,
            String(g),
            ['用短除法把两数共同的质因数除出来相乘！', `同时除以公因数后，剩余的商必须互质！`, `${n1} 和 ${n2} 的最大公因数是 ${g}！`],
            `gcd(${n1}, ${n2}) = ${g}。`,
            '互质的两个数最大公因数是 1，成倍数关系时最大公因数是较小数！'
          );
        },
        () => {
          const pairs: [number, number][] = [[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]];
          const [a, b] = pick(pairs);
          const ans = lcm(a, b);
          return numQ(
            unitId, stage, '求最小公倍数',
            `求 ${a} 和 ${b} 的最小公倍数是多少？`,
            String(ans),
            ['可以从大数的倍数里依次试除小数（翻倍法）！', `大数 ${b} 依次乘 1、2、3……第一个能被 ${a} 整除的就是！`, `最小公倍数是 ${ans}！`],
            `lcm(${a}, ${b}) = ${ans}。`,
            '“大数翻倍法”口算最小公倍数比短除法更快！'
          );
        },
        () => {
          const len = randInt(2, 5);
          const parts = pick([3, 5, 7, 8]);
          const askRatio = Math.random() > 0.5;
          const ans = askRatio ? `1/${parts}` : formatFrac(len, parts);
          return choiceQ(
            unitId, stage, '带单位vs不带单位分率',
            askRatio
              ? `把一根 ${len} 米长的彩带平均剪成 ${parts} 段，每段占全长的（ ）。`
              : `把一根 ${len} 米长的彩带平均剪成 ${parts} 段，每段长（ ）米。`,
            ans,
            makeUniqueOptions(ans, [`1/${parts}`, `${len}/${parts}`, `${parts}/${len}`, `1/${len}`]),
            ['看清问题有没有带单位“米”！', '没带单位问占全长几分之几：1 ÷ 段数；带单位问每段几米：总米数 ÷ 段数！', `答案是 ${ans}！`],
            askRatio ? `把全长看作单位“1”，每段占 1 ÷ ${parts} = 1/${parts}。` : `每段具体长度 = ${len} ÷ ${parts} = ${ans}（米）。`,
            '这是五年级最经典双胞胎易错题，盯紧“有没有单位”100% 拿满分！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5A-u6': {
      // 组合图形面积与公顷
      const pool: QBuilder[] = [
        () => {
          const ha = randInt(2, 9);
          return numQ(
            unitId, stage, '公顷与平方米换算',
            `${ha} 公顷 = （ ）平方米`,
            String(ha * 10000),
            ['1 公顷等于边长 100 米的正方形面积！', '1 公顷 = 100 × 100 = 10000 平方米！', `${ha} 公顷 = ${ha * 10000} 平方米！`],
            `1 公顷 = 10000 平方米，所以 ${ha} 公顷 = ${ha * 10000} 平方米。`,
            '公顷到平方米加 4 个 0，平方千米到公顷加 2 个 0！',
            { unit: '平方米' }
          );
        },
        () => {
          const km2 = randInt(3, 15);
          return numQ(
            unitId, stage, '平方千米与公顷换算',
            `${km2} 平方千米 = （ ）公顷`,
            String(km2 * 100),
            ['1 平方千米 = 100 公顷！', `${km2} × 100 = ${km2 * 100} 公顷。`, `答案：${km2 * 100} 公顷！`],
            `1 平方千米 = 100 公顷，故为 ${km2 * 100} 公顷。`,
            '面积进率链：cm² —(100)→ dm² —(100)→ m² —(10000)→ 公顷 —(100)→ km²！',
            { unit: '公顷' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5A-u7': {
      // 可能性公平性
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '判断游戏规则是否公平',
          '从标有 1~6 的均匀骰子掷一次，下面哪个规则对甲、乙两人「不公平」？',
          '点数大于 4 甲赢，点数小于 4 乙赢',
          [
            '点数大于 4 甲赢，点数小于 4 乙赢',
            '点数是单数甲赢，点数是双数乙赢',
            '点数大于 3 甲赢，点数小于或等于 3 乙赢',
            '点数是 1、2、6 甲赢，点数是 3、4、5 乙赢'
          ],
          ['分别数出甲赢和乙赢各有几种可能！', '大于 4 只有 {5, 6} 共 2 种；小于 4 有 {1, 2, 3} 共 3 种！', '2 ≠ 3，所以第一项不公平！'],
          '大于 4 有 2 种（5、6），小于 4 有 3 种（1、2、3），可能性不等故不公平。',
          '判断公平只需数清双方各占多少种等可能结果！'
        )
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade5AOlympiad(unitId, stage);
  }
}

export function generateGrade5AOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '5A-oly-chicken': {
      const pool: QBuilder[] = [
        () => {
          const chickens = randInt(5, 16);
          const rabbits = randInt(4, 14);
          const heads = chickens + rabbits;
          const legs = chickens * 2 + rabbits * 4;
          const askRabbit = Math.random() > 0.4;
          return numQ(
            'olympiad', stage, '假设法解鸡兔同笼',
            `笼子里有鸡和兔共 ${heads} 只，数一数一共有 ${legs} 条腿。笼子里有几只${askRabbit ? '兔' : '鸡'}？`,
            String(askRabbit ? rabbits : chickens),
            [
              `假设 ${heads} 只全是鸡，总腿数应为 ${heads} × 2 = ${heads * 2} 条！`,
              `实际多了 ${legs} − ${heads * 2} = ${legs - heads * 2} 条腿，每换 1 只兔多 4−2=2 条腿！`,
              `兔 = ${legs - heads * 2} ÷ 2 = ${rabbits} 只，鸡 = ${heads} − ${rabbits} = ${chickens} 只！`
            ],
            `假设全是鸡：兔 = (${legs} − ${heads}×2) ÷ (4 − 2) = ${rabbits}（只），鸡 = ${chickens}（只）。`,
            '假设全是鸡，先除出来的是“另一种动物”——兔！',
            { unit: '只', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5A-oly-polyarea': {
      const pool: QBuilder[] = [
        () => {
          const area = randInt(20, 60) * 2;
          const half = area / 2;
          return numQ(
            'olympiad', stage, '一半模型巧求面积',
            `一个平行四边形的面积是 ${area} 平方厘米，在它的一条边上任取一点 P 与对边两个端点连成三角形，这个三角形的面积是多少平方厘米？`,
            String(half),
            ['这个三角形和平行四边形是“等底等高”的关系！', '等底等高的三角形面积正好是平行四边形面积的一半！', `${area} ÷ 2 = ${half} 平方厘米！`],
            `等底等高一半模型：S△ = ${area} ÷ 2 = ${half}（平方厘米）。`,
            '无论点 P 在对边上怎么左右滑动，面积始终等于平行四边形的一半！',
            { unit: '平方厘米', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5A-oly-gcdlcm': {
      const pool: QBuilder[] = [
        () => {
          const pairs: [number, number][] = [[12, 18], [16, 24], [18, 24], [20, 30], [24, 36]];
          const [w, l] = pick(pairs);
          const s = gcd(w, l);
          const count = (w / s) * (l / s);
          return numQ(
            'olympiad', stage, '最大公因数裁正方形',
            `把一张长 ${l} 厘米、宽 ${w} 厘米的长方形彩纸剪成大小相同且尽可能大的正方形（没有剩余），剪出的正方形边长最大是多少厘米？`,
            String(s),
            ['往里裁成无剩余的最大正方形，就是求长和宽的“最大公因数”！', `求 ${l} 和 ${w} 的最大公因数！`, `最大边长是 ${s} 厘米（共可剪 ${count} 个）！`],
            `gcd(${l}, ${w}) = ${s}（厘米）。`,
            '口诀：往里切求最大公因数，往外拼求最小公倍数！',
            { unit: '厘米', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 5A-oly-dots 点阵与高斯求和
      const pool: QBuilder[] = [
        () => {
          const n = randInt(6, 12);
          const lastOdd = 2 * n - 1;
          const ans = n * n;
          return numQ(
            'olympiad', stage, '连续奇数和=平方数',
            `找点阵规律速算：1 + 3 + 5 + … + ${lastOdd}（共 ${n} 个连续奇数相加）= ?`,
            String(ans),
            ['1=1²，1+3=2²，1+3+5=3²……发现了什么？', `从 1 开始的 ${n} 个连续奇数之和等于 ${n}²！`, `${n} × ${n} = ${ans}！`],
            `从 1 起前 ${n} 个连续奇数的和 = ${n}² = ${ans}。`,
            '结合正方形点阵一层层包边，一秒钟看透平方数之美！',
            { olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

// ======================= 5B 五年级下册 =======================
export function generateGrade5BUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '5B-u1': {
      // 异分母分数加减法
      const pool: QBuilder[] = [
        () => {
          const pairs: [number, number, number, number][] = [
            [1, 2, 1, 3], [1, 2, 1, 4], [1, 3, 1, 4], [2, 3, 1, 6], [3, 4, 1, 8], [2, 5, 1, 10], [5, 6, 1, 4]
          ];
          const [n1, d1, n2, d2] = pick(pairs);
          const isAdd = Math.random() > 0.4;
          const num = isAdd ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1;
          const den = d1 * d2;
          const ans = formatFrac(num, den);
          return choiceQ(
            unitId, stage, '异分母分数加减',
            `计算并化成最简分数：${n1}/${d1} ${isAdd ? '+' : '−'} ${n2}/${d2} = （ ）`,
            ans,
            makeUniqueOptions(ans, [`${n1 + n2}/${d1 + d2}`, formatFrac(num + 1, den), formatFrac(Math.max(1, num - 1), den)]),
            [`先通分！找 ${d1} 和 ${d2} 的最小公倍数 ${lcm(d1, d2)}！`, `通分后分子${isAdd ? '相加' : '相减'}，分母不变。`, `约分成最简分数得 ${ans}！`],
            `通分计算并约分：${n1}/${d1} ${isAdd ? '+' : '−'} ${n2}/${d2} = ${ans}。`,
            '提醒每次算完分数都要检查“能不能再约分”！'
          );
        },
        () => {
          const map: [string, string][] = [
            ['1/4', '0.25'], ['3/4', '0.75'], ['1/8', '0.125'], ['3/8', '0.375'], ['5/8', '0.625'], ['7/8', '0.875'], ['2/5', '0.4'], ['3/5', '0.6']
          ];
          const [frac, dec] = pick(map);
          return numQ(
            unitId, stage, '常用分数化小数',
            `把分数 ${frac} 化成小数是多少？`,
            dec,
            ['分数线相当于除号：分子 ÷ 分母！', `熟记常用分小互化（如 1/8 = 0.125，1/4 = 0.25）！`, `${frac} = ${dec}！`],
            `${frac} = ${dec}。`,
            '背熟 1/2、1/4、3/4、1/5~4/5、1/8~7/8，五六年级计算快如闪电！',
            { allowDecimal: true }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-u2': {
      // 长方体（一）棱长与表面积
      const pool: QBuilder[] = [
        () => {
          const a = randInt(4, 10);
          const b = randInt(3, 8);
          const h = randInt(2, 6);
          const edges = (a + b + h) * 4;
          const surf = 2 * (a * b + a * h + b * h);
          return numQ(
            unitId, stage, hard ? '长方体表面积' : '长方体棱长总和',
            hard
              ? `一个长方体礼盒长 ${a}cm、宽 ${b}cm、高 ${h}cm，做这个有盖礼盒至少需要多少平方厘米硬纸板？`
              : `用铁丝焊一个长 ${a}cm、宽 ${b}cm、高 ${h}cm 的长方体框架，至少需要多少厘米铁丝？`,
            String(hard ? surf : edges),
            hard
              ? ['长方体表面积 = (长×宽 + 长×高 + 宽×高) × 2！', `${a * b} + ${a * h} + ${b * h} = ${a * b + a * h + b * h}。`, `再乘 2 得 ${surf} 平方厘米！`]
              : ['长方体有 4 条长、4 条宽、4 条高！', `棱长总和 = (${a} + ${b} + ${h}) × 4。`, `(${a + b + h}) × 4 = ${edges} 厘米！`],
            hard
              ? `S表 = 2×(${a}×${b}+${a}×${h}+${b}×${h}) = ${surf}（cm²）。`
              : `棱长总和 = (${a}+${b}+${h})×4 = ${edges}（cm）。`,
            '提醒区分：框架算棱长总和（厘米），包装纸算表面积（平方厘米）！',
            { unit: hard ? 'cm²' : 'cm' }
          );
        },
        () => {
          const a = randInt(3, 8);
          const s5 = 5 * a * a;
          return numQ(
            unitId, stage, '无盖正方体鱼缸',
            `做一个棱长 ${a} 分米的「无盖」正方体玻璃鱼缸，至少需要多少平方分米玻璃？`,
            String(s5),
            ['圈出关键词“无盖”！一共有几个面需要玻璃？', `无盖只需算 5 个面：5 × ${a} × ${a}！`, `5 × ${a * a} = ${s5} 平方分米！`],
            `无盖正方体算 5 个面：5 × ${a}² = ${s5}（平方分米）。`,
            '表面积应用题第一步：先数清要算几个面（6面 / 5面 / 4面）！',
            { unit: 'dm²' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-u3': {
      // 分数乘法与倒数
      const pool: QBuilder[] = [
        () => {
          const den = pick([4, 5, 6, 8]);
          const num = randInt(1, den - 1);
          const total = den * randInt(3, 12);
          const ans = (total * num) / den;
          return numQ(
            unitId, stage, '求一个数的几分之几',
            `一箱苹果共 ${total} 个，吃掉了其中的 ${num}/${den}，吃掉了多少个？`,
            String(ans),
            ['求一个数的几分之几用乘法！', `先交叉约分：${total} ÷ ${den} = ${total / den}。`, `再乘分子 ${num}：${total / den} × ${num} = ${ans} 个！`],
            `${total} × ${num}/${den} = ${ans}（个）。`,
            '先约分再相乘，计算又小又不容易错！',
            { unit: '个' }
          );
        },
        () => {
          const items: [string, string][] = [
            ['3/5', '5/3'], ['0.25', '4'], ['0.2', '5'], ['7', '1/7'], ['0.4', '5/2'], ['1', '1']
          ];
          const [q, a] = pick(items);
          return choiceQ(
            unitId, stage, '求倒数',
            `「${q}」的倒数是（ ）。`,
            a,
            makeUniqueOptions(a, ['0', q, '1/2', '2/5', '10']),
            ['乘积等于 1 的两个数互为倒数！', '小数先化成分数再颠倒分子分母；1 的倒数是 1，0 没有倒数！', `所以 ${q} 的倒数是 ${a}！`],
            `因为 ${q} × ${a} = 1，所以倒数是 ${a}。`,
            '问问孩子：为什么 0 没有倒数？（因为 0 乘任何数都不可能等于 1！）'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-u4': {
      // 长方体（二）体积与排水法
      const pool: QBuilder[] = [
        () => {
          const a = randInt(4, 10);
          const b = randInt(3, 8);
          const h1 = randInt(5, 8);
          const rise = randInt(2, 4);
          const h2 = h1 + rise;
          const vol = a * b * rise;
          return numQ(
            unitId, stage, '排水法求石块体积',
            `长方体鱼缸从里面量长 ${a}dm、宽 ${b}dm，原来水深 ${h1}dm。浸没一块石头后水面「上升到」${h2}dm，石块的体积是多少立方分米？`,
            String(vol),
            ['石块体积 = 水面上升的那一层水的体积 = 底面积 × 上升高度！', `上升高度 = ${h2} − ${h1} = ${rise} dm！`, `体积 = ${a} × ${b} × ${rise} = ${vol} 立方分米！`],
            `V = ${a} × ${b} × (${h2} − ${h1}) = ${vol}（dm³）。`,
            '看清“上升到”要相减，“上升了”直接乘！',
            { unit: 'dm³' }
          );
        },
        () => {
          const l = randInt(2, 9);
          const ml = randInt(1, 9) * 50;
          const total = l * 1000 + ml;
          return numQ(
            unitId, stage, '升与毫升换算',
            `${l} 升 ${ml} 毫升 = （ ）立方厘米`,
            String(total),
            ['1 升 = 1000 毫升，且 1 毫升 = 1 立方厘米！', `${l} 升 = ${l * 1000} 毫升。`, `${l * 1000} + ${ml} = ${total} 立方厘米！`],
            `1L = 1000mL = 1000cm³，故为 ${total} cm³。`,
            '牢记：1dm³ = 1L，1cm³ = 1mL，体积相邻进率是 1000！',
            { unit: 'cm³' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-u5': {
      // 分数除法
      const pool: QBuilder[] = [
        () => {
          const num = pick([2, 3, 4]);
          const den = pick([5, 7, 9]);
          const part = num * randInt(4, 15);
          const whole = (part / num) * den;
          return numQ(
            unitId, stage, '已知部分求单位“1”',
            `一本书已经看了 ${part} 页，正好占全书的 ${num}/${den}，这本书一共有多少页？`,
            String(whole),
            ['全书页数是单位“1”，未知求单位“1”用除法！', `全书 = ${part} ÷ (${num}/${den}) = ${part} × (${den}/${num})！`, `${part} ÷ ${num} × ${den} = ${whole} 页！`],
            `${part} ÷ ${num}/${den} = ${part} × ${den}/${num} = ${whole}（页）。`,
            '也可以用份数法理解：${num} 份是 ${part} 页，1 份是 ${part/num} 页，${den} 份就是 ${whole} 页！',
            { unit: '页' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-u6': {
      // 确定位置（方向角与距离）
      const pool: QBuilder[] = [
        () => {
          const deg = pick([25, 30, 35, 40]);
          const dist = randInt(2, 8) * 100;
          return choiceQ(
            unitId, stage, '相对方向角互换',
            `公园在学校的「东偏北 ${deg}°」方向 ${dist} 米处，那么学校在公园的（ ）方向 ${dist} 米处。`,
            `西偏南 ${deg}°`,
            makeUniqueOptions(`西偏南 ${deg}°`, [`西偏南 ${90 - deg}°`, `南偏西 ${deg}°`, `东偏南 ${deg}°`]),
            ['观测点互换：方向完全取反，角度和距离保持不变！', '东对西、北对南，所以“东偏北”变成“西偏南”！', `角度仍是 ${deg}°，即「西偏南 ${deg}°」！`],
            `反过来观测，方向相反角度不变：西偏南 ${deg}°（也可等价说南偏西 ${90 - deg}°）。`,
            '记住“东西互换、南北互换、度数照抄”，绝不出错！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-u7': {
      // 用方程解决问题（相遇与倍差）
      const pool: QBuilder[] = [
        () => {
          const v1 = randInt(4, 7) * 10;
          const v2 = randInt(5, 8) * 10;
          const t = randInt(2, 5);
          const dist = (v1 + v2) * t;
          return numQ(
            unitId, stage, '相遇问题列方程',
            `甲、乙两车从相距 ${dist} 千米的两地同时相向而行，甲车每小时行 ${v1} 千米，乙车每小时行 ${v2} 千米，几小时后两车相遇？`,
            String(t),
            ['等量关系：(甲速 + 乙速) × 相遇时间 = 总路程！', `速度和 = ${v1} + ${v2} = ${v1 + v2} 千米/时。`, `时间 = ${dist} ÷ ${v1 + v2} = ${t} 小时！`],
            `设 x 小时相遇：(${v1} + ${v2})x = ${dist} ⇒ ${v1 + v2}x = ${dist} ⇒ x = ${t}。`,
            '画两车对开的线段图，直观理解“速度和 × 时间 = 总路程”！',
            { unit: '小时' }
          );
        },
        () => {
          const mult = randInt(2, 4);
          const x = randInt(12, 35);
          const total = x * (mult + 1);
          return numQ(
            unitId, stage, 'ax+x=c 和倍方程',
            `姐弟俩共有 ${total} 张邮票，姐姐的邮票张数是弟弟的 ${mult} 倍，弟弟有多少张邮票？`,
            String(x),
            [`设弟弟有 x 张，姐姐有 ${mult}x 张！`, `列方程：x + ${mult}x = ${total}，即 ${mult + 1}x = ${total}。`, `x = ${total} ÷ ${mult + 1} = ${x} 张！`],
            `(${mult} + 1)x = ${total} ⇒ x = ${x}（张）。`,
            '设 1 倍数为 x，顺着列方程最简洁！',
            { unit: '张' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-u8': {
      // 复式统计图与平均数再认识
      const pool: QBuilder[] = [
        () => {
          const scores = [88, 92, 94, 96, 98];
          const shift = randInt(-3, 2);
          const s = scores.map((v) => v + shift);
          const midAvg = (s[1] + s[2] + s[3]) / 3;
          return numQ(
            unitId, stage, '去最高最低分求平均',
            `5 位评委给小猫打分：${s.join('、')}。按比赛规则去掉一个最高分和一个最低分，小猫的最终平均分是多少分？`,
            String(midAvg),
            [`去掉最低分 ${s[0]} 和最高分 ${s[4]}！`, `剩下 3 个分数相加：${s[1]} + ${s[2]} + ${s[3]} = ${s[1] + s[2] + s[3]}。`, `除以 3 得 ${midAvg} 分！`],
            `去掉最高最低分后，(${s[1]} + ${s[2]} + ${s[3]}) ÷ 3 = ${midAvg}（分）。`,
            '去掉极端值能让平均数更客观公平！',
            { unit: '分' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade5BOlympiad(unitId, stage);
  }
}

export function generateGrade5BOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '5B-oly-surface': {
      const pool: QBuilder[] = [
        () => {
          const w = randInt(3, 6);
          const h = randInt(2, 5);
          const cuts = pick([2, 3]);
          const added = cuts * 2 * w * h;
          return numQ(
            'olympiad', stage, '切割长方体表面积增加',
            `一根长方体木料横截面长 ${w}cm、宽 ${h}cm，把它平行于横截面锯成 ${cuts + 1} 段，表面积一共增加了多少平方厘米？`,
            String(added),
            [`锯成 ${cuts + 1} 段只需要锯几刀？（${cuts} 刀！）`, `每锯 1 刀多出 2 个横截面，共多出 ${cuts * 2} 个横截面！`, `增加面积 = ${cuts * 2} × ${w} × ${h} = ${added} 平方厘米！`],
            `锯成 ${cuts + 1} 段切 ${cuts} 刀，增加 ${cuts * 2} 个截面：${cuts * 2} × ${w} × ${h} = ${added}（cm²）。`,
            '结合二年级“锯木头段数与次数差 1”，一刀多 2 个面！',
            { unit: 'cm²', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-oly-volume': {
      const pool: QBuilder[] = [
        () => {
          const s1 = randInt(4, 6);
          const v = s1 * s1 * s1;
          const base2 = pick([8, 12, 16]);
          const mult = Math.ceil(v / base2);
          const vol = mult * base2;
          return numQ(
            'olympiad', stage, '倒水等积变换',
            `把 ${vol} 立方分米的水全部倒入一个底面积为 ${base2} 平方分米的长方体空水箱中，水箱里的水深是多少分米？`,
            String(mult),
            ['倒水过程中水的总体积守恒不变！', `高 = 体积 ÷ 底面积 = ${vol} ÷ ${base2}！`, `水深 = ${mult} 分米！`],
            `体积守恒：h = V ÷ S = ${vol} ÷ ${base2} = ${mult}（分米）。`,
            '等积变形核心：找准不变的总体积！',
            { unit: '分米', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '5B-oly-meeting': {
      const pool: QBuilder[] = [
        () => {
          const vSlow = randInt(5, 7) * 10;
          const vFast = vSlow + pick([20, 30, 40]);
          const headStart = (vFast - vSlow) * randInt(2, 5);
          const t = headStart / (vFast - vSlow);
          return numQ(
            'olympiad', stage, '直线追及问题',
            `弟弟在前面 ${headStart} 米处以每分钟 ${vSlow} 米的速度向前走，哥哥在后面以每分钟 ${vFast} 米的速度去追，几分钟后哥哥追上弟弟？`,
            String(t),
            ['同向追及用速度差！', `每分钟拉近距离 = ${vFast} − ${vSlow} = ${vFast - vSlow} 米。`, `追及时间 = ${headStart} ÷ ${vFast - vSlow} = ${t} 分钟！`],
            `追及时间 = 路程差 ÷ 速度差 = ${headStart} ÷ (${vFast} − ${vSlow}) = ${t}（分钟）。`,
            '对比相遇（速度和）与追及（速度差）！',
            { unit: '分钟', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 5B-oly-unit1 分数裂项
      const pool: QBuilder[] = [
        () => {
          const n = pick([5, 6, 8, 9, 10]);
          const ans = `${n - 1}/${n}`;
          return choiceQ(
            'olympiad', stage, '分数裂项相消',
            `用裂项法巧算：1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(${n - 1}×${n}) = （ ）`,
            ans,
            makeUniqueOptions(ans, [`1/${n}`, `${n}/${n + 1}`, `${n - 2}/${n}`]),
            ['把每一项拆成两个分数的差：1/(1×2) = 1 − 1/2，1/(2×3) = 1/2 − 1/3！', '中间的 −1/2 和 +1/2、−1/3 和 +1/3 全部抵消了！', `只剩头减尾：1 − 1/${n} = ${ans}！`],
            `裂项相消后仅剩 1 − 1/${n} = ${ans}。`,
            '裂项相消是五六年级奥数最让人惊艳的计算魔术！',
            topic
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

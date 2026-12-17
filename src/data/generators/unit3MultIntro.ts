import type { MathQuestion, StageKind } from '../../types';
import { makeNumericOptions, pick, randInt, shuffle, uid } from './helpers';

export function generateUnit3Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 同数连加改写为乘法 (ensure addend !== count so options never collide)
    const addend = randInt(3, 7);
    const countPool = [3, 4, 5, 6].filter((n) => n !== addend);
    const count = pick(countPool);
    const sumExpr = Array(count).fill(addend).join(' + ');
    const ans1 = `${addend} × ${count}`;
    qs.push({
      id: uid('u3'),
      unitId: 'unit3-mult-intro',
      stage,
      tag: '乘法意义 · 连加变身',
      prompt: `把加法算式「 ${sumExpr} 」改写成乘法算式，下面哪一个是正确的？`,
      interaction: {
        kind: 'choice',
        options: shuffle([
          ans1,
          `${addend} × ${addend}`,
          `${count} × ${count}`,
          `${addend} + ${count}`
        ])
      },
      answer: ans1,
      hints: [
        '数一数，这道加法里一模一样的加数是几？它一共出现了几次？',
        `相同的加数是 ${addend}，一共加了 ${count} 次，也就是“${count} 个 ${addend} 相加”。`,
        `写成乘法算式就是 ${addend} × ${count}（也可以写作 ${count} × ${addend}）。`
      ],
      explanation: `${sumExpr} 表示 ${count} 个 ${addend} 相加，写成乘法是 ${addend} × ${count}（或 ${count} × ${addend}）。`,
      parentNote: '检查孩子有没有把相同加数和个数混成“加数×加数”，比如把 4+4+4 错写成 4×4。'
    });

    // Q2: 互动点子图摆阵列
    const r2 = randInt(2, 4);
    const c2 = randInt(3, 5);
    qs.push({
      id: uid('u3'),
      unitId: 'unit3-mult-intro',
      stage,
      tag: '互动操作 · 摆出巧克力阵',
      prompt: `巧克力工厂收到订单：请你在点子板上框出能表示「 ${r2} × ${c2} 」的巧克力阵（${r2}行${c2}列 或 ${c2}行${r2}列都可以）！`,
      interaction: {
        kind: 'array-build',
        targetRows: r2,
        targetCols: c2,
        allowTranspose: true,
        itemEmoji: '🍫'
      },
      answer: `${r2}x${c2}`,
      hints: [
        `用滑块或按钮调整“行数”和“每行个数”，让它们分别是 ${r2} 和 ${c2}！`,
        `横着看 ${r2} 行、每行 ${c2} 块，或者竖着看 ${c2} 行、每行 ${r2} 块，都表示 ${r2} × ${c2}。`,
        `把行数调到 ${r2}、列数调到 ${c2}，一共就是 ${r2 * c2} 块巧克力啦！`
      ],
      explanation: `${r2} 行每行 ${c2} 块（或 ${c2} 行每行 ${r2} 块），总数都是 ${r2 * c2} 块，都能用 ${r2} × ${c2} 表示！`,
      parentNote: '北师大版《有多少点子》的核心就是让孩子亲眼看见同一个点子阵横竖看对应的两种意义。'
    });

    // Q3: 乘法算式各部分名称
    const f1 = randInt(3, 6);
    const f2 = randInt(2, 5);
    const prod = f1 * f2;
    qs.push({
      id: uid('u3'),
      unitId: 'unit3-mult-intro',
      stage,
      tag: '数学小百科 · 算式各部分名称',
      prompt: `在乘法算式「 ${f1} × ${f2} = ${prod} 」中，数字 ${f1} 和 ${f2} 叫做（  ），得数 ${prod} 叫做（  ）。`,
      interaction: {
        kind: 'choice',
        options: shuffle(['乘数、积', '加数、和', '被除数、商', '乘数、和'])
      },
      answer: '乘数、积',
      hints: [
        '加法里叫“加数”和“和”，乘法里乘号两边的数叫什么呀？',
        '乘号两边的数叫“乘数”，乘出来的结果像积木一样积累起来，叫做“积”！',
        `${f1} 和 ${f2} 都是乘数，${prod} 是积。`
      ],
      explanation: `在乘法算式中，乘号前后的数都叫做“乘数”，等号后面的结果叫做“积”。`,
      parentNote: '读作“几乘几等于几”（注意新版课标读作“乘”，不再读“乘以”）。'
    });

    // Q4: 辨析“几个几”与“几和几”的区别（动物聚会核心题）
    const n4 = randInt(3, 5);
    const m4 = randInt(4, 6);
    qs.push({
      id: uid('u3'),
      unitId: 'unit3-mult-intro',
      stage,
      tag: '火眼金睛 · 乘法还是加法？',
      prompt: `下面哪个生活故事可以用「 ${n4} × ${m4} 」来解决？`,
      interaction: {
        kind: 'choice',
        options: shuffle([
          `每只小猴抱 ${m4} 个桃子，${n4} 只小猴一共抱了几个桃子`,
          `盘子里有 ${n4} 个红苹果和 ${m4} 个青苹果，一共有几个苹果`,
          `桌上有 ${m4} 块饼干，小猫吃掉了 ${n4} 块，还剩几块`,
          `第一排坐了 ${n4} 人，第二排坐了 ${m4} 人，两排一共几人`
        ])
      },
      answer: `每只小猴抱 ${m4} 个桃子，${n4} 只小猴一共抱了几个桃子`,
      hints: [
        '只有“每份都一样多”的时候，才能用乘法哦！',
        `如果两堆数量不一样（比如 ${n4} 个和 ${m4} 个），合起来只能用加法 ${n4} + ${m4}。`,
        `每只小猴都抱 ${m4} 个，${n4} 只就是 ${n4} 个 ${m4} 相加，正好用 ${n4} × ${m4}！`
      ],
      explanation: `乘法用来求“几个相同加数的和”。每只小猴都抱同样多的 ${m4} 个桃子，才能用 ${n4} × ${m4}；不同数量合起来要用加法。`,
      parentNote: '这是区分孩子“真理解乘法”还是“见数就乱乘”的试金石题型！'
    });

    // Q5: 看点子图算总数
    const r5 = randInt(3, 4);
    const c5 = randInt(4, 6);
    const ans5 = r5 * c5;
    qs.push({
      id: uid('u3'),
      unitId: 'unit3-mult-intro',
      stage,
      tag: '点子图 · 算算一共几个',
      prompt: `看一看这幅点子图，横着数有 ${r5} 行，每行 ${c5} 个小圆点，一共有多少个小圆点？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans5, [r5 + c5, ans5 + c5, ans5 - r5], 4, 36)
      },
      answer: String(ans5),
      visual: { type: 'dot-array', data: { rows: r5, cols: c5 } },
      hints: [
        `每行有 ${c5} 个点子，一共有 ${r5} 行，也就是 ${r5} 个 ${c5} 相加！`,
        `可以一行一行加：${Array(r5).fill(c5).join(' + ')}。`,
        `${r5} × ${c5} = ${ans5} 个点子。`
      ],
      explanation: `${r5} 行、每行 ${c5} 个，列乘法算式 ${r5} × ${c5} = ${ans5}（个）。`,
      parentNote: '让孩子试着换一种视角（竖着数每列几个、有几列）再说一遍算式！'
    });
  } else {
    // Challenge stage
    // Q1: 改写“不同加数”巧变乘法（如 6+6+6+3+3）
    const base = pick([4, 5, 6]);
    const half = base / 2;
    const isEven = Number.isInteger(half);
    const prompt1 = isEven
      ? `小小魔术师！把算式「 ${base} + ${base} + ${base} + ${half} + ${half} 」巧变成一道乘法算式，结果等于多少？`
      : `小小魔术师！把算式「 ${base} + ${base} + ${base} + 2 + 3 」巧变成一道乘法算式，结果等于多少？`;
    const ans1 = base * 4;
    qs.push({
      id: uid('u3c'),
      unitId: 'unit3-mult-intro',
      stage,
      tag: '思维变形 · 凑成相同加数',
      prompt: prompt1,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans1, [base * 3, base * 5, base * 3 + 2], 6, 40)
      },
      answer: String(ans1),
      hints: [
        '后面两个小数字看起来和前面不一样，但把它们手拉手加在一起看看变成几？',
        isEven ? `${half} + ${half} 正好凑成了一个 ${base}！` : `2 + 3 正好凑成了一个 ${base}！`,
        `现在一共有 4 个 ${base} 相加，也就是 ${base} × 4 = ${ans1}！`
      ],
      explanation: `把末尾两个数合并成 1 个 ${base}，整道算式就变成了 4 个 ${base} 相加，即 ${base} × 4 = ${ans1}。`,
      parentNote: '“移多补少”或“合并凑同数”把非相同连加转化成乘法，是非常棒的二年级思维提优题！'
    });

    // Q2: 移多补少变成乘法（5+6+7 = 6×3）
    const mid = randInt(4, 8);
    const ans2 = mid * 3;
    qs.push({
      id: uid('u3c'),
      unitId: 'unit3-mult-intro',
      stage,
      tag: '思维提优 · 连续数变乘法',
      prompt: `仔细观察「 ${mid - 1} + ${mid} + ${mid + 1} 」，如果把 ${mid + 1} 分给 ${mid - 1} 一个“1”，它可以变成哪道乘法算式？`,
      interaction: {
        kind: 'choice',
        options: shuffle([`${mid} × 3`, `${mid + 1} × 3`, `${mid - 1} × 3`, `${mid} × 2`])
      },
      answer: `${mid} × 3`,
      hints: [
        `${mid + 1} 拿走 1 变成 ${mid}，${mid - 1} 收到 1 也变成 ${mid}！`,
        `三个数全都变成了 ${mid}：${mid} + ${mid} + ${mid}。`,
        `3 个 ${mid} 相加就是 ${mid} × 3 = ${ans2}！`
      ],
      explanation: `移多补少：${mid - 1} + ${mid} + ${mid + 1} = ${mid} + ${mid} + ${mid} = ${mid} × 3 = ${ans2}！`,
      parentNote: '三个连续自然数相加等于中间数×3，提前渗透“平均数与移多补少”之美！'
    });

    // Q3: 乘加拆解思考
    const x3 = randInt(3, 6);
    const y3 = randInt(4, 7);
    const ans3 = x3 * (y3 + 1);
    qs.push({
      id: uid('u3c'),
      unitId: 'unit3-mult-intro',
      stage,
      tag: '算理挑战 · 几个几多一个',
      prompt: `想一想：「 ${x3} × ${y3} + ${x3} 」和下面哪道乘法算式的得数一样大？`,
      interaction: {
        kind: 'choice',
        options: shuffle([`${x3} × ${y3 + 1}`, `${x3 + 1} × ${y3}`, `${x3} × ${y3 - 1}`, `${x3 + 1} × ${y3 + 1}`])
      },
      answer: `${x3} × ${y3 + 1}`,
      hints: [
        `把 ${x3} × ${y3} 读成“${y3} 个 ${x3}”。`,
        `现在又多加了 1 个 ${x3}，合起来一共是几个 ${x3} 呀？`,
        `${y3} 个 ${x3} 再加 1 个 ${x3}，一共是 ${y3 + 1} 个 ${x3}，也就是 ${x3} × ${y3 + 1} = ${ans3}！`
      ],
      explanation: `${y3} 个 ${x3} 加上 1 个 ${x3} 等于 ${y3 + 1} 个 ${x3}，所以等于 ${x3} × ${y3 + 1}。`,
      parentNote: '这是推导所有乘法口诀和未来乘法分配律的底层核心语言——把乘法读成“几个几”！'
    });
  }

  return qs;
}

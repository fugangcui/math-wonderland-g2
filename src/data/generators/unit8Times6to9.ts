import type { MathQuestion, StageKind } from '../../types';
import { getTimesKoujue, makeNumericOptions, pick, randInt, shuffle, uid } from './helpers';

export function generateUnit8Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 6的口诀（有多少张贴画 · 拆点子图思想！）
    const cols1 = pick([7, 8, 9]);
    const splitA = 5;
    const splitB = cols1 - splitA;
    const ans1 = 6 * cols1;
    qs.push({
      id: uid('u8'),
      unitId: 'unit8-times-6to9',
      stage,
      tag: '6的口诀 · 拆点子图推算',
      prompt: `笑笑忘了「 6 × ${cols1} 」等于几，她一刀把点子图拆成了「 6 × ${splitA} 」和「 6 × ${splitB} 」两块来算！合起来是多少？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans1, [ans1 - 6, ans1 + 6, 6 * splitA + splitB], 24, 64)
      },
      answer: String(ans1),
      visual: { type: 'dot-split', data: { rows: 6, splitA, splitB } },
      hints: [
        `先分别算出两块小点子图：6 × ${splitA} = ${6 * splitA}，6 × ${splitB} = ${6 * splitB}。`,
        `再把两块合起来：${6 * splitA} + ${6 * splitB}！`,
        `结果是 ${ans1}，对应的口诀是“${getTimesKoujue(6, cols1)}”！`
      ],
      explanation: `6 × ${cols1} = 6 × ${splitA} + 6 × ${splitB} = ${6 * splitA} + ${6 * splitB} = ${ans1}（口诀：${getTimesKoujue(6, cols1)}）。`,
      parentNote: '北师大版《有多少张贴画》的灵魂所在！当孩子忘口诀时，永远鼓励他像这样“一刀切”自己推出来！'
    });

    // Q2: 7的口诀（《西游记》中的乘法口诀）
    const b2 = pick([6, 7, 8, 9]);
    const ans2 = 7 * b2;
    const story =
      b2 === 7
        ? '孙悟空在太上老君的八卦炉里炼了【七七】多少天，练成了火眼金睛？'
        : `取经路上每天走 7 里山路，走了 ${b2} 天，师徒四人一共走了多少里山路？`;
    qs.push({
      id: uid('u8'),
      unitId: 'unit8-times-6to9',
      stage,
      tag: '7的口诀 · 西游记',
      prompt: story,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans2, [ans2 - 7, ans2 + 7, 7 * (b2 === 8 ? 7 : 8)], 21, 72)
      },
      answer: String(ans2),
      hints: [
        `求 ${b2} 个 7 是多少，列式 7 × ${b2}！`,
        `想想口诀“${getTimesKoujue(7, b2)}”，或者拆成 7 × 5 + 7 × ${b2 - 5}！`,
        `7 × ${b2} = ${ans2}！`
      ],
      explanation: `7 × ${b2} = ${ans2}，口诀：${getTimesKoujue(7, b2)}。`,
      parentNote: '7×8=56 是全套乘法表里错误率最高的一句之一，可以让孩子记成“5、6、7、8 → 56 = 7 × 8”顺口溜！'
    });

    // Q3: 8的口诀（买球 / 无人机方阵）
    const b3 = pick([6, 7, 8, 9]);
    const ans3 = 8 * b3;
    qs.push({
      id: uid('u8'),
      unitId: 'unit8-times-6to9',
      stage,
      tag: '8的口诀 · 无人机表演',
      prompt: `夜空中的无人机表演排成了 ${b3} 排，每排有 8 架发光无人机，天空中一共有多少架无人机？`,
      interaction: { kind: 'number-input', unit: '架', placeholder: '输入架数' },
      answer: String(ans3),
      hints: [
        `${b3} 排，每排 8 架，算式是 8 × ${b3}。`,
        `口诀：“${getTimesKoujue(8, b3)}”！忘了也可以用 8 × ${b3 - 1} 再加 8 算出来。`,
        `8 × ${b3} = ${ans3} 架！`
      ],
      explanation: `8 × ${b3} = ${ans3}（架），口诀：${getTimesKoujue(8, b3)}。`,
      parentNote: '2025新版北师大二上第七单元课本原情境《有多少无人机》！'
    });

    // Q4: 9的口诀与整十减己规律
    const b4 = randInt(4, 9);
    const ans4 = 9 * b4;
    qs.push({
      id: uid('u8'),
      unitId: 'unit8-times-6to9',
      stage,
      tag: '9的口诀 · 奇妙规律',
      prompt: `每个篮球 9 元钱，学校体育组买了 ${b4} 个篮球，一共要花多少钱？（悄悄提示：9 × ${b4} 比 ${b4 * 10} 少 ${b4} 哦！）`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans4, [ans4 - 9, ans4 + 9, b4 * 10 - 1], 18, 90)
      },
      answer: String(ans4),
      hints: [
        `记住 9 的神奇巧算：几个 9，就比几十少几！`,
        `${b4} 个 9 比 ${b4 * 10} 少 ${b4}：算 ${b4 * 10} − ${b4}！`,
        `${b4 * 10} − ${b4} = ${ans4} 元（口诀：${getTimesKoujue(9, b4)}），你看 ${Math.floor(ans4 / 10)} + ${ans4 % 10} 还正好等于 9 呢！`
      ],
      explanation: `9 × ${b4} = ${b4 * 10} − ${b4} = ${ans4}（元），口诀：${getTimesKoujue(9, b4)}。`,
      parentNote: '9 的口诀有三大宝藏规律：①比几十少几；②积的十位+个位=9；③伸出双手弯曲第 n 根手指，左十右个！'
    });

    // Q5: 探索乘法表（同积不同口诀）
    const pair = pick([
      { prod: 24, a: '四六二十四', b: '三八二十四', wrong: ['三七二十一', '四七二十八', '五六三十'] },
      { prod: 18, a: '三六十八', b: '二九十八', wrong: ['二八十六', '三七二十一', '四五二十'] },
      { prod: 36, a: '四九三十六', b: '六六三十六', wrong: ['五七三十五', '四八三十二', '六七四十二'] }
    ]);
    qs.push({
      id: uid('u8'),
      unitId: 'unit8-times-6to9',
      stage,
      tag: '做个乘法表 · 积相同的好朋友',
      prompt: `在 9×9 乘法表里，积等于 ${pair.prod} 的口诀有两句！一句是「 ${pair.a} 」，另一句是哪一句？`,
      interaction: {
        kind: 'choice',
        options: shuffle([pair.b, ...pair.wrong])
      },
      answer: pair.b,
      hints: [
        `逐个算算选项里每句口诀的得数，看看谁也等于 ${pair.prod}！`,
        `乘法表里 12、18、24、36 都是拥有“双口诀”的明星数字！`,
        `「${pair.b}」的积正好也是 ${pair.prod}！`
      ],
      explanation: `积为 ${pair.prod} 的两句口诀分别是「${pair.a}」和「${pair.b}」。`,
      parentNote: '这是《做个乘法表》非常经典的必考题，建议带孩子去“玩中学”里的 9×9 秘密乘法表点亮所有相同积！'
    });
  } else {
    // Challenge stage
    // Q1: 乘减/乘加变型巧算
    const base = pick([6, 7, 8, 9]);
    const k = randInt(5, 8);
    const ans1 = base * (k - 1);
    qs.push({
      id: uid('u8c'),
      unitId: 'unit8-times-6to9',
      stage,
      tag: '分配律启蒙 · 乘减合并',
      prompt: `算一算，下面哪道算式的结果和「 ${base} × ${k} − ${base} 」相等？`,
      interaction: {
        kind: 'choice',
        options: shuffle([`${base} × ${k - 1}`, `${base - 1} × ${k}`, `${base} × ${k + 1}`, `${base - 1} × ${k - 1}`])
      },
      answer: `${base} × ${k - 1}`,
      hints: [
        `把 ${base} × ${k} 想成“${k} 个 ${base}”排成一队。`,
        `现在减掉了 1 个 ${base}，队伍里还剩几个 ${base} 呀？`,
        `还剩 ${k - 1} 个 ${base}，就是 ${base} × ${k - 1} = ${ans1}！`
      ],
      explanation: `${k} 个 ${base} 减去 1 个 ${base} 等于 ${k - 1} 个 ${base}，即 ${base} × ${k - 1} = ${ans1}。`,
      parentNote: '不用先算乘再算减，用“几个几”的语义直接合并，思维瞬间升维！'
    });

    // Q2: 括号里最大填几（6~9高阶）
    const m = pick([6, 7, 8, 9]);
    const ans2 = randInt(5, 8);
    const limit = m * ans2 + randInt(1, m - 1);
    qs.push({
      id: uid('u8c'),
      unitId: 'unit8-times-6to9',
      stage,
      tag: '思维挑战 · 最大能填几',
      prompt: `在括号里填上【最大】的整数，让不等式成立： （  ）× ${m} < ${limit}`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans2, [ans2 + 1, ans2 - 1, ans2 + 2], 1, 9)
      },
      answer: String(ans2),
      hints: [
        `想 ${m} 的乘法口诀，积要小于 ${limit} 且越接近越好！`,
        `${ans2} × ${m} = ${ans2 * m} < ${limit}；试试大 1 个：${ans2 + 1} × ${m} = ${(ans2 + 1) * m}。`,
        `${(ans2 + 1) * m} 超过了 ${limit}，所以最大只能填 ${ans2}！`
      ],
      explanation: `因为 ${ans2}×${m}=${ans2 * m} < ${limit}，而 ${ans2 + 1}×${m}=${(ans2 + 1) * m} > ${limit}，所以最大填 ${ans2}。`,
      parentNote: '每天练 2 道 6~9 的“最大填几”，二下学有余数除法时一次都不会试错商！'
    });

    // Q3: 乘法表里的神秘规律（完全平方数）
    qs.push({
      id: uid('u8c'),
      unitId: 'unit8-times-6to9',
      stage,
      tag: '数感推理 · 神秘数字',
      prompt: `有一堆橘子，个数比 40 多，比 50 少。如果平均分给一些小朋友，正好【小朋友的人数】和【每人分到的橘子数】同样多！这堆橘子有多少个？`,
      interaction: {
        kind: 'choice',
        options: ['49 个', '42 个', '45 个', '48 个']
      },
      answer: '49 个',
      hints: [
        '人数和每人分到的个数一样多，说明橘子总数是“两个相同的数相乘”得到的！',
        '背一背“双胞胎乘法口诀”：五五二十五、六六三十六、七七……八八六十四！',
        '只有七七四十九（7 × 7 = 49）在 40 和 50 之间，所以是 49 个橘子！'
      ],
      explanation: '小朋友人数 × 每人个数 = 总数，且两个乘数相同。在 40~50 之间只有 7 × 7 = 49，因此有 49 个橘子。',
      parentNote: '北师大二上期末压轴最爱考的“正方形数/双胞胎口诀”应用题！'
    });
  }

  return qs;
}

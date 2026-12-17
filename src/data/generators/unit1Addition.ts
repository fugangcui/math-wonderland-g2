import type { MathQuestion, StageKind } from '../../types';
import { makeNumericOptions, pick, randInt, uid } from './helpers';

export function generateUnit1Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 两位数进位加法（图书角情境）
    const a1 = randInt(2, 5) * 10 + randInt(5, 9);
    const b1 = randInt(1, 3) * 10 + randInt(10 - (a1 % 10) + 1, 9);
    const ans1 = a1 + b1;
    qs.push({
      id: uid('u1'),
      unitId: 'unit1-addsub',
      stage,
      tag: '进位加法 · 图书角',
      prompt: `班级图书角原来有 ${a1} 本绘本，老师又买来了 ${b1} 本，现在一共有多少本绘本？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans1, [ans1 - 10, ans1 + 10, ans1 - 1, ans1 + 1], 10, 100)
      },
      answer: String(ans1),
      visual: { type: 'vertical-calc', data: { a: a1, b: b1, op: '+' } },
      hints: [
        '先把个位上的两个数相加，看看有没有满 10 哦！',
        `个位 ${a1 % 10} + ${b1 % 10} = ${(a1 % 10) + (b1 % 10)}，满 10 了，要向十位进 1，个位留 ${ans1 % 10}。`,
        `十位 ${Math.floor(a1 / 10)} + ${Math.floor(b1 / 10)} 再加上进位的 1 = ${Math.floor(ans1 / 10)}，合起来是 ${ans1}。`
      ],
      explanation: `列竖式计算 ${a1} + ${b1}：个位 ${a1 % 10}+${b1 % 10}=${(a1 % 10) + (b1 % 10)}，满十向十位进 1；十位 ${Math.floor(a1 / 10)}+${Math.floor(b1 / 10)}+1=${Math.floor(ans1 / 10)}，所以一共是 ${ans1} 本。`,
      parentNote: '重点观察孩子是否漏加了进位的“1”（常见错选比正确答案小 10 的选项）。'
    });

    // Q2: 两位数退位减法（收玉米情境）
    const tensA = randInt(5, 8);
    const onesA = randInt(1, 5);
    const a2 = tensA * 10 + onesA;
    const tensB = randInt(1, tensA - 2);
    const onesB = randInt(onesA + 1, 9);
    const b2 = tensB * 10 + onesB;
    const ans2 = a2 - b2;
    qs.push({
      id: uid('u1'),
      unitId: 'unit1-addsub',
      stage,
      tag: '退位减法 · 收玉米',
      prompt: `笑笑收了 ${a2} 根玉米，淘气收了 ${b2} 根玉米，笑笑比淘气多收了多少根玉米？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans2, [ans2 + 10, ans2 - 10, Math.abs(onesB - onesA) + (tensA - tensB) * 10], 1, 99)
      },
      answer: String(ans2),
      visual: { type: 'vertical-calc', data: { a: a2, b: b2, op: '-' } },
      hints: [
        `求笑笑比淘气多收多少根，用减法：${a2} − ${b2}。看个位 ${onesA} 够减 ${onesB} 吗？`,
        `个位 ${onesA} 不够减 ${onesB}，从十位借 1 当 10，变成 ${onesA + 10} − ${onesB} = ${onesA + 10 - onesB}。`,
        `十位原本是 ${tensA}，被借走 1 还剩 ${tensA - 1}，${tensA - 1} − ${tensB} = ${tensA - 1 - tensB}，答案是 ${ans2}。`
      ],
      explanation: `${a2} − ${b2} = ${ans2}（根）。个位不够减要从十位退 1 当 10，十位别忘记减掉借走的 1！`,
      parentNote: '退位减法最容易出两种错：一是用大个位减小个位（倒减），二是十位忘了减借走的 1。'
    });

    // Q3: 连加（套圈游戏）
    const c1 = randInt(18, 29);
    const c2 = randInt(21, 32);
    const c3 = randInt(15, 28);
    const ans3 = c1 + c2 + c3;
    qs.push({
      id: uid('u1'),
      unitId: 'unit1-addsub',
      stage,
      tag: '连加运算 · 套圈游戏',
      prompt: `套圈比赛中，妙想三次分别套中了 ${c1} 分、${c2} 分和 ${c3} 分，她三次一共得了多少分？`,
      interaction: { kind: 'number-input', unit: '分', placeholder: '输入总分' },
      answer: String(ans3),
      hints: [
        `把三次的得分全加起来：${c1} + ${c2} + ${c3}。可以先算前两个数哦！`,
        `先算 ${c1} + ${c2} = ${c1 + c2}，再把得数加上 ${c3}。`,
        `${c1 + c2} + ${c3} = ${ans3} 分。`
      ],
      explanation: `分两步算：先算 ${c1} + ${c2} = ${c1 + c2}，再算 ${c1 + c2} + ${c3} = ${ans3}（分）。`,
      parentNote: '可以让孩子先观察三个数的个位，看看有没有哪两个能凑成 10 先算！'
    });

    // Q4: 加减混合（星星合唱队 / 公交车）
    const start4 = randInt(35, 58);
    const down4 = randInt(12, 24);
    const up4 = randInt(14, 26);
    const ans4 = start4 - down4 + up4;
    qs.push({
      id: uid('u1'),
      unitId: 'unit1-addsub',
      stage,
      tag: '加减混合 · 星星合唱队',
      prompt: `星星合唱队原来有 ${start4} 人，今年有 ${down4} 人毕业了，又新加入了 ${up4} 人。现在合唱队有多少人？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans4, [start4 + down4 - up4, start4 - down4, ans4 + 10, ans4 - 10], 10, 100)
      },
      answer: String(ans4),
      hints: [
        '毕业了人数会减少（用减法），新加入人数会增加（用加法）。',
        `先算毕业后还剩多少人：${start4} − ${down4} = ${start4 - down4} 人；也可以先比一比新加入和毕业的相差几人！`,
        `${start4 - down4} + ${up4} = ${ans4} 人。`
      ],
      explanation: `方法一：${start4} − ${down4} + ${up4} = ${ans4}（人）。方法二：${
        up4 >= down4
          ? `新加入的比毕业的多 ${up4 - down4} 人，${start4} + ${up4 - down4} = ${ans4}（人）！`
          : `毕业的比新加入的多 ${down4 - up4} 人，${start4} − ${down4 - up4} = ${ans4}（人）！`
      }`,
      parentNote: '鼓励孩子对比“先算毕业再算加入”和“先比人数净变化”两种思路，这是北师大版《星星合唱队》的核心亮点。'
    });

    // Q5: 连减（秋游坐船）
    const total5 = randInt(72, 95);
    const boat1 = randInt(24, 36);
    const boat2 = randInt(22, 34);
    const ans5 = total5 - boat1 - boat2;
    qs.push({
      id: uid('u1'),
      unitId: 'unit1-addsub',
      stage,
      tag: '连减应用 · 秋游乘车',
      prompt: `二年级一共有 ${total5} 名同学去秋游，第一辆车坐了 ${boat1} 人，第二辆车坐了 ${boat2} 人，还有多少名同学没上车？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans5, [ans5 + 10, ans5 - 10, boat1 + boat2, ans5 + 2], 1, 95)
      },
      answer: String(ans5),
      hints: [
        '可以一车一车地从总人数里减，也可以先把两辆车一共坐了多少人加起来！',
        `两辆车一共坐了 ${boat1} + ${boat2} = ${boat1 + boat2} 人。`,
        `总人数 ${total5} − ${boat1 + boat2} = ${ans5} 人。`
      ],
      explanation: `方法一：${total5} − ${boat1} − ${boat2} = ${ans5}（人）。方法二：先算坐上车的 ${boat1} + ${boat2} = ${boat1 + boat2}（人），再算 ${total5} − ${boat1 + boat2} = ${ans5}（人）。`,
      parentNote: '体会“连续减去两个数”等于“减去这两个数的和”，为四年级减法性质埋下直觉种子。'
    });
  } else {
    // Challenge stage: 高阶变式 + 易错逆向 + 互动竖式侦探
    // Q1: 逆向“比多比少”陷阱题
    const x1 = randInt(28, 46);
    const diff1 = randInt(13, 19);
    const ans1 = x1 - diff1;
    qs.push({
      id: uid('u1c'),
      unitId: 'unit1-addsub',
      stage,
      tag: '思维辨析 · 反着问的比多少',
      prompt: `果园里苹果树有 ${x1} 棵，苹果树比梨树多 ${diff1} 棵。梨树有多少棵？（小心别看到“多”就乱加哦！）`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans1, [x1 + diff1, ans1 + 10, ans1 - 10], 5, 95)
      },
      answer: String(ans1),
      hints: [
        '停下来想一想：苹果树和梨树，到底是谁多、谁少？',
        '“苹果树比梨树多”，说明苹果树多、梨树少！求少的那个数，要用减法。',
        `梨树有 ${x1} − ${diff1} = ${ans1} 棵。`
      ],
      explanation: '看到“多”不能直接加！因为苹果树比梨树多，所以梨树比较少，要用减法：' + `${x1} − ${diff1} = ${ans1}（棵）。`,
      parentNote: '这是二年级最经典的应用题“坑”！让孩子养成先判断“谁是大数谁是小数”的习惯。'
    });

    // Q2: 互动竖式填方框（进位加法谜）
    const tA = randInt(2, 5);
    const oA = randInt(6, 9);
    const tB = randInt(1, 3);
    const oB = randInt(11 - oA, 9);
    const sum = (tA * 10 + oA) + (tB * 10 + oB);
    const resT = Math.floor(sum / 10);
    const resO = sum % 10;
    qs.push({
      id: uid('u1c'),
      unitId: 'unit1-addsub',
      stage,
      tag: '互动竖式侦探 · 进位推理',
      prompt: `小狐狸不小心把竖式里的两个数字涂黑了！请你点开方框，把正确的数字填回去吧：`,
      interaction: {
        kind: 'vertical-fill',
        op: '+',
        top: [tA, null],
        bottom: [null, oB],
        result: [resT, resO],
        answers: { 'top-1': oA, 'bottom-0': tB }
      },
      answer: `${oA},${tB}`,
      hints: [
        `先看个位：□ + ${oB} 的个位是 ${resO}，而且 ${resO} 比 ${oB} 小，说明满十进一了！`,
        `几加 ${oB} 等于 1${resO}？是 ${oA}！别忘了它给十位送去了一个进位 1。`,
        `再看十位：${tA} + □ + 1（进位）= ${resT}，所以十位方框填 ${tB}。`
      ],
      explanation: `个位 ${oA} + ${oB} = ${oA + oB}（写 ${resO} 进 1）；十位 ${tA} + ${tB} + 1 = ${resT}，算式是 ${tA}${oA} + ${tB}${oB} = ${sum}。`,
      parentNote: '引导孩子先从只有一个未知数的个位入手，特别留意进位的“1”有没有算进十位。'
    });

    // Q3: 猜数游戏（课本数学好玩）
    const secret = pick([37, 46, 58, 64, 73]);
    const tenDigit = Math.floor(secret / 10);
    const oneDigit = secret % 10;
    const sumDigits = tenDigit + oneDigit;
    qs.push({
      id: uid('u1c'),
      unitId: 'unit1-addsub',
      stage,
      tag: '数学好玩 · 猜数侦探',
      prompt: `狐小算心里藏着一个两位数：它比 ${tenDigit * 10} 大，比 ${(tenDigit + 1) * 10} 小，而且十位数字和个位数字加起来正好是 ${sumDigits}。这个数是多少？`,
      interaction: { kind: 'number-input', placeholder: '输入两位数' },
      answer: String(secret),
      hints: [
        `比 ${tenDigit * 10} 大、比 ${(tenDigit + 1) * 10} 小，说明它的十位数字一定是几？`,
        `十位数字一定是 ${tenDigit}！它和个位加起来是 ${sumDigits}。`,
        `用 ${sumDigits} − ${tenDigit} = ${oneDigit}，所以这个数是 ${secret}。`
      ],
      explanation: `在 ${tenDigit * 10} 到 ${(tenDigit + 1) * 10} 之间，十位必为 ${tenDigit}；因为十位+个位=${sumDigits}，个位就是 ${sumDigits}−${tenDigit}=${oneDigit}，答案是 ${secret}。`,
      parentNote: '结合北师大第一单元《数学好玩：猜数游戏》，培养孩子的区间排除和数位推理能力。'
    });

    // Q4: 套圈凑分策略题
    qs.push({
      id: uid('u1c'),
      unitId: 'unit1-addsub',
      stage,
      tag: '策略思考 · 套圈最高分',
      prompt: `套圈游戏有四个玩偶：小熊 34 分、小兔 28 分、恐龙 39 分、小猫 25 分。笑笑套中了不同的两个玩偶，总分正好是 67 分，她套中了哪两个？`,
      interaction: {
        kind: 'choice',
        options: ['小兔(28) 和 恐龙(39)', '小熊(34) 和 小兔(28)', '小熊(34) 和 恐龙(39)', '恐龙(39) 和 小猫(25)']
      },
      answer: '小兔(28) 和 恐龙(39)',
      hints: [
        '不用每组都硬算！偷偷看个位数字：哪两个数的个位加起来末位是 7？',
        '8 + 9 = 17（个位是 7）！试试算一算 28 + 39 等于多少？',
        '28 + 39 = 67，正好匹配！所以是小兔和恐龙。'
      ],
      explanation: '巧看个位：28 的 8 加 39 的 9 等于 17，个位正好是 7；验证 28 + 39 = 67，最快锁定答案！',
      parentNote: '教孩子用“看尾数排除法”做选择和推理，比死算四次更像数学高手。'
    });
  }

  return qs;
}

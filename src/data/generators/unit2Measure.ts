import type { MathQuestion, StageKind } from '../../types';
import { makeNumericOptions, pick, randInt, shuffle, uid } from './helpers';

export function generateUnit2Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 互动直尺测量（从 0 开始）
    const obj1 = pick([
      { name: '彩色铅笔', emoji: '✏️' },
      { name: '橡皮擦', emoji: '🧽' },
      { name: '毛毛虫', emoji: '🐛' }
    ]);
    const len1 = randInt(4, 9);
    qs.push({
      id: uid('u2'),
      unitId: 'unit2-measure',
      stage,
      tag: '动手测量 · 零刻度直尺',
      prompt: `请拖动下面的魔法尺子，把 0 刻度对齐${obj1.name}的左端，量一量它有多长？`,
      interaction: {
        kind: 'ruler-measure',
        objectName: obj1.name,
        objectEmoji: obj1.emoji,
        startCm: 0,
        lengthCm: len1,
        brokenRuler: false
      },
      answer: String(len1),
      hints: [
        `拖着尺子让“0”那条线稳稳对准${obj1.name}的最左边！`,
        `对齐 0 之后，看看${obj1.name}的最右边指着尺子上的数字几。`,
        `最右边正好指在 ${len1} 厘米刻度上，所以长度是 ${len1} 厘米！`
      ],
      explanation: `测量物体时，把物体左端对齐尺子的 0 刻度，右端对着刻度 ${len1}，说明它长 ${len1} 厘米。`,
      parentNote: '提醒孩子对齐的是“0刻度线”，而不是尺子的塑料边缘！'
    });

    // Q2: 选择合适长度单位（厘米 vs 米）
    const unitCases = [
      { item: '教室的门高约 2（  ）', ans: '米', why: '门比小朋友还高很多，大约 2 米，如果写 2 厘米比橡皮还小！' },
      { item: '一根新铅笔长约 18（  ）', ans: '厘米', why: '铅笔可以拿在手里，18 米有 6 层楼那么高，所以一定是 18 厘米！' },
      { item: '一张课桌高约 70（  ）', ans: '厘米', why: '课桌不到 1 米高，大约 70 厘米。' },
      { item: '校园里的大树高约 8（  ）', ans: '米', why: '大树高高的，要用“米”作单位，约 8 米。' }
    ];
    const uCase = pick(unitCases);
    qs.push({
      id: uid('u2'),
      unitId: 'unit2-measure',
      stage,
      tag: '长度感知 · 选对单位',
      prompt: `在括号里选出最合适的长度单位：${uCase.item}`,
      interaction: { kind: 'choice', options: ['厘米', '米'] },
      answer: uCase.ans,
      hints: [
        '伸出你的小食指：指甲宽大约 1 厘米；张开双臂：大约 1 米。',
        '把两个单位分别代入想一想，哪个听起来合情合理、不会变成巨人国或小人国？',
        uCase.why
      ],
      explanation: uCase.why,
      parentNote: '帮孩子用自己的身体尺（食指1厘米、手臂张开1米）去比划，比死背“大物体用米”有效十倍！'
    });

    // Q3: 米与厘米换算
    const meters = randInt(1, 3);
    const extraCm = pick([20, 35, 40, 50, 65]);
    const totalCm = meters * 100 + extraCm;
    qs.push({
      id: uid('u2'),
      unitId: 'unit2-measure',
      stage,
      tag: '单位换算 · 米与厘米',
      prompt: `奇思的身高是 ${meters} 米 ${extraCm} 厘米，合起来一共是多少厘米？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(totalCm, [meters * 10 + extraCm, totalCm + 100, extraCm + meters], 20, 450)
      },
      answer: String(totalCm),
      hints: [
        '还记得 1 米等于多少厘米吗？1 米 = 100 厘米哦！',
        `${meters} 米就是 ${meters * 100} 厘米，再把剩下的 ${extraCm} 厘米加上去。`,
        `${meters * 100} + ${extraCm} = ${totalCm} 厘米。`
      ],
      explanation: `因为 1 米 = 100 厘米，所以 ${meters} 米 = ${meters * 100} 厘米，再加上 ${extraCm} 厘米就是 ${totalCm} 厘米。`,
      parentNote: '注意检查孩子是否误以为 1米=10厘米（把 1米35厘米写成 45厘米）。'
    });

    // Q4: 互动断尺测量！
    const start4 = randInt(2, 5);
    const len4 = randInt(4, 7);
    const end4 = start4 + len4;
    qs.push({
      id: uid('u2'),
      unitId: 'unit2-measure',
      stage,
      tag: '核心考点 · 魔法断尺测量',
      prompt: `呀！这把尺子最前面的 0 刻度摔断了，只能从 ${start4} 厘米开始！请你用这把断尺量出小恐龙化石有多长？`,
      interaction: {
        kind: 'ruler-measure',
        objectName: '小恐龙化石',
        objectEmoji: '🦴',
        startCm: start4,
        lengthCm: len4,
        brokenRuler: true
      },
      answer: String(len4),
      hints: [
        `把断尺上的 ${start4} 厘米刻度对齐化石左端，看看右端对齐了几厘米？`,
        `左端在 ${start4}，右端在 ${end4}，数一数中间跨过了几个 1 厘米大格！`,
        `大刻度减小刻度：${end4} − ${start4} = ${len4} 厘米！`
      ],
      explanation: `断尺测量秘诀：终点刻度 − 起点刻度 = 实际长度，${end4} − ${start4} = ${len4}（厘米）。`,
      parentNote: '二年级期中期末必考神题！让孩子用手指一格一格数过去，就会恍然大悟为什么要减起点。'
    });

    // Q5: 长度大小比较
    const cmVal = pick([95, 110, 125, 88]);
    const isGreater = cmVal > 100;
    qs.push({
      id: uid('u2'),
      unitId: 'unit2-measure',
      stage,
      tag: '火眼金睛 · 长度比大小',
      prompt: `比较这两根彩带谁更长：红彩带长 1 米，蓝彩带长 ${cmVal} 厘米。`,
      interaction: {
        kind: 'choice',
        options: shuffle(['红彩带长（1米）', `蓝彩带长（${cmVal}厘米）`, '两根一样长'])
      },
      answer: isGreater ? `蓝彩带长（${cmVal}厘米）` : '红彩带长（1米）',
      hints: [
        '一个单位是“米”，一个单位是“厘米”，单位不一样不能直接比数字大小哦！',
        '先把 1 米变成 100 厘米，现在就是 100 厘米和 ' + cmVal + ' 厘米比大小啦！',
        isGreater ? `${cmVal} > 100，所以蓝彩带更长！` : `100 > ${cmVal}，所以红彩带更长！`
      ],
      explanation: `统一单位：1 米 = 100 厘米。对比 100 厘米与 ${cmVal} 厘米，${isGreater ? `蓝彩带（${cmVal}厘米）更长` : '红彩带（1米）更长'}。`,
      parentNote: '帮孩子养成“比大小先看单位是否统一”的黄金习惯。'
    });
  } else {
    // Challenge stage
    // Q1: 断尺变式逆向（已知长度和起点求终点）
    const s1 = randInt(3, 6);
    const l1 = randInt(5, 8);
    const e1 = s1 + l1;
    qs.push({
      id: uid('u2c'),
      unitId: 'unit2-measure',
      stage,
      tag: '思维挑战 · 断尺逆推',
      prompt: `小狐狸用一把断尺画了一条长 ${l1} 厘米的线段，它从刻度 ${s1} 厘米画起，应该画到刻度几厘米停下来？`,
      interaction: { kind: 'number-input', unit: '厘米', placeholder: '输入刻度' },
      answer: String(e1),
      visual: { type: 'ruler-static', data: { start: s1, end: e1, hideEnd: true, length: l1 } },
      hints: [
        `从 ${s1} 厘米出发，往右走 ${l1} 个 1 厘米的大格，会走到哪儿？`,
        `起点 + 长度 = 终点刻度，试试算 ${s1} + ${l1}！`,
        `${s1} + ${l1} = ${e1} 厘米。`
      ],
      explanation: `从刻度 ${s1} 开始画 ${l1} 厘米，终点刻度 = ${s1} + ${l1} = ${e1}（厘米）。`,
      parentNote: '既会正算“终点−起点=长”，也会逆算“起点+长=终点”，测量思维就完全打通了！'
    });

    // Q2: 绳子剪去还剩（带单位换算）
    const cut = pick([25, 30, 35, 42]);
    const left = 100 - cut;
    qs.push({
      id: uid('u2c'),
      unitId: 'unit2-measure',
      stage,
      tag: '单位换算应用 · 1米彩带',
      prompt: `一根长 1 米的彩带，包礼物用去了 ${cut} 厘米，还剩下多少厘米？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(left, [100 - cut + 10, 100 - cut - 10, cut], 10, 99)
      },
      answer: String(left),
      hints: [
        '1 米不能直接减 ' + cut + ' 厘米，先给 1 米换件“厘米”衣服！',
        '1 米 = 100 厘米，现在算 100 − ' + cut + '。',
        `100 − ${cut} = ${left} 厘米。`
      ],
      explanation: `先换算：1 米 = 100 厘米，再计算 100 − ${cut} = ${left}（厘米）。`,
      parentNote: '检验孩子是否能主动完成“先换算再计算”两步走。'
    });

    // Q3: 两把尺子/木条拼接重叠启蒙
    const bar1 = 8;
    const bar2 = 8;
    const overlap = pick([2, 3]);
    const totalLen = bar1 + bar2 - overlap;
    qs.push({
      id: uid('u2c'),
      unitId: 'unit2-measure',
      stage,
      tag: '思维提优 · 木条重叠拼接',
      prompt: `把两根各长 ${bar1} 厘米的小木条钉在一起，中间重叠了 ${overlap} 厘米。钉好后的长木条一共有多少厘米？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(totalLen, [bar1 + bar2, bar1 + bar2 + overlap, bar1 + bar2 - overlap * 2], 8, 25)
      },
      answer: String(totalLen),
      visual: { type: 'overlap-bars', data: { a: bar1, b: bar2, overlap } },
      hints: [
        `两根木条本来合起来是 ${bar1} + ${bar2} = ${bar1 + bar2} 厘米，可是钉在一起后变短了！`,
        `看上面的示意图，中间有 ${overlap} 厘米重叠在了一起，被多算了 1 次。`,
        `减去多算的 1 次重叠：${bar1 + bar2} − ${overlap} = ${totalLen} 厘米！`
      ],
      explanation: `两根总长 ${bar1} + ${bar2} = ${bar1 + bar2}（厘米），减去重叠的 ${overlap} 厘米，实际长 ${totalLen} 厘米。`,
      parentNote: '用两支笔现场搭在一起演示，孩子一秒就能明白为什么要减去 1 个重叠部分！'
    });

    // Q4: 估测与非标准单位理解（教室有多长）
    qs.push({
      id: uid('u2c'),
      unitId: 'unit2-measure',
      stage,
      tag: '课本深究 · 为什么结果不同？',
      prompt: `量同一张课桌的长度，爸爸用手量了 5 拃（zhǎ），二年级的乐乐量了 8 拃。为什么两人量的数字不一样呢？`,
      interaction: {
        kind: 'choice',
        options: shuffle([
          '因为爸爸的一拃比乐乐的一拃长，测量工具长度不统一',
          '因为乐乐数错了，课桌其实变长了',
          '因为爸爸的手比课桌长',
          '因为 5 拃和 8 拃表示课桌一会儿长一会儿短'
        ])
      },
      answer: '因为爸爸的一拃比乐乐的一拃长，测量工具长度不统一',
      hints: [
        '桌子有没有偷偷变大或变小？没有！',
        '比比爸爸张开的手和乐乐张开的手，谁的一拃跨得更远？',
        '同样的长度，尺子越短就需要量越多次，所以大家才要统一用“厘米”和“米”！'
      ],
      explanation: '同一物体长度不变，测量单位越短，量出的次数就越多。这就是北师大版《教室有多长》告诉我们要“统一度量单位”的道理！',
      parentNote: '这是北师大版极其看重的数学本质理解题：为什么人类需要统一的厘米和米。'
    });
  }

  return qs;
}

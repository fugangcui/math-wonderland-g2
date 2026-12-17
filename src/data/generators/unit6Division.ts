import type { MathQuestion, StageKind } from '../../types';
import { getTimesKoujue, makeNumericOptions, pick, randInt, shuffle, uid } from './helpers';

export function generateUnit6Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 互动平均分糖果机
    const groups1 = pick([3, 4]);
    const each1 = randInt(2, 4);
    const total1 = groups1 * each1;
    qs.push({
      id: uid('u6'),
      unitId: 'unit6-division',
      stage,
      tag: '动手平均分 · 分物游戏',
      prompt: `小熊甜品屋有 ${total1} 颗草莓，请你动手把它们【平均分】给 ${groups1} 只小盘子，让每个盘子里的草莓一样多！分完后每盘有几颗？`,
      interaction: {
        kind: 'fair-share',
        total: total1,
        groups: groups1,
        itemEmoji: '🍓',
        itemName: '草莓'
      },
      answer: String(each1),
      hints: [
        '“平均分”的意思是：每个盘子分到的草莓数量必须一模一样多，而且不能有剩下的！',
        `可以一轮一轮发：先给 ${groups1} 个盘子各放 1 颗，再各放 1 颗，直到全部分完！`,
        `${total1} ÷ ${groups1} = ${each1}，每个盘子正好分到 ${each1} 颗草莓！`
      ],
      explanation: `把 ${total1} 颗草莓平均分成 ${groups1} 份，每份 ${each1} 颗，用除法表示：${total1} ÷ ${groups1} = ${each1}。`,
      parentNote: '让孩子亲手体验“一次分 1 个”和“直接用乘法口诀想每个盘放几个”的联系！'
    });

    // Q2: 包含除（每几个装一袋）
    const perBag = randInt(3, 5);
    const bags = randInt(3, 6);
    const total2 = perBag * bags;
    qs.push({
      id: uid('u6'),
      unitId: 'unit6-division',
      stage,
      tag: '包含除 · 分糖果装袋',
      prompt: `有 ${total2} 颗水果糖，每 ${perBag} 颗装进一个小礼袋，一共可以装满多少个小礼袋？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(bags, [bags + 1, bags - 1, perBag, total2 - perBag], 1, 20)
      },
      answer: String(bags),
      hints: [
        `这是问：${total2} 里面一共有几个 ${perBag}？用除法 ${total2} ÷ ${perBag}！`,
        `用乘法口诀帮帮忙：几乘 ${perBag} 等于 ${total2}？（${getTimesKoujue(perBag, bags)}）`,
        `${total2} ÷ ${perBag} = ${bags} 个小礼袋！`
      ],
      explanation: `${total2} ÷ ${perBag} = ${bags}（个），口诀：${getTimesKoujue(perBag, bags)}。`,
      parentNote: '注意和第 1 题对比：第 1 题是“平均分成几份”，这题是“每几个分一份”，两者都用除法！'
    });

    // Q3: 除法算式各部分名称（分香蕉）
    const div = randInt(3, 5);
    const quot = randInt(4, 6);
    const dividend = div * quot;
    qs.push({
      id: uid('u6'),
      unitId: 'unit6-division',
      stage,
      tag: '算式名称 · 分香蕉',
      prompt: `在除法算式「 ${dividend} ÷ ${div} = ${quot} 」中，${dividend} 叫做（  ），${quot} 叫做（  ）。`,
      interaction: {
        kind: 'choice',
        options: shuffle(['被除数、商', '除数、商', '被除数、积', '乘数、商'])
      },
      answer: '被除数、商',
      hints: [
        '被平均分的总数排在除号最前面，它“被”别人拿来分，所以叫什么数？',
        '除号前面是“被除数”，除号后面是“除数”，等号后面是“商”！',
        `所以 ${dividend} 是被除数，${quot} 是商。`
      ],
      explanation: `除法算式读作“${dividend} 除以 ${div} 等于 ${quot}”：被除数 ÷ 除数 = 商。`,
      parentNote: '小记忆法：“被分的总数排老大（被除数），分完结果叫做商（像商店分货一样公平）”。'
    });

    // Q4: 认识“倍”——求一个数是另一个数的几倍（快乐的动物）
    const ducks = pick([2, 3, 4]);
    const mult = randInt(3, 5);
    const monkeys = ducks * mult;
    qs.push({
      id: uid('u6'),
      unitId: 'unit6-division',
      stage,
      tag: '快乐的动物 · 求几倍',
      prompt: `小河边有 ${ducks} 只小鸭和 ${monkeys} 只小猴。小猴的只数是小鸭的几倍？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(mult, [monkeys - ducks, monkeys + ducks, mult + 1], 1, 20)
      },
      answer: String(mult),
      visual: { type: 'multiples-animals', data: { small: ducks, big: monkeys, smallEmoji: '🦆', bigEmoji: '🐵' } },
      hints: [
        `把 ${ducks} 只小鸭圈成 1 份，看看 ${monkeys} 只小猴可以圈出这样的几份！`,
        `求 ${monkeys} 里面有几个 ${ducks}，用除法：${monkeys} ÷ ${ducks}！`,
        `${monkeys} ÷ ${ducks} = ${mult}，所以小猴的只数是小鸭的 ${mult} 倍（注意“倍”不是单位哦）。`
      ],
      explanation: `把 ${ducks} 只小鸭看成 1 份，${monkeys} ÷ ${ducks} = ${mult}，小猴是小鸭的 ${mult} 倍。`,
      parentNote: '北师大版《快乐的动物》用圈画法建立“倍”的直觉：求几倍就是看大数里有几个小数，用除法！'
    });

    // Q5: 求一个数的几倍是多少（花园）
    const base5 = randInt(3, 5);
    const times5 = randInt(3, 5);
    const ans5 = base5 * times5;
    qs.push({
      id: uid('u6'),
      unitId: 'unit6-division',
      stage,
      tag: '花园 · 求一个数的几倍',
      prompt: `花园里有 ${base5} 只蝴蝶，小蜜蜂的只数是蝴蝶的 ${times5} 倍。花园里有多少只小蜜蜂？`,
      interaction: { kind: 'number-input', unit: '只', placeholder: '输入蜜蜂只数' },
      answer: String(ans5),
      hints: [
        `蝴蝶有 ${base5} 只，小蜜蜂是它的 ${times5} 倍，意思就是小蜜蜂有 ${times5} 个 ${base5} 只！`,
        `求几个几是多少，用乘法：${base5} × ${times5}。`,
        `${base5} × ${times5} = ${ans5} 只小蜜蜂！`
      ],
      explanation: `求 ${base5} 的 ${times5} 倍是多少，就是求 ${times5} 个 ${base5}：${base5} × ${times5} = ${ans5}（只）。`,
      parentNote: '让孩子对比第 4 题和第 5 题：“求几倍用除法，求一个数的几倍用乘法”，绝不要靠猜！'
    });
  } else {
    // Challenge stage
    // Q1: 乘除互逆与“几倍”辨析
    const a1 = pick([3, 4]);
    const b1 = pick([4, 5]);
    const big1 = a1 * b1;
    qs.push({
      id: uid('u6c'),
      unitId: 'unit6-division',
      stage,
      tag: '易错辨析 · “倍”的两兄弟',
      prompt: `笑笑有 ${big1} 颗星星贴纸，笑笑的贴纸数量是淘气的 ${a1} 倍。淘气有几颗星星贴纸？（小心看清谁多谁少！）`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(b1, [big1 - a1, b1 + 2, b1 - 1, a1], 1, 30)
      },
      answer: String(b1),
      hints: [
        '先判断：笑笑和淘气谁的贴纸多？“笑笑是淘气的几倍”，说明笑笑多、淘气少！',
        `把淘气看成 1 份，笑笑就有这样的 ${a1} 份，合起来是 ${big1} 颗。`,
        `求 1 份是多少用除法：${big1} ÷ ${a1} = ${b1} 颗！`
      ],
      explanation: `笑笑是淘气的 ${a1} 倍，说明笑笑（${big1}颗）占 ${a1} 份，淘气占 1 份：${big1} ÷ ${a1} = ${b1}（颗）。`,
      parentNote: '二年级孩子最容易见到“倍”就乘！画两条线段（1份 vs 几份）就能彻底治好这个毛病。'
    });

    // Q2: 平均分剩一点怎么办（凑整平均分思维）
    const kids2 = 4;
    const targetEach = randInt(4, 6);
    const have = kids2 * targetEach - 2;
    qs.push({
      id: uid('u6c'),
      unitId: 'unit6-division',
      stage,
      tag: '思维提优 · 至少再添几个能平均分',
      prompt: `盘子里有 ${have} 块饼干，要平均分给 ${kids2} 个小朋友且没有剩余，【至少】还要再添上几块饼干？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(2, [1, 3, 4], 1, 8)
      },
      answer: '2',
      hints: [
        `想 ${kids2} 的乘法口诀：哪一句的得数比 ${have} 大一点点，而且最接近 ${have}？`,
        `${kids2} × ${targetEach - 1} = ${kids2 * (targetEach - 1)}（不够放完 ${have} 块），下一个是 ${kids2} × ${targetEach} = ${kids2 * targetEach}！`,
        `${kids2 * targetEach} − ${have} = 2，所以至少还要再添 2 块饼干！`
      ],
      explanation: `比 ${have} 大且最接近的 ${kids2} 的倍数是 ${kids2} × ${targetEach} = ${kids2 * targetEach}，${kids2 * targetEach} − ${have} = 2（块）。`,
      parentNote: '非常经典的思维提优题！还可以反过来问：“如果改为至少拿走几块才能平均分呢？”'
    });

    // Q3: 和倍启蒙（小熊与小兔）
    const rabbit = randInt(3, 5);
    const total3 = rabbit * 4; // bear = 3 * rabbit, total = 4 * rabbit
    qs.push({
      id: uid('u6c'),
      unitId: 'unit6-division',
      stage,
      tag: '奥数萌芽 · 几倍与一共',
      prompt: `小熊和小兔一共采了 ${total3} 个蘑菇，小熊采的个数是小兔的 3 倍。小兔采了几个蘑菇？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(rabbit, [Math.floor(total3 / 3), rabbit * 3, rabbit + 1], 1, 25)
      },
      answer: String(rabbit),
      hints: [
        '不要直接拿总数除以 3 哦！画图看看：把小兔看成 1 份，小熊是 3 份，它们【合起来】一共是几份？',
        '小兔 1 份 + 小熊 3 份 = 一共 4 份！',
        `${total3} 个蘑菇正好分成 4 份，1 份就是 ${total3} ÷ 4 = ${rabbit} 个！`
      ],
      explanation: `小兔占 1 份，小熊占 3 份，两人一共占 1 + 3 = 4 份。每份是 ${total3} ÷ 4 = ${rabbit}（个），即小兔采了 ${rabbit} 个。`,
      parentNote: '这就是著名的“和倍问题”启蒙！通过“1份+3份=4份”的图解，二年级娃也能轻松秒懂！'
    });
  }

  return qs;
}

import type { MathQuestion, OlympiadTopicId, StageKind } from '../../types';
import { makeNumericOptions, pick, randInt, shuffle, uid } from './helpers';

export function generateOlympiadQuestions(topic: OlympiadTopicId, stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  switch (topic) {
    case 'balance': {
      // 1. 等量代换 · 连环换算
      const a = randInt(2, 4);
      const b = randInt(2, 4);
      const ans1 = a * b;
      qs.push({
        id: uid('oly-bal'),
        unitId: 'olympiad',
        olympiadTopic: 'balance',
        stage,
        tag: '天平代换 · 动物大变身',
        prompt: `魔法天平平衡啦！1 只小熊的重量 = ${a} 只小兔的重量，1 只小兔的重量 = ${b} 只小鸭的重量。请问：1 只小熊的重量 = （  ）只小鸭的重量？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(ans1, [a + b, ans1 + b, ans1 - b], 2, 24)
        },
        answer: String(ans1),
        visual: { type: 'balance', data: { left: '🐻', rightCount: a, rightEmoji: '🐰', subCount: b, subEmoji: '🦆' } },
        hints: [
          `小心别把 ${a} 和 ${b} 直接相加哦！想一想每 1 只小兔都能变身成几只小鸭？`,
          `每 1 只小兔变身成 ${b} 只小鸭，那么 ${a} 只小兔就能变身成 ${a} 个 ${b} 只小鸭！`,
          `用乘法：${a} × ${b} = ${ans1} 只小鸭！`
        ],
        explanation: `1只小熊 = ${a}只小兔，每只小兔 = ${b}只小鸭，所以 1只小熊 = ${a} × ${b} = ${ans1}只小鸭。`,
        parentNote: '让孩子用手遮住 1 只小兔，在旁边写上“b只小鸭”，一眼就能明白为什么是乘法而不是加法！'
      });

      // 2. 图形代数替换（○ = △ + △）
      const tri = randInt(3, 6);
      const total2 = tri * 4; // △ + △ + ○ = 4 * △
      qs.push({
        id: uid('oly-bal'),
        unitId: 'olympiad',
        olympiadTopic: 'balance',
        stage,
        tag: '图形代数 · 变身消元',
        prompt: `已知：○ = △ + △，而且 △ + △ + ○ = ${total2}。请问：△ 代表数字几？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(tri, [tri * 2, Math.floor(total2 / 3), tri + 1], 1, 20)
        },
        answer: String(tri),
        hints: [
          '因为 1 个 ○ 和 2 个 △ 一样重，我们可以把算式里的 ○ 替换成 △ + △！',
          `替换之后变成：△ + △ + △ + △ = ${total2}，一共是 4 个相同的 △！`,
          `把 ${total2} 平均分成 4 份：${total2} ÷ 4 = ${tri}，所以 △ = ${tri}（○ = ${tri * 2}）！`
        ],
        explanation: `把 ○ 换成 △+△，得到 4 个 △ 相加等于 ${total2}，因此 △ = ${total2} ÷ 4 = ${tri}。`,
        parentNote: '孩子做完可以顺便追问：“那 ○ 等于多少呀？代入原式检验对不对？”'
      });

      // 3. 逆向升级（2只大动物换小动物）
      const k3 = stage === 'challenge' ? 2 : 1;
      const m3 = pick([3, 4]);
      const n3 = pick([2, 3]);
      const ans3 = k3 * m3 * n3;
      qs.push({
        id: uid('oly-bal'),
        unitId: 'olympiad',
        olympiadTopic: 'balance',
        stage,
        tag: '天平进阶 · 曹冲称水果',
        prompt: `在水果天平上，1 个大西瓜 = ${m3} 个菠萝，1 个菠萝 = ${n3} 个苹果。那么 ${k3} 个大西瓜和几个苹果一样重？`,
        interaction: { kind: 'number-input', unit: '个', placeholder: '输入苹果个数' },
        answer: String(ans3),
        hints: [
          `先算 1 个大西瓜等于几个苹果：${m3} 个菠萝 × 每个 ${n3} 个苹果 = ${m3 * n3} 个苹果。`,
          k3 > 1 ? `题目问的是 ${k3} 个大西瓜哦，再乘 ${k3}！` : `所以 1 个大西瓜就等于 ${ans3} 个苹果！`,
          `答案是 ${ans3} 个苹果！`
        ],
        explanation: `1个西瓜 = ${m3} × ${n3} = ${m3 * n3} 个苹果；${k3} 个西瓜 = ${k3} × ${m3 * n3} = ${ans3} 个苹果。`,
        parentNote: '两步连乘代换，重点检查孩子有没有漏看“2个大西瓜”这个数量！'
      });
      break;
    }

    case 'interval': {
      // 1. 锯木头（次数 vs 段数）
      const pieces = randInt(4, 6);
      const cuts = pieces - 1;
      const minsPerCut = pick([2, 3, 4]);
      const ans1 = cuts * minsPerCut;
      qs.push({
        id: uid('oly-int'),
        unitId: 'olympiad',
        olympiadTopic: 'interval',
        stage,
        tag: '间隔思维 · 锯木头时间',
        prompt: `木匠叔叔要把一根木头锯成 ${pieces} 段，每锯 1 次需要 ${minsPerCut} 分钟。一共需要多少分钟？（小心：锯成 ${pieces} 段要锯几次？）`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(ans1, [pieces * minsPerCut, (pieces + 1) * minsPerCut, ans1 + 1], 2, 40)
        },
        answer: String(ans1),
        visual: { type: 'interval-saw', data: { pieces } },
        hints: [
          '千万别用段数直接乘时间！画一根木头切一切：切 1 刀变 2 段，切 2 刀变 3 段……',
          `锯成 ${pieces} 段，只需要锯 ${pieces} − 1 = ${cuts} 次！`,
          `每次 ${minsPerCut} 分钟，一共需要 ${cuts} × ${minsPerCut} = ${ans1} 分钟！`
        ],
        explanation: `锯成 ${pieces} 段只需锯 ${pieces} − 1 = ${cuts} 次，总时间 = ${cuts} × ${minsPerCut} = ${ans1}（分钟）。`,
        parentNote: '二年级最经典易错题！带孩子去本馆的“锯木植树实验室”亲手咔嚓锯一次，永远不忘！'
      });

      // 2. 爬楼梯（楼层 vs 间隔层数）
      const targetFloor = randInt(4, 6);
      const flights = targetFloor - 1;
      const secsPerFlight = pick([5, 6, 8]);
      const ans2 = flights * secsPerFlight;
      qs.push({
        id: uid('oly-int'),
        unitId: 'olympiad',
        olympiadTopic: 'interval',
        stage,
        tag: '间隔思维 · 爬楼梯',
        prompt: `乐乐家住在 ${targetFloor} 楼，他从 1 楼走到 2 楼需要 ${secsPerFlight} 秒。照这个速度，他从 1 楼走到 ${targetFloor} 楼一共需要多少秒？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(ans2, [targetFloor * secsPerFlight, (flights - 1) * secsPerFlight, ans2 + 2], 5, 60)
        },
        answer: String(ans2),
        hints: [
          '站在 1 楼时已经爬过楼梯了吗？没有！从 1 楼到 2 楼才算爬了 1 层楼梯！',
          `数一数：1→2、2→3……从 1 楼到 ${targetFloor} 楼一共爬了 ${targetFloor} − 1 = ${flights} 层楼梯。`,
          `${flights} × ${secsPerFlight} = ${ans2} 秒！`
        ],
        explanation: `从 1 楼到 ${targetFloor} 楼要走 ${targetFloor} − 1 = ${flights} 段楼梯，共需 ${flights} × ${secsPerFlight} = ${ans2}（秒）。`,
        parentNote: '如果孩子还是答错，下次回家进楼道时问他：“我们在 1 楼，走到 3 楼爬了几段楼梯呀？”'
      });

      // 3. 路边种小树（两端都种）
      const trees = randInt(5, 8);
      const gaps = trees - 1;
      const gapMeters = pick([3, 4, 5]);
      const ans3 = gaps * gapMeters;
      qs.push({
        id: uid('oly-int'),
        unitId: 'olympiad',
        olympiadTopic: 'interval',
        stage,
        tag: '间隔思维 · 路边种小树',
        prompt: `小路一旁种了一排共 ${trees} 棵小树，每相邻两棵树之间相隔 ${gapMeters} 米。从第 1 棵树到第 ${trees} 棵树一共相距多少米？`,
        interaction: { kind: 'number-input', unit: '米', placeholder: '输入距离' },
        answer: String(ans3),
        visual: { type: 'interval-trees', data: { trees, gapMeters } },
        hints: [
          '伸出你的 5 根手指当 5 棵树，数数中间有几个空隙？（5 根手指只有 4 个空隙！）',
          `${trees} 棵树之间有 ${trees} − 1 = ${gaps} 个间隔！`,
          `每个间隔 ${gapMeters} 米，总长 = ${gaps} × ${gapMeters} = ${ans3} 米！`
        ],
        explanation: `${trees} 棵树之间有 ${trees} − 1 = ${gaps} 个间隔，总距离 = ${gaps} × ${gapMeters} = ${ans3}（米）。`,
        parentNote: '“手指看空隙法”是孩子随时带在身上的间隔问题神器！'
      });
      break;
    }

    case 'equalize': {
      // 1. 互动移多补少搬砖机！
      const move1 = randInt(2, 4);
      const bottom1 = randInt(3, 5);
      const top1 = bottom1 + move1 * 2;
      qs.push({
        id: uid('oly-eq'),
        unitId: 'olympiad',
        olympiadTopic: 'equalize',
        stage,
        tag: '互动搬砖 · 移多补少',
        prompt: `哥哥有 ${top1} 块魔法积木，弟弟有 ${bottom1} 块。请你亲手点按钮把哥哥的积木一块一块搬给弟弟，直到两人一样多！需要搬几块？`,
        interaction: {
          kind: 'equalize-move',
          topCount: top1,
          bottomCount: bottom1,
          topLabel: '哥哥',
          bottomLabel: '弟弟'
        },
        answer: String(move1),
        hints: [
          `先看看哥哥比弟弟多出多少块：${top1} − ${bottom1} = ${top1 - bottom1} 块。`,
          `每搬 1 块，哥哥少 1 块、弟弟多 1 块，两人的差距一下缩小 2 块！`,
          `把多出来的 ${top1 - bottom1} 块平分一半：${top1 - bottom1} ÷ 2 = ${move1} 块，搬 ${move1} 块后两人都变成 ${bottom1 + move1} 块！`
        ],
        explanation: `相差数 = ${top1} − ${bottom1} = ${move1 * 2}（块），分一半给弟弟：${move1 * 2} ÷ 2 = ${move1}（块）。`,
        parentNote: '亲手一块一块搬完，孩子再也不会把“相差数”直接全给对方了！'
      });

      // 2. 逆向移多补少（给了之后一样多，求原来差多少）
      const gave2 = randInt(4, 9);
      const ans2 = gave2 * 2;
      qs.push({
        id: uid('oly-eq'),
        unitId: 'olympiad',
        olympiadTopic: 'equalize',
        stage,
        tag: '逆向思维 · 原来多几个？',
        prompt: `姐姐给了妹妹 ${gave2} 颗玻璃珠后，两人的玻璃珠就一样多了。请问：原来姐姐比妹妹多多少颗玻璃珠？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(ans2, [gave2, gave2 + 1, gave2 * 3], 2, 30)
        },
        answer: String(ans2),
        visual: { type: 'equalize-bars', data: { diff: ans2, move: gave2 } },
        hints: [
          '小心别直接选 ' + gave2 + ' 哦！姐姐送出 ' + gave2 + ' 颗，她自己少了 ' + gave2 + ' 颗，同时妹妹还多了 ' + gave2 + ' 颗！',
          `拿一把小积木倒着想：如果现在每人都是 10 颗，妹妹把刚才收到的 ${gave2} 颗还给姐姐，姐姐变成 ${10 + gave2} 颗，妹妹变成 ${10 - gave2} 颗！`,
          `原来相差 = ${gave2} × 2 = ${ans2} 颗！`
        ],
        explanation: `姐姐减少 ${gave2} 颗、妹妹增加 ${gave2} 颗后才相等，说明原来相差 2 个 ${gave2}，即 ${gave2} × 2 = ${ans2}（颗）。`,
        parentNote: '教孩子一个绝招“假设法”：假设最后两人都是 10 颗，倒退回去一看就清清楚楚！'
      });

      // 3. 移多补少变式（给了后还多几）
      const gave3 = randInt(3, 5);
      const stillMore = randInt(2, 4);
      const ans3 = gave3 * 2 + stillMore;
      qs.push({
        id: uid('oly-eq'),
        unitId: 'olympiad',
        olympiadTopic: 'equalize',
        stage,
        tag: '思维拔高 · 给了以后还多几',
        prompt: `小猴有两筐桃子，从第一筐拿出 ${gave3} 个放到第二筐后，第一筐【还比】第二筐多 ${stillMore} 个。原来第一筐比第二筐多几个桃？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(ans3, [gave3 + stillMore, gave3 * 2, gave3 * 2 - stillMore], 4, 30)
        },
        answer: String(ans3),
        hints: [
          `如果拿了 ${gave3} 个以后刚好一样多，那原来就多 ${gave3} × 2 = ${gave3 * 2} 个。`,
          `可是拿完以后第一筐竟然还比第二筐多 ${stillMore} 个！说明原来比 ${gave3 * 2} 还要多 ${stillMore} 个！`,
          `${gave3 * 2} + ${stillMore} = ${ans3} 个！`
        ],
        explanation: `移动 ${gave3} 个拉近了 ${gave3}×2=${gave3 * 2} 个差距，之后还多 ${stillMore} 个，所以原来多 ${gave3 * 2} + ${stillMore} = ${ans3}（个）。`,
        parentNote: '可以先退回到“如果一样多差多少”，再加上“还多出来的部分”，把难题拆成两步！'
      });
      break;
    }

    case 'vertical-puzzle': {
      // 1. 互动退位减法竖式谜
      const tA = randInt(6, 9);
      const oA = randInt(1, 4);
      const tB = randInt(2, tA - 2);
      const oB = randInt(oA + 2, 9);
      const diff = (tA * 10 + oA) - (tB * 10 + oB);
      const resT = Math.floor(diff / 10);
      const resO = diff % 10;
      qs.push({
        id: uid('oly-vp'),
        unitId: 'olympiad',
        olympiadTopic: 'vertical-puzzle',
        stage,
        tag: '竖式侦探 · 退位减法谜',
        prompt: `这是一道减法密码竖式！点开两个问号方框，推理出正确的数字吧（注意检查十位有没有被借走 1 哦）：`,
        interaction: {
          kind: 'vertical-fill',
          op: '-',
          top: [tA, null],
          bottom: [null, oB],
          result: [resT, resO],
          answers: { 'top-1': oA, 'bottom-0': tB }
        },
        answer: `${oA},${tB}`,
        hints: [
          `先看个位：□ − ${oB} = ${resO}。把减法反过来想成加法：${resO} + ${oB} = ${resO + oB}！`,
          `${resO + oB} 是十几，说明个位不够减向十位借了 1，所以上面个位方框填 ${oA}！`,
          `再看十位：${tA} 被借走 1 还剩 ${tA - 1}，${tA - 1} − □ = ${resT}，所以十位方框填 ${tB}！`
        ],
        explanation: `个位 ${oA} 借 1 变 1${oA}，1${oA} − ${oB} = ${resO}；十位 ${tA} 退 1 剩 ${tA - 1}，${tA - 1} − ${tB} = ${resT}。算式为 ${tA}${oA} − ${tB}${oB} = ${diff}。`,
        parentNote: '减法竖式谜的绝招：用“差 + 减数 = 被减数”倒推！'
      });

      // 2. 相同图形竖式谜（黄金三角/同数相加）
      const digit = pick([3, 4, 6, 7]);
      const sum2 = digit * 10 + digit + digit; // AA + A
      qs.push({
        id: uid('oly-vp'),
        unitId: 'olympiad',
        olympiadTopic: 'vertical-puzzle',
        stage,
        tag: '图形竖式谜 · 相同符号代表同一个数',
        prompt: `在算式「 ☆ ☆ + ☆ = ${sum2} 」中（☆ ☆ 表示十位和个位都是 ☆ 的两位数），☆ 代表数字几？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(digit, [digit + 1, digit - 1, digit + 2], 1, 9)
        },
        answer: String(digit),
        hints: [
          `看十位结果是 ${Math.floor(sum2 / 10)}，如果个位没有进位，☆ 可能就是 ${Math.floor(sum2 / 10)}；如果个位进 1 了，☆ 就是 ${Math.floor(sum2 / 10) - 1}！`,
          `把这两个嫌疑数字分别代入算一算：试试 ${digit}${digit} + ${digit}！`,
          `${digit}${digit} + ${digit} = ${sum2}，完全吻合！所以 ☆ = ${digit}！`
        ],
        explanation: `将 ☆ = ${digit} 代入检验：${digit}${digit} + ${digit} = ${sum2}，完全正确！`,
        parentNote: '教会孩子“缩小嫌疑人范围 → 代入验证”的侦探法，遇到未知数就不怕啦！'
      });

      // 3. 互动进位加法竖式谜
      const aT = randInt(3, 5);
      const aO = randInt(7, 9);
      const bT = randInt(2, 3);
      const bO = randInt(11 - aO, 9);
      const sum3 = (aT * 10 + aO) + (bT * 10 + bO);
      qs.push({
        id: uid('oly-vp'),
        unitId: 'olympiad',
        olympiadTopic: 'vertical-puzzle',
        stage,
        tag: '竖式侦探 · 进位大破案',
        prompt: `破解最后一道加法密码锁！点开方框填入正确数字：`,
        interaction: {
          kind: 'vertical-fill',
          op: '+',
          top: [null, aO],
          bottom: [bT, null],
          result: [Math.floor(sum3 / 10), sum3 % 10],
          answers: { 'top-0': aT, 'bottom-1': bO }
        },
        answer: `${aT},${bO}`,
        hints: [
          `先看个位：${aO} + □ 的尾数是 ${sum3 % 10}，因为 ${sum3 % 10} < ${aO}，肯定是满十进一凑成 1${sum3 % 10}！`,
          `1${sum3 % 10} − ${aO} = ${bO}，所以个位填 ${bO}，并且向十位进 1！`,
          `十位：□ + ${bT} + 1（进位）= ${Math.floor(sum3 / 10)}，所以十位填 ${aT}！`
        ],
        explanation: `${aT}${aO} + ${bT}${bO} = ${sum3}。个位满十进一，十位别忘加进位 1！`,
        parentNote: '填完后请孩子遮住答案重新顺算一遍，培养自检好习惯。'
      });
      break;
    }

    case 'overlap-fold': {
      // 1. 两根木条重叠拼接
      const l1 = pick([10, 12, 15]);
      const l2 = pick([10, 12, 15]);
      const ov = pick([2, 3, 4]);
      const ans1 = l1 + l2 - ov;
      qs.push({
        id: uid('oly-ov'),
        unitId: 'olympiad',
        olympiadTopic: 'overlap-fold',
        stage,
        tag: '重叠问题 · 木条粘接',
        prompt: `一根长 ${l1} 厘米的木条和一根长 ${l2} 厘米的木条钉在一起，中间重叠部分长 ${ov} 厘米。钉好后的长木条长多少厘米？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(ans1, [l1 + l2, l1 + l2 + ov, l1 + l2 - ov * 2], 10, 40)
        },
        answer: String(ans1),
        visual: { type: 'overlap-bars', data: { a: l1, b: l2, overlap: ov } },
        hints: [
          `如果不重叠首尾相接，总长是 ${l1} + ${l2} = ${l1 + l2} 厘米。`,
          `但中间有 ${ov} 厘米叠在一起了，重叠部分被重复算了一次！`,
          `总长 = ${l1} + ${l2} − ${ov} = ${ans1} 厘米！`
        ],
        explanation: `两根合起来减去一次重叠：${l1} + ${l2} − ${ov} = ${ans1}（厘米）。`,
        parentNote: '反向追问也很棒：“如果钉好后总长是 20 厘米，你能算出中间重叠了几厘米吗？”'
      });

      // 2. 绳子对折剪断
      const foldCase = pick([
        {
          prompt: '把一根长绳子【对折 1 次】后，从正中间剪 1 刀，这根绳子会被剪成几段？',
          ans: '3 段',
          opts: ['3 段', '2 段', '4 段', '5 段'],
          h1: '千万别猜 2 段或 4 段！想象绳子对折后像字母“U”，左边有两个开口头，右边是一个弯折的“拐弯”！',
          h2: '从中间剪一刀，开口那一边剪出了 2 小段，拐弯那一边还连着，形成 1 长段！',
          h3: '2 + 1 = 3 段！拿根鞋带比划一下立刻惊叹！'
        },
        {
          prompt: '一根绳子对折 1 次后量得长 6 厘米，这根绳子拉直后原来长多少厘米？',
          ans: '12 厘米',
          opts: ['12 厘米', '6 厘米', '18 厘米', '24 厘米'],
          h1: '对折 1 次，就把整根绳子平均叠成了几层？（2 层！）',
          h2: '每一层都是 6 厘米，拉直后有 2 个 6 厘米！',
          h3: '2 × 6 = 12 厘米！'
        }
      ]);
      qs.push({
        id: uid('oly-ov'),
        unitId: 'olympiad',
        olympiadTopic: 'overlap-fold',
        stage,
        tag: '空间奇想 · 绳子对折',
        prompt: foldCase.prompt,
        interaction: { kind: 'choice', options: shuffle(foldCase.opts) },
        answer: foldCase.ans,
        hints: [foldCase.h1, foldCase.h2, foldCase.h3],
        explanation: `${foldCase.h1}${foldCase.h3}`,
        parentNote: '绳子对折类题目最怕空想，家里随手找一根毛线或耳机线折一折、比划一下，胜过讲十遍！'
      });

      // 3. 断尺上只有几个刻度能直接量出几种长度
      qs.push({
        id: uid('oly-ov'),
        unitId: 'olympiad',
        olympiadTopic: 'overlap-fold',
        stage,
        tag: '思维拔高 · 神奇断尺',
        prompt: '一把神奇的尺子上只刻着三个数字：0、2、7（单位：厘米）。用这把尺子一次就能直接量出哪几种长度？',
        interaction: {
          kind: 'choice',
          options: shuffle([
            '2 厘米、5 厘米、7 厘米',
            '2 厘米、7 厘米',
            '2 厘米、7 厘米、9 厘米',
            '只能量出 7 厘米'
          ])
        },
        answer: '2 厘米、5 厘米、7 厘米',
        visual: { type: 'ruler-static', data: { start: 2, end: 7, length: 5 } },
        hints: [
          '从 0 开始可以量出 2 厘米和 7 厘米——还有一种藏在中间哦！',
          '如果不从 0 开始，从刻度 2 量到刻度 7 是多长呢？',
          '7 − 2 = 5 厘米！所以一共能直接量出 2、5、7 这 3 种长度！'
        ],
        explanation: '任意两个刻度之差都能直接量出：2−0=2cm、7−0=7cm、7−2=5cm，共 3 种！',
        parentNote: '非常酷的二年级奥数名题！体现“两个刻度之间就能量出差值”的深刻理解。'
      });
      break;
    }

    case 'smart-calc': {
      // 1. 凑整好朋友连加
      const pA = pick([18, 27, 36, 24]);
      const pB = 50 - pA; // pA + pB = 50!
      const mid = randInt(13, 39);
      const ans1 = 50 + mid;
      qs.push({
        id: uid('oly-sc'),
        unitId: 'olympiad',
        olympiadTopic: 'smart-calc',
        stage,
        tag: '巧算魔法 · 找凑整好朋友',
        prompt: `用凑整魔法秒算这道题：「 ${pA} + ${mid} + ${pB} = ？ 」`,
        interaction: { kind: 'number-input', placeholder: '输入得数' },
        answer: String(ans1),
        hints: [
          '不要傻傻从左往右硬算！看看哪两个数的个位加起来刚好等于 10？',
          `${pA} 和 ${pB} 是凑整好朋友！它们先牵手：${pA} + ${pB} = 50！`,
          `50 + ${mid} = ${ans1}，是不是一秒就算出来啦！`
        ],
        explanation: `交换位置凑整：(${pA} + ${pB}) + ${mid} = 50 + ${mid} = ${ans1}。`,
        parentNote: '帮孩子养成算前先“扫一眼有没有凑十好朋友”的数感习惯！'
      });

      // 2. 凑整多加减回法（如 46 + 19）
      const base2 = randInt(32, 65);
      const near = pick([19, 29, 18]);
      const rounded = near === 18 ? 20 : near + 1;
      const diff = rounded - near;
      const ans2 = base2 + near;
      qs.push({
        id: uid('oly-sc'),
        unitId: 'olympiad',
        olympiadTopic: 'smart-calc',
        stage,
        tag: '巧算魔法 · 借来再还回去',
        prompt: `用巧算方法计算「 ${base2} + ${near} 」，下面哪种变形是对的？`,
        interaction: {
          kind: 'choice',
          options: shuffle([
            `${base2} + ${rounded} − ${diff} = ${ans2}`,
            `${base2} + ${rounded} + ${diff} = ${ans2 + diff * 2}`,
            `${base2} − ${rounded} + ${diff} = ${Math.max(1, base2 - rounded + diff)}`,
            `${base2} + ${rounded} = ${base2 + rounded}`
          ])
        },
        answer: `${base2} + ${rounded} − ${diff} = ${ans2}`,
        hints: [
          `${near} 离整十数 ${rounded} 只差 ${diff}！先把它当成 ${rounded} 加上去好算多了。`,
          `可是我们多加了 ${diff}，要想结果不变，最后应该把多加的 ${diff} 怎么样？`,
          `多加了就要还回去（减去 ${diff}）：${base2} + ${rounded} − ${diff} = ${ans2}！`
        ],
        explanation: `把 ${near} 看成 ${rounded}−${diff}，先加 ${rounded} 再减去多加的 ${diff}，得 ${ans2}。`,
        parentNote: '口诀：“多加要减，多减要加”。可以用买东西付整钱找零来给孩子打比方！'
      });

      // 3. 乘法凑同数巧算（3×7 + 4×7 = 7×7）
      const common = pick([6, 7, 8, 9]);
      const m1 = randInt(2, 4);
      const m2 = randInt(3, 5);
      const ans3 = common * (m1 + m2);
      qs.push({
        id: uid('oly-sc'),
        unitId: 'olympiad',
        olympiadTopic: 'smart-calc',
        stage,
        tag: '乘法巧算 · 合二为一',
        prompt: `魔法变形！「 ${m1} × ${common} + ${m2} × ${common} 」合起来等于几个 ${common}？结果是多少？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(ans3, [ans3 + common, ans3 - common, m1 + m2 + common], 12, 90)
        },
        answer: String(ans3),
        hints: [
          `读出它们的意思：${m1} 个 ${common}，加上 ${m2} 个 ${common}！`,
          `一共是 ${m1} + ${m2} = ${m1 + m2} 个 ${common}！`,
          `直接背一句口诀：${m1 + m2} × ${common} = ${ans3}！`
        ],
        explanation: `${m1}个${common} + ${m2}个${common} = ${m1 + m2}个${common} = ${m1 + m2} × ${common} = ${ans3}。`,
        parentNote: '这就是乘法分配律的童话版！二年级用“几个几加几个几”理解得丝滑极了！'
      });
      break;
    }

    case 'queue-revert': {
      // 1. 排队重叠问题（从前第几 + 从后第几 − 1）
      const frontRank = randInt(4, 7);
      const backRank = randInt(4, 7);
      const total1 = frontRank + backRank - 1;
      qs.push({
        id: uid('oly-qr'),
        unitId: 'olympiad',
        olympiadTopic: 'queue-revert',
        stage,
        tag: '排队画图 · 第几 vs 有几个',
        prompt: `小动物们排成一队买冰淇淋。从前往后数，狐小算排第 ${frontRank}；从后往前数，狐小算排第 ${backRank}。这一队一共有多少只小动物？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(total1, [frontRank + backRank, frontRank + backRank + 1, total1 - 1], 4, 20)
        },
        answer: String(total1),
        visual: { type: 'queue', data: { front: frontRank, back: backRank, inclusive: true } },
        hints: [
          '看上面的小动物排队图：数“从前第几”时数到了狐小算，数“从后第几”时又数到了狐小算！',
          '狐小算自己被重复数了 2 次，多算了 1 次要减去！',
          `总人数 = ${frontRank} + ${backRank} − 1 = ${total1} 只！`
        ],
        explanation: `两次都把狐小算数进去了，重复了 1 次，所以总人数 = ${frontRank} + ${backRank} − 1 = ${total1}（只）。`,
        parentNote: '画圆圈标出主角永远是排队问题的必杀技，记得区分“前面有几人（要+1）”和“排第几（要-1）”！'
      });

      // 2. 排队（前面有几人，后面有几人 + 1）
      const before = randInt(3, 6);
      const after = randInt(4, 7);
      const total2 = before + after + 1;
      qs.push({
        id: uid('oly-qr'),
        unitId: 'olympiad',
        olympiadTopic: 'queue-revert',
        stage,
        tag: '排队辨析 · 别忘加上我自己',
        prompt: `小朋友们排队坐过山车，乐乐的【前面有】${before} 人，乐乐的【后面有】${after} 人。这一队一共有多少人？`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(total2, [before + after, before + after - 1, total2 + 1], 4, 20)
        },
        answer: String(total2),
        visual: { type: 'queue', data: { front: before, back: after, inclusive: false } },
        hints: [
          '仔细看词：“前面有”包不包含乐乐自己？“后面有”包不包含乐乐自己？',
          '都不包含！如果我们只算 ' + before + ' + ' + after + '，就把乐乐自己漏掉啦！',
          `加上乐乐自己：${before} + ${after} + 1 = ${total2} 人！`
        ],
        explanation: `前面 ${before} 人 + 乐乐自己 1 人 + 后面 ${after} 人 = ${total2}（人）。`,
        parentNote: '连着做第 1 题和第 2 题对比，孩子就能牢牢记住“有几人→加1，排第几→减1”！'
      });

      // 3. 倒推时光机（还原问题）
      const remain = randInt(5, 9);
      const ans3 = remain * 2;
      qs.push({
        id: uid('oly-qr'),
        unitId: 'olympiad',
        olympiadTopic: 'queue-revert',
        stage,
        tag: '时光倒流 · 吃掉一半还剩',
        prompt: `小猴摘了一篮桃子，第一天吃掉了总数的一半，篮子里还剩下 ${remain} 个桃子。请问篮子里原来有多少个桃子？`,
        interaction: { kind: 'number-input', unit: '个', placeholder: '输入原来个数' },
        answer: String(ans3),
        hints: [
          '坐上倒推时光机！吃掉的是一半，剩下的也是同样多的一半！',
          `剩下的一半是 ${remain} 个，说明吃掉的那一半也是 ${remain} 个！`,
          `把两半合起来：${remain} + ${remain} = ${ans3} 个桃子！`
        ],
        explanation: `吃掉一半剩下一半，两半一样多，所以原来有 ${remain} × 2 = ${ans3}（个）。`,
        parentNote: '更高阶时可以口头拓展：“如果第一天吃了一半多 1 个，还剩 5 个，原来有几个？”用倒推流程图一步步还原！'
      });
      break;
    }

    case 'number-grid': {
      // 1. 互动三角形数阵图！（1~6填三角形，每边和相等）
      const triPreset = pick([
        // Corners: 1,2,3 (sum 9 on each side: [1,6,2], [2,4,3], [3,5,1])
        { targetSum: 9, given: [1, null, 2, null, 3, null], pool: [4, 5, 6], sol: [1, 6, 2, 4, 3, 5] },
        // Corners: 4,5,6 (sum 12 on each side: [4,3,5], [5,1,6], [6,2,4])
        { targetSum: 12, given: [4, null, 5, null, 6, null], pool: [1, 2, 3], sol: [4, 3, 5, 1, 6, 2] },
        // Corners: 1,3,5 (sum 10 on each side: [1,6,3], [3,2,5], [5,4,1])
        { targetSum: 10, given: [1, null, 3, null, 5, null], pool: [2, 4, 6], sol: [1, 6, 3, 2, 5, 4] }
      ]);
      qs.push({
        id: uid('oly-ng'),
        unitId: 'olympiad',
        olympiadTopic: 'number-grid',
        stage,
        tag: '互动数阵图 · 魔法三角形',
        prompt: `把数字卡 ${triPreset.pool.join('、')} 填入三角形边上的三个空圆圈里，使【每条边上 3 个数相加】都等于 ${triPreset.targetSum}！`,
        interaction: {
          kind: 'number-grid-tri',
          targetSum: triPreset.targetSum,
          given: triPreset.given,
          pool: triPreset.pool
        },
        answer: triPreset.sol.join(','),
        hints: [
          `先看一条边：这条边两头已经有 2 个数字了，把它们加起来看看离 ${triPreset.targetSum} 还差几！`,
          `比如左边或右边：用 ${triPreset.targetSum} 减去这条边两角的数字，就能精准算出中间空圆圈填几！`,
          `三条边都用“${triPreset.targetSum} − 两角之和”算完，再检查每条边是不是都亮绿灯等于 ${triPreset.targetSum}！`
        ],
        explanation: `每条边中间的数字 = ${triPreset.targetSum} − 两个顶点的和，依次填入 ${triPreset.sol[1]}、${triPreset.sol[3]}、${triPreset.sol[5]}，每条边之和都是 ${triPreset.targetSum}！`,
        parentNote: '三角形数阵图是孩子最爱玩的奥数游戏！成功后可以去教具箱挑战“6个空全自己摆”！'
      });

      // 2. 巧填运算符号
      const symPuzzle = pick([
        {
          prompt: '在圆圈里填上合适的运算符号（+、−、×），让算式成立：  3 ○ 3 ○ 3 = 6',
          ans: '× 和 −',
          opts: ['× 和 −', '+ 和 +', '× 和 +', '− 和 +'],
          why: '3 × 3 − 3 = 9 − 3 = 6！先算乘法 3×3=9，再减 3 正好等于 6！'
        },
        {
          prompt: '在圆圈里填上合适的运算符号（+、−、×），让算式成立：  4 ○ 4 ○ 4 = 12',
          ans: '+ 和 +',
          opts: ['+ 和 +', '× 和 −', '× 和 +', '− 和 −'],
          why: '4 + 4 + 4 = 12！（或者想想 4 × 4 − 4 = 12 也能凑出 12 哦，本题选项里 + 和 + 成立！）'
        },
        {
          prompt: '在圆圈里填上合适的运算符号（+、−、×），让算式成立：  5 ○ 5 ○ 5 = 20',
          ans: '× 和 −',
          opts: ['× 和 −', '+ 和 +', '× 和 +', '+ 和 −'],
          why: '5 × 5 − 5 = 25 − 5 = 20！'
        }
      ]);
      qs.push({
        id: uid('oly-ng'),
        unitId: 'olympiad',
        olympiadTopic: 'number-grid',
        stage,
        tag: '思维游乐场 · 巧填符号',
        prompt: symPuzzle.prompt,
        interaction: { kind: 'choice', options: shuffle(symPuzzle.opts) },
        answer: symPuzzle.ans,
        hints: [
          '先看目标得数是大还是小：如果得数比较大，先试试能不能用乘法“×”把数字变大！',
          '记住遇到乘加或乘减时，要先算乘法再算加减哦。',
          symPuzzle.why
        ],
        explanation: symPuzzle.why,
        parentNote: '巧填符号是玩转“24点”的启蒙前奏，平时坐车可以随时出 3 个相同的数让孩子凑目标数！'
      });

      // 3. 找规律填数（斐波那契/等差/乘法表规律）
      const seqCase = pick([
        { seq: '2，5，8，11，14，（  ）', ans: '17', distractors: [16, 18, 20], why: '后一个数每次都比前一个数多 3：14 + 3 = 17！' },
        { seq: '1，4，9，16，25，（  ）', ans: '36', distractors: [30, 32, 35], why: '它们是乘法表里的“双胞胎数”：1×1、2×2、3×3、4×4、5×5，下一个是 6×6 = 36！' },
        { seq: '1，2，4，7，11，（  ）', ans: '16', distractors: [15, 14, 18], why: '相邻两个数的差依次是 +1、+2、+3、+4，下一个要 +5：11 + 5 = 16！' }
      ]);
      qs.push({
        id: uid('oly-ng'),
        unitId: 'olympiad',
        olympiadTopic: 'number-grid',
        stage,
        tag: '数感侦探 · 找规律填数',
        prompt: `仔细观察下面这排数字藏着什么秘密，括号里应该填几？  ${seqCase.seq}`,
        interaction: {
          kind: 'choice',
          options: makeNumericOptions(Number(seqCase.ans), seqCase.distractors, 1, 50)
        },
        answer: seqCase.ans,
        hints: [
          '找规律的万能第一步：用小弧线标出相邻两个数相差多少！',
          '看看差是一直不变，还是越来越大，或者像乘法口诀里的特殊数字？',
          seqCase.why
        ],
        explanation: seqCase.why,
        parentNote: '鼓励孩子把“差值小桥”写在每两个数上面，规律就会自己跳出来！'
      });
      break;
    }
  }

  return qs;
}

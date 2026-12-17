import type { MathQuestion, StageKind } from '../../types';
import { formatMoneyJiao, getTimesKoujue, makeNumericOptions, pick, randInt, shuffle, uid } from './helpers';

export function generateUnit9Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 互动迷你收银台付钱！
    const items = [
      { name: '彩铅盒', emoji: '🖍️', jiao: 75 },
      { name: '小恐龙模型', emoji: '🦖', jiao: 85 },
      { name: '绘本故事书', emoji: '📘', jiao: 125 },
      { name: '魔法魔方', emoji: '🧊', jiao: 65 }
    ];
    const item = pick(items);
    qs.push({
      id: uid('u9'),
      unitId: 'unit9-shopping',
      stage,
      tag: '欢乐购物 · 动手凑钱付款',
      prompt: `小小超市开张啦！这件${item.name}标价【${formatMoneyJiao(item.jiao)}】。请点击下面的纸币和硬币，凑出刚刚好的金额付给收银员！`,
      interaction: {
        kind: 'cash-pay',
        itemName: item.name,
        itemEmoji: item.emoji,
        targetJiao: item.jiao,
        mode: 'pay'
      },
      answer: String(item.jiao),
      hints: [
        '记住：1 元 = 10 角！先凑“元”的部分，再凑“角”的部分会超快！',
        `目标金额是 ${formatMoneyJiao(item.jiao)}：你可以先点出 ${Math.floor(item.jiao / 10)} 元，再点出 ${item.jiao % 10} 角。`,
        `凑钱方法不止一种哦，只要钱盘里的总金额正好等于 ${formatMoneyJiao(item.jiao)} 就能成功付款！`
      ],
      explanation: `先凑 ${Math.floor(item.jiao / 10)} 元再凑 ${item.jiao % 10} 角，合起来正好是 ${formatMoneyJiao(item.jiao)}。同一个价钱还可以用不同面额组合出来！`,
      parentNote: '完成后可以让孩子试着再换一种完全不同的纸币硬币组合凑出同样的钱！'
    });

    // Q2: 元角分换算
    const yuan2 = randInt(2, 6);
    const jiao2 = pick([3, 5, 8]);
    const totalJiao = yuan2 * 10 + jiao2;
    qs.push({
      id: uid('u9'),
      unitId: 'unit9-shopping',
      stage,
      tag: '人民币换算 · 元与角',
      prompt: `小猪存钱罐里有 ${yuan2} 元 ${jiao2} 角，如果全部换成 1 角硬币，一共可以换多少角？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(totalJiao, [yuan2 + jiao2, totalJiao + 10, totalJiao - 10], 5, 99)
      },
      answer: String(totalJiao),
      visual: { type: 'coins-display', data: { yuan: yuan2, jiao: jiao2 } },
      hints: [
        '还记得 1 元能换几个 1 角吗？1 元 = 10 角！',
        `${yuan2} 元就是 ${yuan2 * 10} 角，再加上原来的 ${jiao2} 角。`,
        `${yuan2 * 10} + ${jiao2} = ${totalJiao} 角！`
      ],
      explanation: `因为 1 元 = 10 角，所以 ${yuan2} 元 = ${yuan2 * 10} 角，${yuan2 * 10} 角 + ${jiao2} 角 = ${totalJiao} 角。`,
      parentNote: '和“1米=100厘米”对比区分：人民币相邻单位进率是 10（1元=10角，1角=10分）。'
    });

    // Q3: 买东西找零（10元买几元几角）
    const priceYuan = randInt(3, 7);
    const priceJiao = 5;
    const priceTotal = priceYuan * 10 + priceJiao;
    const changeTotal = 100 - priceTotal; // 10元 = 100角
    const ans3 = formatMoneyJiao(changeTotal);
    qs.push({
      id: uid('u9'),
      unitId: 'unit9-shopping',
      stage,
      tag: '欢乐购物 · 付 10 元找零',
      prompt: `淘气买一个 ${priceYuan} 元 5 角的文具袋，付给阿姨一张 10 元纸币，阿姨应该找回多少钱？`,
      interaction: {
        kind: 'choice',
        options: shuffle([
          ans3,
          `${10 - priceYuan}元5角`,
          `${10 - priceYuan}元`,
          `${Math.floor(changeTotal / 10) - 1}元5角`
        ])
      },
      answer: ans3,
      hints: [
        '小心别错算成“10−元再加5角”哦！把 10 元拆成【9 元 和 10 角】最好算！',
        `元减元：9 元 − ${priceYuan} 元 = ${9 - priceYuan} 元；角减角：10 角 − 5 角 = 5 角。`,
        `合起来找回 ${ans3}！还可以倒着验算：${priceYuan}元5角 + ${ans3} = 10元！`
      ],
      explanation: `把 10 元拆成 9 元 10 角：9元 − ${priceYuan}元 = ${9 - priceYuan}元，10角 − 5角 = 5角，应找回 ${ans3}。`,
      parentNote: '“破整元为 9元10角”是找零计算的神技，教孩子用“商品价+找回钱=付的钱”来验算！'
    });

    // Q4: 长颈鹿与小鸟（6~9口诀求商）
    const perRoom = pick([6, 7, 8]);
    const rooms = randInt(6, 9);
    const birds = perRoom * rooms;
    qs.push({
      id: uid('u9'),
      unitId: 'unit9-shopping',
      stage,
      tag: '长颈鹿与小鸟 · 6~9口诀求商',
      prompt: `冬天到了，${birds} 只小鸟飞来住长颈鹿旅馆。每间暖暖的木屋可以住 ${perRoom} 只小鸟，长颈鹿需要准备几间木屋？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(rooms, [rooms + 1, rooms - 1, perRoom], 2, 12)
      },
      answer: String(rooms),
      hints: [
        `求 ${birds} 里面有几个 ${perRoom}，列除法算式：${birds} ÷ ${perRoom}！`,
        `想乘法口诀：几乘 ${perRoom} 等于 ${birds}？（${getTimesKoujue(perRoom, rooms)}）`,
        `${birds} ÷ ${perRoom} = ${rooms} 间木屋！`
      ],
      explanation: `${birds} ÷ ${perRoom} = ${rooms}（间），口诀：${getTimesKoujue(perRoom, rooms)}。`,
      parentNote: '北师大版《长颈鹿与小鸟》核心题型：用 6~9 的乘法口诀快速求商！'
    });

    // Q5: 农家小院（看信息综合应用）
    const rabbitCages = pick([4, 6]);
    const totalRabbits = rabbitCages * 4;
    const pumpkins = pick([24, 32, 36]);
    const perBasket = 4;
    const baskets = pumpkins / perBasket;
    qs.push({
      id: uid('u9'),
      unitId: 'unit9-shopping',
      stage,
      tag: '农家小院 · 除法综合应用',
      prompt: `农家小院丰收啦！奶奶摘了 ${pumpkins} 个大南瓜，每 ${perBasket} 个装 1 筐（旁边还有 ${totalRabbits} 只兔子）。请问装这些南瓜一共需要几个筐？`,
      interaction: { kind: 'number-input', unit: '个', placeholder: '输入筐数' },
      answer: String(baskets),
      hints: [
        '先做小侦探筛选有用信息！题目问的是“装南瓜需要几个筐”，兔子的只数是多余干扰信息哦！',
        `有用信息是：${pumpkins} 个南瓜，每 ${perBasket} 个装 1 筐，算式是 ${pumpkins} ÷ ${perBasket}。`,
        `${pumpkins} ÷ ${perBasket} = ${baskets} 个筐！`
      ],
      explanation: `排除无关信息“兔子”，只看南瓜：${pumpkins} ÷ ${perBasket} = ${baskets}（个）。`,
      parentNote: '《农家小院》特意训练孩子从多条信息里筛选出“与问题相关的信息”，这是高阶阅读审题力！'
    });
  } else {
    // Challenge stage
    // Q1: 买优惠装更划算（单价比较）
    const packPrice = 42;
    const packCount = 6;
    const singlePrice = 8;
    qs.push({
      id: uid('u9c'),
      unitId: 'unit9-shopping',
      stage,
      tag: '精明小管家 · 哪种买法更划算',
      prompt: `文具店里同一款笔记本：单买 1 本要 ${singlePrice} 元，买“6 本装大礼包”只要 ${packPrice} 元。哪种买法平均每本更便宜？便宜几元？`,
      interaction: {
        kind: 'choice',
        options: shuffle([
          '大礼包更便宜，每本便宜 1 元',
          '单买更便宜，每本便宜 1 元',
          '大礼包更便宜，每本便宜 2 元',
          '两种买法一样贵'
        ])
      },
      answer: '大礼包更便宜，每本便宜 1 元',
      hints: [
        '两种买法本数不一样，先算出“大礼包平均每本多少钱”才能公平比较！',
        `42 元买 6 本，每本是 42 ÷ 6 = 7 元（口诀：六七四十二）。`,
        `大礼包每本 7 元，单买每本 8 元，所以大礼包每本便宜 8 − 7 = 1 元！`
      ],
      explanation: `先求单价：42 ÷ 6 = 7（元），比单买 8 元便宜了 8 − 7 = 1（元）。`,
      parentNote: '超市生活高频实用数学：先统一成“1件的价格（单价）”再比贵贱！'
    });

    // Q2: 凑钱方案数（有序枚举思维）
    qs.push({
      id: uid('u9c'),
      unitId: 'unit9-shopping',
      stage,
      tag: '思维提优 · 有序凑钱方案',
      prompt: `如果你手里有很多枚 1 元硬币和 2 元纸币，要凑出正好【5 元钱】，不计顺序，一共有几种不同的凑法？`,
      interaction: {
        kind: 'choice',
        options: ['3 种', '2 种', '4 种', '5 种']
      },
      answer: '3 种',
      hints: [
        '怕数漏或者数重？用“有序列举法”：从用最多张 2 元开始排排队！',
        '① 用 2 张 2 元 + 1 枚 1 元 = 5 元；② 用 1 张 2 元 + 3 枚 1 元 = 5 元；',
        '③ 用 0 张 2 元 + 5 枚 1 元 = 5 元！一共正好 3 种！'
      ],
      explanation: '按 2 元的数量有序枚举：2张2元+1个1元、1张2元+3个1元、0张2元+5个1元，共 3 种。',
      parentNote: '有序枚举（从大面额开始逐次减 1）是奥数计数最核心的思维习惯！'
    });

    // Q3: 房间的灵活分配（长颈鹿与小鸟拓展）
    qs.push({
      id: uid('u9c'),
      unitId: 'unit9-shopping',
      stage,
      tag: '乘除综合 · 租船方案思考',
      prompt: `二(1)班有 36 名同学去划船，如果每条船坐 9 人，需要 4 条船；后来有 4 条大船换成了每条只能坐 6 人的小船，坐满所有同学需要几条小船？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(6, [4, 5, 9], 2, 12)
      },
      answer: '6',
      hints: [
        '不管换什么船，去划船的总人数变了吗？还是 36 人！',
        '现在每条小船坐 6 人，求 36 里面有几个 6：36 ÷ 6！',
        '六六三十六，36 ÷ 6 = 6 条小船！'
      ],
      explanation: `总人数不变仍是 36 人，换乘每条坐 6 人的小船，需要 36 ÷ 6 = 6（条）。`,
      parentNote: '体会“总数不变时，每份越少、份数越多”的反比例直觉！'
    });
  }

  return qs;
}

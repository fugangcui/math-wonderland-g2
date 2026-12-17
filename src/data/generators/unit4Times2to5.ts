import type { MathQuestion, StageKind } from '../../types';
import { getTimesKoujue, makeNumericOptions, pick, randInt, shuffle, uid } from './helpers';

export function generateUnit4Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 5的口诀（文物中的乘法口诀 / 数松果）
    const b1 = randInt(3, 9);
    const ans1 = 5 * b1;
    qs.push({
      id: uid('u4'),
      unitId: 'unit4-times-2to5',
      stage,
      tag: '5的乘法口诀 · 数松果',
      prompt: `小松鼠每堆存了 5 颗松果，一共存了 ${b1} 堆，它一共有多少颗松果？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans1, [ans1 + 5, ans1 - 5, 5 + b1], 5, 50)
      },
      answer: String(ans1),
      visual: { type: 'dot-array', data: { rows: b1, cols: 5 } },
      hints: [
        `${b1} 堆，每堆 5 颗，列乘法算式 5 × ${b1}。`,
        `背一背 5 的口诀：“${getTimesKoujue(5, b1)}”！`,
        `5 × ${b1} = ${ans1} 颗松果。`
      ],
      explanation: `求 ${b1} 个 5 是多少：5 × ${b1} = ${ans1}（颗），口诀：${getTimesKoujue(5, b1)}。`,
      parentNote: '可以问问孩子：5 的乘法口诀得数的个位是不是只有 0 和 5？单数乘 5 尾数是 5，双数乘 5 尾数是 0！'
    });

    // Q2: 2的口诀（做家务摆筷子）
    const people = randInt(4, 9);
    const ans2 = people * 2;
    qs.push({
      id: uid('u4'),
      unitId: 'unit4-times-2to5',
      stage,
      tag: '2的乘法口诀 · 做家务',
      prompt: `晚饭时间到！每人需要 1 双（2 根）筷子，桌上要招待 ${people} 位客人，一共要摆多少根筷子？`,
      interaction: { kind: 'number-input', unit: '根', placeholder: '输入根数' },
      answer: String(ans2),
      hints: [
        `1 双筷子有 2 根，${people} 双就是 ${people} 个 2！`,
        `想想 2 的乘法口诀：${getTimesKoujue(2, people)}。`,
        `2 × ${people} = ${ans2} 根筷子。`
      ],
      explanation: `${people} 双筷子 = ${people} × 2 = ${ans2}（根），口诀：${getTimesKoujue(2, people)}。`,
      parentNote: '如果孩子把“双”和“根”搞混，拿家里真筷子摆一摆立刻秒懂。'
    });

    // Q3: 3和4的口诀（需要几个轮子）
    const isCar = Math.random() > 0.5;
    const wheels = isCar ? 4 : 3;
    const vehicle = isCar ? '小汽车' : '三轮车';
    const count3 = randInt(4, 9);
    const ans3 = wheels * count3;
    qs.push({
      id: uid('u4'),
      unitId: 'unit4-times-2to5',
      stage,
      tag: `${wheels}的乘法口诀 · 需要几个轮子`,
      prompt: `玩具车间要组装 ${count3} 辆${vehicle}，每辆车装 ${wheels} 个轮子，一共需要准备多少个轮子？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans3, [ans3 + wheels, ans3 - wheels, wheels + count3], 6, 40)
      },
      answer: String(ans3),
      hints: [
        `每辆车 ${wheels} 个轮子，${count3} 辆车就是 ${count3} 个 ${wheels}。`,
        `用口诀“${getTimesKoujue(wheels, count3)}”就能直接算出来！`,
        `${wheels} × ${count3} = ${ans3} 个轮子。`
      ],
      explanation: `${count3} × ${wheels} = ${ans3}（个），口诀：${getTimesKoujue(wheels, count3)}。`,
      parentNote: '如果孩子卡壳了，引导他从相邻口诀推算（比如忘了 4×7，想想 4×6=24，再加 4 得 28）。'
    });

    // Q4: 古秦简对口诀（选出正确口诀或不能写两道算式的口诀）
    const a4 = randInt(2, 5);
    const b4 = randInt(6, 9);
    const koujue = getTimesKoujue(a4, b4);
    qs.push({
      id: uid('u4'),
      unitId: 'unit4-times-2to5',
      stage,
      tag: '里耶秦简 · 一诀两算式',
      prompt: `古竹简上刻着一句口诀「 ${koujue} 」，它不能用来计算下面哪道算式？`,
      interaction: {
        kind: 'choice',
        options: shuffle([
          `${a4} + ${b4}`,
          `${a4} × ${b4}`,
          `${b4} × ${a4}`,
          `${a4 * b4} ÷ ${a4}`
        ])
      },
      answer: `${a4} + ${b4}`,
      hints: [
        '乘法口诀只能用来算乘法（还有后面的除法），能直接算加法吗？',
        `${a4} × ${b4} 和 ${b4} × ${a4} 都等于 ${a4 * b4}，都可以用这句口诀！`,
        `加法 ${a4} + ${b4} = ${a4 + b4}，不能用乘法口诀算！`
      ],
      explanation: `口诀「${koujue}」对应乘法 ${a4}×${b4}、${b4}×${a4}（以及除法 ${a4 * b4}÷${a4}），但不能算加法 ${a4}+${b4}！`,
      parentNote: '帮孩子早点建立“乘除一家亲，加减别串门”的结构意识。'
    });

    // Q5: 回家路上综合应用
    const groups = randInt(3, 5);
    const perGroup = randInt(3, 5);
    const extra = randInt(2, 6);
    const ans5 = groups * perGroup + extra;
    qs.push({
      id: uid('u4'),
      unitId: 'unit4-times-2to5',
      stage,
      tag: '回家路上 · 乘加应用',
      prompt: `放学回家路上，草地上有 ${groups} 组小猫在玩球，每组 ${perGroup} 只，旁边还有 ${extra} 只小猫在晒太阳。草地上一共有多少只小猫？`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(ans5, [groups * perGroup, groups + perGroup + extra, ans5 + perGroup], 5, 40)
      },
      answer: String(ans5),
      hints: [
        '先算玩球的小猫有多少只，再把晒太阳的小猫加进来！',
        `玩球的小猫：${groups} × ${perGroup} = ${groups * perGroup} 只。`,
        `加上晒太阳的 ${extra} 只：${groups * perGroup} + ${extra} = ${ans5} 只！`
      ],
      explanation: `先乘后加：${groups} × ${perGroup} + ${extra} = ${groups * perGroup} + ${extra} = ${ans5}（只）。`,
      parentNote: '这是二年级乘加两步应用题的雏形，让孩子分步说清“先算什么，再算什么”。'
    });
  } else {
    // Challenge stage
    // Q1: 只能写一道乘法算式的口诀
    qs.push({
      id: uid('u4c'),
      unitId: 'unit4-times-2to5',
      stage,
      tag: '口诀规律 · 独一无二',
      prompt: `下面四句乘法口诀中，哪一句只能写出【一道】乘法算式？`,
      interaction: {
        kind: 'choice',
        options: shuffle(['四四十六', '三四十二', '四五二十', '二五一十'])
      },
      answer: '四四十六',
      hints: [
        '把每句口诀对应的乘法算式在心里写出来，交换两个乘数看看变不变！',
        '“三四十二”可以写 3×4=12 和 4×3=12；那“四四十六”交换两个乘数呢？',
        '4×4 交换后还是 4×4，所以两个乘数相同的口诀只能写一道乘法算式！'
      ],
      explanation: '当两个乘数相同时（如四四十六、五五二十五），交换位置算式不变，只能写出一道乘法算式。',
      parentNote: '引导孩子把 2~5 里所有“双胞胎口诀”（二二、三三、四四、五五）都找出来！'
    });

    // Q2: 括号里最大能填几（为后面除法试商打基础）
    const mul = pick([3, 4, 5]);
    const k = randInt(4, 7);
    const limit = mul * k + randInt(1, mul - 1);
    qs.push({
      id: uid('u4c'),
      unitId: 'unit4-times-2to5',
      stage,
      tag: '思维提优 · 最大能填几',
      prompt: `括号里【最大】能填几？   ${mul} ×（  ）< ${limit}`,
      interaction: {
        kind: 'choice',
        options: makeNumericOptions(k, [k + 1, k - 1, k + 2], 1, 9)
      },
      answer: String(k),
      hints: [
        `背 ${mul} 的乘法口诀，找到积最接近 ${limit} 但又必须比 ${limit} 小的那一句！`,
        `试试 ${mul} × ${k} = ${mul * k}（比 ${limit} 小），那 ${mul} × ${k + 1} = ${mul * (k + 1)} 呢？`,
        `${mul * (k + 1)} 超过 ${limit} 了不行，所以最大只能填 ${k}！`
      ],
      explanation: `因为 ${mul}×${k}=${mul * k} < ${limit}，而 ${mul}×${k + 1}=${mul * (k + 1)} > ${limit}，所以最大能填 ${k}。`,
      parentNote: '“括号里最大能填几”是二年级下册有余数除法的超级地基，现在练熟受益无穷！'
    });

    // Q3: 买门票够不够（比较决策题）
    const kids = randInt(5, 8);
    const price = pick([3, 4, 5]);
    const cost = kids * price;
    const budget = cost - 2;
    qs.push({
      id: uid('u4c'),
      unitId: 'unit4-times-2to5',
      stage,
      tag: '生活决策 · 钱够不够买票',
      prompt: `公园游船每张票 ${price} 元，${kids} 位小朋友一起去坐船，带 ${budget} 元买票够不够？`,
      interaction: {
        kind: 'choice',
        options: [`不够，还差 2 元`, `够了，还剩 2 元`, `刚刚好，一分不剩`, `不够，还差 5 元`]
      },
      answer: '不够，还差 2 元',
      hints: [
        `先算出 ${kids} 张票一共需要多少钱：${kids} × ${price}。`,
        `${kids} × ${price} = ${cost} 元，拿 ${cost} 元和带的 ${budget} 元比一比！`,
        `${cost} > ${budget}，所以不够，还差 ${cost} − ${budget} = 2 元。`
      ],
      explanation: `总票价 = ${kids} × ${price} = ${cost}（元），${cost} > ${budget}，不够，还差 2 元。`,
      parentNote: '强调解决“够不够”问题的标准三步：一算总价、二比大小、三写结论。'
    });
  }

  return qs;
}

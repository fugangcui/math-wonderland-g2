import type { MathQuestion, StageKind } from '../../types';
import { pick, shuffle, uid } from './helpers';

export function generateUnit7Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 认识轴对称汉字/字母
    const symCases = [
      {
        prompt: '下面四个汉字中，哪一个沿着中间竖线对折后，左右两边【不能】完全重合（不是轴对称图形）？',
        ans: '风',
        opts: ['田', '中', '木', '风'],
        why: '“田、中、木”左右两边完全一样，对折能重合；“风”里面一撇一捺方向不同，对折不能重合。'
      },
      {
        prompt: '下面四个大写英文字母中，哪一个是漂亮的【轴对称图形】？',
        ans: 'A',
        opts: ['A', 'F', 'G', 'R'],
        why: '字母 A 沿中间竖线对折后左右完全重合，是轴对称图形；F、G、R 怎么折都无法重合。'
      }
    ];
    const sc = pick(symCases);
    qs.push({
      id: uid('u7'),
      unitId: 'unit7-geometry',
      stage,
      tag: '折一折 · 辨认轴对称',
      prompt: sc.prompt,
      interaction: { kind: 'choice', options: shuffle(sc.opts) },
      answer: sc.ans,
      hints: [
        '在脑海里画一条竖直的折痕，把字从中间对折！',
        '看看左边和右边是不是长得像照镜子一样一模一样。',
        sc.why
      ],
      explanation: sc.why,
      parentNote: '引导孩子发现汉字里的对称美：王、土、品、喜、回、日、目都是轴对称！'
    });

    // Q2: 对折剪纸展开想象
    const cutCases = [
      {
        shape: 'heart',
        prompt: '把一张长方形彩纸对折，在【折痕】一侧画半颗爱心并沿线剪下来，展开后会得到什么图案？',
        ans: '一颗完整的对称爱心 ❤️',
        opts: ['一颗完整的对称爱心 ❤️', '两颗分开的半颗爱心', '一个长方形框', '一颗歪斜的星星']
      },
      {
        shape: 'tree',
        prompt: '把彩纸对折，在【折痕】一侧画出半棵小树（像锯齿楼梯一样）剪下来，展开后变成什么？',
        ans: '一棵左右对称的完整圣诞树 🎄',
        opts: ['一棵左右对称的完整圣诞树 🎄', '两棵独立的小树', '一个圆形太阳', '一根直线木棍']
      }
    ];
    const cc = pick(cutCases);
    qs.push({
      id: uid('u7'),
      unitId: 'unit7-geometry',
      stage,
      tag: '折一折做一做 · 剪纸展开',
      prompt: cc.prompt,
      interaction: { kind: 'choice', options: shuffle(cc.opts) },
      answer: cc.ans,
      visual: { type: 'symmetry-card', data: { shape: cc.shape } },
      hints: [
        '注意图案是画在“折痕”（纸连着的那一边）上的哦！',
        '因为折痕把左右连在一起，展开后左边会照镜子一样映出一个对称的右半边。',
        `合起来就变成：${cc.ans}！`
      ],
      explanation: `在折痕一侧画半边图形再剪开，展开后会得到完整连在一起的轴对称图案：${cc.ans}。`,
      parentNote: '北师大版《折一折，做一做》必考！关键是确认剪在“折痕边”还是“开口边”。'
    });

    // Q3: 平移现象识别
    qs.push({
      id: uid('u7'),
      unitId: 'unit7-geometry',
      stage,
      tag: '图形运动 · 找平移现象',
      prompt: '在生活中，下面哪一种运动属于【平移】现象？',
      interaction: {
        kind: 'choice',
        options: shuffle([
          '笔直上升的电梯 🛗',
          '滴答转动的钟表指针 🕒',
          '呼呼转动的电风扇扇叶 🌀',
          '正在旋转的风车 🎡'
        ])
      },
      answer: '笔直上升的电梯 🛗',
      hints: [
        '平移的特点：沿着直线移动，物体自己的方向不会转圈圈！',
        '看看指针、风扇、风车，它们是不是都绕着中心点转圈？那是“旋转”！',
        '电梯笔直上下走，方向不变，是标准的平移现象！'
      ],
      explanation: '沿直线运动且本身方向不变的是平移（如电梯、升国旗、推拉抽屉、华容道滑块）；绕中心转动的是旋转。',
      parentNote: '让孩子用手臂比划：直着推=平移，转圈圈=旋转，瞬间分清！'
    });

    // Q4: 旋转现象识别
    qs.push({
      id: uid('u7'),
      unitId: 'unit7-geometry',
      stage,
      tag: '图形运动 · 找旋转现象',
      prompt: '下面哪一种现象属于【旋转】？',
      interaction: {
        kind: 'choice',
        options: shuffle([
          '拧开矿泉水瓶盖 🧴',
          '在笔直铁轨上行驶的火车车厢 🚆',
          '在华容道里把“曹操”向下滑 2 格 🏯',
          '拉动推拉窗 🪟'
        ])
      },
      answer: '拧开矿泉水瓶盖 🧴',
      hints: [
        '试着用手做一做这四个动作！哪一个动作需要手腕转圈？',
        '火车车厢、华容道滑块、推拉窗都是沿直线滑动（平移）。',
        '拧瓶盖需要绕着瓶口中心转圈，属于旋转现象！'
      ],
      explanation: '拧矿泉水瓶盖绕中心转动，是旋转现象；其余三项都是沿直线移动的平移现象。',
      parentNote: '华容道里的所有木块都是“平移”运动，这就是北师大新版第六单元用华容道教平移的巧思！'
    });
  } else {
    // Challenge stage
    // Q1: 折纸陷阱（开口边 vs 折痕边）
    qs.push({
      id: uid('u7c'),
      unitId: 'unit7-geometry',
      stage,
      tag: '思维辨析 · 开口边剪纸',
      prompt: '乐乐把一张纸对折后，不小心在【开口的那一边】（不是折痕边！）剪掉了一个小半圆，展开纸后，这张纸会变成什么样子？',
      interaction: {
        kind: 'choice',
        options: shuffle([
          '纸的左右两边外侧各缺了一个小半圆',
          '纸的正中间出现了一个完整的圆洞',
          '剪出一个完整的大圆片',
          '纸一点变化也没有'
        ])
      },
      answer: '纸的左右两边外侧各缺了一个小半圆',
      hints: [
        '想一想：开口边展开后，会跑到整张纸的最中间，还是最外侧的左右两边？',
        '折痕在正中间，开口的两层展开后会分开跑向最左边和最右边！',
        '所以左右两边外侧会各缺一个小半圆，而不是中间出现圆洞！'
      ],
      explanation: '剪在折痕边会在纸中间形成一个完整圆洞；剪在开口边则会在纸的左右两边缘各缺一个半圆！',
      parentNote: '极其经典的二年级空间想象提优题！拿一张废纸当场折一下剪一刀，孩子会惊呼“原来如此”！'
    });

    // Q2: 华容道步数与方向思考
    qs.push({
      id: uid('u7c'),
      unitId: 'unit7-geometry',
      stage,
      tag: '好玩的华容道 · 空间腾挪',
      prompt: '在华容道棋盘里，“赵云”挡住了“曹操”的出口。如果先把“赵云”向【左】平移 2 格，再把“曹操”向【下】平移 2 格就能脱困。这两步用到的图形运动都是（  ）？',
      interaction: {
        kind: 'choice',
        options: shuffle(['平移', '旋转', '轴对称', '先平移后旋转'])
      },
      answer: '平移',
      hints: [
        '华容道里的木块能不能歪着转圈？不能，它们只能在木框里直着滑！',
        '向左滑 2 格、向下滑 2 格，都是沿着直线移动，木块方向没有转动。',
        '所以两步都是“平移”！玩完可以去本单元“玩中学”亲自玩真·华容道哦！'
      ],
      explanation: '华容道滑块只能沿水平或竖直方向直线滑动，不能转动，因此全程都是平移运动。',
      parentNote: '强烈建议陪孩子在本单元的“玩中学实验室”里挑战我们内置的 3 关儿童版真实华容道！'
    });

    // Q3: 镜子与对称时间/数字想象
    qs.push({
      id: uid('u7c'),
      unitId: 'unit7-geometry',
      stage,
      tag: '思维提优 · 折纸穿孔',
      prompt: '把一张正方形彩纸先左右对折，再上下对折（一共对折了 2 次），然后用打孔机在中间打 1 个小圆洞。把纸完全展开后，纸上一共有几个小圆洞？',
      interaction: {
        kind: 'choice',
        options: ['4 个', '2 个', '3 个', '1 个']
      },
      answer: '4 个',
      hints: [
        '对折 1 次后，纸变成了几层叠在一起？（2 层）',
        '再对折 1 次（一共对折 2 次），纸叠成了几层？（2 × 2 = 4 层！）',
        '在 4 层纸中间打 1 个洞，每一层都会被打穿，展开后一共有 4 个小圆洞！'
      ],
      explanation: '对折 1 次是 2 层，对折 2 次是 4 层。打 1 个洞穿透全部 4 层，展开后得到 4 个对称分布的小圆洞！',
      parentNote: '对折次数与层数的翻倍规律（1次→2层，2次→4层，3次→8层）是小学空间几何核心直觉！'
    });
  }

  return qs;
}

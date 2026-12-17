import type { MathQuestion, StageKind } from '../../types';
import { pick, shuffle, uid } from './helpers';

export function generateUnit5Questions(stage: StageKind): MathQuestion[] {
  const qs: MathQuestion[] = [];

  if (stage === 'practice') {
    // Q1: 太阳与相对方向
    const sunCases = [
      {
        prompt: '早晨太阳从东边升起，乐乐面向太阳站立。这时他的【后面】是什么方向？',
        ans: '西',
        h1: '早上面向太阳就是面向“东”！',
        h2: '东和西是面对面的好朋友（相对方向）。',
        h3: '前面是东，后面一定是西！'
      },
      {
        prompt: '傍晚太阳从西边落下，笑笑面向夕阳看风景。这时她的【左面】是什么方向？',
        ans: '南',
        h1: '傍晚面向夕阳就是面向“西”，背后是“东”。',
        h2: '想象自己面向东时左面是北、右面是南；转过来面向西，左右也跟着交换！',
        h3: '面向西时，左面是南，右面是北！'
      },
      {
        prompt: '晚上乐乐面向北极星（北方）站立，这时他的【右面】是什么方向？',
        ans: '东',
        h1: '面向北方，就像看地图“上北下南、左西右东”一样！',
        h2: '前面是北，后面是南，左面是西，右面就是……',
        h3: '面向北时，右面正好是东！'
      }
    ];
    const sCase = pick(sunCases);
    qs.push({
      id: uid('u5'),
      unitId: 'unit5-direction',
      stage,
      tag: '生活辨方向 · 东南西北',
      prompt: sCase.prompt,
      interaction: { kind: 'choice', options: ['东', '南', '西', '北'] },
      answer: sCase.ans,
      visual: { type: 'direction-compass', data: { highlight: 'N' } },
      hints: [sCase.h1, sCase.h2, sCase.h3],
      explanation: `${sCase.h1}${sCase.h3}`,
      parentNote: '最有效的方法就是让孩子站起身实际转一转身体，比凭空想象记得牢！'
    });

    // Q2: 互动校园寻宝图走格子！
    const walkChallenges = [
      {
        start: [2, 2] as [number, number],
        target: [0, 3] as [number, number],
        targetName: '图书馆',
        targetEmoji: '📚',
        instructions: '从操场出发，先向【北】走 2 格，再向【东】走 1 格，找到图书馆！'
      },
      {
        start: [2, 2] as [number, number],
        target: [3, 0] as [number, number],
        targetName: '小花园',
        targetEmoji: '🌻',
        instructions: '从操场出发，先向【西】走 2 格，再向【南】走 1 格，找到小花园！'
      },
      {
        start: [2, 2] as [number, number],
        target: [1, 4] as [number, number],
        targetName: '科学屋',
        targetEmoji: '🔭',
        instructions: '从操场出发，先向【东】走 2 格，再向【北】走 1 格，找到科学屋！'
      }
    ];
    const walk = pick(walkChallenges);
    qs.push({
      id: uid('u5'),
      unitId: 'unit5-direction',
      stage,
      tag: '互动寻宝 · 校园路线图',
      prompt: `记住地图口诀“上北下南、左西右东”！请你点击方向按钮控制狐小算走格子：${walk.instructions}`,
      interaction: {
        kind: 'campus-walk',
        start: walk.start,
        target: walk.target,
        targetName: walk.targetName,
        targetEmoji: walk.targetEmoji,
        instructions: walk.instructions
      },
      answer: `${walk.target[0]},${walk.target[1]}`,
      hints: [
        '地图上：向上是北、向下是南、向左是西、向右是东！',
        `看清楚题目指令：${walk.instructions}`,
        `一步一步点击对应的方向按钮，走到 ${walk.targetEmoji}${walk.targetName} 所在的格子就过关啦！`
      ],
      explanation: `按照“上北下南、左西右东”一步步移动，就能精准到达 ${walk.targetName}！`,
      parentNote: '2025新版北师大二上新增综合实践《画校园路线图》核心互动！让孩子边点边大声说出方向。'
    });

    // Q3: 相对位置判断（A在B的哪面）
    qs.push({
      id: uid('u5'),
      unitId: 'unit5-direction',
      stage,
      tag: '参照物核心 · 谁在谁的哪面',
      prompt: '在校园地图（上北下南、左西右东）上，操场在正中间，教学楼在操场的上面，校门在操场的下面，食堂在操场的左面。请问：【操场】在【教学楼】的哪一面？',
      interaction: { kind: 'choice', options: ['南面', '北面', '东面', '西面'] },
      answer: '南面',
      visual: { type: 'direction-compass', data: { center: '操场', N: '教学楼', S: '校门', W: '食堂', E: '体育馆' } },
      hints: [
        '小心参照物陷阱！题目问的是“操场在【教学楼】的哪面”，我们要先站到谁的身上看？',
        '站到【教学楼】上面往下看，操场在教学楼的下边！',
        '地图上是“上北下南”，下边就是南面！所以操场在教学楼的南面。'
      ],
      explanation: '以“在”字后面的【教学楼】为观察点，操场位于教学楼的下方，即南面。',
      parentNote: '教孩子一个超实用口诀：“问 A 在 B 的哪面，小脚站到 B 上看！”'
    });

    // Q4: 反向回家路线
    const goDir = pick([
      { go: '向东走 300 米，再向北走 200 米', back: '先向南走 200 米，再向西走 300 米', wrong1: '先向北走 200 米，再向东走 300 米', wrong2: '先向西走 200 米，再向南走 300 米', wrong3: '先向东走 300 米，再向南走 200 米' },
      { go: '向西走 100 米，再向南走 400 米', back: '先向北走 400 米，再向东走 100 米', wrong1: '先向南走 400 米，再向西走 100 米', wrong2: '先向东走 400 米，再向北走 100 米', wrong3: '先向北走 100 米，再向东走 400 米' }
    ]);
    qs.push({
      id: uid('u5'),
      unitId: 'unit5-direction',
      stage,
      tag: '路线规划 · 原路返回',
      prompt: `淘气从家去学校，先${goDir.go}。放学原路回家时，他应该怎么走？`,
      interaction: {
        kind: 'choice',
        options: shuffle([goDir.back, goDir.wrong1, goDir.wrong2, goDir.wrong3])
      },
      answer: goDir.back,
      hints: [
        '原路返回有两大秘诀：顺序要倒过来，方向也要变成相反方向！',
        '最后走的那一段，回家时要最先走，而且东变西、西变东、北变南、南变北。',
        `所以回家路线是：${goDir.back}！`
      ],
      explanation: `原路返回要“先退后一段，方向全相反”，因此是：${goDir.back}。`,
      parentNote: '在纸上画个“L”形箭头再倒着描一遍，孩子马上理解为什么顺序和方向都要反过来！'
    });
  } else {
    // Challenge stage
    // Q1: 顺时针旋转方向规律
    qs.push({
      id: uid('u5c'),
      unitId: 'unit5-direction',
      stage,
      tag: '思维提优 · 方向旋转仪',
      prompt: '指南针上的方向按顺时针顺序排成一圈：东 → 南 → 西 → 北。如果狐小算现在面向【南】，它向【右】转一下，现在面向什么方向？',
      interaction: { kind: 'choice', options: ['西', '东', '北', '南'] },
      answer: '西',
      visual: { type: 'direction-compass', data: { highlight: 'S' } },
      hints: [
        '向右转就是顺时针转一格（像钟表指针那样转）！',
        '看顺时针顺序：东 → 南 → 西 → 北。',
        '从“南”顺时针走一格，正好对着“西”！'
      ],
      explanation: '按“东→南→西→北”顺时针排列，向右转 1 次就是顺时针转 1 格，从南转到西。',
      parentNote: '让孩子面向南（可把地图倒过来或站起身），伸出右手比划，体会“面向南时左东右西”。'
    });

    // Q2: 多步移动后的相对位置（综合坐标思维）
    qs.push({
      id: uid('u5c'),
      unitId: 'unit5-direction',
      stage,
      tag: '思维挑战 · 抵消与净位移',
      prompt: '一只小蚂蚁在格子纸上爬：先向东爬 4 格，再向北爬 3 格，接着向西爬 4 格。现在小蚂蚁在起点的哪一面、距离几格？',
      interaction: {
        kind: 'choice',
        options: shuffle(['北面 3 格', '东面 4 格', '南面 3 格', '回到起点'])
      },
      answer: '北面 3 格',
      hints: [
        '向东爬 4 格，后来又向西爬了 4 格，东西方向上发生了什么神奇的事？',
        '东 4 格和西 4 格正好互相抵消啦！',
        '只剩下向北爬的 3 格，所以现在正好在起点的北面 3 格！'
      ],
      explanation: '向东 4 格与向西 4 格正好抵消，最终只向北移动了 3 格，位于起点北面 3 格处。',
      parentNote: '这是非常优雅的空间坐标与方向抵消启蒙题，可在方格纸上画路线验证！'
    });

    // Q3: 互动复杂路径校园寻宝
    qs.push({
      id: uid('u5c'),
      unitId: 'unit5-direction',
      stage,
      tag: '寻宝大师 · 综合导航',
      prompt: '宝箱藏在【校门南侧的秘密角落】的对角！请你按线索操作：从操场出发，向【南】走 2 格，再向【东】走 2 格，拿到宝箱吧！',
      interaction: {
        kind: 'campus-walk',
        start: [2, 2],
        target: [4, 4],
        targetName: '秘密宝箱',
        targetEmoji: '💎',
        instructions: '从操场向南走 2 格，再向东走 2 格'
      },
      answer: '4,4',
      hints: [
        '地图下边是南，右边是东。',
        '点两次“南（向下）”，再点两次“东（向右）”！',
        '走到最右下角就能拿到 💎 秘密宝箱啦！'
      ],
      explanation: '向下（南）走 2 格，再向右（东）走 2 格，到达右下角 (4, 4) 宝藏点！',
      parentNote: '完成后可追问孩子：“如果从宝箱回操场，要怎么走？”巩固逆向路线思维。'
    });
  }

  return qs;
}

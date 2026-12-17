import type { MathQuestion, StageKind } from '../../types';
import {
  fmtDec,
  formatFrac,
  makeDecimalOptions,
  makeNumericOptions,
  makeUniqueOptions,
  pick,
  randInt,
  shuffle,
  uid
} from './helpers';

type QBuilder = () => MathQuestion;

function runPool(builders: QBuilder[], count = 5): MathQuestion[] {
  const picked = shuffle(builders);
  const out: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    out.push(picked[i % picked.length]());
  }
  return out;
}

function choiceQ(
  unitId: string,
  stage: StageKind,
  tag: string,
  prompt: string,
  answer: string,
  options: string[],
  hints: [string, string, string],
  explanation: string,
  parentNote: string,
  olympiadTopic?: string
): MathQuestion {
  return {
    id: uid(olympiadTopic ?? unitId),
    unitId,
    ...(olympiadTopic ? { olympiadTopic } : {}),
    stage,
    tag,
    prompt,
    interaction: { kind: 'choice', options },
    answer,
    hints,
    explanation,
    parentNote
  };
}

function numQ(
  unitId: string,
  stage: StageKind,
  tag: string,
  prompt: string,
  answer: string,
  hints: [string, string, string],
  explanation: string,
  parentNote: string,
  opts?: {
    unit?: string;
    allowDecimal?: boolean;
    allowNegative?: boolean;
    allowFraction?: boolean;
    acceptableAnswers?: string[];
    olympiadTopic?: string;
  }
): MathQuestion {
  return {
    id: uid(opts?.olympiadTopic ?? unitId),
    unitId,
    ...(opts?.olympiadTopic ? { olympiadTopic: opts.olympiadTopic } : {}),
    stage,
    tag,
    prompt,
    interaction: {
      kind: 'number-input',
      unit: opts?.unit,
      allowDecimal: opts?.allowDecimal,
      allowNegative: opts?.allowNegative,
      allowFraction: opts?.allowFraction
    },
    answer,
    acceptableAnswers: opts?.acceptableAnswers,
    hints,
    explanation,
    parentNote
  };
}

// ======================= 2B 二年级下册 =======================
export function generateGrade2BUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '2B-u1': {
      // 除法（有余数的除法）
      const pool: QBuilder[] = [
        () => {
          const d = randInt(4, 9);
          const q = randInt(3, 8);
          const r = randInt(1, d - 1);
          const n = d * q + r;
          return choiceQ(
            unitId, stage, '有余数除法',
            `计算：${n} ÷ ${d} = （ ）`,
            `${q}……${r}`,
            makeUniqueOptions(`${q}……${r}`, [`${q - 1}……${r + d}`, `${q}……${r + 1}`, `${q + 1}……${Math.max(1, r - 1)}`]),
            ['想一想哪句乘法口诀最接近被除数且不超过它？', `试商 ${q}：${d} × ${q} = ${d * q}。`, `${n} − ${d * q} = ${r}，且 ${r} < ${d}，所以是 ${q}……${r}。`],
            `${d} × ${q} = ${d * q}，${n} − ${d * q} = ${r}，余数 ${r} 小于除数 ${d}，结果是 ${q}……${r}。`,
            '提醒孩子每次算完都检查“余数必须比除数小”。'
          );
        },
        () => {
          const d = randInt(5, 9);
          const ans = d - 1;
          return numQ(
            unitId, stage, '余数与除数关系',
            `在算式 □ ÷ ${d} = 6……△ 中，余数 △ 最大可以是几？`,
            String(ans),
            ['余数和除数之间有什么铁律？', `余数一定要比除数 ${d} 小。`, `比 ${d} 小的最大整数是 ${d} − 1 = ${ans}。`],
            `因为余数必须小于除数 ${d}，所以余数最大是 ${d} − 1 = ${ans}。`,
            '可以顺便追问：此时被除数 □ 是多少？（6×除数+最大余数）'
          );
        },
        () => {
          const perBoat = randInt(4, 6);
          const full = randInt(4, 7);
          const rem = randInt(1, perBoat - 1);
          const kids = perBoat * full + rem;
          const boats = full + 1;
          return numQ(
            unitId, stage, '租船进一法',
            `${kids} 名同学去划船，每条船最多坐 ${perBoat} 人，至少要租几条船？`,
            String(boats),
            ['先算能坐满几条船，还剩几个人？', `${kids} ÷ ${perBoat} = ${full}（条）……${rem}（人）。`, `剩下的 ${rem} 个人也要划船，需要再租 1 条，共 ${full} + 1 = ${boats} 条！`],
            `${kids} ÷ ${perBoat} = ${full}（条）……${rem}（人），剩下的 ${rem} 人还需要 1 条船，共 ${boats} 条（进一法）。`,
            '让孩子说清为什么“不能把剩下的小朋友留在岸边”，真正理解进一法。',
            { unit: '条' }
          );
        },
        () => {
          const price = randInt(4, 8);
          const canBuy = randInt(3, 7);
          const rem = randInt(1, price - 1);
          const money = price * canBuy + rem;
          return numQ(
            unitId, stage, '买物去尾法',
            `每本笔记本 ${price} 元，小喵带了 ${money} 元，最多可以买几本笔记本？`,
            String(canBuy),
            ['剩下的零钱还够买一本吗？', `${money} ÷ ${price} = ${canBuy}（本）……${rem}（元）。`, `剩下 ${rem} 元不够 ${price} 元，所以只能买 ${canBuy} 本（去尾法）。`],
            `${money} ÷ ${price} = ${canBuy}（本）……${rem}（元），余下 ${rem} 元买不起第 ${canBuy + 1} 本，最多买 ${canBuy} 本。`,
            '把“租船进一法”和“买本子去尾法”放一起对比，孩子立刻就能分清！',
            { unit: '本' }
          );
        },
        () => {
          const r = randInt(3, 7);
          const minD = r + 1;
          const q = randInt(4, 7);
          const minN = q * minD + r;
          return numQ(
            unitId, stage, hard ? '反求最小被除数' : '反求最小除数',
            hard
              ? `在 □ ÷ ○ = ${q}……${r} 中，当除数 ○ 最小时，被除数 □ 是多少？`
              : `在 □ ÷ ○ = ${q}……${r} 中，除数 ○ 最小是多少？`,
            String(hard ? minN : minD),
            ['除数必须比余数大还是小？', `除数 ○ > ${r}，所以最小是 ${minD}。`, hard ? `被除数 = ${q} × ${minD} + ${r} = ${minN}。` : `比 ${r} 大的最小整数是 ${minD}。`],
            hard
              ? `余数是 ${r}，除数最小为 ${minD}，所以被除数 = ${q} × ${minD} + ${r} = ${minN}。`
              : `因为除数必须大于余数 ${r}，所以除数最小是 ${minD}。`,
            '这是二下期末高频压轴填空，用“被除数 = 商×除数+余数”一步验算。'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '2B-u2': {
      // 方向与位置（八个方向）
      const pairs: [string, string][] = [
        ['东北', '西南'], ['西南', '东北'], ['东南', '西北'], ['西北', '东南'],
        ['东', '西'], ['南', '北']
      ];
      const pool: QBuilder[] = [
        () => {
          const [a, b] = pick(pairs);
          return choiceQ(
            unitId, stage, '相对方向',
            `与「${a}」方向正好相对的是哪个方向？`,
            b,
            makeUniqueOptions(b, ['东北', '东南', '西北', '西南', '正东', '正北'].filter((x) => x !== a)),
            ['东和西相对，南和北相对。', `把「${a}」里的每个字都换成它的反义方向！`, `所以与「${a}」相对的是「${b}」。`],
            `因为东对西、南对北，所以「${a}」的对面正好是「${b}」。`,
            '教孩子“逐字取反”小技巧：东北→西南，东南→西北，1 秒记住！'
          );
        },
        () => {
          const cases = [
            { a: '图书馆', b: '操场', dir: '东北', rev: '西南' },
            { a: '教学楼', b: '校门', dir: '西北', rev: '东南' },
            { a: '公园', b: '医院', dir: '东南', rev: '西北' },
            { a: '邮局', b: '超市', dir: '西南', rev: '东北' }
          ];
          const c = pick(cases);
          return choiceQ(
            unitId, stage, '参照物互换',
            `地图上，${c.a}在${c.b}的「${c.dir}」方向，那么${c.b}在${c.a}的（ ）方向。`,
            c.rev,
            makeUniqueOptions(c.rev, ['东北', '东南', '西北', '西南']),
            ['站在“在”字后面的地点往外看！', `原来站在${c.b}看${c.a}是${c.dir}，现在反过来站在${c.a}看${c.b}。`, `方向正好相反，是「${c.rev}」方向。`],
            `参照物互换，方向完全相反，所以${c.b}在${c.a}的「${c.rev}」方向。`,
            '可以让孩子用手指在桌面摆两样小东西实际调换视角看一看。'
          );
        },
        () => {
          const corners = [
            { pos: '右上角', dir: '东北' },
            { pos: '右下角', dir: '东南' },
            { pos: '左上角', dir: '西北' },
            { pos: '左下角', dir: '西南' }
          ];
          const c = pick(corners);
          return choiceQ(
            unitId, stage, '地图八方位',
            `按“上北下南，左西右东”画地图，中心点的「${c.pos}」是哪个方向？`,
            c.dir,
            ['东北', '东南', '西北', '西南'],
            ['先看上下定南北，再看左右定东西。', `「${c.pos}」由哪两个基本方向夹在中间？`, `答案是「${c.dir}」方向。`],
            `地图上北下南、左西右东，所以${c.pos}是${c.dir}方向。`,
            '顺手提醒规范说法：习惯先说东西再说南北（东北/东南/西北/西南）。'
          );
        },
        () => {
          const face = pick([
            { facing: '北', left: '西', right: '东', back: '南' },
            { facing: '南', left: '东', right: '西', back: '北' },
            { facing: '东', left: '北', right: '南', back: '西' },
            { facing: '西', left: '南', right: '北', back: '东' }
          ]);
          const ask = pick(['left', 'right', 'back'] as const);
          const askCn = ask === 'left' ? '左面' : ask === 'right' ? '右面' : '后面';
          return choiceQ(
            unitId, stage, '面向方向辨左右',
            `小猫面向「${face.facing}」面站立，它的「${askCn}」是（ ）面。`,
            face[ask],
            ['东', '南', '西', '北'],
            ['站起来亲自转一转，顺时针顺序是：北→东→南→西！', `面向${face.facing}，想想右手边顺时针转一格是什么方向。`, `它的${askCn}是${face[ask]}面。`],
            `面向${face.facing}站立时，左面是${face.left}、右面是${face.right}、后面是${face.back}。`,
            '牢记顺时针口诀“北→东→南→西”，面向谁都能瞬间推出左右！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '2B-u3': {
      // 生活中的大数（万以内数）
      const pool: QBuilder[] = [
        () => {
          const th = randInt(2, 9);
          const h = randInt(1, 9);
          const t = randInt(1, 9);
          const o = randInt(1, 9);
          const val = th * 1000 + h * 100 + o;
          return choiceQ(
            unitId, stage, '数的组成',
            `由 ${th} 个千、${h} 个百和 ${o} 个一组成的数是（ ）。`,
            String(val),
            makeUniqueOptions(String(val), [String(th * 1000 + h * 100 + t * 10 + o), String(th * 1000 + o * 10 + h), String(th * 100 + h * 10 + o)]),
            ['哪一个数位没有提到？没有的数位要写 0 占位！', `千位写 ${th}，百位写 ${h}，十位写 0，个位写 ${o}。`, `合起来就是 ${val}。`],
            `十位上没有计数单位用 0 占位，所以这个数是 ${val}。`,
            '提醒孩子写大数时可以轻轻点出“千、百、十、个”四个小坑防止漏 0。'
          );
        },
        () => {
          const items = [
            { n: 3008, read: '三千零八', wrong: ['三千零零八', '三千八', '三千八百'] },
            { n: 5040, read: '五千零四十', wrong: ['五千零四', '五千四十', '五千零四零'] },
            { n: 7600, read: '七千六百', wrong: ['七千六百零零', '七千零六百', '七千六'] },
            { n: 4090, read: '四千零九十', wrong: ['四千九十', '四千零九', '四千零九零'] }
          ];
          const it = pick(items);
          return choiceQ(
            unitId, stage, '含0大数读法',
            `下面哪一个是对「${it.n}」的正确读法？`,
            it.read,
            makeUniqueOptions(it.read, it.wrong),
            ['中间有一个或连续两个 0 只读一个“零”。', '末尾的 0 不管有几个都不读！', `所以 ${it.n} 读作“${it.read}”。`],
            `按万以内数的读法规则，${it.n} 读作「${it.read}」。`,
            '可以让孩子顺便写一写相反的“听读法写数字”。'
          );
        },
        () => {
          const a = randInt(1000, 8999);
          const b = a + randInt(10, 400);
          const c = randInt(700, 999);
          const d = b + randInt(50, 300);
          return choiceQ(
            unitId, stage, '大数比大小',
            `把 ${a}、${c}、${d}、${b} 比大小，其中最大的数是（ ）。`,
            String(d),
            shuffle([String(a), String(b), String(c), String(d)]),
            ['先比位数，位数多的数一定大！', '位数相同时，从最高位（千位）起一位一位往下比。', `最大的是 ${d}。`],
            `四位数大于三位数，再依次比较千位、百位，最大的是 ${d}。`,
            '顺便考考孩子最小的数是哪一个（三位数一定小于四位数）。'
          );
        },
        () => {
          const hundreds = randInt(2, 9);
          const ans = hundreds * 1000;
          return numQ(
            unitId, stage, '满十进一计数',
            `10 个一百是一千，那么 ${hundreds} 个一千是多少？`,
            String(ans),
            ['1 个一千是 1000。', `${hundreds} 个一千就是在千位上写 ${hundreds}。`, `答案是 ${ans}。`],
            `${hundreds} 个一千合起来是 ${ans}。`,
            '可以延伸问：10 个一千是多少？（10000，一万）'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '2B-u4': {
      // 测量（分米、毫米与千米）
      const pool: QBuilder[] = [
        () => {
          const dm = randInt(2, 9);
          return numQ(
            unitId, stage, '分米与厘米换算',
            `${dm} 分米 = （ ）厘米`,
            String(dm * 10),
            ['1 分米等于多少厘米？', '1 分米 = 10 厘米。', `${dm} × 10 = ${dm * 10} 厘米。`],
            `因为 1 分米 = 10 厘米，所以 ${dm} 分米 = ${dm * 10} 厘米。`,
            '用直尺指一指 0 到 10 厘米就是 1 分米。',
            { unit: '厘米' }
          );
        },
        () => {
          const cm = randInt(2, 8);
          const mm = randInt(2, 9);
          const totalMm = cm * 10 + mm;
          return numQ(
            unitId, stage, '厘米与毫米换算',
            `${cm} 厘米 ${mm} 毫米 = （ ）毫米`,
            String(totalMm),
            ['1 厘米等于 10 毫米。', `先把 ${cm} 厘米换成 ${cm * 10} 毫米。`, `${cm * 10} + ${mm} = ${totalMm} 毫米。`],
            `${cm} 厘米 = ${cm * 10} 毫米，加上 ${mm} 毫米一共 ${totalMm} 毫米。`,
            '让孩子看看直尺上 1 厘米中间密密麻麻的 10 个小格。',
            { unit: '毫米' }
          );
        },
        () => {
          const km = randInt(2, 8);
          const m = randInt(1, 9) * 100;
          const total = km * 1000 + m;
          return numQ(
            unitId, stage, '千米与米换算',
            `${km} 千米 ${m} 米 = （ ）米`,
            String(total),
            ['1 千米等于多少米？', '1 千米 = 1000 米，千万别写成 100 米！', `${km * 1000} + ${m} = ${total} 米。`],
            `1 千米 = 1000 米，所以 ${km} 千米 ${m} 米 = ${total} 米。`,
            '千米（km）和米（m）之间是“千进率”，其余相邻长度单位是“十进率”。',
            { unit: '米' }
          );
        },
        () => {
          const items = [
            { q: '一张银行卡的厚度大约是 1（ ）。', a: '毫米' },
            { q: '一支新铅笔的长度大约是 2（ ）。', a: '分米' },
            { q: '高铁每小时大约行驶 300（ ）。', a: '千米' },
            { q: '教室门的高度大约是 2（ ）。', a: '米' }
          ];
          const it = pick(items);
          return choiceQ(
            unitId, stage, '选对长度单位',
            it.q,
            it.a,
            ['毫米', '厘米', '分米', '米', '千米'].filter((u) => u === it.a || u !== '厘米').slice(0, 4),
            ['想想生活中 1 毫米、1 分米、1 米、1 千米各有多长！', '银行卡约 1 毫米，一拃约 1 分米，门高约 2 米，城市间距离用千米。', `最合适的是「${it.a}」。`],
            `结合生活常识判断，正确答案是「${it.a}」。`,
            '可以拿身边真实物体让孩子用手比划一下长度。'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '2B-u5': {
      // 三位数加与减及验算
      const pool: QBuilder[] = [
        () => {
          const a = randInt(165, 488);
          const b = randInt(156, 479);
          const ans = a + b;
          return numQ(
            unitId, stage, '三位数连续进位加',
            `列竖式计算：${a} + ${b} = ?`,
            String(ans),
            ['相同数位对齐，从个位加起，满十向前一位进 1！', `个位 ${a % 10} + ${b % 10} = ${(a % 10) + (b % 10)}。`, `正确答案是 ${ans}，可以用 ${ans} − ${b} 验算！`],
            `${a} + ${b} = ${ans}。验算：${ans} − ${b} = ${a}，正确！`,
            '建议孩子在草稿纸上标出小小的进位“1”，算完用减法验算。'
          );
        },
        () => {
          const hundred = randInt(4, 9) * 100;
          const b = randInt(123, hundred - 115);
          const ans = hundred - b;
          return numQ(
            unitId, stage, '整百数隔位退位减',
            `细心算一算：${hundred} − ${b} = ?`,
            String(ans),
            ['个位和十位都是 0，要从百位隔位借 1！', `百位借 1 后，十位变 9、个位变 10。`, `${hundred} − ${b} = ${ans}，验算 ${ans} + ${b} = ${hundred}！`],
            `隔位退位减：把 ${hundred} 看成 ${hundred / 100 - 1} 百 9 十 10 个去减 ${b}，得 ${ans}。`,
            '这是二下最容易出错的题型！教孩子“用加法验算”能把错题率降到几乎为 0。'
          );
        },
        () => {
          const a = randInt(320, 780);
          const b = randInt(145, 295);
          const ans = a - b;
          return choiceQ(
            unitId, stage, '加减法验算',
            `检验「${a} − ${b} = ${ans}」算得对不对，下面哪种验算方法最正确？`,
            `${ans} + ${b} = ${a}`,
            makeUniqueOptions(`${ans} + ${b} = ${a}`, [`${a} + ${b} = ${a + b}`, `${b} − ${ans}`, `${a} + ${ans}`]),
            ['减法中：被减数 − 减数 = 差。', '验算减法可以用“差 + 减数 = 被减数”或“被减数 − 差 = 减数”。', `所以用 ${ans} + ${b} = ${a} 来验算！`],
            `因为 差 + 减数 = 被减数，所以 ${ans} + ${b} = ${a} 是正确的验算方法。`,
            '养成顺手验算习惯，到五六年级都受益无穷。'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '2B-u6': {
      // 认识图形（角与长正方形）
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '角的本质',
          '用一个 5 倍放大镜去观察一个角，这个角的大小会（ ）。',
          '保持不变',
          ['保持不变', '变大 5 倍', '变小 5 倍', '变成直角'],
          ['角的大小由什么决定？', '角的大小只看两条边张开的口子大不大，和边的长短无关！', '放大镜只拉长了边，张口没变，所以大小保持不变！'],
          '角的大小与边的长短无关，只与两边张开的程度有关，所以放大镜下角的大小不变。',
          '这是二年级到四年级必考经典概念题！'
        ),
        () => {
          const item = pick([
            { name: '比直角小的角', ans: '锐角' },
            { name: '和三角尺最大角一样大的角', ans: '直角' },
            { name: '比直角大、比平角小的角', ans: '钝角' }
          ]);
          return choiceQ(
            unitId, stage, '锐角直角钝角',
            `${item.name}叫做（ ）。`,
            item.ans,
            ['锐角', '直角', '钝角', '周角'],
            ['用三角尺上的直角比一比：锐角尖尖的小于直角，钝角张得大大于直角。', `正确答案是「${item.ans}」。`, `记住大小顺序：锐角 < 直角 < 钝角！`],
            `按角的分类：锐角 < 直角 < 钝角，所以是「${item.ans}」。`,
            '可以让孩子用两根铅笔摆出锐角、直角、钝角。'
          );
        },
        () => {
          const h = randInt(5, 9);
          const w = h + randInt(3, 6);
          return numQ(
            unitId, stage, '长方形剪最大正方形',
            `从一张长 ${w} 厘米、宽 ${h} 厘米的长方形纸上剪下一个最大的正方形，这个正方形的边长是（ ）厘米。`,
            String(h),
            ['正方形四条边要一样长，边长能超过长方形的宽吗？', `最大正方形的边长等于原来长方形较短的那条边（宽）。`, `所以边长是 ${h} 厘米！`],
            `在长方形中剪最大正方形，边长由原来的宽决定，因此是 ${h} 厘米。`,
            '可以拿一张草稿纸折一个等腰直角三角形剪下来亲自验证！',
            { unit: '厘米' }
          );
        },
        () => choiceQ(
          unitId, stage, '四边形特征',
          '关于长方形、正方形和平行四边形，下列说法正确的是（ ）。',
          '正方形的四条边都相等，四个角都是直角',
          [
            '正方形的四条边都相等，四个角都是直角',
            '平行四边形的四个角一定都是直角',
            '长方形的四条边都相等',
            '三角尺上有两个直角'
          ],
          ['想想长方形、正方形、平行四边形各自的边和角！', '长方形对边相等、4个直角；正方形4边相等、4个直角；平行四边形对边相等但不一定有直角。', '第一项完全正确！'],
          '正方形具有“四条边都相等且四个角都是直角”的特征。',
          '用拉动吸管框的方式，可以让孩子一眼看懂长方形拉斜就变成平行四边形！'
        )
      ];
      return runPool(pool, 5);
    }

    case '2B-u7': {
      // 时、分、秒
      const pool: QBuilder[] = [
        () => {
          const h = randInt(1, 3);
          const m = randInt(10, 45);
          const total = h * 60 + m;
          return numQ(
            unitId, stage, '时与分换算',
            `${h} 时 ${m} 分 = （ ）分`,
            String(total),
            ['1 小时等于 60 分钟！', `${h} 时 = ${h * 60} 分。`, `${h * 60} + ${m} = ${total} 分。`],
            `因为 1 时 = 60 分，所以 ${h} 时 ${m} 分 = ${h * 60} + ${m} = ${total} 分。`,
            '强调时间是 60 进制，不是 100 进制！',
            { unit: '分' }
          );
        },
        () => {
          const startH = randInt(7, 10);
          const startM = pick([20, 25, 30, 35, 40, 45]);
          const dur = pick([25, 35, 40, 45, 50]);
          const endTotal = startH * 60 + startM + dur;
          const endH = Math.floor(endTotal / 60);
          const endM = endTotal % 60;
          const endStr = `${endH}:${String(endM).padStart(2, '0')}`;
          return numQ(
            unitId, stage, '计算经过时间',
            `小喵从 ${startH}:${String(startM).padStart(2, '0')} 开始看书，看到 ${endStr} 结束，一共看了多少分钟？`,
            String(dur),
            ['可以用“分段凑整点”的方法算！', `先算从 ${startH}:${String(startM).padStart(2, '0')} 到 ${startH + 1}:00 过了 ${60 - startM} 分钟。`, `再加上整点后的 ${endM} 分钟，一共 ${dur} 分钟！`],
            `分段计算：到整点经过 ${60 - startM} 分，整点后再过 ${endM} 分，合起来 ${dur} 分钟。`,
            '教孩子画一条时间小河标上整点桥，跨小时计算永不出错！',
            { unit: '分' }
          );
        },
        () => {
          const big = randInt(2, 9);
          return numQ(
            unitId, stage, '钟面分针刻度',
            `钟面上分针从 12 走到数字 ${big}，一共经过了多少分钟？`,
            String(big * 5),
            ['分针每走 1 大格是多少分钟？', '1 大格 = 5 分钟！', `${big} × 5 = ${big * 5} 分钟。`],
            `分针走 1 大格是 5 分，走到数字 ${big} 走了 ${big} 大格，${big} × 5 = ${big * 5} 分钟。`,
            '可以结合 5 的乘法口诀一起记钟面！',
            { unit: '分' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '2B-u8': {
      // 调查与记录
      const pool: QBuilder[] = [
        () => {
          const zheng = randInt(2, 6);
          const rem = randInt(1, 4);
          const total = zheng * 5 + rem;
          return numQ(
            unitId, stage, '“正”字统计',
            `班里评选吉祥物，小橘猫得了 ${zheng} 个完整的“正”字外加 ${rem} 画，小橘猫一共得了多少票？`,
            String(total),
            ['一个完整的“正”字有几画？', `1 个“正”字 = 5 票，${zheng} 个就是 ${zheng} × 5 = ${zheng * 5} 票。`, `再加上多出的 ${rem} 画：${zheng * 5} + ${rem} = ${total} 票。`],
            `${zheng} × 5 + ${rem} = ${total}（票）。`,
            '“正”字记录法刚好用到 5 的乘法口诀，既整齐又好数！',
            { unit: '票' }
          );
        },
        () => {
          const a = randInt(12, 22);
          const b = randInt(8, 16);
          const c = randInt(6, 14);
          const total = a + b + c;
          return numQ(
            unitId, stage, '汇总调查数据',
            `二（1）班同学每人选 1 种最爱的水果：草莓 ${a} 人、西瓜 ${b} 人、芒果 ${c} 人，一共调查了多少名同学？`,
            String(total),
            ['把三种水果的人数全部加起来！', `${a} + ${b} = ${a + b}。`, `${a + b} + ${c} = ${total} 人。`],
            `参与调查的总人数 = ${a} + ${b} + ${c} = ${total}（人）。`,
            '可以追问：最受欢迎和最不受欢迎的相差多少人？',
            { unit: '人' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade2BOlympiad(unitId, stage);
  }
}

export function generateGrade2BOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '2B-oly-remainder': {
      const pool: QBuilder[] = [
        () => {
          const colors = ['红', '黄', '蓝', '绿'];
          const period = pick([3, 4]);
          const seq = colors.slice(0, period);
          const n = randInt(16, 35);
          const rem = n % period;
          const ans = rem === 0 ? seq[period - 1] : seq[rem - 1];
          return choiceQ(
            'olympiad', stage, '彩灯周期问题',
            `走廊彩灯按「${seq.join('、')}、${seq.join('、')}……」的规律排列，第 ${n} 盏灯是什么颜色？`,
            `${ans}色`,
            seq.map((c) => `${c}色`),
            [`先找每组有几盏灯：每 ${period} 盏为一周期。`, `用除法：${n} ÷ ${period} = ${Math.floor(n / period)}（组）……${rem}（盏）。`, rem === 0 ? `没有余数就是每组最后一盏：${ans}色！` : `余数是 ${rem}，就是每组第 ${rem} 盏：${ans}色！`],
            `${n} ÷ ${period} = ${Math.floor(n / period)}……${rem}，所以第 ${n} 盏是${ans}色。`,
            '重点强调“余数为 0 对应每组最后一个”！',
            topic
          );
        },
        () => {
          const period = 4;
          const n = randInt(17, 30);
          const groups = Math.floor(n / period);
          const rem = n % period;
          const redCount = groups * 2 + Math.min(rem, 2);
          return numQ(
            'olympiad', stage, '周期内统计个数',
            `珠子按「红、红、黄、蓝、红、红、黄、蓝……」串成一串，前 ${n} 颗珠子里一共有多少颗红珠子？`,
            String(redCount),
            ['每组 4 颗里有几颗红珠子？（2 颗）', `${n} ÷ 4 = ${groups}（组）……${rem}（颗）。`, `完整组有 ${groups}×2 = ${groups * 2} 颗红珠，余下 ${rem} 颗里有 ${Math.min(rem, 2)} 颗红珠，共 ${redCount} 颗！`],
            `${n} ÷ 4 = ${groups}（组）……${rem}（颗），红珠总数 = ${groups}×2 + ${Math.min(rem, 2)} = ${redCount}（颗）。`,
            '把周期分组画出来，孩子一眼就能数清余数里有几颗红珠！',
            { unit: '颗', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '2B-oly-clock': {
      const pool: QBuilder[] = [
        () => {
          const movieH = randInt(9, 15);
          const movieM = pick([10, 15, 20]);
          const walk = pick([25, 30, 35]);
          const totalMin = movieH * 60 + movieM - walk;
          const outH = Math.floor(totalMin / 60);
          const outM = totalMin % 60;
          const ans = `${outH}:${String(outM).padStart(2, '0')}`;
          return choiceQ(
            'olympiad', stage, '时间倒推',
            `电影 ${movieH}:${String(movieM).padStart(2, '0')} 开场，从家走到影院要 ${walk} 分钟，最晚几点从家出发？`,
            ans,
            makeUniqueOptions(ans, [
              `${movieH}:${String((movieM + walk) % 60).padStart(2, '0')}`,
              `${outH}:${String((outM + 10) % 60).padStart(2, '0')}`,
              `${outH - 1}:${String(outM).padStart(2, '0')}`
            ]),
            ['提前出发要往前减时间！', `先倒退 ${movieM} 分钟到 ${movieH}:00，还要再往前倒退 ${walk - movieM} 分钟。`, `60 − ${walk - movieM} = ${outM}，所以是 ${ans}！`],
            `把 ${movieH}:${String(movieM).padStart(2, '0')} 倒推 ${walk} 分钟，借 1 小时当 60 分钟，得 ${ans}。`,
            '借 1 小时 = 60 分钟，是时间减法的核心。',
            topic
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '2B-oly-digits': {
      const pool: QBuilder[] = [
        () => {
          const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((a, b) => a - b);
          const [d1, d2, d3] = digits;
          const min4 = d1 * 1000 + d2 * 10 + d3;
          const max4 = d3 * 1000 + d2 * 100 + d1 * 10;
          const askMin = Math.random() > 0.5;
          return numQ(
            'olympiad', stage, '数位组最大最小数',
            `用数字卡片 0、${d1}、${d2}、${d3} 组成不重复的四位数，${askMin ? '最小' : '最大'}的四位数是多少？`,
            String(askMin ? min4 : max4),
            [
              askMin ? '最高位（千位）不能放 0！' : '要把最大的数字放千位，依次从大到小排！',
              askMin ? `千位放最小的非零数 ${d1}，百位放 0！` : `千位放 ${d3}，百位放 ${d2}，十位放 ${d1}，个位放 0。`,
              `答案是 ${askMin ? min4 : max4}！`
            ],
            askMin
              ? `千位放最小非零数 ${d1}，百位放 0，其余从小到大排，得 ${min4}。`
              : `从大到小依次排列各位数字，最大四位数是 ${max4}。`,
            '0 不能站最高位，但可以紧跟在百位上让数变最小！',
            { olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 2B-oly-angles 数角与图形计数
      const pool: QBuilder[] = [
        () => {
          const rays = randInt(4, 6);
          const small = rays - 1;
          const total = (small * (small + 1)) / 2;
          return numQ(
            'olympiad', stage, '有序数角',
            `从一个顶点引出 ${rays} 条射线（形成 ${small} 个相邻的基本小角），图中一共有多少个角？`,
            String(total),
            ['别漏掉两个、三个小角拼成的大角！', `按 1 + 2 + … + ${small} 有序相加！`, `1 到 ${small} 相加一共是 ${total} 个角！`],
            `基本小角有 ${small} 个，角总数 = 1 + 2 + … + ${small} = ${total}（个）。`,
            '和孩子画扇形射线，亲自按“单个→两拼→三拼”数一遍！',
            { unit: '个', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

// ======================= 3A 三年级上册 =======================
export function generateGrade3AUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '3A-u1': {
      // 混合运算
      const pool: QBuilder[] = [
        () => {
          const a = randInt(12, 45);
          const b = randInt(3, 9);
          const c = randInt(3, 9);
          const ans = a + b * c;
          return numQ(
            unitId, stage, '先乘后加',
            `脱式计算：${a} + ${b} × ${c} = ?`,
            String(ans),
            ['算式里有加法和乘法，先算哪一步？', `先算乘法：${b} × ${c} = ${b * c}。`, `再算加法：${a} + ${b * c} = ${ans}。`],
            `无括号时先乘除后加减：${a} + ${b} × ${c} = ${a} + ${b * c} = ${ans}。`,
            '防止孩子从左到右直接把前两个数加起来！'
          );
        },
        () => {
          const b = randInt(3, 9);
          const c = randInt(4, 9);
          const a = randInt(b * c + 5, 95);
          const ans = a - b * c;
          return numQ(
            unitId, stage, '先乘后减',
            `脱式计算：${a} − ${b} × ${c} = ?`,
            String(ans),
            ['先算乘法还是减法？', `先算 ${b} × ${c} = ${b * c}。`, `再用 ${a} − ${b * c} = ${ans}。`],
            `先算乘法再算减法：${a} − ${b * c} = ${ans}。`,
            '写脱式时提醒把还没算的“${a} −”照抄在前面。'
          );
        },
        () => {
          const d = randInt(3, 8);
          const q = randInt(4, 9);
          const part1 = randInt(10, d * q - 6);
          const part2 = d * q - part1;
          return numQ(
            unitId, stage, '小括号优先',
            `脱式计算：(${part1} + ${part2}) ÷ ${d} = ?`,
            String(q),
            ['看到小括号先算哪里？', `先算括号里：${part1} + ${part2} = ${d * q}。`, `再算除法：${d * q} ÷ ${d} = ${q}。`],
            `有小括号先算括号内：(${part1} + ${part2}) ÷ ${d} = ${d * q} ÷ ${d} = ${q}。`,
            '可以延伸问：如果去掉小括号结果会变吗？'
          );
        },
        () => {
          const a = randInt(15, 35);
          const d = randInt(3, 8);
          const q = randInt(4, 9);
          const b = d * q;
          const ans = hard ? a - q : a + q;
          return numQ(
            unitId, stage, '先除后加减',
            `计算：${a} ${hard ? '−' : '+'} ${b} ÷ ${d} = ?`,
            String(ans),
            ['除法和加减在一起，先算除法！', `先算 ${b} ÷ ${d} = ${q}。`, `再算 ${a} ${hard ? '−' : '+'} ${q} = ${ans}。`],
            `先算除法 ${b} ÷ ${d} = ${q}，再算 ${a} ${hard ? '−' : '+'} ${q} = ${ans}。`,
            '四则混合顺序口诀：有括号先括号，无括号先乘除后加减！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3A-u2': {
      // 观察物体
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '长方体最多见几个面',
          '站在任意一个位置观察一个长方体纸箱，一次最多能同时看到它的（ ）个面。',
          '3 个面',
          ['1 个面', '2 个面', '3 个面', '4 个面'],
          ['拿一个纸巾盒或书本站在斜上方角落看一看！', '最多能看到上面、前面、右面这三个相邻面。', '答案是 3 个面！'],
          '站在长方体一角的斜上方，一次最多同时看到 3 个相邻的面。',
          '拿家里真实的牙膏盒或纸巾盒让孩子转圈看，永远不会忘！'
        ),
        () => choiceQ(
          unitId, stage, '相对位置观察',
          '桌子上左边放着水杯，右边放着台灯。如果小猫走到桌子「对面」往回看，它看到的是（ ）。',
          '水杯在右，台灯在左',
          ['水杯在右，台灯在左', '水杯在左，台灯在右', '只能看到水杯', '台灯在水杯上面'],
          ['走到对面面对面看，左右手方向会怎样？', '对面视角左右正好相反！', '原来在左的水杯变成在右边，台灯变成在左边！'],
          '从相反方向观察两个物体，看到的左右位置正好相反。',
          '亲子面对面举起右手，立刻感受对面视角的左右互换！'
        ),
        () => choiceQ(
          unitId, stage, '圆柱体多视角',
          '从正上方往下观察一个竖直放着的圆柱形水杯，看到的平面图形是（ ）。',
          '圆形',
          ['圆形', '长方形', '正方形', '三角形'],
          ['想想水杯口是什么形状？', '从正上方俯视圆柱看到的是圆圆的杯口。', '答案是圆形！'],
          '竖直圆柱体从上面看是圆形，从正面和侧面看是长方形。',
          '再顺便问问孩子：球体从前后左右上面看分别是什么形状？（都是圆！）'
        )
      ];
      return runPool(pool, 5);
    }

    case '3A-u3': {
      // 加与减与里程表
      const pool: QBuilder[] = [
        () => {
          const monStart = randInt(120, 260);
          const monRun = randInt(80, 190);
          const tueRun = randInt(95, 220);
          const monEnd = monStart + monRun;
          const tueEnd = monEnd + tueRun;
          return numQ(
            unitId, stage, '里程表（二）当天行驶',
            `出租车周一早上出发时里程表是 ${monStart} 千米，周一晚上是 ${monEnd} 千米，周二晚上是 ${tueEnd} 千米。周二这一天行驶了多少千米？`,
            String(tueRun),
            ['当天行驶路程 = 当天晚上读数 − 前一天晚上读数！', `周二晚上读数 ${tueEnd}，前一天（周一晚上）读数是 ${monEnd}。`, `${tueEnd} − ${monEnd} = ${tueRun} 千米！`],
            `周二行驶里程 = ${tueEnd} − ${monEnd} = ${tueRun}（千米）。`,
            '画一条数轴标出每天晚上的读数点，两相邻点的差就是当天里程！',
            { unit: '千米' }
          );
        },
        () => {
          const total = randInt(600, 950);
          const b = randInt(135, 265);
          const c = randInt(125, 245);
          const ans = total - b - c;
          return numQ(
            unitId, stage, '连减与减两数和',
            `农场有 ${total} 棵白菜，第一车运走 ${b} 棵，第二车运走 ${c} 棵，还剩多少棵？`,
            String(ans),
            ['可以先算两车一共运走多少，再用总数减！', `两车共运走 ${b} + ${c} = ${b + c} 棵。`, `还剩 ${total} − ${b + c} = ${ans} 棵。`],
            `${total} − (${b} + ${c}) = ${total} − ${b + c} = ${ans}（棵）。`,
            '体会 a − b − c = a − (b + c) 的简算思路。',
            { unit: '棵' }
          );
        },
        () => {
          const ab = randInt(140, 290);
          const bc = randInt(130, 280);
          const ac = ab + bc;
          return numQ(
            unitId, stage, '起点为0路线里程',
            `高铁线路上，北京到保定 ${ab} 千米，北京到石家庄 ${ac} 千米（保定在中间），保定到石家庄有多少千米？`,
            String(bc),
            ['画出“北京—保定—石家庄”线段图！', `总长 ${ac} 千米减去前一段 ${ab} 千米。`, `${ac} − ${ab} = ${bc} 千米。`],
            `保定到石家庄的距离 = ${ac} − ${ab} = ${bc}（千米）。`,
            '画路线草图是解里程表问题的万能钥匙。',
            { unit: '千米' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3A-u4': {
      // 乘与除口算
      const pool: QBuilder[] = [
        () => {
          const base = randInt(2, 9);
          const mult = randInt(3, 9);
          const a = base * (Math.random() > 0.5 ? 10 : 100);
          const ans = a * mult;
          return numQ(
            unitId, stage, '整十整百乘法口算',
            `口算：${a} × ${mult} = ?`,
            String(ans),
            [`先算 ${base} × ${mult} = ${base * mult}！`, `数一数 ${a} 末尾有几个 0，添在后面！`, `答案是 ${ans}。`],
            `${base} × ${mult} = ${base * mult}，末尾补齐 0 得 ${ans}。`,
            '特别提醒 50×6=300 这种本身乘积带 0 的情况，不要少写 0！'
          );
        },
        () => {
          const t = randInt(1, 4);
          const o = randInt(2, 8);
          const a = t * 10 + o;
          const m = randInt(2, 4);
          const ans = a * m;
          return numQ(
            unitId, stage, '两位数乘一位数口算',
            `拆数口算：${a} × ${m} = ?`,
            String(ans),
            [`把 ${a} 拆成 ${t * 10} 和 ${o}！`, `${t * 10} × ${m} = ${t * 10 * m}，${o} × ${m} = ${o * m}。`, `合起来 ${t * 10 * m} + ${o * m} = ${ans}。`],
            `拆成整十和个位分别乘再相加：${t * 10 * m} + ${o * m} = ${ans}。`,
            '口算时从高位拆开算，比列竖式更快！'
          );
        },
        () => {
          const d = randInt(2, 4);
          const q1 = randInt(1, 3) * 10;
          const q2 = randInt(1, 4);
          const n = (q1 + q2) * d;
          return numQ(
            unitId, stage, '两位数除以一位数口算',
            `口算：${n} ÷ ${d} = ?`,
            String(q1 + q2),
            [`把 ${n} 拆成 ${q1 * d} 和 ${q2 * d} 分别除以 ${d}！`, `${q1 * d} ÷ ${d} = ${q1}，${q2 * d} ÷ ${d} = ${q2}。`, `${q1} + ${q2} = ${q1 + q2}。`],
            `${n} ÷ ${d} = ${q1 * d} ÷ ${d} + ${q2 * d} ÷ ${d} = ${q1} + ${q2} = ${q1 + q2}。`,
            '同样是位值拆分思维，正着乘、反着除一脉相承！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3A-u5': {
      // 周长
      const pool: QBuilder[] = [
        () => {
          const l = randInt(8, 22);
          const w = randInt(4, l - 2);
          const p = (l + w) * 2;
          return numQ(
            unitId, stage, '长方形周长',
            `一个长方形花坛长 ${l} 米、宽 ${w} 米，绕花坛走一圈（周长）是多少米？`,
            String(p),
            ['长方形周长 = (长 + 宽) × 2。', `先算长+宽 = ${l} + ${w} = ${l + w} 米。`, `再乘 2：${l + w} × 2 = ${p} 米！`],
            `长方形周长 = (${l} + ${w}) × 2 = ${p}（米）。`,
            '千万别忘了乘 2！',
            { unit: '米' }
          );
        },
        () => {
          const s = randInt(5, 18);
          const p = s * 4;
          return numQ(
            unitId, stage, hard ? '已知周长求边长' : '正方形周长',
            hard
              ? `一根长 ${p} 厘米的铁丝刚好围成一个正方形，这个正方形的边长是多少厘米？`
              : `一块正方形手帕边长是 ${s} 厘米，四周缝上花边需要多少厘米？`,
            String(hard ? s : p),
            ['正方形 4 条边一样长，周长 = 边长 × 4。', hard ? `边长 = 周长 ÷ 4 = ${p} ÷ 4。` : `周长 = ${s} × 4。`, `答案是 ${hard ? s : p} 厘米。`],
            hard ? `正方形边长 = ${p} ÷ 4 = ${s}（厘米）。` : `正方形周长 = ${s} × 4 = ${p}（厘米）。`,
            '正求乘 4，反求除以 4。',
            { unit: '厘米' }
          );
        },
        () => {
          const l = randInt(8, 16);
          const w = randInt(4, l - 2);
          const fence = l + w * 2;
          return numQ(
            unitId, stage, '靠墙围篱笆',
            `爷爷想靠一面足够长的墙围一个长 ${l} 米、宽 ${w} 米的长方形菜地（长边靠墙），最少需要多少米篱笆？`,
            String(fence),
            ['长边靠墙，需要围几条长、几条宽？', `只需围 1 条长和 2 条宽！`, `${l} + ${w} × 2 = ${fence} 米。`],
            `长边靠墙最省篱笆：${l} + ${w} + ${w} = ${fence}（米）。`,
            '画个草图标出墙壁，一眼看出省掉了最长那条边！',
            { unit: '米' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3A-u6': {
      // 多位数乘一位数笔算
      const pool: QBuilder[] = [
        () => {
          const h = randInt(1, 5);
          const o = randInt(3, 9);
          const a = h * 100 + o;
          const m = randInt(3, 8);
          const ans = a * m;
          return numQ(
            unitId, stage, '中间有0的乘法',
            `竖式计算：${a} × ${m} = ?`,
            String(ans),
            ['个位相乘满十进位后，十位 0 × 乘数 = 0，千万别忘了加上进位！', `个位 ${o} × ${m} = ${o * m}，十位写 ${Math.floor((o * m) / 10)}。`, `百位 ${h} × ${m} = ${h * m}，结果是 ${ans}。`],
            `${a} × ${m} = ${ans}。`,
            '这是三上计算失分重灾区，重点盯十位是否加上了个位进上来的数。'
          );
        },
        () => {
          const a = randInt(12, 48) * 10;
          const m = randInt(3, 7);
          const ans = a * m;
          return numQ(
            unitId, stage, '末尾有0的乘法',
            `竖式计算：${a} × ${m} = ?`,
            String(ans),
            [`先把末尾的 0 盖住，算 ${a / 10} × ${m} = ${(a / 10) * m}。`, '最后把盖住的 0 补回末尾！', `答案是 ${ans}。`],
            `${a / 10} × ${m} = ${(a / 10) * m}，末尾补 0 得 ${ans}。`,
            '如果本身算出来末尾又有 0（如 250×4=1000），两个 0 都要数清！'
          );
        },
        () => {
          const boxes = randInt(2, 5);
          const perBox = randInt(12, 24);
          const price = randInt(2, 4);
          const ans = boxes * perBox * price;
          return numQ(
            unitId, stage, '连乘应用题',
            `学校买来 ${boxes} 箱矿泉水，每箱 ${perBox} 瓶，每瓶 ${price} 元，一共花了多少元？`,
            String(ans),
            ['先算一共有多少瓶（或先算 1 箱多少钱）！', `总瓶数 = ${boxes} × ${perBox} = ${boxes * perBox} 瓶。`, `总价 = ${boxes * perBox} × ${price} = ${ans} 元。`],
            `${boxes} × ${perBox} × ${price} = ${ans}（元）。`,
            '可以引导孩子用两种不同结合顺序算一遍，体会乘法结合律启蒙！',
            { unit: '元' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3A-u7': {
      // 年月日与24时计时法
      const pool: QBuilder[] = [
        () => {
          const h12 = randInt(1, 11);
          const m = pick([15, 20, 30, 45]);
          const h24 = h12 + 12;
          const ans = `${h24}:${m}`;
          return choiceQ(
            unitId, stage, '24时计时法转换',
            `「下午 ${h12}:${m}」用 24 时计时法表示是（ ）。`,
            ans,
            makeUniqueOptions(ans, [`${h12}:${m}`, `${h12 + 10}:${m}`, `${h24 - 1}:${m}`]),
            ['中午 12 点以后的时刻，要把小时数加上 12！', `${h12} + 12 = ${h24}。`, `所以是 ${ans}。`],
            `下午时刻转 24 时计时法：小时数 + 12，即 ${ans}。`,
            '反过来：看到 13:00~23:59 转成下午/晚上，只要减去 12！'
          );
        },
        () => {
          const leapYears = [2020, 2024, 2028, 2000];
          const normalYears = [2023, 2025, 2026, 1900, 2100];
          const ly = pick(leapYears);
          const nys = shuffle(normalYears).slice(0, 3);
          return choiceQ(
            unitId, stage, '判断闰年',
            '下面哪一个年份是「闰年」（2 月有 29 天）？',
            `${ly}年`,
            shuffle([`${ly}年`, ...nys.map((y) => `${y}年`)]),
            ['记住口诀：四年一闰，百年不闰，四百年再闰！', '普通年份除以 4 无余数是闰年；整百年必须除以 400 无余数！', `${ly} 年是闰年！`],
            `${ly} 满足闰年条件（1900、2100 等不能被 400 整除的整百年是平年）。`,
            '重点提醒 1900 年和 2100 年是平年，这是考试经典坑！'
          );
        },
        () => {
          const tops = randInt(2, 5);
          const bottoms = randInt(3, 5);
          return numQ(
            unitId, stage, '搭配中的学问',
            `衣柜里有 ${tops} 件不同的上衣和 ${bottoms} 条不同的裤子，每次选 1 件上衣配 1 条裤子，一共有多少种不同的搭配？`,
            String(tops * bottoms),
            ['每 1 件上衣都可以配哪几条裤子？', `每件上衣有 ${bottoms} 种配法，共有 ${tops} 件上衣。`, `${tops} × ${bottoms} = ${tops * bottoms} 种！`],
            `按乘法原理：${tops} × ${bottoms} = ${tops * bottoms}（种）。`,
            '可以画连线图帮孩子体会为什么用乘法而不是加法！',
            { unit: '种' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3A-u8': {
      // 认识小数
      const pool: QBuilder[] = [
        () => {
          const a = randInt(15, 68) / 10;
          const b = randInt(12, 49) / 10;
          const ans = Number((a + b).toFixed(1));
          return numQ(
            unitId, stage, '小数进位加法',
            `计算：${a.toFixed(1)} + ${b.toFixed(1)} = ?`,
            fmtDec(ans, 1),
            ['小数点对齐，从十分位加起！', `满十向个位进 1，别忘了点上小数点！`, `答案是 ${fmtDec(ans, 1)}。`],
            `小数点对齐相加：${a.toFixed(1)} + ${b.toFixed(1)} = ${fmtDec(ans, 1)}。`,
            '可以联想“几元几角 + 几元几角”，一下就不会出错！',
            { allowDecimal: true }
          );
        },
        () => {
          const total = randInt(10, 20);
          const cost = randInt(25, total * 10 - 15) / 10;
          const ans = Number((total - cost).toFixed(1));
          return numQ(
            unitId, stage, '整数减小数',
            `小喵带了 ${total} 元买文具，花去 ${cost.toFixed(1)} 元，还剩多少元？`,
            fmtDec(ans, 1),
            [`先把整数 ${total} 写成 ${total}.0，小数点对齐！`, `从十分位减起，不够减向个位借 1 当 10！`, `${total}.0 − ${cost.toFixed(1)} = ${fmtDec(ans, 1)} 元。`],
            `${total}.0 − ${cost.toFixed(1)} = ${fmtDec(ans, 1)}（元）。`,
            '整数减小数最容易错位，一定先补 “.0”！',
            { unit: '元', allowDecimal: true }
          );
        },
        () => {
          const y = randInt(2, 9);
          const f = randInt(1, 9);
          const ans = `${y}.0${f}`;
          return choiceQ(
            unitId, stage, '元角分改写小数',
            `${y} 元 ${f} 分写成以“元”为单位的小数是（ ）。`,
            `${ans}元`,
            makeUniqueOptions(`${ans}元`, [`${y}.${f}元`, `${y}.${f}0元`, `0.${y}${f}元`]),
            ['小数点后第 1 位表示角，第 2 位表示分！', '题目里没有角，所以十分位要写 0 占位！', `所以是 ${ans} 元！`],
            `${y} 元 0 角 ${f} 分 = ${ans} 元。`,
            '用“元.角分”三个位置口诀，孩子一辈子不会漏 0！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade3AOlympiad(unitId, stage);
  }
}

export function generateGrade3AOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '3A-oly-perimeter': {
      const pool: QBuilder[] = [
        () => {
          const s = randInt(4, 10);
          const count = pick([2, 3]);
          const p = (s * count + s) * 2;
          return numQ(
            'olympiad', stage, '拼接正方形周长',
            `把 ${count} 个边长是 ${s} 厘米的正方形拼成一排大长方形，大长方形的周长是多少厘米？`,
            String(p),
            ['先算出拼成后的大长方形长和宽分别是多少！', `长 = ${s} × ${count} = ${s * count} 厘米，宽仍是 ${s} 厘米。`, `周长 = (${s * count} + ${s}) × 2 = ${p} 厘米！`],
            `拼成后长 ${s * count}cm、宽 ${s}cm，周长 = (${s * count} + ${s}) × 2 = ${p}（厘米）。`,
            '对比“原来总周长减去藏起来的边”，两种方法互相验证！',
            { unit: '厘米', olympiadTopic: topic }
          );
        },
        () => {
          const l = randInt(10, 18);
          const w = randInt(6, 12);
          const p = (l + w) * 2;
          return numQ(
            'olympiad', stage, '平移法求阶梯周长',
            `一个像楼梯一样阶梯状的封闭图形，总宽是 ${l} 厘米、总高是 ${w} 厘米，用平移法算出它的周长是多少厘米？`,
            String(p),
            ['把楼梯每一级横边向上平移，每一级竖边向右平移！', `平移后刚好严丝合缝拼成一个长 ${l} 厘米、宽 ${w} 厘米的长方形！`, `周长 = (${l} + ${w}) × 2 = ${p} 厘米！`],
            `通过平移转化法，阶梯周长等于外框长方形周长 (${l} + ${w}) × 2 = ${p}（厘米）。`,
            '教孩子用手指顺着楼梯边往外“推平”，一下就爱上平移转化！',
            { unit: '厘米', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3A-oly-calendar': {
      const pool: QBuilder[] = [
        () => {
          const weekNames = ['日', '一', '二', '三', '四', '五', '六'];
          const startIdx = randInt(1, 5);
          const days = randInt(15, 32);
          const endIdx = (startIdx + days) % 7;
          return choiceQ(
            'olympiad', stage, '推算星期几',
            `今天是星期${weekNames[startIdx]}，再过 ${days} 天是星期几？`,
            `星期${weekNames[endIdx]}`,
            makeUniqueOptions(`星期${weekNames[endIdx]}`, [
              `星期${weekNames[(endIdx + 1) % 7]}`,
              `星期${weekNames[(endIdx + 6) % 7]}`,
              `星期${weekNames[(endIdx + 2) % 7]}`
            ]),
            ['每过 7 天星期几循环一次！', `${days} ÷ 7 = ${Math.floor(days / 7)}（周）……${days % 7}（天）。`, `从星期${weekNames[startIdx]}往后数 ${days % 7} 天，就是星期${weekNames[endIdx]}！`],
            `${days} ÷ 7 余 ${days % 7}，从星期${weekNames[startIdx]}顺数 ${days % 7} 天得星期${weekNames[endIdx]}。`,
            '可以顺便考：从 5 月 1 日到 5 月 20 日过了几天？（20 − 1 = 19 天）',
            topic
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3A-oly-sumdiff': {
      const pool: QBuilder[] = [
        () => {
          const small = randInt(12, 35);
          const diff = randInt(4, 14) * 2;
          const big = small + diff;
          const sum = big + small;
          return numQ(
            'olympiad', stage, '和差问题',
            `哥哥和弟弟一共有 ${sum} 张贴纸，哥哥比弟弟多 ${diff} 张，哥哥有多少张贴纸？`,
            String(big),
            ['画两条线段：哥哥比弟弟长出一段！', `如果给弟弟也补上 ${diff} 张，两人就一样多且都是哥哥的数量。`, `(${sum} + ${diff}) ÷ 2 = ${big} 张！`],
            `大数 = (和 + 差) ÷ 2 = (${sum} + ${diff}) ÷ 2 = ${big}（张）。`,
            '验算：弟弟 ${small} 张，${big} + ${small} = ${sum}，差 ${diff}，完全吻合！',
            { unit: '张', olympiadTopic: topic }
          );
        },
        () => {
          const one = randInt(8, 24);
          const mult = randInt(2, 4);
          const sum = one * (mult + 1);
          return numQ(
            'olympiad', stage, '和倍问题',
            `果园里苹果树和梨树一共 ${sum} 棵，苹果树的棵数是梨树的 ${mult} 倍，梨树有多少棵？`,
            String(one),
            ['把梨树看作 1 份，苹果树有这样的几份？', `合起来一共是 1 + ${mult} = ${mult + 1} 份！`, `1 份 = ${sum} ÷ ${mult + 1} = ${one} 棵！`],
            `总份数 = ${mult} + 1 = ${mult + 1}（份），梨树 = ${sum} ÷ ${mult + 1} = ${one}（棵）。`,
            '最容易忘加梨树本身的“1 份”，画线段标份数一眼看清！',
            { unit: '棵', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 3A-oly-mileage 植树间隔
      const pool: QBuilder[] = [
        () => {
          const dist = randInt(4, 10);
          const gaps = randInt(6, 15);
          const totalLen = dist * gaps;
          const bothSides = Math.random() > 0.5;
          const oneSide = gaps + 1;
          const ans = bothSides ? oneSide * 2 : oneSide;
          return numQ(
            'olympiad', stage, '道路植树问题',
            `一条长 ${totalLen} 米的小路${bothSides ? '两旁' : '一旁'}植树（两端都种），每隔 ${dist} 米种一棵，一共要种多少棵树？`,
            String(ans),
            [`先算间隔数：${totalLen} ÷ ${dist} = ${gaps} 个间隔。`, `两端都种，一旁棵数 = 间隔 + 1 = ${oneSide} 棵。`, bothSides ? `注意是“两旁”哦！${oneSide} × 2 = ${ans} 棵！` : `所以一共种 ${ans} 棵！`],
            `间隔数 = ${totalLen} ÷ ${dist} = ${gaps}，一旁 ${oneSide} 棵${bothSides ? `，两旁共 ${ans} 棵` : ''}。`,
            '读题一定要圈出“一旁”还是“两旁”、“两端都种”还是“两端不种”！',
            { unit: '棵', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

// ======================= 3B 三年级下册 =======================
export function generateGrade3BUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '3B-u1': {
      // 两三位数除以一位数
      const pool: QBuilder[] = [
        () => {
          const d = randInt(2, 6);
          const h = randInt(1, 3) * d; // makes百位 divisible, e.g. 6
          const o = randInt(1, 3) * d;
          const n = h * 100 + o; // e.g., 609 / 3 = 203
          const ans = n / d;
          return numQ(
            unitId, stage, '商中间有0的除法',
            `竖式计算：${n} ÷ ${d} = ?`,
            String(ans),
            [`百位 ${h} 够 ${d} 除，商一定是三位数！`, '十位不够商 1 时要写 0 占位！', `${n} ÷ ${d} = ${ans}。`],
            `先判定商是三位数，十位补 0 占位：${n} ÷ ${d} = ${ans}。`,
            '做除法前先“估商的位数”，可以立刻防漏写中间的 0！'
          );
        },
        () => {
          const d = randInt(4, 9);
          const q = randInt(22, 68);
          const r = randInt(1, d - 1);
          const n = d * q + r;
          return numQ(
            unitId, stage, '除法验算反求被除数',
            `一道除法算式中，除数是 ${d}，商是 ${q}，余数是 ${r}，被除数是多少？`,
            String(n),
            ['记住验算公式：被除数 = 商 × 除数 + 余数！', `先算 ${q} × ${d} = ${q * d}。`, `再加余数 ${r}：${q * d} + ${r} = ${n}。`],
            `被除数 = ${q} × ${d} + ${r} = ${n}。`,
            '有余数除法验算千万别忘了加上余数。'
          );
        },
        () => {
          const shelves = randInt(2, 4);
          const layers = randInt(3, 5);
          const perLayer = randInt(12, 35);
          const total = shelves * layers * perLayer;
          return numQ(
            unitId, stage, '连除应用题',
            `图书馆买来 ${total} 本新书，平均放在 ${shelves} 个书架上，每个书架有 ${layers} 层，平均每层放多少本书？`,
            String(perLayer),
            ['可以先算一共多少层，或者先算每个书架放多少本！', `总层数 = ${shelves} × ${layers} = ${shelves * layers} 层。`, `${total} ÷ ${shelves * layers} = ${perLayer} 本。`],
            `${total} ÷ ${shelves} ÷ ${layers} = ${total} ÷ (${shelves} × ${layers}) = ${perLayer}（本）。`,
            '体会连除性质：a ÷ b ÷ c = a ÷ (b × c)！',
            { unit: '本' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3B-u2': {
      // 图形的运动
      const pool: QBuilder[] = [
        () => {
          const shapes = [
            { name: '正方形', axes: '4 条' },
            { name: '长方形（非正方形）', axes: '2 条' },
            { name: '等边三角形', axes: '3 条' },
            { name: '圆形', axes: '无数条' },
            { name: '一般平行四边形', axes: '0 条' }
          ];
          const s = pick(shapes);
          return choiceQ(
            unitId, stage, '对称轴数量',
            `「${s.name}」一共有多少条对称轴？`,
            s.axes,
            makeUniqueOptions(s.axes, ['0 条', '1 条', '2 条', '3 条', '4 条', '无数条']),
            ['想象把这张图形纸对折，折痕两边能完全重合才是对称轴！', '特别注意：一般平行四边形怎么折都对不齐！', `「${s.name}」有 ${s.axes} 对称轴。`],
            `${s.name}的对称轴数量为 ${s.axes}。`,
            '拿张纸折一折长方形的对角线，让孩子亲眼看到长方形只有 2 条对称轴（斜折不重合！）。'
          );
        },
        () => {
          const ex = pick([
            { name: '升国旗时国旗直直向上运动', kind: '平移' },
            { name: '转动的风车叶片', kind: '旋转' },
            { name: '抽屉拉出和推回', kind: '平移' },
            { name: '拧开矿泉水瓶盖', kind: '旋转' }
          ]);
          return choiceQ(
            unitId, stage, '平移与旋转判断',
            `生活中「${ex.name}」属于哪种运动现象？`,
            ex.kind,
            ['平移', '旋转', '既不是平移也不是旋转', '轴对称'],
            ['平移是沿直线移动、方向不变；旋转是绕着一个中心点转动。', `「${ex.name}」是${ex.kind}。`, `答案：${ex.kind}。`],
            `${ex.name}属于${ex.kind}现象。`,
            '平移和旋转都不会改变物体的形状和大小！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3B-u3': {
      // 两位数乘两位数
      const pool: QBuilder[] = [
        () => {
          const a = randInt(12, 48);
          const b = randInt(12, 36);
          const ans = a * b;
          return numQ(
            unitId, stage, '两位数乘两位数',
            `列竖式计算：${a} × ${b} = ?`,
            String(ans),
            [`先算个位：${a} × ${b % 10} = ${a * (b % 10)}。`, `再算十位：${a} × ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10}。`, `相加得 ${ans}！`],
            `${a} × ${b} = ${a * (b % 10)} + ${a * Math.floor(b / 10) * 10} = ${ans}。`,
            '提醒第二步乘完十位后，积的末位必须写在十位下方！'
          );
        },
        () => {
          const a = randInt(2, 8) * 10;
          const b = randInt(2, 9) * 10;
          const ans = a * b;
          return numQ(
            unitId, stage, '整十数乘法',
            `口算：${a} × ${b} = ?`,
            String(ans),
            [`先算 ${(a / 10)} × ${(b / 10)} = ${(a / 10) * (b / 10)}。`, '两个乘数末尾一共有 2 个 0，添在后面！', `答案是 ${ans}。`],
            `${a} × ${b} = ${ans}。`,
            '如果遇到 50 × 20 = 1000，注意结果有 3 个 0 而不是 2 个 0！'
          );
        },
        () => {
          const rows = randInt(18, 29);
          const seats = randInt(21, 34);
          const total = rows * seats;
          return numQ(
            unitId, stage, '电影院座位应用',
            `电影院有 ${rows} 排座位，每排有 ${seats} 个座位，这个放映厅一共能坐多少名观众？`,
            String(total),
            ['先估算一下大约有 20 × 25 = 500 多个，再精算！', `列式：${rows} × ${seats}。`, `精确计算得 ${total} 名观众。`],
            `${rows} × ${seats} = ${total}（名）。`,
            '先估算再精算，是检查两位数乘法数量级错误的好习惯！',
            { unit: '名' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3B-u4': {
      // 千克、克、吨
      const pool: QBuilder[] = [
        () => {
          const t = randInt(2, 9);
          const kg = randInt(1, 9) * 100;
          const total = t * 1000 + kg;
          return numQ(
            unitId, stage, '吨与千克换算',
            `${t} 吨 ${kg} 千克 = （ ）千克`,
            String(total),
            ['1 吨等于多少千克？', '1 吨 = 1000 千克。', `${t * 1000} + ${kg} = ${total} 千克。`],
            `1 吨 = 1000 千克，所以是 ${total} 千克。`,
            '记住：克、千克、吨相邻之间都是千进率（×1000）。',
            { unit: '千克' }
          );
        },
        () => {
          const kg = randInt(2, 8);
          return numQ(
            unitId, stage, '千克与克换算',
            `${kg} 千克 = （ ）克`,
            String(kg * 1000),
            ['1 千克 = 1000 克。', `${kg} × 1000 = ${kg * 1000} 克。`, `答案：${kg * 1000} 克。`],
            `${kg} 千克 = ${kg * 1000} 克。`,
            '顺便考考孩子：500 克是几斤？（1 斤）1 千克是 2 斤！',
            { unit: '克' }
          );
        },
        () => choiceQ(
          unitId, stage, '经典质量辨析',
          '下面关于质量的说法，哪一句是正确的？',
          '5 千克铁和 5000 克棉花一样重',
          [
            '5 千克铁和 5000 克棉花一样重',
            '5 千克铁比 5000 克棉花重得多',
            '一只鸡蛋大约重 50 千克',
            '一头成年大象大约重 4 克'
          ],
          ['先把单位统一成千克或克再比较！', '5 千克 = 5000 克，铁和棉花都是 5 千克。', '所以它们一样重！'],
          '5 千克 = 5000 克，质量相同，与材质体积无关！',
          '孩子最容易被“铁硬棉花软”迷惑，统一单位直接破局！'
        )
      ];
      return runPool(pool, 5);
    }

    case '3B-u5': {
      // 面积与单位换算
      const pool: QBuilder[] = [
        () => {
          const l = randInt(8, 20);
          const w = randInt(4, l - 2);
          return numQ(
            unitId, stage, '长方形面积',
            `一块长方形黑板长 ${l} 分米、宽 ${w} 分米，它的面积是多少平方分米？`,
            String(l * w),
            ['长方形面积 = 长 × 宽！', `${l} × ${w} = ${l * w}。`, `答案是 ${l * w} 平方分米。`],
            `长方形面积 = ${l} × ${w} = ${l * w}（平方分米）。`,
            '提醒周长用长度单位，面积一定要用“平方××”！',
            { unit: '平方分米' }
          );
        },
        () => {
          const m2 = randInt(3, 12);
          return numQ(
            unitId, stage, '面积单位换算',
            `${m2} 平方米 = （ ）平方分米`,
            String(m2 * 100),
            ['相邻两个常用面积单位进率是 100，不是 10！', '1 平方米 = 100 平方分米。', `${m2} × 100 = ${m2 * 100} 平方分米。`],
            `因为 1 平方米 = 100 平方分米，所以 ${m2} 平方米 = ${m2 * 100} 平方分米。`,
            '长度进率 10 → 面积 10×10 = 100！',
            { unit: '平方分米' }
          );
        },
        () => {
          const roomL = randInt(4, 8);
          const roomW = randInt(3, 6);
          const tileDm = pick([2, 5]);
          const roomAreaDm2 = roomL * roomW * 100;
          const tileArea = tileDm * tileDm;
          const tiles = roomAreaDm2 / tileArea;
          return numQ(
            unitId, stage, hard ? '铺地砖问题' : '正方形面积',
            hard
              ? `客厅长 ${roomL} 米、宽 ${roomW} 米，用边长 ${tileDm} 分米的正方形地砖铺地，一共需要多少块地砖？`
              : `一块正方形桌布边长是 ${roomL} 分米，它的面积是多少平方分米？`,
            String(hard ? tiles : roomL * roomL),
            hard
              ? [`先把客厅面积化成平方分米：${roomL}×${roomW}=${roomL * roomW} 平方米 = ${roomAreaDm2} 平方分米。`, `每块地砖面积 = ${tileDm}×${tileDm} = ${tileArea} 平方分米。`, `块数 = ${roomAreaDm2} ÷ ${tileArea} = ${tiles} 块！`]
              : ['正方形面积 = 边长 × 边长。', `${roomL} × ${roomL} = ${roomL * roomL}。`, `答案是 ${roomL * roomL} 平方分米。`],
            hard
              ? `总面积 ${roomAreaDm2} dm² ÷ 每块 ${tileArea} dm² = ${tiles}（块）。`
              : `正方形面积 = ${roomL} × ${roomL} = ${roomL * roomL}（平方分米）。`,
            '铺地砖问题先统一单位，再“大面积 ÷ 单砖面积”！',
            { unit: hard ? '块' : '平方分米' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3B-u6': {
      // 认识分数
      const pool: QBuilder[] = [
        () => {
          const den = pick([5, 6, 7, 8, 9, 10]);
          const a = randInt(1, Math.floor(den / 2));
          const b = randInt(1, den - a - 1);
          const ans = `${a + b}/${den}`;
          return choiceQ(
            unitId, stage, '同分母分数加法',
            `吃西瓜：爸爸吃了 ${a}/${den}，妈妈吃了 ${b}/${den}，两人一共吃了这个西瓜的（ ）。`,
            ans,
            makeUniqueOptions(ans, [`${a + b}/${den * 2}`, `${Math.abs(a - b) || 1}/${den}`, `${den - a - b}/${den}`]),
            ['同分母分数相加，分母不变，只把分子相加！', `分子 ${a} + ${b} = ${a + b}，分母仍是 ${den}。`, `一共吃了 ${ans}！`],
            `同分母分数相加分母不变：${a}/${den} + ${b}/${den} = ${ans}。`,
            '绝不要把分母也加起来（分母代表把整个西瓜切成了几份，份数没变）！'
          );
        },
        () => {
          const den = pick([4, 5, 6, 7, 8, 9]);
          const eat = randInt(1, den - 1);
          const left = `${den - eat}/${den}`;
          return choiceQ(
            unitId, stage, '1减去几分之几',
            `一块蛋糕，小喵吃掉了它的 ${eat}/${den}，还剩下这块蛋糕的（ ）。`,
            left,
            makeUniqueOptions(left, [`${eat}/${den}`, `${den - eat}/${den + 1}`, `1/${den}`]),
            [`把整个蛋糕“1”看成 ${den}/${den}！`, `${den}/${den} − ${eat}/${den} = ?`, `还剩下 ${left}。`],
            `1 − ${eat}/${den} = ${den}/${den} − ${eat}/${den} = ${left}。`,
            '把“1”写成与减数同分母的分数，立刻就能算！'
          );
        },
        () => {
          const d1 = randInt(3, 5);
          const d2 = randInt(d1 + 2, 10);
          return choiceQ(
            unitId, stage, '同分子分数比大小',
            `比较大小：1/${d1} 和 1/${d2}，哪一个更大？`,
            `1/${d1}`,
            [`1/${d1}`, `1/${d2}`, '一样大', '无法比较'],
            ['同一个披萨，平均分的人越少，每人分到的那一块越大还是越小？', `${d1} < ${d2}，分的份数越少每份越大！`, `所以 1/${d1} > 1/${d2}！`],
            `分子相同时，分母越小分数反而越大，因此 1/${d1} 更大。`,
            '用“分蛋糕”直觉秒懂同分子比大小！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3B-u7': {
      // 数据的整理和表示
      const pool: QBuilder[] = [
        () => {
          const s33 = randInt(3, 7);
          const s34 = randInt(8, 14);
          const s35 = randInt(6, 12);
          const s36 = randInt(2, 6);
          const ge35 = s35 + s36;
          return numQ(
            unitId, stage, '分段数据统计',
            `小小鞋店统计三（2）班鞋码：33码 ${s33} 人、34码 ${s34} 人、35码 ${s35} 人、36码 ${s36} 人。穿「35码及以上」的共有多少人？`,
            String(ge35),
            ['“35码及以上”包括 35 码和比 35 码更大的码数！', `即 35 码的 ${s35} 人加上 36 码的 ${s36} 人。`, `${s35} + ${s36} = ${ge35} 人。`],
            `35 码及以上人数 = ${s35} + ${s36} = ${ge35}（人）。`,
            '分清“以上（通常含本数）”与“超过/大于（不含本数）”。',
            { unit: '人' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade3BOlympiad(unitId, stage);
  }
}

export function generateGrade3BOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '3B-oly-area': {
      const pool: QBuilder[] = [
        () => {
          const l = randInt(12, 22);
          const w = randInt(8, 15);
          const road = pick([2, 3]);
          const ans = (l - road) * (w - road);
          return numQ(
            'olympiad', stage, '平移去路求草坪面积',
            `一块长 ${l} 米、宽 ${w} 米的长方形草坪中间修了一横一竖两条宽 ${road} 米的十字小路，剩下草坪的面积是多少平方米？`,
            String(ans),
            ['把横竖两条小路全部平移推到最边缘！', `剩下的草坪拼成一个新长方形：长 = ${l} − ${road} = ${l - road} 米，宽 = ${w} − ${road} = ${w - road} 米。`, `面积 = ${l - road} × ${w - road} = ${ans} 平方米！`],
            `平移去路法：(${l} − ${road}) × (${w} − ${road}) = ${l - road} × ${w - road} = ${ans}（平方米）。`,
            '比直接减两条路再加回交叉口简单十倍，孩子特别喜欢！',
            { unit: '平方米', olympiadTopic: topic }
          );
        },
        () => {
          const w = randInt(5, 10);
          const addL = randInt(3, 6);
          const addArea = w * addL;
          return numQ(
            'olympiad', stage, '边长变化求原宽',
            `一个长方形如果宽不变、长增加 ${addL} 厘米，面积就增加 ${addArea} 平方厘米，这个长方形原来的宽是多少厘米？`,
            String(w),
            ['画图看增加出来的那一块小长方形！', `增加的小长方形长是 ${addL} 厘米，面积是 ${addArea} 平方厘米。`, `原来的宽 = ${addArea} ÷ ${addL} = ${w} 厘米！`],
            `增加的面积 ÷ 增加的长 = 原来的宽 = ${addArea} ÷ ${addL} = ${w}（厘米）。`,
            '画“长高/变胖”示意图是面积逆向题必杀技！',
            { unit: '厘米', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '3B-oly-logic': {
      const pool: QBuilder[] = [
        () => choiceQ(
          'olympiad', stage, '表格排除推理',
          '淘气、笑笑和奇思分别喜欢画画、围棋、编程（各不相同）。淘气说：“我从不下围棋”；笑笑说：“我最喜欢画画”。请问奇思喜欢什么？',
          '围棋',
          ['围棋', '画画', '编程', '无法确定'],
          ['从最确定的条件入手：笑笑喜欢画画！', '剩下围棋和编程给淘气和奇思，淘气不下围棋，那淘气只能喜欢编程。', '所以奇思一定喜欢围棋！'],
          '笑笑→画画；淘气不下围棋→编程；剩余奇思→围棋。',
          '引导孩子养成在草稿纸画 3×3 打钩打叉小表格的好习惯！',
          topic
        ),
        () => choiceQ(
          'olympiad', stage, '名次逻辑推理',
          '甲、乙、丙三人赛跑。甲说：“我不是第一名”；乙说：“我是最后一名（第三名）”。请问谁是第一名？',
          '丙',
          ['甲', '乙', '丙', '无法确定'],
          ['先确定乙是第三名！', '第一、二名在甲和丙之间，甲又不是第一名，所以甲是第二名。', '因此第一名是丙！'],
          '乙=第三名，甲不是第一名→甲=第二名，故丙=第一名。',
          '排除法永远从“肯定句”切入最快！',
          topic
        )
      ];
      return runPool(pool, 5);
    }

    case '3B-oly-fraction': {
      const pool: QBuilder[] = [
        () => {
          const left = randInt(3, 9);
          const afterFirst = left * 2;
          const total = afterFirst * 2;
          return numQ(
            'olympiad', stage, '吃一半倒推还原',
            `一盒草莓，小猫第一天吃了一半，第二天又吃了剩下的一半，最后盒里还剩 ${left} 颗。原来盒里一共有多少颗草莓？`,
            String(total),
            ['从最后剩下的往回倒推！', `第二天吃掉剩下的一半后剩 ${left} 颗，说明第一天吃完后剩 ${left} × 2 = ${afterFirst} 颗。`, `原来一共 ${afterFirst} × 2 = ${total} 颗！`],
            `倒推法：${left} × 2 × 2 = ${total}（颗）。`,
            '可以画一条线段先对半切、再对半切，直观看到最后占 1/4！',
            { unit: '颗', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 3B-oly-calc 乘11与凑整巧算
      const pool: QBuilder[] = [
        () => {
          const a = randInt(2, 6);
          const b = randInt(1, 9 - a);
          const n = a * 10 + b;
          const ans = n * 11;
          return numQ(
            'olympiad', stage, '两位数乘11巧算',
            `用“两边一拉，中间相加”速算：${n} × 11 = ?`,
            String(ans),
            [`把 ${a} 和 ${b} 拉到百位和个位！`, `中间十位填 ${a} + ${b} = ${a + b}！`, `秒出答案：${ans}！`],
            `${n} × 11：百位 ${a}、十位 ${a + b}、个位 ${b}，得 ${ans}。`,
            '如果中间相加满十（如 48×11），记得向百位进 1！',
            { olympiadTopic: topic }
          );
        },
        () => {
          const k = randInt(3, 9);
          const b = k * 4;
          const ans = 25 * b;
          return numQ(
            'olympiad', stage, '25×4黄金搭档',
            `找好朋友巧算：25 × ${b} = ?`,
            String(ans),
            ['看到 25 最想找谁当搭档？（4！因为 25 × 4 = 100）', `把 ${b} 拆成 4 × ${k}！`, `25 × 4 × ${k} = 100 × ${k} = ${ans}！`],
            `25 × ${b} = 25 × 4 × ${k} = 100 × ${k} = ${ans}。`,
            '牢记三大黄金搭档：2×5=10、4×25=100、8×125=1000！',
            { olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

export { formatFrac, makeDecimalOptions, makeNumericOptions };

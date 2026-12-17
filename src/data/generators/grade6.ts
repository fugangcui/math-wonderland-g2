import type { MathQuestion, StageKind } from '../../types';
import {
  fmtDec,
  formatFrac,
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
  for (let i = 0; i < count; i++) out.push(picked[i % picked.length]());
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
      allowDecimal: opts?.allowDecimal
    },
    answer,
    hints,
    explanation,
    parentNote
  };
}

// ======================= 6A 六年级上册 =======================
export function generateGrade6AUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '6A-u1': {
      // 圆（周长、面积、半圆、圆环）
      const pool: QBuilder[] = [
        () => {
          const r = pick([2, 3, 4, 5, 6, 10]);
          const area = Number((3.14 * r * r).toFixed(2));
          const circ = Number((2 * 3.14 * r).toFixed(2));
          return numQ(
            unitId, stage, hard ? '圆的面积' : '圆的周长',
            hard
              ? `一个圆形花坛的半径是 ${r} 米，它的面积是多少平方米？（π 取 3.14）`
              : `一个圆形车轮半径是 ${r} 分米，它滚动一圈的周长是多少分米？（π 取 3.14）`,
            fmtDec(hard ? area : circ, 2),
            hard
              ? ['圆面积公式 S = πr²！', `先算 r² = ${r} × ${r} = ${r * r}！`, `3.14 × ${r * r} = ${fmtDec(area, 2)} 平方米！`]
              : ['圆周长公式 C = 2πr！', `先算 2 × ${r} = ${2 * r}。`, `3.14 × ${2 * r} = ${fmtDec(circ, 2)} 分米！`],
            hard
              ? `S = 3.14 × ${r}² = ${fmtDec(area, 2)}（m²）。`
              : `C = 2 × 3.14 × ${r} = ${fmtDec(circ, 2)}（dm）。`,
            '熟记 1π~9π 和 16π/25π/36π，算圆题又准又快！',
            { unit: hard ? 'm²' : 'dm', allowDecimal: true }
          );
        },
        () => {
          const r = pick([2, 3, 4, 5, 10]);
          const semiP = Number((3.14 * r + 2 * r).toFixed(2));
          return numQ(
            unitId, stage, '半圆周长陷阱',
            `一个半圆形的半径是 ${r} 厘米，这个半圆的周长是多少厘米？（π 取 3.14）`,
            fmtDec(semiP, 2),
            ['半圆周长 ≠ 圆周长的一半！下面还有一条直径封口！', `半圆周长 = πr + 2r = 3.14 × ${r} + ${2 * r}。`, `${fmtDec(3.14 * r, 2)} + ${2 * r} = ${fmtDec(semiP, 2)} 厘米！`],
            `C半圆 = πr + 2r = ${fmtDec(3.14 * r, 2)} + ${2 * r} = ${fmtDec(semiP, 2)}（cm）。`,
            '背熟结论：半圆周长 = 5.14r！',
            { unit: 'cm', allowDecimal: true }
          );
        },
        () => {
          const R = pick([5, 6, 8, 10]);
          const r = pick([3, 4]);
          const ring = Number((3.14 * (R * R - r * r)).toFixed(2));
          return numQ(
            unitId, stage, '圆环面积',
            `一个光盘外圆半径 ${R}cm，内圆半径 ${r}cm，圆环面积是多少平方厘米？（π 取 3.14）`,
            fmtDec(ring, 2),
            ['圆环面积 = π(R² − r²)，先算平方差再乘 3.14 最省力！', `R² − r² = ${R * R} − ${r * r} = ${R * R - r * r}。`, `3.14 × ${R * R - r * r} = ${fmtDec(ring, 2)} cm²！`],
            `S环 = 3.14 × (${R}² − ${r}²) = 3.14 × ${R * R - r * r} = ${fmtDec(ring, 2)}（cm²）。`,
            '千万别错算成 π(R − r)²！',
            { unit: 'cm²', allowDecimal: true }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6A-u2': {
      // 分数混合运算
      const pool: QBuilder[] = [
        () => {
          const den = pick([4, 5, 6]);
          const base = den * randInt(4, 15);
          const isMore = Math.random() > 0.5;
          const ans = isMore ? base + base / den : base - base / den;
          return numQ(
            unitId, stage, '比单位1多/少几分之几',
            `图书馆原有故事书 ${base} 本，新学期比原来${isMore ? '增加' : '减少'}了 1/${den}，现在有多少本？`,
            String(ans),
            [`原来的 ${base} 本是单位“1”，已知用乘法！`, `列式：${base} × (1 ${isMore ? '+' : '−'} 1/${den})。`, `${base} ${isMore ? '+' : '−'} ${base / den} = ${ans} 本！`],
            `${base} × (1 ${isMore ? '+' : '−'} 1/${den}) = ${ans}（本）。`,
            '“比”字后面是单位 1，已知用乘，未知用除！',
            { unit: '本' }
          );
        },
        () => {
          const den = pick([4, 5, 6]);
          const base = den * randInt(5, 12);
          const now = base + base / den;
          return numQ(
            unitId, stage, '逆求单位“1”',
            `九月份用水 ${now} 吨，比八月份多用了 1/${den}，八月份用水多少吨？`,
            String(base),
            ['“比八月份多 1/n”，八月份是单位“1”（未知），用除法！', `九月份对应分率是 1 + 1/${den} = ${den + 1}/${den}。`, `八月份 = ${now} ÷ (${den + 1}/${den}) = ${base} 吨！`],
            `${now} ÷ (1 + 1/${den}) = ${now} × ${den}/${den + 1} = ${base}（吨）。`,
            '列方程 (1 + 1/n)x = 现量 同样非常稳！',
            { unit: '吨' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6A-u3': {
      // 观察物体（路灯影子与视野）
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '路灯影子变化',
          '夜晚小猫从一盏路灯的正下方慢慢向前远离路灯，它在地面上的影子会（ ）。',
          '越来越长',
          ['越来越长', '越来越短', '先变长后变短', '长度不变'],
          ['站在路灯正下方时影子最短（几乎缩在脚下）！', '离路灯越远，光线越斜，影子被拉得越长！', '答案：越来越长！'],
          '离光源越近影子越短，离光源越远影子越长。',
          '晚上散步带孩子实地踩一次路灯影子就彻底记住了！'
        ),
        () => choiceQ(
          unitId, stage, '登高望远视野',
          '小猫爬楼看围墙外的花园，爬得越高，围墙后面的盲区会（ ）。',
          '越来越小，看到的花园越来越多',
          ['越来越小，看到的花园越来越多', '越来越大，看到的越少', '盲区大小不变', '只能看到围墙'],
          ['想想古诗“欲穷千里目，更上一层楼”！', '观察点越高，视线越陡，被围墙挡住的盲区越小！', '看到的花园越来越多！'],
          '视点越高，被障碍物遮挡的盲区越小，观察范围越大。',
          '画一条从眼睛经过墙顶的射线就能直观看出盲区！'
        )
      ];
      return runPool(pool, 5);
    }

    case '6A-u4': {
      // 百分数
      const pool: QBuilder[] = [
        () => {
          const total = pick([20, 25, 40, 50, 80, 100]);
          const passRate = pick([80, 85, 90, 95]);
          const pass = (total * passRate) / 100;
          if (!Number.isInteger(pass)) {
            return numQ(unitId, stage, '合格率计算', '抽检 50 件玩具，有 47 件合格，合格率是多少%？', '94', ['合格率 = 合格数 ÷ 总数 × 100%', '47 ÷ 50 = 0.94', '0.94 = 94%！'], '47 ÷ 50 × 100% = 94%。', '合格率、出勤率、发芽率最高都不会超过 100%！', { unit: '%' });
          }
          return numQ(
            unitId, stage, '合格率/出勤率',
            `工厂检验了 ${total} 个零件，其中 ${pass} 个合格，这批零件的合格率是百分之几？（填百分号前的数）`,
            String(passRate),
            ['合格率 = 合格数量 ÷ 检验总数 × 100%！', `${pass} ÷ ${total} = ${passRate / 100}。`, `化成百分数是 ${passRate}%！`],
            `${pass} ÷ ${total} × 100% = ${passRate}%。`,
            '顺手提醒：如果问废品率就是 100% − 合格率！',
            { unit: '%' }
          );
        },
        () => {
          const total = pick([200, 300, 400, 500]);
          const pct = pick([15, 20, 25, 30, 35, 40]);
          const part = (total * pct) / 100;
          return numQ(
            unitId, stage, hard ? '已知百分之几求总数' : '求一个数的百分之几',
            hard
              ? `笑笑家这个月买食品花了 ${part} 元，占家庭总支出的 ${pct}%，她家这个月总支出是多少元？`
              : `某果园有 ${total} 棵果树，其中桃树占 ${pct}%，桃树有多少棵？`,
            String(hard ? total : part),
            hard
              ? ['总支出是单位“1”（未知），用除法！', `${part} ÷ ${pct}% = ${part} ÷ ${pct / 100}。`, `总支出 = ${total} 元！`]
              : ['求总数的百分之几用乘法！', `${total} × ${pct}% = ${total} × ${pct / 100}。`, `桃树有 ${part} 棵！`],
            hard
              ? `${part} ÷ ${pct}% = ${total}（元）。`
              : `${total} × ${pct}% = ${part}（棵）。`,
            '百分数应用题本质和分数应用题完全一致：已知单位 1 用乘，求单位 1 用除！',
            { unit: hard ? '元' : '棵' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6A-u5': {
      // 数据处理（扇形统计图）
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '选择最合适的统计图',
          '要清楚地表示「各种营养成分占整瓶牛奶总质量的百分比」，最适合选用（ ）。',
          '扇形统计图',
          ['扇形统计图', '条形统计图', '折线统计图', '统计表'],
          ['比多少用条形图，看增减变化用折线图！', '表示部分与整体的百分比关系用哪种图？', '扇形统计图！'],
          '扇形统计图最能清晰呈现各部分占总体的百分比。',
          '三图口诀：条形比多少、折线看变化、扇形看占比！'
        ),
        () => {
          const total = pick([40, 50, 60, 100, 200]);
          const pct = pick([20, 25, 30, 40]);
          const ans = (total * pct) / 100;
          return numQ(
            unitId, stage, '扇形图求部分人数',
            `某校六年级共 ${total} 人，扇形统计图显示喜欢篮球的占 ${pct}%，喜欢篮球的有多少人？`,
            String(ans),
            ['部分数量 = 总体人数 × 对应百分比！', `${total} × ${pct}% = ?`, `${total} × ${pct / 100} = ${ans} 人！`],
            `${total} × ${pct}% = ${ans}（人）。`,
            '如果已知部分和百分比求总人数，就用除法！',
            { unit: '人' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6A-u6': {
      // 比的认识与按比分配
      const pool: QBuilder[] = [
        () => {
          const a = pick([2, 3, 4]);
          const b = pick([3, 5, 7]);
          if (a === b) return numQ(unitId, stage, '按比分配', '把 45 颗糖按 2:3 分给甲、乙两人，甲分得几颗？', '18', ['总份数=2+3=5份', '1份=45÷5=9颗', '甲2份=18颗'], '45 ÷ (2+3) × 2 = 18（颗）。', '按比分配第一步：求总份数与每份数！', { unit: '颗' });
          const unitVal = randInt(4, 15);
          const total = (a + b) * unitVal;
          return numQ(
            unitId, stage, '按比分配',
            `把 ${total} 本图书按 ${a} : ${b} 分给五年级和六年级，六年级分得多少本？`,
            String(b * unitVal),
            [`先算总份数：${a} + ${b} = ${a + b} 份！`, `每 1 份 = ${total} ÷ ${a + b} = ${unitVal} 本。`, `六年级占 ${b} 份：${unitVal} × ${b} = ${b * unitVal} 本！`],
            `${total} ÷ (${a} + ${b}) × ${b} = ${b * unitVal}（本）。`,
            '先求 1 份数再乘对应份数，最不容易出错！',
            { unit: '本' }
          );
        },
        () => {
          const a = pick([3, 4, 5]);
          const b = pick([2, 3]);
          const k = randInt(2, 6);
          const halfP = (a + b) * k;
          const perimeter = halfP * 2;
          const length = a * k;
          return numQ(
            unitId, stage, '周长按比分配陷阱',
            `一个长方形的周长是 ${perimeter} 厘米，长与宽的比是 ${a} : ${b}，这个长方形的长是多少厘米？`,
            String(length),
            ['周长包含 2 条长和 2 条宽，第一步必须先除以 2！', `长 + 宽 = ${perimeter} ÷ 2 = ${halfP} 厘米。`, `再按 ${a}:${b} 分：${halfP} ÷ (${a + b}) × ${a} = ${length} 厘米！`],
            `先求长+宽 = ${perimeter} ÷ 2 = ${halfP}，再按比分配得长 = ${length}（cm）。`,
            '长方形周长按比分配 ÷2，长方体棱长总和按比分配 ÷4，必考避坑！',
            { unit: 'cm' }
          );
        },
        () => {
          const pairs: [string, string, string[]][] = [
            ['0.6 : 0.9', '2 : 3', ['6 : 9', '3 : 2', '2/3']],
            ['1/2 : 1/3', '3 : 2', ['2 : 3', '1 : 6', '3/2']],
            ['24 : 36', '2 : 3', ['4 : 6', '3 : 2', '12 : 18']],
            ['0.25 : 1', '1 : 4', ['4 : 1', '25 : 100', '1 : 5']]
          ];
          const [q, a, wrongs] = pick(pairs);
          return choiceQ(
            unitId, stage, '化简最简整数比',
            `把「${q}」化成最简整数比是（ ）。`,
            a,
            makeUniqueOptions(a, wrongs),
            ['化简比的结果仍然要写成“a : b”的形式，且前后项互质！', '小数比先同乘 10/100 变整数，分数比同乘分母最小公倍数！', `最简整数比是 ${a}！`],
            `${q} 化简为最简整数比是 ${a}。`,
            '区分“化简比（写成 a:b）”和“求比值（写成具体数）”！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6A-u7': {
      // 百分数的应用（增减幅度/折扣/利息）
      const pool: QBuilder[] = [
        () => {
          const orig = pick([40, 50, 80, 100, 200]);
          const pct = pick([20, 25, 40, 50]);
          const now = orig + (orig * pct) / 100;
          return numQ(
            unitId, stage, '求增加百分之几',
            `某校科技社团去年有 ${orig} 人，今年增加到 ${now} 人，今年比去年增加了百分之几？`,
            String(pct),
            ['“比去年增加了百分之几” = 增加的人数 ÷ 去年人数！', `增加了 ${now} − ${orig} = ${now - orig} 人。`, `${now - orig} ÷ ${orig} × 100% = ${pct}%！`],
            `(${now} − ${orig}) ÷ ${orig} × 100% = ${pct}%。`,
            '口诀：求多/少百分之几 = 相差数 ÷ “比”后面的数！',
            { unit: '%' }
          );
        },
        () => {
          const principal = pick([2000, 3000, 5000, 10000]);
          const years = pick([2, 3]);
          const rate = pick([2, 2.5, 3]);
          const interest = (principal * rate * years) / 100;
          return numQ(
            unitId, stage, '储蓄利息计算',
            `把 ${principal} 元存入银行定期 ${years} 年，年利率为 ${rate}%，到期时能获得多少元利息？`,
            fmtDec(interest, 2),
            ['利息公式：利息 = 本金 × 利率 × 存期！', `${principal} × ${rate}% × ${years}。`, `到期利息 = ${fmtDec(interest, 2)} 元！`],
            `利息 = ${principal} × ${rate}% × ${years} = ${fmtDec(interest, 2)}（元）。`,
            '提醒看清问题问的是“利息”还是“本金和利息一共（本息和）”！',
            { unit: '元', allowDecimal: true }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade6AOlympiad(unitId, stage);
  }
}

export function generateGrade6AOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '6A-oly-circle': {
      const pool: QBuilder[] = [
        () => {
          const r = pick([2, 4, 5, 10]);
          const sq = (2 * r) * (2 * r);
          const circle = Number((3.14 * r * r).toFixed(2));
          const diff = Number((sq - circle).toFixed(2));
          return numQ(
            'olympiad', stage, '外方内圆阴影面积',
            `在一个边长 ${2 * r} 厘米的正方形内画一个最大的圆（外方内圆），正方形与圆之间阴影部分的面积是多少平方厘米？（π 取 3.14）`,
            fmtDec(diff, 2),
            [`最大内切圆的半径 r = ${2 * r} ÷ 2 = ${r} 厘米！`, `阴影面积 = 正方形面积 − 圆面积 = ${sq} − 3.14×${r * r}。`, `${sq} − ${fmtDec(circle, 2)} = ${fmtDec(diff, 2)} 平方厘米（记住速算公式 0.86r²）！`],
            `S阴 = ${sq} − ${fmtDec(circle, 2)} = ${fmtDec(diff, 2)}（cm²）。`,
            '速算宝典：外方内圆差 = 0.86r²，外圆内方差 = 1.14r²！',
            { unit: 'cm²', allowDecimal: true, olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6A-oly-work': {
      const pool: QBuilder[] = [
        () => {
          const pairs: [number, number, number][] = [
            [6, 3, 2], [12, 4, 3], [15, 10, 6], [20, 30, 12], [10, 15, 6], [12, 6, 4]
          ];
          const [a, b, ans] = pick(pairs);
          return numQ(
            'olympiad', stage, '工程合作问题',
            `修一条路，甲队单独修要 ${a} 天完成，乙队单独修要 ${b} 天完成。两队合作一起修，几天可以修完？`,
            String(ans),
            [`把总工程看作单位“1”，甲每天修 1/${a}，乙每天修 1/${b}！`, `合作每天共修 1/${a} + 1/${b} = 1/${ans}！`, `合作时间 = 1 ÷ (1/${ans}) = ${ans} 天！`],
            `合作时间 = 1 ÷ (1/${a} + 1/${b}) = ${ans}（天）。`,
            '检验常识：两队合作的天数一定比最快的那一队还要少！',
            { unit: '天', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6A-oly-percent': {
      const pool: QBuilder[] = [
        () => {
          const saltWater = pick([100, 200, 300]);
          const c1 = 20;
          const salt = (saltWater * c1) / 100;
          const c2 = 10;
          const newTotal = (salt / c2) * 100;
          const addWater = newTotal - saltWater;
          return numQ(
            'olympiad', stage, '盐水加水抓盐不变',
            `有 ${saltWater} 克浓度为 ${c1}% 的盐水，往里面加入多少克清水，可以使盐水浓度稀释到 ${c2}%？`,
            String(addWater),
            ['只加水不加盐，什么质量始终不变？（盐的质量！）', `盐的质量 = ${saltWater} × ${c1}% = ${salt} 克。`, `稀释后总盐水 = ${salt} ÷ ${c2}% = ${newTotal} 克，需加水 ${newTotal} − ${saltWater} = ${addWater} 克！`],
            `盐 = ${salt}g 不变，稀释后盐水重 ${newTotal}g，加水 = ${newTotal} − ${saltWater} = ${addWater}（克）。`,
            '浓度问题口诀：加水抓盐不变，加盐抓水不变！',
            { unit: '克', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 6A-oly-ratio 抓不变量解比
      const pool: QBuilder[] = [
        () => {
          const give = randInt(2, 6) * 5;
          // Before 2:3 (sum 5 -> 6:9), after 1:2 (sum 3 -> 5:10). Diff in A = 1 part = give! Total = 15 * give
          const total = 15 * give;
          return numQ(
            'olympiad', stage, '抓总数不变解比',
            `甲、乙两筐苹果原来的质量比是 2 : 3，从甲筐拿出 ${give} 千克放入乙筐后，两筐的质量比变成 1 : 2。两筐苹果一共有多少千克？`,
            String(total),
            ['甲给乙，两筐苹果的“总质量”始终不变！', '原来 2:3 共 5 份化为 6:9（共 15 份）；后来 1:2 共 3 份化为 5:10（共 15 份）！', `甲从 6 份减到 5 份少了 1 份，1 份 = ${give} 千克，总重 = 15 × ${give} = ${total} 千克！`],
            `统一总份数为 15：6:9 → 5:10，1 份 = ${give}kg，总重 = ${total}（kg）。`,
            '用最小公倍数统一不变量份数，比解复杂方程快 5 倍！',
            { unit: '千克', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

// ======================= 6B 六年级下册 =======================
export function generateGrade6BUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '6B-u1': {
      // 圆柱与圆锥
      const pool: QBuilder[] = [
        () => {
          const r = pick([2, 3, 4, 5]);
          const h = pick([3, 6, 9]);
          const cylV = Number((3.14 * r * r * h).toFixed(2));
          const coneV = Number((cylV / 3).toFixed(2));
          return numQ(
            unitId, stage, hard ? '圆锥的体积' : '圆柱的体积',
            hard
              ? `一个圆锥形沙堆底面半径 ${r} 米，高 ${h} 米，它的体积是多少立方米？（π 取 3.14）`
              : `一个圆柱形水桶底面半径 ${r} 分米，高 ${h} 分米，它的体积是多少立方分米？（π 取 3.14）`,
            fmtDec(hard ? coneV : cylV, 2),
            hard
              ? ['圆锥体积 V = 1/3 × πr²h，千万别忘乘 1/3！', `先算 1/3 × h = ${h / 3}，再乘 r² = ${r * r}！`, `3.14 × ${r * r * (h / 3)} = ${fmtDec(coneV, 2)} 立方米！`]
              : ['圆柱体积 V = πr²h！', `r² × h = ${r * r} × ${h} = ${r * r * h}。`, `3.14 × ${r * r * h} = ${fmtDec(cylV, 2)} 立方分米！`],
            hard
              ? `V锥 = 1/3 × 3.14 × ${r}² × ${h} = ${fmtDec(coneV, 2)}（m³）。`
              : `V柱 = 3.14 × ${r}² × ${h} = ${fmtDec(cylV, 2)}（dm³）。`,
            '求圆锥体积时，先把能被 3 整除的底面积或高除以 3，最后再乘 3.14！',
            { unit: hard ? 'm³' : 'dm³', allowDecimal: true }
          );
        },
        () => {
          const cone = randInt(8, 28);
          const cut = cone * 2;
          const cyl = cone * 3;
          return numQ(
            unitId, stage, '等底等高削圆锥',
            `把一个体积是 ${cyl} 立方厘米的圆柱形木块削成一个最大的圆锥，削去部分的体积是多少立方厘米？`,
            String(cut),
            ['等底等高时，圆柱体积是圆锥的 3 倍！', `圆锥占 1 份（${cone} cm³），削去部分占 2 份！`, `削去体积 = ${cyl} × 2/3 = ${cut} 立方厘米！`],
            `等底等高：圆锥 ${cone}cm³，削去部分 = ${cyl} − ${cone} = ${cut}（cm³）。`,
            '牢记“柱 3 份、锥 1 份、削去 2 份”黄金比例！',
            { unit: 'cm³' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6B-u2': {
      // 比例与比例尺
      const pool: QBuilder[] = [
        () => {
          const a = randInt(2, 6);
          const b = randInt(3, 8);
          const k = randInt(2, 5);
          const c = a * k;
          const x = b * k;
          return numQ(
            unitId, stage, '解比例',
            `解比例：${a} : ${b} = ${c} : x，求 x = ?`,
            String(x),
            ['比例基本性质：两外项之积 = 两内项之积！', `${a}x = ${b} × ${c} = ${b * c}。`, `x = ${b * c} ÷ ${a} = ${x}！`],
            `${a}x = ${b * c} ⇒ x = ${x}。`,
            '也可以看倍数：前项乘了 ${k}，后项也乘 ${k}！'
          );
        },
        () => {
          const mapCm = randInt(3, 9);
          const scaleWan = pick([20, 50, 60, 80]); // 1 : scaleWan * 10000 -> wait 1km = 100000cm
          const kmPerCm = pick([20, 40, 50, 60]);
          const scale = kmPerCm * 100000;
          const realKm = mapCm * kmPerCm;
          return numQ(
            unitId, stage, '比例尺求实际距离',
            `在一幅比例尺为 1 : ${scale} 的地图上，量得甲、乙两城相距 ${mapCm} 厘米，两城实际相距多少千米？`,
            String(realKm),
            ['比例尺表示图上 1 厘米代表实际多少厘米！', `去掉 5 个 0 化成千米：1 厘米代表实际 ${kmPerCm} 千米！`, `${mapCm} × ${kmPerCm} = ${realKm} 千米！`],
            `1cm 代表 ${kmPerCm}km，实际距离 = ${mapCm} × ${kmPerCm} = ${realKm}（千米）。`,
            '口诀：厘米变千米去 5 个 0，千米变厘米添 5 个 0！',
            { unit: '千米' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6B-u3': {
      // 图形的运动（旋转与缩放）
      const pool: QBuilder[] = [
        () => {
          const k = pick([2, 3, 4]);
          return numQ(
            unitId, stage, '图形按比放大面积变化',
            `把一个长方形的各条边都按 ${k} : 1 放大，放大后图形的面积是原来面积的多少倍？`,
            String(k * k),
            ['长放大到原来的 k 倍，宽也放大到原来的 k 倍！', `面积 = 长 × 宽，扩大到原来的 ${k} × ${k} 倍！`, `答案是 ${k * k} 倍！`],
            `边长按 ${k}:1 放大，周长扩大 ${k} 倍，面积扩大 ${k}² = ${k * k} 倍。`,
            '常考易错：周长扩 k 倍，面积扩 k² 倍，角度保持不变！',
            { unit: '倍' }
          );
        },
        () => choiceQ(
          unitId, stage, '旋转三要素',
          '钟面上的指针从数字「12」绕中心点顺时针旋转 90° 后，会指向数字（ ）。',
          '3',
          ['3', '6', '9', '1'],
          ['钟面 12 大格共 360°，每大格 30°！', '90° ÷ 30° = 3 大格！', '从 12 顺时针数 3 大格指向数字 3！'],
          '顺时针走 90° 即 3 大格，指向 3。',
          '描述旋转必须说清三要素：旋转中心、方向（顺/逆时针）、度数！'
        )
      ];
      return runPool(pool, 5);
    }

    case '6B-u4': {
      // 正比例与反比例
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '正反比例辨析',
          '下面各题中的两种量，成「反比例」关系的是（ ）。',
          '路程一定，汽车行驶的速度和时间',
          [
            '路程一定，汽车行驶的速度和时间',
            '单价一定，买苹果的总价和数量',
            '一本书总页数一定，已看页数和未看页数',
            '圆的面积和它的半径'
          ],
          ['反比例核心：两个量的“乘积”是一个定值！', '速度 × 时间 = 路程（一定）⇒ 成反比例！', '已看+未看=和一定（不成比例），圆面积与 r² 才成正比例！'],
          '速度 × 时间 = 路程（乘积一定），所以成反比例。',
          '口诀：商定正比例，积定反比例，和差定不成比例！'
        ),
        () => choiceQ(
          unitId, stage, '正比例判断',
          '下面各题中的两种量，成「正比例」关系的是（ ）。',
          '正方形的周长和它的边长',
          [
            '正方形的周长和它的边长',
            '正方形的面积和它的边长',
            '长方形面积一定，它的长和宽',
            '爸爸的年龄和小明的年龄'
          ],
          ['正比例核心：两个量的“比值（商）”保持不变！', '正方形周长 ÷ 边长 = 4（比值一定）！', '面积 ÷ 边长 = 边长（不固定），所以只有周长和边长成正比例！'],
          '正方形周长 / 边长 = 4（定值），成正比例。',
          '记住：圆的周长与半径、正方形周长与边长都成正比例；面积都与边长/半径不成正比例！'
        )
      ];
      return runPool(pool, 5);
    }

    case '6B-u5': {
      // 小升初总复习综合
      const pool: QBuilder[] = [
        () => {
          const pct = pick([20, 25]);
          const back = pct === 20 ? 16 : 20;
          if (pct === 25) {
            return numQ(
              unitId, stage, '单位1转化经典题',
              '甲数比乙数多 25%，那么乙数比甲数少百分之几？',
              '20',
              ['设乙数为 100，甲数就是 125！', '乙比甲少 25，除以“比”后面的甲数 125！', '25 ÷ 125 = 0.2 = 20%！'],
              '设乙=100、甲=125，乙比甲少 (125−100)÷125 = 20%。',
              '设具体数（如 100）是小升初秒解百分数神技！',
              { unit: '%' }
            );
          }
          return numQ(
            unitId, stage, '先涨后降经典题',
            '一件 100 元的商品，先涨价 20%，再降价 20%，现在的售价是多少元？',
            '96',
            ['涨价 20% 后的价格是 100 × 1.2 = 120 元！', '再降价 20% 是以 120 元为单位 1：120 × 0.8！', `120 × 0.8 = 96 元（比原价便宜了 4 元）！`],
            `100 × (1 + 20%) × (1 − 20%) = 120 × 0.8 = 96（元）。`,
            '先涨再降相同幅度，最后一定比原价更低！',
            { unit: '元' }
          );
        },
        () => {
          const a = randInt(3, 8);
          const ans = formatFrac(a, 100);
          return numQ(
            unitId, stage, '数形结合简算',
            '简便计算：3.6 × 9.9 + 0.36 = ?',
            '36',
            ['观察 0.36 和 3.6 的十倍关系！', '把 0.36 改写成 3.6 × 0.1！', '3.6 × (9.9 + 0.1) = 3.6 × 10 = 36！'],
            `3.6 × 9.9 + 3.6 × 0.1 = 3.6 × (9.9 + 0.1) = 36（参考 ${ans} 无需用到）。`,
            '移动小数点构造相同公因数是小升初计算必考压轴！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade6BOlympiad(unitId, stage);
  }
}

export function generateGrade6BOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '6B-oly-cylinder': {
      const pool: QBuilder[] = [
        () => {
          const baseS = pick([20, 25, 30, 40]);
          const hWater = randInt(8, 14);
          const hAir = randInt(4, 8);
          const vol = baseS * (hWater + hAir);
          return numQ(
            'olympiad', stage, '倒置酒瓶求容积',
            `一个底面积是 ${baseS} 平方厘米的矿泉水瓶，正放时水深 ${hWater} 厘米，拧紧倒放时瓶底空余部分高 ${hAir} 厘米。这个瓶子的总容积是多少毫升？`,
            String(vol),
            ['倒放后空余部分的体积没有变，刚好变成一个规则圆柱！', `瓶子总容积 = 正放水柱 + 倒放空气柱 = 底面积 × (${hWater} + ${hAir})！`, `${baseS} × ${hWater + hAir} = ${vol} 毫升！`],
            `V = ${baseS} × (${hWater} + ${hAir}) = ${vol}（cm³ = mL）。`,
            '小升初几何经典转化题：把不规则瓶颈空隙倒过来变规则圆柱！',
            { unit: 'mL', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6B-oly-scale': {
      const pool: QBuilder[] = [
        () => {
          const teethA = pick([24, 30, 36, 40]);
          const turnsA = pick([4, 5, 6]);
          const teethB = pick([12, 15, 20]);
          const totalTeeth = teethA * turnsA;
          if (totalTeeth % teethB !== 0) {
            return numQ('olympiad', stage, '齿轮反比例', '两个咬合齿轮，大齿轮有 36 个齿，小齿轮有 12 个齿。大齿轮转 5 圈，小齿轮要转多少圈？', '15', ['咬合齿轮转过的总齿数相等（反比例）！', '36 × 5 = 12 × x', 'x = 180 ÷ 12 = 15 圈！'], '36 × 5 ÷ 12 = 15（圈）。', '齿数 × 转数 = 总齿数（一定），成反比例！', { unit: '圈', olympiadTopic: topic });
          }
          const turnsB = totalTeeth / teethB;
          return numQ(
            'olympiad', stage, '齿轮反比例',
            `两个互相咬合的齿轮，甲齿轮有 ${teethA} 个齿、乙齿轮有 ${teethB} 个齿。甲齿轮转动 ${turnsA} 圈时，乙齿轮转动了多少圈？`,
            String(turnsB),
            ['咬合齿轮总齿数相等：齿数 × 圈数 = 一定（反比例）！', `${teethA} × ${turnsA} = ${teethB} × x。`, `x = ${totalTeeth} ÷ ${teethB} = ${turnsB} 圈！`],
            `反比例：${teethA} × ${turnsA} ÷ ${teethB} = ${turnsB}（圈）。`,
            '齿轮越小，转得越快！',
            { unit: '圈', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '6B-oly-pigeon': {
      const pool: QBuilder[] = [
        () => {
          const colors = randInt(3, 5);
          const ans = colors + 1;
          return numQ(
            'olympiad', stage, '抽屉原理最不利原则',
            `抽屉里混放着 ${colors} 种颜色的袜子各 10 只，闭着眼睛至少摸出几只，才能「保证」一定有 2 只颜色相同？`,
            String(ans),
            ['按“运气最差（最不利原则）”来想！', `最倒霉的情况是 ${colors} 种颜色各摸出 1 只（共 ${colors} 只）！`, `只要再多摸 1 只，就必定凑成一双同色：${colors} + 1 = ${ans} 只！`],
            `最不利原则：${colors} + 1 = ${ans}（只）。`,
            '记住：抽屉原理和每种放了 10 只还是 100 只毫无关系，只看有几种颜色！',
            { unit: '只', olympiadTopic: topic }
          );
        },
        () => {
          const total = randInt(38, 48);
          const math = randInt(24, 32);
          const eng = randInt(22, 30);
          const both = math + eng - total;
          return numQ(
            'olympiad', stage, '两集合容斥原理',
            `六（1）班有 ${total} 名同学，每人至少参加数学或英语社团中的一项。参加数学的有 ${math} 人，参加英语的有 ${eng} 人，两项都参加的有多少人？`,
            String(both),
            ['把两个社团人数加起来，两项都参加的同学被数了几次？（2 次！）', `多出来的人数就是重复算的那部分：(${math} + ${eng}) − ${total}！`, `${math + eng} − ${total} = ${both} 人！`],
            `容斥原理：两项都参加 = ${math} + ${eng} − ${total} = ${both}（人）。`,
            '画两个相交的大圆圈（韦恩图），交集部分一眼明白！',
            { unit: '人', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 6B-oly-final 小升初牛吃草压轴
      const pool: QBuilder[] = [
        () => {
          // Clean constructed grass growth problem:
          // growth g = 5, original G = 100 -> 15 cows eat 10 days (150 - 50 = 100); 10 cows eat 20 days (200 - 100 = 100); ask 25 cows -> 100/(25-5) = 5 days!
          const variants = [
            { c1: 15, d1: 10, c2: 10, d2: 20, c3: 25, ans: 5, g: 5, orig: 100 },
            { c1: 24, d1: 6, c2: 21, d2: 8, c3: 16, ans: 18, g: 12, orig: 72 },
            { c1: 10, d1: 20, c2: 15, d2: 10, c3: 30, ans: 4, g: 5, orig: 100 }
          ];
          const v = pick(variants);
          return numQ(
            'olympiad', stage, '经典牛吃草问题',
            `一片匀速长草的牧场，${v.c1} 头牛吃 ${v.d1} 天吃完，${v.c2} 头牛吃 ${v.d2} 天吃完。如果放 ${v.c3} 头牛来吃，几天能吃完？`,
            String(v.ans),
            [`先求每天新长草量：(总草量差) ÷ (天数差) = ${v.g} 份/天！`, `再求原有老草量 = ${v.c1}×${v.d1} − ${v.g}×${v.d1} = ${v.orig} 份！`, `派 ${v.g} 头牛专门吃新草，剩下 ${v.c3 - v.g} 头吃老草：${v.orig} ÷ ${v.c3 - v.g} = ${v.ans} 天！`],
            `每天长草 ${v.g} 份，老草 ${v.orig} 份，${v.c3} 头牛可吃 ${v.orig} ÷ (${v.c3} − ${v.g}) = ${v.ans}（天）。`,
            '牛吃草三步法：①求新草速度 → ②求原有老草 → ③分队吃新老草！',
            { unit: '天', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

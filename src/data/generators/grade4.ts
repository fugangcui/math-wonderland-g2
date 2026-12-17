import type { MathQuestion, StageKind } from '../../types';
import {
  fmtDec,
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
    allowNegative?: boolean;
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
      allowNegative: opts?.allowNegative
    },
    answer,
    hints,
    explanation,
    parentNote
  };
}

// ======================= 4A 四年级上册 =======================
export function generateGrade4AUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '4A-u1': {
      // 认识更大的数
      const pool: QBuilder[] = [
        () => {
          const wan = randInt(12, 95);
          const th = randInt(5, 9);
          const rem = randInt(100, 999);
          const n = wan * 10000 + th * 1000 + rem;
          const ans = wan + 1;
          return numQ(
            unitId, stage, '四舍五入到万位',
            `把 ${n} 四舍五入省略“万”位后面的尾数，大约是多少万？`,
            String(ans),
            ['省略万位后面的尾数要看哪一位？（千位）', `千位上是 ${th}，大于或等于 5 要向万位进 1！`, `${wan} + 1 = ${ans} 万！`],
            `千位上是 ${th} ≥ 5，五入向万位进 1，所以 ${n} ≈ ${ans} 万。`,
            '先从右数 4 位画分级线，一眼找到千位！',
            { unit: '万' }
          );
        },
        () => {
          const wan = randInt(4, 9);
          const maxVal = wan * 10000 + 4999;
          const minVal = (wan - 1) * 10000 + 5000;
          return numQ(
            unitId, stage, '近似数反推最值',
            `一个整数四舍五入到万位约等于 ${wan} 万，这个数${hard ? '最小' : '最大'}是多少？`,
            String(hard ? minVal : maxVal),
            [
              hard ? '要让原数最小，应该靠“五入”进位变成目标值！' : '要让原数最大，应该靠“四舍”舍去尾数！',
              hard ? `万位是 ${wan - 1}，千位最小填 5，后面全填 0！` : `万位是 ${wan}，千位最大填 4，后面全填 9！`,
              `答案是 ${hard ? minVal : maxVal}！`
            ],
            hard
              ? `五入得最小：万位 ${wan - 1}，千位 5，其余 0，即 ${minVal}。`
              : `四舍得最大：万位 ${wan}，千位 4，其余 9，即 ${maxVal}。`,
            '口诀“四舍最大 4999，五入最小 5000”，四上必考拉分题！'
          );
        },
        () => {
          const items = [
            { n: '40500800', read: '四千零五十万零八百', wrong: ['四千零五十万八百', '四千五十万零八百', '四千零五零万零八百'] },
            { n: '70080030', read: '七千零八万零三十', wrong: ['七千零零八万零三十', '七千零八万三十', '七千万八千零三十'] },
            { n: '30604000', read: '三千零六十万四千', wrong: ['三千零六十万零四千', '三千六十万四千', '三千零六万四千'] }
          ];
          const it = pick(items);
          return choiceQ(
            unitId, stage, '分级读亿以内数',
            `把 ${it.n} 分级后正确读作（ ）。`,
            it.read,
            makeUniqueOptions(it.read, it.wrong),
            ['每四位分一级：万级和个级！', '每级末尾的 0 都不读，级开头或中间连续 0 只读一个零。', `读作「${it.read}」。`],
            `分级为 ${it.n.slice(0, 4)} | ${it.n.slice(4)}，读作「${it.read}」。`,
            '画分级竖线是读大数永不出错的秘诀。'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4A-u2': {
      // 线与角
      const pool: QBuilder[] = [
        () => {
          const a = randInt(25, 145);
          const b = 180 - a;
          return numQ(
            unitId, stage, '平角角度计算',
            `∠1 和 ∠2 刚好拼成一个平角，已知 ∠1 = ${a}°，那么 ∠2 是多少度？`,
            String(b),
            ['1 个平角等于多少度？', '平角 = 180°！', `∠2 = 180° − ${a}° = ${b}°。`],
            `平角等于 180°，所以 ∠2 = 180° − ${a}° = ${b}°。`,
            '顺便记：1 周角 = 2 平角 = 4 直角 = 360°。',
            { unit: '°' }
          );
        },
        () => {
          const hour = pick([2, 3, 4, 5, 6]);
          const deg = hour * 30;
          return numQ(
            unitId, stage, '钟面整点夹角',
            `钟面上 ${hour} 时整，时针和分针形成的较小夹角是多少度？`,
            String(deg),
            ['钟面一圈 360° 平均分成 12 大格，每 1 大格是多少度？', '360° ÷ 12 = 30°！', `${hour} 时整隔了 ${hour} 大格：${hour} × 30° = ${deg}°。`],
            `钟面每大格 30°，${hour} 时整夹角 = ${hour} × 30° = ${deg}°。`,
            '6 时整是 180° 平角，3 时和 9 时整是 90° 直角！',
            { unit: '°' }
          );
        },
        () => choiceQ(
          unitId, stage, '三角尺拼角',
          '用一副三角尺（含 30°、45°、60°、90°），下面哪个度数的角「不能」直接拼出来？',
          '100°',
          ['75°', '105°', '135°', '100°'],
          ['一副三角尺的角度都是 15° 的倍数！', '75°=30°+45°，105°=45°+60°，135°=45°+90°。', '100° 不是 15° 的倍数，拼不出来！'],
          '一副三角尺能拼出的角一定是 15° 的倍数，100° 不能被 15 整除。',
          '口诀：三角尺拼出的角全是 15° 的倍数！'
        )
      ];
      return runPool(pool, 5);
    }

    case '4A-u3': {
      // 三位数乘两位数
      const pool: QBuilder[] = [
        () => {
          const a = randInt(112, 345);
          const b = randInt(12, 38);
          const ans = a * b;
          return numQ(
            unitId, stage, '三位数乘两位数',
            `竖式计算：${a} × ${b} = ?`,
            String(ans),
            [`先算 ${a} × ${b % 10} = ${a * (b % 10)}。`, `再算 ${a} × ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10}。`, `两步结果相加得 ${ans}。`],
            `${a} × ${b} = ${ans}。`,
            '估算检查：先估大数再核对位数（三位数乘两位数结果是四或五位数）。'
          );
        },
        () => {
          const a = randInt(12, 25);
          const b = randInt(14, 30);
          const prod = a * b;
          const k = pick([2, 3, 4]);
          return numQ(
            unitId, stage, '积的变化规律',
            `已知 ${a} × ${b} = ${prod}，那么 ${a} × ${b * k} = ?`,
            String(prod * k),
            ['一个乘数不变，另一个乘数乘几，积也跟着乘几！', `${b} 变成 ${b * k} 乘了 ${k}。`, `所以积 = ${prod} × ${k} = ${prod * k}！`],
            `按积的变化规律：${prod} × ${k} = ${prod * k}。`,
            '不用列竖式，用规律 2 秒出答案！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4A-u4': {
      // 运算律
      const pool: QBuilder[] = [
        () => {
          const c = randInt(18, 68);
          const a = randInt(23, 76);
          const b = 100 - a;
          const ans = c * 100;
          return numQ(
            unitId, stage, '乘法分配律逆用',
            `用运算律巧算：${c} × ${a} + ${c} × ${b} = ?`,
            String(ans),
            ['两项里都有相同的公因数是谁？', `提取公因数 ${c}：${c} × (${a} + ${b})。`, `${a} + ${b} = 100，${c} × 100 = ${ans}！`],
            `${c} × (${a} + ${b}) = ${c} × 100 = ${ans}。`,
            '乘法分配律是小学最核心的计算工具！'
          );
        },
        () => {
          const c = randInt(24, 86);
          const ans = c * 100;
          return numQ(
            unitId, stage, '隐藏×1分配律',
            `巧算：${c} × 99 + ${c} = ?`,
            String(ans),
            [`后面的单个 ${c} 可以写成 ${c} × 1！`, `提取 ${c}：${c} × (99 + 1) = ${c} × 100。`, `答案是 ${ans}！`],
            `${c} × 99 + ${c} × 1 = ${c} × (99 + 1) = ${ans}。`,
            '记住“单身汉后面藏着 × 1”！'
          );
        },
        () => {
          const k = randInt(2, 9);
          const b = k * 8;
          const ans = 125 * b;
          return numQ(
            unitId, stage, '乘法结合律凑千',
            `巧算：125 × ${b} = ?`,
            String(ans),
            ['125 最好的搭档是 8（125 × 8 = 1000）！', `把 ${b} 拆成 8 × ${k}。`, `125 × 8 × ${k} = 1000 × ${k} = ${ans}。`],
            `125 × ${b} = 125 × 8 × ${k} = 1000 × ${k} = ${ans}。`,
            '看到 125 找 8，看到 25 找 4！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4A-u5': {
      // 数对
      const pool: QBuilder[] = [
        () => {
          const col = randInt(2, 6);
          const row = randInt(2, 6);
          const dx = randInt(1, 3);
          const ans = `(${col + dx}, ${row})`;
          return choiceQ(
            unitId, stage, '数对平移',
            `教室里小喵的位置用数对表示是 (${col}, ${row})，向右平移 ${dx} 列后，新位置是（ ）。`,
            ans,
            makeUniqueOptions(ans, [`(${col}, ${row + dx})`, `(${col - dx}, ${row})`, `(${row}, ${col + dx})`]),
            ['数对格式是 (列, 行)：第一个数是列，第二个数是行！', `向右移 ${dx} 列，列数加 ${dx}，行数不变！`, `新数对是 ${ans}。`],
            `向右平移列加 ${dx}、行不变，得到 ${ans}。`,
            '牢记“先列后行”，左右改列、上下改行！'
          );
        },
        () => {
          const c = randInt(2, 7);
          const r = randInt(2, 6);
          return choiceQ(
            unitId, stage, '前后左右邻居数对',
            `淘气坐在第 ${c} 列第 ${r} 行，记作 (${c}, ${r})，坐在他正后方的同学位置是（ ）。`,
            `(${c}, ${r + 1})`,
            makeUniqueOptions(`(${c}, ${r + 1})`, [`(${c + 1}, ${r})`, `(${c}, ${r - 1})`, `(${c - 1}, ${r})`]),
            ['正后方同学在同一列，行数多 1！', `列仍是 ${c}，行变成 ${r} + 1 = ${r + 1}。`, `答案是 (${c}, ${r + 1})。`],
            `同列不同行，正后方行数加 1，为 (${c}, ${r + 1})。`,
            '可以让孩子用全班座位表说说自己前后左右同桌的数对！'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4A-u6': {
      // 除法与路程速度时间
      const pool: QBuilder[] = [
        () => {
          const v = randInt(5, 9) * 10;
          const t = randInt(3, 8);
          const s = v * t;
          return numQ(
            unitId, stage, '路程时间速度',
            `小汽车以 ${v} 千米/时的速度在高速上行驶，行驶 ${s} 千米需要多少小时？`,
            String(t),
            ['时间 = 路程 ÷ 速度！', `${s} ÷ ${v} = ?`, `用商不变规律同时去一个 0：${s / 10} ÷ ${v / 10} = ${t} 小时。`],
            `时间 = ${s} ÷ ${v} = ${t}（小时）。`,
            '三公式互求：路=速×时，速=路÷时，时=路÷速。',
            { unit: '小时' }
          );
        },
        () => {
          const d = randInt(3, 8);
          const q = randInt(5, 9);
          const r = randInt(1, d - 1);
          const n = (d * q + r) * 10;
          const realRem = r * 10;
          return numQ(
            unitId, stage, '商不变与余数陷阱',
            `利用商不变规律计算 ${n} ÷ ${d * 10} 时，商是 ${q}，正确的余数是多少？`,
            String(realRem),
            ['被除数和除数同时除以 10，商不变，但余数也缩小了 10 倍！', `${n / 10} ÷ ${d} = ${q}……${r}，还原余数要乘回 10！`, `验算：${q} × ${d * 10} + ${realRem} = ${n}！`],
            `同时划掉末尾一个 0 后余数为 ${r}，还原后真实余数是 ${realRem}。`,
            '这是四上必考易错坑！用“商×除数+余数=被除数”一验立刻明白。'
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4A-u7': {
      // 生活中的负数
      const pool: QBuilder[] = [
        () => {
          const low = -randInt(3, 14);
          const high = randInt(2, 12);
          const diff = high - low;
          return numQ(
            unitId, stage, '跨零温差计算',
            `某城市早晨气温是 ${low}℃，中午升到 +${high}℃，这天早晨和中午的温差是多少摄氏度？`,
            String(diff),
            [`从 ${low}℃ 爬到 0℃ 升了 ${Math.abs(low)}℃！`, `再从 0℃ 升到 +${high}℃ 又升了 ${high}℃！`, `总温差 = ${Math.abs(low)} + ${high} = ${diff}℃！`],
            `跨 0 温差 = ${high} − (${low}) = ${Math.abs(low)} + ${high} = ${diff}（℃）。`,
            '画一支竖直温度计，标出 0℃ 分界线，两段距离相加绝不出错！',
            { unit: '℃' }
          );
        },
        () => {
          const a = -randInt(2, 6);
          const b = -randInt(8, 18);
          return choiceQ(
            unitId, stage, '负数比大小',
            `比较 −${Math.abs(a)}℃、−${Math.abs(b)}℃、0℃、+2℃，其中温度「最低」的是（ ）。`,
            `${b}℃`,
            [`${b}℃`, `${a}℃`, '0℃', '+2℃'],
            ['零下越多越冷，数值就越小！', `−${Math.abs(b)}℃ 比 −${Math.abs(a)}℃ 还要更冷！`, `最低的是 ${b}℃。`],
            `负数比较：负号后面的数越大，这个负数反而越小，故 ${b}℃ 最低。`,
            '记住：0 既不是正数，也不是负数！'
          );
        },
        () => {
          const spend = randInt(15, 65);
          return numQ(
            unitId, stage, '正负数表示意义',
            `如果收入 50 元记作 +50 元，那么买书支出 ${spend} 元记作多少元？（用负号表示）`,
            `-${spend}`,
            ['收入记为正数，相反的支出记为负数！', '先点负号 −，再输入数字！', `答案是 -${spend}。`],
            `支出与收入意义相反，记作 -${spend} 元。`,
            '锻炼孩子使用数字盘上的负号键输入负数。',
            { unit: '元', allowNegative: true }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4A-u8': {
      // 可能性
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '可能性判断',
          '不透明袋子里有 9 个红球和 1 个白球，闭眼摸出 1 个球，下列说法正确的是（ ）。',
          '摸出红球的可能性大，但也有可能摸出白球',
          [
            '摸出红球的可能性大，但也有可能摸出白球',
            '一定能摸出红球',
            '不可能摸出白球',
            '摸出红球和白球的可能性一样大'
          ],
          ['只要袋子里还有 1 个白球，就存在摸出白球的可能！', '红球数量远多于白球，所以摸到红球可能性大。', '正确选项是第一项！'],
          '数量多代表可能性大，但不代表“一定”。',
          '帮孩子区分“可能性大”与“一定”。'
        )
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade4AOlympiad(unitId, stage);
  }
}

export function generateGrade4AOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '4A-oly-distributive': {
      const pool: QBuilder[] = [
        () => {
          const a = randInt(16, 45);
          const x = randInt(32, 68);
          const halfY = (100 - x) / 2;
          const xEven = x % 2 === 0 ? x : x + 1;
          const yHalf = (100 - xEven) / 2;
          const ans = a * 100;
          return numQ(
            'olympiad', stage, '变倍构造公因数',
            `巧算：${a} × ${xEven} + ${a * 2} × ${yHalf} = ?`,
            String(ans),
            [`观察 ${a} 和 ${a * 2} 是几倍关系？`, `把 ${a * 2} × ${yHalf} 变成 ${a} × (2 × ${yHalf}) = ${a} × ${yHalf * 2}！`, `${a} × (${xEven} + ${yHalf * 2}) = ${a} × 100 = ${ans}！`],
            `将 ${a * 2}×${yHalf} 改写为 ${a}×${yHalf * 2}，提取 ${a} 得 ${a} × 100 = ${ans}。`,
            '这是四年级奥数“积不变构造公因数”经典巧算！',
            { olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4A-oly-speed': {
      const pool: QBuilder[] = [
        () => {
          const train = randInt(120, 240);
          const bridge = randInt(280, 560);
          const v = pick([20, 25]);
          const total = Math.ceil((train + bridge) / v) * v;
          const realBridge = total - train;
          const t = total / v;
          return numQ(
            'olympiad', stage, '火车过桥',
            `一列长 ${train} 米的火车以每秒 ${v} 米的速度完全通过一座长 ${realBridge} 米的大桥，一共需要多少秒？`,
            String(t),
            ['火车完全通过大桥，走过的总路程 = 桥长 + 车长！', `总路程 = ${realBridge} + ${train} = ${total} 米。`, `时间 = ${total} ÷ ${v} = ${t} 秒！`],
            `完全过桥路程 = ${realBridge} + ${train} = ${total}（米），时间 = ${total} ÷ ${v} = ${t}（秒）。`,
            '用铅笔当火车推过书本演示“车头上桥→车尾离桥”！',
            { unit: '秒', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4A-oly-mistake': {
      const pool: QBuilder[] = [
        () => {
          const realD = randInt(12, 24);
          const wrongD = realD + randInt(6, 15);
          const wrongQ = randInt(10, 25);
          const wrongR = randInt(2, realD - 1);
          const dividend = wrongD * wrongQ + wrongR;
          const realQ = Math.floor(dividend / realD);
          return numQ(
            'olympiad', stage, '错中求解',
            `小马虎做除法时把除数 ${realD} 看成了 ${wrongD}，结果算出商是 ${wrongQ}、余数是 ${wrongR}。如果没看错，正确的商是多少？（取整商）`,
            String(realQ),
            ['将错就错，先求出没有看错的被除数！', `被除数 = ${wrongD} × ${wrongQ} + ${wrongR} = ${dividend}。`, `再用 ${dividend} ÷ ${realD}，正确商是 ${realQ}！`],
            `将错就错得被除数 = ${dividend}，再除以正确除数 ${realD} 得商 ${realQ}。`,
            '“将错就错先还原不变量”是错中求解通法！',
            { olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 4A-oly-coords
      const pool: QBuilder[] = [
        () => {
          const x1 = randInt(1, 3);
          const x2 = x1 + randInt(3, 5);
          const y1 = randInt(1, 3);
          const y2 = y1 + randInt(2, 4);
          const ans = `(${x2}, ${y2})`;
          return choiceQ(
            'olympiad', stage, '数对找长方形顶点',
            `长方形三个顶点的数对分别是 (${x1}, ${y1})、(${x2}, ${y1})、(${x1}, ${y2})，第四个顶点的数对是（ ）。`,
            ans,
            makeUniqueOptions(ans, [`(${x1}, ${y2})`, `(${x2}, ${y1})`, `(${y2}, ${x2})`]),
            ['画个草图，长方形对边平行！', `第四个点要和 (${x2}, ${y1}) 同列，和 (${x1}, ${y2}) 同行！`, `所以是 ${ans}！`],
            `列取 ${x2}、行取 ${y2}，第四个顶点是 ${ans}。`,
            '横平竖直找同列同行，一眼秒杀！',
            topic
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

// ======================= 4B 四年级下册 =======================
export function generateGrade4BUnit(unitId: string, stage: StageKind): MathQuestion[] {
  const hard = stage === 'challenge';
  switch (unitId) {
    case '4B-u1': {
      // 小数的意义和加减法
      const pool: QBuilder[] = [
        () => {
          const a = randInt(12, 25);
          const b = randInt(215, a * 100 - 125) / 100;
          const ans = Number((a - b).toFixed(2));
          return numQ(
            unitId, stage, '整数减两位小数',
            `细心计算：${a} − ${b.toFixed(2)} = ?`,
            fmtDec(ans, 2),
            [`先把整数 ${a} 改写成 ${a}.00，小数点对齐！`, '从百分位减起，连续退位要细心！', `答案是 ${fmtDec(ans, 2)}。`],
            `${a}.00 − ${b.toFixed(2)} = ${fmtDec(ans, 2)}。`,
            '算完把差和减数加回去验算是不是正好等于整数！',
            { allowDecimal: true }
          );
        },
        () => {
          const a = randInt(125, 485) / 100;
          const b = randInt(115, 395) / 100;
          const ans = Number((a + b).toFixed(2));
          return numQ(
            unitId, stage, '两位小数加法',
            `计算：${a.toFixed(2)} + ${b.toFixed(2)} = ?`,
            fmtDec(ans, 2),
            ['小数点对齐，末尾若有 0 记得化简！', `百分位和十分位依次进位相加。`, `答案是 ${fmtDec(ans, 2)}。`],
            `${a.toFixed(2)} + ${b.toFixed(2)} = ${fmtDec(ans, 2)}。`,
            '小数末尾的 0 可以去掉，但小数中间的 0 绝不能去！',
            { allowDecimal: true }
          );
        },
        () => choiceQ(
          unitId, stage, '小数计数单位与性质',
          '关于 0.6 和 0.60，下面说法正确的是（ ）。',
          '大小相等，但计数单位不同',
          ['大小相等，但计数单位不同', '大小相等，计数单位也相同', '0.60 比 0.6 大', '0.6 里面有 6 个 0.01'],
          ['小数末尾添上或去掉 0，大小变不变？', '0.6 的计数单位是 0.1，0.60 的计数单位是 0.01！', '所以大小相等，计数单位不同！'],
          '0.6 = 0.60，但 0.6 计数单位是 0.1，0.60 计数单位是 0.01。',
          '四下期中高频概念辨析题！'
        )
      ];
      return runPool(pool, 5);
    }

    case '4B-u2': {
      // 三角形和四边形
      const pool: QBuilder[] = [
        () => {
          const a = randInt(35, 75);
          const b = randInt(30, 70);
          const c = 180 - a - b;
          return numQ(
            unitId, stage, '三角形内角和',
            `一个三角形中，∠1 = ${a}°，∠2 = ${b}°，第三个角 ∠3 是多少度？`,
            String(c),
            ['任意三角形的三个内角之和都是 180°！', `先算 ∠1 + ∠2 = ${a + b}°。`, `∠3 = 180° − ${a + b}° = ${c}°！`],
            `180° − ${a}° − ${b}° = ${c}°。`,
            '可以顺便让孩子判断这是锐角、直角还是钝角三角形！',
            { unit: '°' }
          );
        },
        () => {
          const top = pick([40, 50, 60, 70, 80, 100, 120]);
          const base = (180 - top) / 2;
          return numQ(
            unitId, stage, '等腰三角形角度',
            `一个等腰三角形的顶角是 ${top}°，它的一个底角是多少度？`,
            String(base),
            ['等腰三角形的两个底角完全相等！', `两个底角合起来 = 180° − ${top}° = ${180 - top}°。`, `一个底角 = ${180 - top}° ÷ 2 = ${base}°！`],
            `(180° − ${top}°) ÷ 2 = ${base}°。`,
            '反过来若已知底角求顶角，则是 180° − 底角×2。',
            { unit: '°' }
          );
        },
        () => choiceQ(
          unitId, stage, '三角形三边关系',
          '下面哪一组长度的小棒「可以」围成一个三角形？',
          '5cm、6cm、9cm',
          ['5cm、6cm、9cm', '3cm、4cm、7cm', '2cm、3cm、6cm', '4cm、4cm、8cm'],
          ['三角形任意两边之和必须严格大于第三边！', '检验最快方法：看“较短两条边之和 > 最长边”！', '只有 5 + 6 = 11 > 9 成立！'],
          '5 + 6 > 9 能围成三角形；3+4=7、2+3<6、4+4=8 都不能。',
          '记住“两短边之和 > 最长边”，3 秒搞定所有三边判断题！'
        )
      ];
      return runPool(pool, 5);
    }

    case '4B-u3': {
      // 小数乘法
      const pool: QBuilder[] = [
        () => {
          const a = randInt(12, 45) / 10;
          const b = randInt(2, 9) / 10;
          const ans = Number((a * b).toFixed(2));
          return numQ(
            unitId, stage, '小数乘小数',
            `计算：${a.toFixed(1)} × ${b.toFixed(1)} = ?`,
            fmtDec(ans, 2),
            [`先按整数算：${Math.round(a * 10)} × ${Math.round(b * 10)} = ${Math.round(a * 10) * Math.round(b * 10)}。`, '两个乘数一共有 2 位小数，从右往左数 2 位点小数点！', `结果是 ${fmtDec(ans, 2)}。`],
            `${a.toFixed(1)} × ${b.toFixed(1)} = ${fmtDec(ans, 2)}。`,
            '提醒：先点好小数点，最后才能把末尾的 0 划掉！',
            { allowDecimal: true }
          );
        },
        () => {
          const base = randInt(12, 85) / 10;
          const ans = Number((base * 100).toFixed(1));
          return numQ(
            unitId, stage, '小数点搬家',
            `把 ${base.toFixed(1)} 扩大到原来的 100 倍（小数点向右移两位），结果是多少？`,
            fmtDec(ans, 1),
            ['扩大 10 倍右移 1 位，扩大 100 倍右移 2 位！', '位数不够时在末尾补 0！', `${base.toFixed(1)} × 100 = ${fmtDec(ans, 1)}。`],
            `小数点右移两位补 0 得 ${fmtDec(ans, 1)}。`,
            '口诀：右移变大乘十百千，左移变小除十百千！',
            { allowDecimal: true }
          );
        },
        () => {
          const k = randInt(2, 9);
          const b = Number((k * 0.4).toFixed(1));
          const ans = Number((2.5 * b).toFixed(1));
          return numQ(
            unitId, stage, '小数乘法巧算',
            `用简便方法计算：2.5 × ${b.toFixed(1)} = ?`,
            fmtDec(ans, 1),
            ['看到 2.5 想到 2.5 × 0.4 = 1！', `把 ${b.toFixed(1)} 拆成 0.4 × ${k}！`, `2.5 × 0.4 × ${k} = 1 × ${k} = ${fmtDec(ans, 1)}！`],
            `2.5 × ${b.toFixed(1)} = (2.5 × 0.4) × ${k} = ${fmtDec(ans, 1)}。`,
            '整数乘法运算律在小数乘法中完全适用！',
            { allowDecimal: true }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4B-u4': {
      // 观察物体（三视图）
      const pool: QBuilder[] = [
        () => choiceQ(
          unitId, stage, '三视图还原积木',
          '用同样大小的小正方体搭立体图形：从上面看是一排 3 个正方形，从正面看是两层且左高右低（左边 2 块，中间和右边各 1 块），最少用了几块小正方体？',
          '4 块',
          ['3 块', '4 块', '5 块', '6 块'],
          ['上面看是一排 3 块，说明底层正好铺 3 块！', '正面看只有最左边一列高 2 层，所以只需在最左上方加 1 块！', '3 + 1 = 4 块！'],
          '底层 3 块 + 左列二层 1 块 = 4 块。',
          '用 4 块积木在桌上搭一搭，空间感瞬间拉满！'
        )
      ];
      return runPool(pool, 5);
    }

    case '4B-u5': {
      // 认识方程
      const pool: QBuilder[] = [
        () => {
          const a = randInt(2, 7);
          const x = randInt(3, 12);
          const b = randInt(4, 18);
          const c = a * x + b;
          return numQ(
            unitId, stage, '解方程 ax+b=c',
            `解方程：${a}x + ${b} = ${c}，求 x = ?`,
            String(x),
            [`天平两边同时减去 ${b}！`, `${a}x = ${c} − ${b} = ${a * x}。`, `两边同时除以 ${a}：x = ${a * x} ÷ ${a} = ${x}！`],
            `${a}x = ${a * x}，x = ${x}。代入检验：${a}×${x}+${b}=${c}，完全正确！`,
            '养成把解出来的 x 代回原方程左边口算检验的好习惯！'
          );
        },
        () => {
          const a = randInt(2, 6);
          const x = randInt(5, 14);
          const b = randInt(3, a * x - 4);
          const c = a * x - b;
          return numQ(
            unitId, stage, '解方程 ax−b=c',
            `解方程：${a}x − ${b} = ${c}，求 x = ?`,
            String(x),
            [`两边同时加上 ${b} 抵消掉“− ${b}”！`, `${a}x = ${c} + ${b} = ${a * x}。`, `x = ${a * x} ÷ ${a} = ${x}！`],
            `${a}x = ${a * x}，两边同除以 ${a} 得 x = ${x}。`,
            '减几就两边同加几，乘几就两边同除以几！'
          );
        },
        () => {
          const mult = randInt(2, 4);
          const extra = randInt(3, 12);
          const x = randInt(8, 22);
          const big = mult * x + extra;
          return numQ(
            unitId, stage, '列方程解应用题',
            `小猫有 ${big} 块小鱼干，比小狗的 ${mult} 倍还多 ${extra} 块。设小狗有 x 块，求小狗有多少块？`,
            String(x),
            [`列方程：${mult}x + ${extra} = ${big}。`, `先两边减 ${extra}：${mult}x = ${big - extra}。`, `再除以 ${mult}：x = ${x}！`],
            `方程 ${mult}x + ${extra} = ${big} ⇒ ${mult}x = ${big - extra} ⇒ x = ${x}。`,
            '体会方程的好处：照着题目文字顺着翻译就行，不用倒着绕弯！',
            { unit: '块' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4B-u6': {
      // 数据的表示和分析（平均数）
      const pool: QBuilder[] = [
        () => {
          const avg = randInt(85, 95);
          const d1 = randInt(-6, -2);
          const d2 = randInt(2, 6);
          const a = avg + d1;
          const b = avg + d2;
          const c = avg * 3 - a - b;
          return numQ(
            unitId, stage, '求平均数',
            `小喵三次数学小测分别考了 ${a} 分、${b} 分和 ${c} 分，她三次的平均分是多少分？`,
            String(avg),
            ['平均数 = 总分数 ÷ 次数！', `总分 = ${a} + ${b} + ${c} = ${avg * 3} 分。`, `平均分 = ${avg * 3} ÷ 3 = ${avg} 分！`],
            `(${a} + ${b} + ${c}) ÷ 3 = ${avg * 3} ÷ 3 = ${avg}（分）。`,
            '也可以用基准数法（移多补少）心算验证！',
            { unit: '分' }
          );
        },
        () => {
          const avg3 = randInt(82, 92);
          const avg4 = avg3 + randInt(1, 3);
          const fourth = avg4 * 4 - avg3 * 3;
          return numQ(
            unitId, stage, hard ? '反求第4次分数' : '由平均数求总数',
            hard
              ? `前 3 次测验平均分是 ${avg3} 分，想让 4 次平均分提高到 ${avg4} 分，第 4 次要考多少分？`
              : `小队 4 名同学平均每人跳绳 ${avg3} 下，他们 4 人一共跳了多少下？`,
            String(hard ? fourth : avg3 * 4),
            hard
              ? [`4 次总分需要 ${avg4} × 4 = ${avg4 * 4} 分。`, `前 3 次总分是 ${avg3} × 3 = ${avg3 * 3} 分。`, `第 4 次需考 ${avg4 * 4} − ${avg3 * 3} = ${fourth} 分！`]
              : ['总数 = 平均数 × 人数！', `${avg3} × 4 = ${avg3 * 4}。`, `一共跳了 ${avg3 * 4} 下！`],
            hard
              ? `${avg4} × 4 − ${avg3} × 3 = ${fourth}（分）。`
              : `${avg3} × 4 = ${avg3 * 4}（下）。`,
            '“总数 = 平均数 × 份数”是解平均数压轴题的核心桥梁！',
            { unit: hard ? '分' : '下' }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default:
      return generateGrade4BOlympiad(unitId, stage);
  }
}

export function generateGrade4BOlympiad(topic: string, stage: StageKind): MathQuestion[] {
  switch (topic) {
    case '4B-oly-average': {
      const pool: QBuilder[] = [
        () => {
          const avg = randInt(84, 92);
          const up = pick([2, 3]);
          const n = pick([4, 5]);
          const needed = avg + up * n;
          return numQ(
            'olympiad', stage, '移多补少平均数',
            `前 ${n - 1} 次考试平均分是 ${avg} 分，第 ${n} 次考试后平均分整整提高了 ${up} 分，第 ${n} 次考了多少分？`,
            String(needed),
            [`一共 ${n} 次考试都要比 ${avg} 高出 ${up} 分！`, `第 ${n} 次除了拿 ${avg} 分，还要多贡献 ${up} × ${n} = ${up * n} 分！`, `${avg} + ${up * n} = ${needed} 分！`],
            `新平均分为 ${avg + up}，第 ${n} 次分数 = ${avg} + ${up} × ${n} = ${needed}（分）。`,
            '用移多补少法 3 秒心算，比列总分减法更优雅！',
            { unit: '分', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4B-oly-triangle': {
      const pool: QBuilder[] = [
        () => {
          const sides = pick([5, 6, 7, 8]);
          const ans = (sides - 2) * 180;
          return numQ(
            'olympiad', stage, '多边形内角和',
            `从一个顶点出发把一个 ${sides} 边形切成三角形，它的内角和一共是多少度？`,
            String(ans),
            [`${sides} 边形可以切成 (${sides} − 2) = ${sides - 2} 个三角形！`, '每个三角形内角和 180°。', `${sides - 2} × 180° = ${ans}°！`],
            `n 边形内角和 = (n − 2) × 180° = ${sides - 2} × 180° = ${ans}°。`,
            '画图连对角线，孩子自己就能推导出初中公式！',
            { unit: '°', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    case '4B-oly-equation': {
      const pool: QBuilder[] = [
        () => {
          const diff = pick([24, 27, 30, 32]);
          const sonNow = randInt(8, 12);
          const dadNow = sonNow + diff;
          // Find years later when dad is 3 times or 2 times son
          const targetSon = diff; // when dad = 2 * son, son = diff
          const years = targetSon - sonNow;
          return numQ(
            'olympiad', stage, '年龄差不变',
            `今年小明 ${sonNow} 岁，爸爸 ${dadNow} 岁。再过几年，爸爸的年龄正好是小明的 2 倍？`,
            String(years),
            ['无论过多少年，两人的年龄差永远不变！', `年龄差 = ${dadNow} − ${sonNow} = ${diff} 岁。当爸爸是小明 2 倍时，小明刚好等于 1 倍年龄差即 ${diff} 岁！`, `${diff} − ${sonNow} = ${years} 年后！`],
            `年龄差 ${diff} 岁不变，爸爸为小明 2 倍时小明 ${diff} 岁，即 ${diff} − ${sonNow} = ${years} 年后。`,
            '也可以列方程 ${dadNow}+x = 2(${sonNow}+x) 双法验证！',
            { unit: '年', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }

    default: {
      // 4B-oly-patterns 图形规律
      const pool: QBuilder[] = [
        () => {
          const n = randInt(8, 25);
          const sticks = 2 * n + 1;
          return numQ(
            'olympiad', stage, '小棒摆三角形规律',
            `用小棒像“△▽△▽…”这样一排连着摆三角形（相邻两个共用 1 根小棒），摆 ${n} 个三角形一共需要多少根小棒？`,
            String(sticks),
            ['摆第 1 个用 3 根，往后每多摆 1 个只多用 2 根！', '规律公式：小棒数 = 2 × 三角形个数 + 1。', `2 × ${n} + 1 = ${sticks} 根！`],
            `摆 n 个连排三角形需要 2n + 1 根，2 × ${n} + 1 = ${sticks}（根）。`,
            '先数 1 个(3)、2 个(5)、3 个(7)，规律一下就跳出来了！',
            { unit: '根', olympiadTopic: topic }
          );
        }
      ];
      return runPool(pool, 5);
    }
  }
}

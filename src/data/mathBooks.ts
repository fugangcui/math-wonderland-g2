import type { LabType, MathBookId, MathBookInfo, OlympiadHallMeta, UnitMeta } from '../types';
import { CURRICULUM_UNITS as G2A_UNITS, OLYMPIAD_HALLS as G2A_OLYMPIAD } from './curriculum';

type ColorKey = 'coral' | 'mint' | 'sun' | 'sky' | 'violet';

const COLOR_STYLES: Record<ColorKey, { bgClass: string; accentHex: string }> = {
  coral: { bgClass: 'from-[#FFF1EB] to-[#FFE1D4]', accentHex: '#FF7A59' },
  mint: { bgClass: 'from-[#E8FBF8] to-[#CCF4EE]', accentHex: '#20B2A6' },
  sun: { bgClass: 'from-[#FFF8E1] to-[#FFEAB0]', accentHex: '#E69200' },
  sky: { bgClass: 'from-[#EAF6FF] to-[#D4EDFF]', accentHex: '#3E9CE6' },
  violet: { bgClass: 'from-[#F3EEFF] to-[#E3D8FF]', accentHex: '#7D62C9' }
};

interface UnitSpec {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  emoji: string;
  color: ColorKey;
  lessons: string[];
  skills: string[];
  labType: LabType;
  labTitle: string;
  labDesc: string;
  keyConcept: string;
  commonPitfall: string;
  guidingQuestions: string[];
  realLifeGame: string;
  treasureIds?: string[];
}

interface OlySpec {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  color: ColorKey;
  linkedUnit: string;
  labType: LabType;
  coreIdea: string;
  keyConcept: string;
  commonPitfall: string;
  guidingQuestions: string[];
  realLifeGame: string;
  treasureId?: string;
}

function makeUnits(bookId: MathBookId, bookLabel: string, specs: UnitSpec[]): UnitMeta[] {
  return specs.map((s) => {
    const style = COLOR_STYLES[s.color];
    return {
      id: s.id,
      bookId,
      order: s.order,
      title: s.title,
      subtitle: s.subtitle,
      emoji: s.emoji,
      color: s.color,
      bgClass: style.bgClass,
      accentHex: style.accentHex,
      textbookNew: `北师大版${bookLabel} · 第${s.order}单元《${s.subtitle}》`,
      textbookClassic: `同步核心课时与易错题型精练`,
      lessons: s.lessons,
      skills: s.skills,
      labType: s.labType,
      labTitle: s.labTitle,
      labDesc: s.labDesc,
      treasureIds: s.treasureIds ?? ['tr-star-crown', 'tr-detective-glass'],
      parentGuide: {
        textbookRef: `北师大版小学数学${bookLabel} 第${s.order}单元《${s.subtitle}》`,
        keyConcept: s.keyConcept,
        commonPitfall: s.commonPitfall,
        guidingQuestions: s.guidingQuestions,
        realLifeGame: s.realLifeGame
      }
    };
  });
}

function makeOly(bookId: MathBookId, bookLabel: string, specs: OlySpec[]): OlympiadHallMeta[] {
  return specs.map((s) => ({
    id: s.id,
    bookId,
    title: s.title,
    subtitle: s.subtitle,
    emoji: s.emoji,
    color: s.color,
    linkedUnit: s.linkedUnit,
    labType: s.labType,
    treasureId: s.treasureId ?? 'tr-star-crown',
    coreIdea: s.coreIdea,
    parentGuide: {
      textbookRef: `${bookLabel}四维提优奥数 · ${s.subtitle}`,
      keyConcept: s.keyConcept,
      commonPitfall: s.commonPitfall,
      guidingQuestions: s.guidingQuestions,
      realLifeGame: s.realLifeGame
    }
  }));
}

// ======================= 2B 二年级下册 =======================
const G2B_UNITS = makeUnits('2B', '二年级下册', [
  {
    id: '2B-u1',
    order: 1,
    title: '余数小船港',
    subtitle: '除法（有余数的除法）',
    emoji: '⛵',
    color: 'coral',
    lessons: ['分苹果（除法竖式）', '搭一搭（一）（认识余数）', '搭一搭（二）（有余数竖式）', '分草莓（试商技巧）', '租船（进一法与去尾法）'],
    skills: ['余数必须小于除数', '有余数除法试商', '进一法租船问题', '去尾法买东西问题'],
    labType: 'fair-share',
    labTitle: '平均分与余数探索台',
    labDesc: '亲手把水果分进盘子，观察分完后剩下的那几个，直观明白为什么余数永远小于除数！',
    keyConcept: '掌握有余数除法的意义与竖式试商，理解“余数 < 除数”，会根据生活实际灵活选用“进一法”或“去尾法”。',
    commonPitfall: '余数算得比除数还大；租船问题忘记把余下的几个人也要再租 1 条船。',
    guidingQuestions: ['“如果余数比除数大，说明还能再多放几份进去？”', '“剩下 2 位同学也要过河，总不能把他们留在岸边吧，还要再多租几条船？”'],
    realLifeGame: '分草莓或分饼干时，故意拿不能整除的个数（如 17 颗分给 4 人），让孩子算出每人几颗、还剩几颗。'
  },
  {
    id: '2B-u2',
    order: 2,
    title: '八方指南城',
    subtitle: '方向与位置（八个方向）',
    emoji: '🧭',
    color: 'violet',
    lessons: ['东南西北', '辨认方向（东北/东南/西北/西南）', '简单路线图描述'],
    skills: ['认识八个方向', '东北与西南相对', '地图上北下南左西右东', '参照物相对方向判断'],
    labType: 'campus-map',
    labTitle: '八方位校园指南针地图',
    labDesc: '在地图上辨认东北、东南、西北、西南，按方向与步数帮小猫寻宝！',
    keyConcept: '在东南西北基础上认识东北、东南、西北、西南四个斜方向，能找准参照物描述相对位置。',
    commonPitfall: '搞反参照物（问“A 在 B 的哪面”时应该站在 B 的位置往 A 看）。',
    guidingQuestions: ['“北面和东面夹在中间的方向叫什么？”', '“题目问公园在学校的哪面，我们先站到谁身上往外看？”'],
    realLifeGame: '带孩子看商场平面图或小区导览图，指着“您所在的位置”说出出口在哪个方向。'
  },
  {
    id: '2B-u3',
    order: 3,
    title: '万数积木城',
    subtitle: '生活中的大数（万以内数）',
    emoji: '🏰',
    color: 'sun',
    lessons: ['数一数（认识千与万）', '拨一拨（数位顺序与读写）', '比一比（万以内数大小比较）', '有多少个字（大数估算）'],
    skills: ['千位与万位意义', '中间/末尾有0的读写', '大数大小比较', '以部分估整体'],
    labType: 'concept-lab',
    labTitle: '数位计数器与大数读法工坊',
    labDesc: '理清个、十、百、千、万五个数位，彻底攻克中间有 0 和末尾有 0 的读写难关！',
    keyConcept: '理解满十进一扩展到千位、万位；掌握“中间有一个或两个 0 只读一个零，末尾的 0 都不读”。',
    commonPitfall: '把 3005 读成“三千零零五”，或把“四千零二十”写成 40020。',
    guidingQuestions: ['“这个 0 躲在数字中间还是站在最后面？该不该读出来？”', '“先比位数多少，位数一样再从最高位一位一位比！”'],
    realLifeGame: '看家电标价或汽车里程表，让孩子大声读出 4 位数价格并比比谁更贵。'
  },
  {
    id: '2B-u4',
    order: 4,
    title: '微观千里尺',
    subtitle: '测量（分米、毫米与千米）',
    emoji: '📐',
    color: 'sky',
    lessons: ['铅笔有多长（分米 dm 与毫米 mm）', '1千米有多长（认识千米 km）'],
    skills: ['1米=10分米=100厘米', '1厘米=10毫米', '1千米=1000米', '生活长度单位换算与估测'],
    labType: 'ruler',
    labTitle: '精细刻度尺与单位换算实验',
    labDesc: '把 1 厘米放大看清 10 个毫米小格，记住相邻长度单位“逢十进一”和千米“千进”规律！',
    keyConcept: '完整建立 mm、cm、dm、m、km 五级长度单位体系及进率（km 到 m 是 1000，其余相邻都是 10）。',
    commonPitfall: '把 1 千米 = 1000 米误记成 100 米；银行卡厚度、操场跑道选错单位。',
    guidingQuestions: ['“1 分米刚好 10 厘米，那 1 米里有多少个 1 分米？”', '“操场一圈 400 米，跑两圈半刚好是多少米？也就是几千米？”'],
    realLifeGame: '坐车看高速路牌“前方 3 km”，问孩子那是多少米，大约绕学校操场跑几圈。'
  },
  {
    id: '2B-u5',
    order: 5,
    title: '三位数运算站',
    subtitle: '加与减（三位数笔算与验算）',
    emoji: '🧮',
    color: 'coral',
    lessons: ['买电器（整百整十口算）', '回收废电池（三位数进位加）', '小小图书馆（三位数退位减）', '算得对吗（加减法验算）'],
    skills: ['连续进位加法', '隔位退位减法（如500−268）', '用减法验算加法', '用加法验算减法'],
    labType: 'base-ten',
    labTitle: '进退位算理与隔位借位演练',
    labDesc: '重点看清 400 − 186 这种中间带 0 的连续退位减法，学会主动验算杜绝粗心！',
    keyConcept: '熟练计算三位数加减法，特别是整百数隔位退位减法，并养成用逆运算验算的习惯。',
    commonPitfall: '计算 500 − 237 时十位借完变成 9 却误当成 10 来减。',
    guidingQuestions: ['“个位不够减向十位借，十位是 0 怎么办？百位借 1 给十位变 10，十位再借 1 给个位后自己还剩几？”'],
    realLifeGame: '模拟网购满减：两件玩具价格分别是 268 元和 175 元，让孩子算总价再倒推验算。'
  },
  {
    id: '2B-u6',
    order: 6,
    title: '几何角王国',
    subtitle: '认识图形（角与长正方形）',
    emoji: '📐',
    color: 'mint',
    lessons: ['认识角', '认识直角、锐角与钝角', '长方形与正方形特征', '平行四边形与图案欣赏'],
    skills: ['角由1顶点2条边组成', '角大小与边长无关', '锐角<直角<钝角', '长正方形与平行四边形特征'],
    labType: 'concept-lab',
    labTitle: '角与四边形特征探索卡',
    labDesc: '用三角尺直角做裁判，一眼分清锐角、直角、钝角，掌握长方形与平行四边形异同！',
    keyConcept: '角的大小只与两条边张开程度有关，与边的长短无关；掌握直角、锐角、钝角及长方形/正方形/平行四边形特征。',
    commonPitfall: '误以为把角的两条边画长了，这个角就会变大。',
    guidingQuestions: ['“用放大镜看一个 30 度的角，它的张口变宽了吗？”', '“正方形是不是特殊的长方形？它们都有几个直角？”'],
    realLifeGame: '剪刀开合游戏：让孩子边开合安全剪刀边大声喊出“锐角—直角—钝角”！'
  },
  {
    id: '2B-u7',
    order: 7,
    title: '钟表时光机',
    subtitle: '时、分、秒',
    emoji: '⏰',
    color: 'sky',
    lessons: ['奥运开幕（认识钟面几时几分）', '1分有多长（认识秒与60进制）', '淘气的作息时间（求经过时间）', '数学好玩：“重复”的奥妙'],
    skills: ['1时=60分，1分=60秒', '准确认读几时几分', '计算经过时间', '发现周期重复规律'],
    labType: 'clock-time',
    labTitle: '互动拨钟表 & 经过时间实验室',
    labDesc: '亲手拨动时针和分针，观察分针走 1 圈时针刚好走 1 大格，秒懂跨小时经过时间！',
    keyConcept: '建立 60 进制时间观（1时=60分、1分=60秒），会用“分段凑整小时法”计算经过时间。',
    commonPitfall: '把经过时间当成 100 进制相减（如 8:15 到 9:05 错算成 90 分钟）。',
    guidingQuestions: ['“分针指向 5，代表过了多少分？为什么不是 5 分？”', '“从 7:45 到 8:20，可以先算到 8:00 过了几分，再加 20 分！”'],
    realLifeGame: '规划晚饭后作息：让孩子自己算出“从 19:25 写作业写 35 分钟是几点结束”。'
  },
  {
    id: '2B-u8',
    order: 8,
    title: '小小调查局',
    subtitle: '调查与记录',
    emoji: '📊',
    color: 'violet',
    lessons: ['评选吉祥物', '最喜欢的水果（“正”字记录法）'],
    skills: ['“正”字每笔1票每字5票', '数据分类汇总与比较', '根据统计结果做决策'],
    labType: 'concept-lab',
    labTitle: '“正”字统计与数据分析卡',
    labDesc: '学会用简洁的“正”字统计票数，快速乘 5 加余笔算出总票数与相差数！',
    keyConcept: '掌握用“正”字法高效收集、整理数据，能从统计表中读取最多、最少与差值并提出合理建议。',
    commonPitfall: '数“正”字时漏算最后未写完的几画。',
    guidingQuestions: ['“一个完整的‘正’字有几画？3 个‘正’字多 2 画一共是多少票？”'],
    realLifeGame: '家庭周末去哪玩投票：让孩子当统计员用“正”字记下每位家人的投票并公布结果。'
  }
]);

const G2B_OLYMPIAD = makeOly('2B', '二年级下册', [
  {
    id: '2B-oly-remainder',
    title: '余数周期馆',
    subtitle: '有余数除法 · 周期找规律',
    emoji: '🎡',
    color: 'coral',
    linkedUnit: '衔接：二下第一单元除法',
    labType: 'fair-share',
    coreIdea: '找出一组循环有几个，总数 ÷ 周期，看余数是几就对应组里第几个（没有余数就是最后一个）！',
    keyConcept: '将彩灯、星期、报数等周期问题转化为有余数除法，特别是余数为 0 对应每组最后一个。',
    commonPitfall: '余数为 0 时误答成第 1 个，而不是每组的最后一个。',
    guidingQuestions: ['“红黄蓝红黄蓝…每几个为一小组？如果刚好整除没有余数，停在一组的开头还是结尾？”'],
    realLifeGame: '串珠子猜颜色：按“红红黄”串珠，让孩子闭眼猜第 20 颗是什么颜色再揭晓。'
  },
  {
    id: '2B-oly-clock',
    title: '时间魔法馆',
    subtitle: '经过时间与钟面推算',
    emoji: '⏳',
    color: 'sky',
    linkedUnit: '衔接：二下第七单元时分秒',
    labType: 'clock-time',
    coreIdea: '算经过时间用“分段凑整点”，镜子里的钟表左右翻转但 12 和 6 不变！',
    keyConcept: '灵活运用顺推、倒推和整点桥梁解决跨小时时间及提前/推迟问题。',
    commonPitfall: '“提前 25 分钟”做成加法，或借 1 小时当成借 100 分钟。',
    guidingQuestions: ['“1 小时拆开来是 60 分钟，8:10 往前倒推 25 分钟，先退 10 分钟到 8:00，还要再退几分钟？”'],
    realLifeGame: '看电影开场时间，让孩子倒推“提前 15 分钟检票+路上 20 分钟，几点必须出门？”'
  },
  {
    id: '2B-oly-digits',
    title: '数位密码馆',
    subtitle: '万以内组数与最大最小值',
    emoji: '🔐',
    color: 'sun',
    linkedUnit: '衔接：二下第三单元大数',
    labType: 'concept-lab',
    coreIdea: '组最大数从大到小排；组最小数把最小非零数字放最高位，0 紧跟第二位！',
    keyConcept: '利用位值原理构造满足“最大/最小/读零/不读零”条件的四位数。',
    commonPitfall: '组最小四位数时把 0 放在了千位（最高位不能为 0）。',
    guidingQuestions: ['“千位上能不能放 0？那把谁放千位最小，0 应该紧跟在谁后面？”'],
    realLifeGame: '抽 4 张扑克牌（含 1 张当 0），比赛谁最快拼出最大四位数、最小四位数和只读一个零的数。'
  },
  {
    id: '2B-oly-angles',
    title: '数角侦探馆',
    subtitle: '有序数角与数长方形',
    emoji: '🔺',
    color: 'mint',
    linkedUnit: '衔接：二下第六单元认识图形',
    labType: 'concept-lab',
    coreIdea: '先数单个小角，再数 2 个拼成的组合角、3 个拼成的角…按 1+2+3+… 有序不重不漏！',
    keyConcept: '建立分类枚举与有序计数思维，发现射线数 n 与角总数 1+2+…+(n-1) 的规律。',
    commonPitfall: '只数了单个独立小角，漏掉两个或多个小角合并而成的大角。',
    guidingQuestions: ['“单个小角有 3 个，把相邻 2 个拼在一起能组成几个角？3 个全拼一起呢？”'],
    realLifeGame: '用几根牙签从同一点摆成扇形，和孩子一起按“单个→两拼→三拼”数清总角数。'
  }
]);

// ======================= 3A 三年级上册 =======================
const G3A_UNITS = makeUnits('3A', '三年级上册', [
  {
    id: '3A-u1',
    order: 1,
    title: '运算顺序岛',
    subtitle: '混合运算',
    emoji: '🚦',
    color: 'coral',
    lessons: ['小熊购物（乘加乘减）', '买文具（除加除减）', '过河（带小括号的混合运算）'],
    skills: ['先乘除后加减', '有小括号先算括号里', '两步脱式计算规范', '列综合算式解决两步问题'],
    labType: 'concept-lab',
    labTitle: '四则运算红绿灯规则台',
    labDesc: '记住“小括号最优先，再算乘除，最后加减”，一眼揪出顺序陷阱！',
    keyConcept: '掌握无括号时“先乘除后加减”和有小括号时“先算括号内”的两步混合运算及综合算式列法。',
    commonPitfall: '看到 20 + 5 × 4 忍不住从左往右先算 20+5=25；合并两步算式时漏加小括号。',
    guidingQuestions: ['“这道题里有加法又有乘法，谁是 VIP 应该先算？”', '“如果题目需要先算减法再算除法，我们要请哪位符号小帮手来帮忙？”'],
    realLifeGame: '用 4 张扑克牌口头编两步混合运算式子，看谁最会用小括号改变运算顺序！'
  },
  {
    id: '3A-u2',
    order: 2,
    title: '立体观察台',
    subtitle: '观察物体',
    emoji: '🔭',
    color: 'violet',
    lessons: ['看一看（一）（从不同方向观察单一物体）', '看一看（二）（观察两个物体的相对位置）'],
    skills: ['前/后/左/右/上面视图', '相对位置遮挡判断', '长方体最多同时看到3个面'],
    labType: 'concept-lab',
    labTitle: '多视角立体观察指引卡',
    labDesc: '想象自己绕着积木和茶壶走一圈，学会从观察者的左右手判断相对位置！',
    keyConcept: '能辨认从不同方向观察立体图形和两个物体组合所看到的形状与左右相对关系；知道站在任一位置最多看到长方体的 3 个面。',
    commonPitfall: '站在物体对面观察时，忘记左右方向与自己现在是相反的。',
    guidingQuestions: ['“如果你走到小猫的对面去，原本在它左边的小杯子，现在在你哪只手边？”'],
    realLifeGame: '桌上放一个水杯和一本书，让孩子蹲在桌子前后左右四边分别说出“谁在左、谁在右、谁被挡住”。'
  },
  {
    id: '3A-u3',
    order: 3,
    title: '里程探险路',
    subtitle: '加与减（三位数连加连减与里程表）',
    emoji: '🚂',
    color: 'sky',
    lessons: ['捐书活动（连加）', '运白菜（连减与减两数和）', '节余多少钱（加减混合）', '里程表（一）（起点为0）', '里程表（二）（起点非0电表/水表）'],
    skills: ['三位数连加连减巧算', 'a−b−c = a−(b+c)', '起点为0的路线里程', '当天用量=当天读数−前一天读数'],
    labType: 'concept-lab',
    labTitle: '火车里程表与电表读数图解',
    labDesc: '用线段图看懂“当天行驶里程 = 当天晚上读数 − 前一天晚上读数”，再也不怕里程表压轴题！',
    keyConcept: '熟练掌握三位数连加连减混合运算，并用画线段图法彻底掌握两类里程表（起点为 0 与起点非 0）。',
    commonPitfall: '起点非 0 的电表/出租车里程表，直接把周三读数当成周三当天的行驶路程，忘了减去周二读数。',
    guidingQuestions: ['“星期一早上出发时表上已经有 35 千米了，晚上变成 160 千米，星期一实际跑了多少？”'],
    realLifeGame: '记录周末爸爸开车出发前和回家后的汽车总里程表读数，让孩子算出今天开了几千米。'
  },
  {
    id: '3A-u4',
    order: 4,
    title: '闪电口算营',
    subtitle: '乘与除（整十整百与两位数口算）',
    emoji: '⚡',
    color: 'sun',
    lessons: ['小树有多少棵（整十整百乘一位数）', '需要多少钱（两位数乘一位数口算）', '丰收了（整十整百除以一位数）', '植树（两位数除以一位数口算）'],
    skills: ['整十整百乘除补零法', '拆成几十和几分别乘再加', '拆成几十和几分别除再加'],
    labType: 'times-6to9-split',
    labTitle: '拆数口算与点子阵实验',
    labDesc: '把 14 × 3 拆成 10 × 3 + 4 × 3，口算又快又准！',
    keyConcept: '理解位值拆分思想（把两位数拆成整十数与一位数分别乘或除后再相加），为竖式笔算打牢算理基础。',
    commonPitfall: '算 50 × 6 = 300 或 400 ÷ 5 = 80 时数错末尾 0 的个数。',
    guidingQuestions: ['“400 ÷ 5，把 400 看成 40 个十，40 个十除以 5 得几个十？”'],
    realLifeGame: '每天晚饭前 1 分钟闪电口算：出 5 道类似 24×3、68÷2、300×7 的口算热身。'
  },
  {
    id: '3A-u5',
    order: 5,
    title: '围栏周长园',
    subtitle: '周长',
    emoji: '🏞️',
    color: 'mint',
    lessons: ['什么是周长（封闭图形一周的长度）', '长方形周长与正方形周长', '靠墙围篱笆实际问题'],
    skills: ['封闭图形一周长度', '长方形周长=(长+宽)×2', '正方形周长=边长×4', '靠墙围栅栏少算1条边'],
    labType: 'perimeter-area',
    labTitle: '交互式长方形周长与网格实验台',
    labDesc: '拖动长和宽滑块，亲眼看着小蚂蚁绕边缘走一圈，秒懂为什么周长是 (长+宽)×2！',
    keyConcept: '理解周长是封闭图形外围一周的长度；熟练掌握长方形、正方形周长公式及靠墙围栏、剪大正方形等变形题。',
    commonPitfall: '套公式忘乘 2（把长+宽直接当周长）；靠墙围菜地时误算了 4 条边。',
    guidingQuestions: ['“如果长方形菜地的长边紧靠着墙，需要围篱笆的有哪几条边？”', '“从一个长方形里剪下最大的正方形，它的边长由谁决定？”'],
    realLifeGame: '拿一根毛线绕课本封面一周再拉直量长度，对比直接用 (长+宽)×2 算的结果！'
  },
  {
    id: '3A-u6',
    order: 6,
    title: '多位数乘法站',
    subtitle: '乘法（两三位数乘一位数笔算）',
    emoji: '🚄',
    color: 'coral',
    lessons: ['蚂蚁做操（竖式算理）', '去游乐园（一次进位）', '乘火车（连续进位）', '0×5=?（因数中间或末尾有0）', '买矿泉水（连乘应用）'],
    skills: ['多位数乘一位数笔算', '0乘任何数都得0', '因数中间有0不忘加进位', '连乘两步应用'],
    labType: 'concept-lab',
    labTitle: '多位数笔算乘法与 0 的奥秘',
    labDesc: '重点练熟 205 × 4、340 × 5 这类带 0 乘法和连续进位，绝不漏加进位数字！',
    keyConcept: '掌握两、三位数乘一位数的竖式笔算规则，明确“0 和任何数相乘都得 0”，解决连乘问题。',
    commonPitfall: '算 204 × 3 时漏算十位上的 0 导致变成 612 错写成 72；误以为 0×5 > 0+5。',
    guidingQuestions: ['“0 乘 99 等于几？0 加 99 呢？所以哪个更大？”', '“206 × 4，个位四六二十四进 2，十位 0×4=0 再加上进位的 2 等于几？”'],
    realLifeGame: '算书架总书数：每层放 36 本，一个书架 4 层，2 个书架一共多少本？'
  },
  {
    id: '3A-u7',
    order: 7,
    title: '日历时间城',
    subtitle: '年、月、日与24时计时法',
    emoji: '📅',
    color: 'sky',
    lessons: ['看日历（大月小月平年闰年）', '一天的时间（24时计时法）', '时间表与跨日时间计算', '数学好玩：搭配中的学问'],
    skills: ['一三五七八十腊31天', '四年一闰百年不闰', '12时与24时互化', '乘法原理解衣服/路线搭配'],
    labType: 'clock-time',
    labTitle: '24时计时法与日历规律实验',
    labDesc: '一键切换 12 时与 24 时制，牢记大小月拳头口诀与闰年判断法！',
    keyConcept: '熟记大小月天数与平年（365天/2月28天）、闰年（366天/2月29天）判断法；熟练互化 12 时与 24 时计时法。',
    commonPitfall: '误以为 1900 年是闰年（整百年必须除以 400）；把下午 3:20 写成 13:20（忘了加 12 应为 15:20）。',
    guidingQuestions: ['“下午和晚上的时刻变成 24 时计时法，只要给小时数加上几？”', '“2024 年和 2100 年，哪个是闰年？整百年要除以几？”'],
    realLifeGame: '看火车票或航班时刻表，让孩子把 18:45 转成普通计时法，并算出行车总时长。'
  },
  {
    id: '3A-u8',
    order: 8,
    title: '小数便利店',
    subtitle: '认识小数',
    emoji: '🏪',
    color: 'mint',
    lessons: ['文具店（元角分与小数读写）', '货比三家（小数大小比较）', '存零用钱（不进退位小数加减）', '寄书（进退位小数加减）', '能通过吗（米分米与小数）'],
    skills: ['小数点对齐即相同数位对齐', '小数读写规则', '小数大小比较', '简单小数进退位加减'],
    labType: 'cash-register',
    labTitle: '小数价格与元角分对照台',
    labDesc: '把 3.15 元拆成 3元1角5分，秒懂小数点对齐和小数加减法！',
    keyConcept: '结合元角分、米分米理解一位/两位小数的意义，掌握“小数点对齐”计算小数加减法。',
    commonPitfall: '把 3.15 读成“三点十五”（正确读“三点一五”）；算 10 − 3.6 时把 10 和 6 对齐了。',
    guidingQuestions: ['“整数 10 的小数点藏在哪里？写成 10.0 再和 3.6 对齐是不是一下就清楚了？”'],
    realLifeGame: '拿超市购物小票，遮住合计数，让孩子挑选两件商品自己把小数金额加起来核对！'
  }
]);

const G3A_OLYMPIAD = makeOly('3A', '三年级上册', [
  {
    id: '3A-oly-perimeter',
    title: '凹凸周长馆',
    subtitle: '平移法巧求不规则周长',
    emoji: '🧩',
    color: 'mint',
    linkedUnit: '衔接：三上第五单元周长',
    labType: 'perimeter-area',
    coreIdea: '楼梯形、L形把凹进去的线段向外平移，刚好变成大长方形！“凹”字形还要多加两条竖边！',
    keyConcept: '学会“平移转化法”求阶梯形、L形、凸字形、凹字形周长，以及拼/剪图形后周长增减变化。',
    commonPitfall: '把两个正方形拼成一个长方形时，误以为周长等于原来两个周长直接相加（少了重合的 2 条边）。',
    guidingQuestions: ['“把两个边长 5cm 的正方形靠在一起，中间藏起来了几条边摸不到了？”'],
    realLifeGame: '拿两张正方形便利贴拼一拼、移一移，摸着外圈数有几条边长露在外面。'
  },
  {
    id: '3A-oly-calendar',
    title: '星期推算馆',
    subtitle: '日历星期周期与跨月天数',
    emoji: '🗓️',
    color: 'sky',
    linkedUnit: '衔接：三上第七单元年月日',
    labType: 'clock-time',
    coreIdea: '算清经过的总天数 ÷ 7，看余数往后数几天就是星期几！',
    keyConcept: '结合大小月天数与周期余数，解决“已知某月某日星期几，推算另一天星期几”和月历方块规律。',
    commonPitfall: '计算“从 3 号到 15 号经过几天”时多加了 1 天（经过天数 = 15 − 3 = 12 天；共几天才 +1）。',
    guidingQuestions: ['“星期一过 7 天还是星期一，过 14 天呢？那过 16 天只要往后数几天？”'],
    realLifeGame: '翻开家里的台历，问孩子“如果今天是星期三，30 天后是星期几？”然后翻到下个月验证！'
  },
  {
    id: '3A-oly-sumdiff',
    title: '和差倍启蒙馆',
    subtitle: '画线段图解和差与和倍问题',
    emoji: '📊',
    color: 'coral',
    linkedUnit: '衔接：三上加减与乘除综合',
    labType: 'equalize-blocks',
    coreIdea: '画两条线段比长短！和差问题：(和+差)÷2=大数；和倍问题：把 1 份标出来，和 ÷ (倍数+1) = 1 份数！',
    keyConcept: '用画线段图把抽象文字变成可视化份数，掌握基础和差、和倍、差倍问题。',
    commonPitfall: '和倍问题忘记把“1 倍本身”也算进总份数（例如 3 倍其实是 3+1=4 份）。',
    guidingQuestions: ['“哥哥是弟弟的 3 倍，弟弟是 1 段，哥哥画几段？两人合起来一共有几段？”'],
    realLifeGame: '用两根长短不同的吸管摆出“和”与“差”，直观演示截掉多的那截再平分！'
  },
  {
    id: '3A-oly-mileage',
    title: '植树间隔馆',
    subtitle: '植树、敲钟与搭配乘法原理',
    emoji: '🌲',
    color: 'violet',
    linkedUnit: '衔接：三上数学好玩与乘除',
    labType: 'interval-saw',
    coreIdea: '两端都种：棵数=间隔+1；只种一端或环形：棵数=间隔；两端不种：棵数=间隔−1；搭配用乘法！',
    keyConcept: '系统掌握直线三类植树模型、封闭环形植树及分步乘法计数（搭配路线/穿衣）。',
    commonPitfall: '在道路“两旁”种树时忘了最后乘 2！',
    guidingQuestions: ['“题目说在马路‘两旁’种树，算完一边的棵数后还要做什么？”'],
    realLifeGame: '用乐高在桌边分别摆出“两头放、只放一头、围成一圈”三种方案数间隔。'
  }
]);

// ======================= 3B 三年级下册 =======================
const G3B_UNITS = makeUnits('3B', '三年级下册', [
  {
    id: '3B-u1',
    order: 1,
    title: '商数密码塔',
    subtitle: '除法（两三位数除以一位数）',
    emoji: '🍊',
    color: 'coral',
    lessons: ['分橘子（两位数除以一位数）', '商是几位数（判断位数）', '猴子的烦恼（商中间/末尾有0）', '节约与集邮（有余数验算）', '买新书（连除与乘除混合）'],
    skills: ['判断商是几位数', '0除以非零数得0', '不够商1用0占位', '被除数=商×除数+余数'],
    labType: 'concept-lab',
    labTitle: '商中间有0与除法验算指南',
    labDesc: '牢记“百位够除商三位，不够除商两位；哪位不够商 1 就写 0 占位”！',
    keyConcept: '掌握两、三位数除以一位数的笔算、商中/末尾补 0 占位规则，以及连除和归一问题。',
    commonPitfall: '计算 612 ÷ 3 时漏写十位占位的 0，误算成 24（正确是 204）。',
    guidingQuestions: ['“百位 6 够 3 除，所以商一定是几位数？如果算出来只有两位数说明丢了什么？”'],
    realLifeGame: '买书分书架问题：240 本绘本平均放进 2 个书架，每个书架 4 层，每层放几本？'
  },
  {
    id: '3B-u2',
    order: 2,
    title: '对称运动馆',
    subtitle: '图形的运动（轴对称、平移与旋转）',
    emoji: '🦋',
    color: 'mint',
    lessons: ['轴对称（一）', '轴对称（二）', '平移和旋转（方格纸数格平移）'],
    skills: ['找对称轴数量', '方格纸数点平移格数', '区分平移与旋转', '补全轴对称另一半'],
    labType: 'symmetry-huarong',
    labTitle: '对称折纸与平移运动工坊',
    labDesc: '画对称图形、玩滑块平移，牢记数平移格数要盯住同一个关键顶点！',
    keyConcept: '会判断常见图形的对称轴条数（长方形2条、正方形4条、圆无数条），准确在方格纸上数出图形平移的格数。',
    commonPitfall: '数图形平移格数时数成了两个图形中间的空格数，而不是同一个点移动的格数！',
    guidingQuestions: ['“盯住小旗子的旗杆顶点，看它向右走了几格，而不是看两面旗中间空了几格！”'],
    realLifeGame: '找家里汉字和英文字母里的轴对称图案（如：中、田、A、H、M），看谁找得最多。'
  },
  {
    id: '3B-u3',
    order: 3,
    title: '电影院乘法厅',
    subtitle: '乘法（两位数乘两位数）',
    emoji: '🎬',
    color: 'sun',
    lessons: ['找规律（整十数乘法）', '队列表演（点子图拆分）', '电影院（两位数乘两位数笔算与估算）'],
    skills: ['整十数相乘补零', '两位数乘两位数笔算', '第二步积末位对十位', '乘法估算够不够'],
    labType: 'array-dot',
    labTitle: '点子阵拆解两位数乘法',
    labDesc: '用横竖四块法看清两位数乘两位数的竖式每一步到底在算什么！',
    keyConcept: '掌握两位数乘两位数的笔算与估算，理解第二步用十位去乘得的是“几个十”，积的末位要和十位对齐。',
    commonPitfall: '用十位上的数乘第一个乘数后，把积的末位错对到了个位上。',
    guidingQuestions: ['“算 24 × 12 时，十位上的 1 乘 24 其实是 10 × 24 = 240，所以 4 要写在哪个位上？”'],
    realLifeGame: '看电影选座：电影院有 21 排，每排 26 个座位，500 个同学去看坐得下吗？先估算再精算！'
  },
  {
    id: '3B-u4',
    order: 4,
    title: '天平称重站',
    subtitle: '千克、克、吨',
    emoji: '⚖️',
    color: 'violet',
    lessons: ['有多重（认识千克 kg 与克 g）', '1吨有多重（认识吨 t 与千进率）'],
    skills: ['1千克=1000克', '1吨=1000千克', '选对质量单位', '质量比较与计算'],
    labType: 'balance-scale',
    labTitle: '天平质量感知与换算实验',
    labDesc: '1枚2分硬币约1克、2袋盐是1千克、一头小象约1吨，千进换算轻松记！',
    keyConcept: '建立 g、kg、t 三级质量单位感性认知，熟练掌握 1t = 1000kg = 1000000g 的进率换算。',
    commonPitfall: '问“1千克铁和1千克棉花哪个重”掉进直觉陷阱（一样重！）；混用克和千克。',
    guidingQuestions: ['“一袋食盐 500 克，几袋食盐刚好是 1 千克？如果 1 个小学生 25 千克，几个小朋友合起来约 1 吨？”'],
    realLifeGame: '逛超市找包装袋上的净含量（如 500g、1kg、250g），让孩子算买 4 袋合起来是多少千克。'
  },
  {
    id: '3B-u5',
    order: 5,
    title: '方格面积城',
    subtitle: '面积',
    emoji: '🟩',
    color: 'mint',
    lessons: ['什么是面积', '面积单位（cm²、dm²、m²）', '长方形的面积', '面积单位的换算（进率100）'],
    skills: ['长方形面积=长×宽', '正方形面积=边长×边长', '1m²=100dm²=10000cm²', '区分周长与面积'],
    labType: 'perimeter-area',
    labTitle: '网格面积与单位换算实验室',
    labDesc: '亲手铺满 1 平方厘米小方格，彻底分清周长（一圈线）和面积（铺满面）！',
    keyConcept: '掌握长/正方形面积公式与相邻面积单位 100 进率（1m²=100dm²，1dm²=100cm²），会解决铺地砖问题。',
    commonPitfall: '把相邻面积单位进率错当成 10；把周长和面积公式混用，或给面积写错长度单位。',
    guidingQuestions: ['“边长 1 分米的正方形，每行能摆 10 个 1 平方厘米小格，能摆 10 行，一共是多少平方厘米？”'],
    realLifeGame: '铺地砖挑战：量一下阳台或客厅地砖边长（如 60cm），数一数铺了多少块算出房间面积。'
  },
  {
    id: '3B-u6',
    order: 6,
    title: '披萨分数屋',
    subtitle: '认识分数',
    emoji: '🍕',
    color: 'coral',
    lessons: ['分一分（一）（平均分与几分之一）', '分一分（二）（整体多个物体的几分之几）', '比大小', '吃西瓜（同分母分数加减）'],
    skills: ['平均分是前提', '同分母比分子、同分子比分母', '同分母加减分母不变', '1减去几分之几'],
    labType: 'fraction-pie',
    labTitle: '魔法披萨分数切饼实验室',
    labDesc: '把大披萨平均切成 2~12 份，亲手点亮几分之几，一眼看懂同分母加减和比大小！',
    keyConcept: '理解分数源于“平均分”；掌握同分母（分子大则大）和分子为 1（分母大反而小）的大小比较及同分母加减。',
    commonPitfall: '算 1/5 + 2/5 时把分母也加起来错写成 3/10！误以为 1/8 比 1/4 大。',
    guidingQuestions: ['“同一个披萨，平均分给 4 个人吃的多，还是分给 8 个人吃的多？所以 1/4 和 1/8 谁大？”'],
    realLifeGame: '切苹果或吃橘子瓣：把一个橘子掰成 10 瓣，吃掉 3 瓣还剩十分之几？'
  },
  {
    id: '3B-u7',
    order: 7,
    title: '鞋店数据馆',
    subtitle: '数据的整理和表示',
    emoji: '👟',
    color: 'sky',
    lessons: ['小小鞋店（点线图整理数据）', '快乐成长（分析区间人数）'],
    skills: ['画点线图整理数据', '统计各区间频数', '读取极值与占比趋势'],
    labType: 'concept-lab',
    labTitle: '点线图整理与进货决策卡',
    labDesc: '帮小小鞋店统计全班鞋码分布，学会根据数据决定哪种尺码多进货！',
    keyConcept: '会用画“×”或圆点的方式在数轴上整理数据，能统计范围人数并做出合理判断。',
    commonPitfall: '统计“超过 140cm”时把刚好等于 140cm 的人也误算进去（看清“以上/超过/不少于”）。',
    guidingQuestions: ['“鞋店里 34 码和 35 码的小叉叉最高，如果你是店长，哪种鞋码应该多进货？”'],
    realLifeGame: '统计书架上绘本、科普书、故事书各有几本，画一张简易柱状点数图。'
  }
]);

const G3B_OLYMPIAD = makeOly('3B', '三年级下册', [
  {
    id: '3B-oly-area',
    title: '割补面积馆',
    subtitle: '割补与挖空法巧求面积',
    emoji: '✂️',
    color: 'mint',
    linkedUnit: '衔接：三下第五单元面积',
    labType: 'perimeter-area',
    coreIdea: '不规则图形“切开相加”或“补成大长方形再减去空白”，小路十字路口用平移拼成整块草坪！',
    keyConcept: '掌握分割法、添补法、平移去路法求组合图形面积，以及边长增减引起面积变化的画图分析。',
    commonPitfall: '草坪中间有横竖两条小路时，直接减两条路面积忘了加回中间重叠的小正方形。',
    guidingQuestions: ['“把草坪里的横竖小路都挤到最边上去，剩下的草坪拼成了一个怎样的新长方形？”'],
    realLifeGame: '用剪刀剪出一个 L 形卡纸，比赛有几种不同的切割方法算出它的总面积。'
  },
  {
    id: '3B-oly-logic',
    title: '福尔摩斯馆',
    subtitle: '有趣的逻辑推理（表格排除法）',
    emoji: '🕵️',
    color: 'violet',
    linkedUnit: '衔接：三下数学好玩《有趣的推理》',
    labType: 'concept-lab',
    coreIdea: '画个小表格，确定的打 ✓，同行列全打 ✗，从条件最确定的那句话切入推理！',
    keyConcept: '掌握列表排除法、假设法解决职业/兴趣/名次/真假话推理问题。',
    commonPitfall: '只靠脑子空想容易绕晕，没有找最确定的突破口。',
    guidingQuestions: ['“这三句话里，哪一句最直接告诉了我们确定的信息？先在表格里标上 ✓！”'],
    realLifeGame: '家庭猜牌推理：拿红桃/黑桃/方块三张牌给三人，轮流给否定线索让孩子推谁拿哪张！'
  },
  {
    id: '3B-oly-fraction',
    title: '分数还原馆',
    subtitle: '分数逆推与整体还原',
    emoji: '🍰',
    color: 'coral',
    linkedUnit: '衔接：三下第六单元认识分数',
    labType: 'fraction-pie',
    coreIdea: '吃掉一半又吃掉剩下的一半…画线段从最后剩下的 1 份倒着乘回去！',
    keyConcept: '借助图形份数理解单位整体与部分关系，解决连续取几分之几的倒推还原题。',
    commonPitfall: '误把“剩下的一半”当成“原来总数的一半”。',
    guidingQuestions: ['“第二次吃掉‘剩下的’一半后还剩 4 颗，说明第二次吃之前有几颗？”'],
    realLifeGame: '拿 12 颗糖演示“先拿走 1/3，再拿走剩下的 1/2”，看每次整体变了没。'
  },
  {
    id: '3B-oly-calc',
    title: '速算飞船馆',
    subtitle: '头同尾合十与乘除巧算',
    emoji: '🚀',
    color: 'sun',
    linkedUnit: '衔接：三下第三单元两位数乘法',
    labType: 'concept-lab',
    coreIdea: '25×4=100、125×8=1000 是黄金搭档；两位数乘 11 “两边一拉，中间相加”！',
    keyConcept: '掌握乘 11、首同尾合十（如 34×36）、拆数凑整百（25×16 = 25×4×4）等速算技巧。',
    commonPitfall: '两位数乘 11 中间相加满十时忘记向前一位进 1（如 48×11 = 528 不是 4128）。',
    guidingQuestions: ['“看到 25 最想找谁当好朋友？那 16 可以拆成 4 乘几？”'],
    realLifeGame: '考考爸爸妈妈：孩子用“两边一拉中间相加”秒算 35×11、62×11，赢取小星星！'
  }
]);

// ======================= 4A 四年级上册 =======================
const G4A_UNITS = makeUnits('4A', '四年级上册', [
  {
    id: '4A-u1',
    order: 1,
    title: '亿级星河站',
    subtitle: '认识更大的数',
    emoji: '🌌',
    color: 'violet',
    lessons: ['数一数（十万与百万）', '认识更大的数（亿级数位）', '人口普查（分级读写）', '国土面积（改写万/亿）', '近似数（四舍五入）'],
    skills: ['四位一级分级读写', '改写成万或亿作单位', '四舍五入求近似数', '近似数反推最大最小值'],
    labType: 'concept-lab',
    labTitle: '四位分级法与四舍五入卡',
    labDesc: '从右往左每 4 位画一条虚线，亿级、万级、个级一眼读准！',
    keyConcept: '掌握十进制数位顺序表（个级/万级/亿级）、准确改写与四舍五入求近似数。',
    commonPitfall: '把“改写（=）”和“求近似数（≈）”混淆；求“约等于 5 万的最大数”漏算 54999。',
    guidingQuestions: ['“省略万位后面的尾数看哪一位？要四舍变回原数最大，千位最大能填几？”'],
    realLifeGame: '看科普书里行星距离（如地球到太阳约 149600000 千米），让孩子分级读并改写成亿！'
  },
  {
    id: '4A-u2',
    order: 2,
    title: '光线角度塔',
    subtitle: '线与角',
    emoji: '📐',
    color: 'sky',
    lessons: ['线的认识（线段/射线/直线）', '相交与垂直', '平移与平行', '旋转与角（平角180°/周角360°）', '角的度量与画角'],
    skills: ['区分直线射线线段', '点到直线垂线段最短', '平角180°周角360°', '三角尺拼角与叠角计算'],
    labType: 'concept-lab',
    labTitle: '三线区分与特殊角度速算台',
    labDesc: '看清一副三角尺（30°/45°/60°/90°）能拼出 75°、105°、120°、135°、150°！',
    keyConcept: '区分线段、射线、直线；理解平行与垂直及垂线段最短；掌握平角 180°、周角 360° 及角度加减推理。',
    commonPitfall: '误以为平角就是一条直线、周角就是一条射线（角必须有顶点和两条边）。',
    guidingQuestions: ['“钟面上 3 点整和 4 点整，时针分针夹角分别是多少度？（1大格=30°）”'],
    realLifeGame: '拿家里两把三角尺拼一拼，看能不能拼出 75°、105° 和 15° 的角！'
  },
  {
    id: '4A-u3',
    order: 3,
    title: '三乘二引擎',
    subtitle: '乘法（三位数乘两位数）',
    emoji: '🛰️',
    color: 'coral',
    lessons: ['卫星运行时间（三位数乘两位数）', '有多少名观众（大数估算）', '神奇的计算工具', '有趣的算式（回文数规律）'],
    skills: ['三位数乘两位数笔算', '因数末尾有0简便竖式', '积的变化规律', '探索算式数字规律'],
    labType: 'concept-lab',
    labTitle: '三位数乘两位数与积的变化规律',
    labDesc: '一个乘数不变，另一个乘数乘几，积也跟着乘几；探索 111×111=12321 的神奇回文数！',
    keyConcept: '熟练计算三位数乘两位数，理解积的变化规律及末尾有 0 的简便竖式。',
    commonPitfall: '计算 205 × 34 时十位 0 漏乘或末尾 0 漏补。',
    guidingQuestions: ['“已知 18 × 25 = 450，那 18 × 50 和 36 × 25 不用竖式能直接看出来吗？”'],
    realLifeGame: '算一年读书字数：如果每天读 450 字，1 年 365 天大约能读多少万字？'
  },
  {
    id: '4A-u4',
    order: 4,
    title: '巧算定律殿',
    subtitle: '运算律',
    emoji: '✨',
    color: 'sun',
    lessons: ['买文具（中括号四则混合）', '加法交换律与结合律', '乘法交换律与结合律', '乘法分配律 (a+b)×c = a×c+b×c'],
    skills: ['加法凑整结合', '25×4与125×8结合', '乘法分配律正向展开', '乘法分配律逆向提取公因数'],
    labType: 'concept-lab',
    labTitle: '五大运算律与分配律巧算台',
    labDesc: '攻克小学计算王牌“乘法分配律”：拆 101=100+1、99=100−1，还有提取公因数！',
    keyConcept: '熟练掌握加法与乘法交换律、结合律及乘法分配律正逆运用，以及带中括号 [ ] 的四则混合顺序。',
    commonPitfall: '把 25 × (4 × 8) 误用乘法分配律写成 25×4 + 25×8（括号里是乘号用结合律，是加减才用分配律！）。',
    guidingQuestions: ['“37 × 99 + 37 里，单独的 37 可以看成 37 乘几？提取公因数 37 后括号里剩什么？”'],
    realLifeGame: '速算擂台：家长和孩子比赛算 125×32、64×99+64，讲出巧算思路得 2 颗星！'
  },
  {
    id: '4A-u5',
    order: 5,
    title: '数对棋盘城',
    subtitle: '方向与位置（数对）',
    emoji: '♟️',
    color: 'mint',
    lessons: ['去图书馆（描述多段往返路线）', '确定位置（用数对 (列,行) 表示位置）'],
    skills: ['先列后行 (列,行)', '同行数对第二个数相同', '同列数对第一个数相同', '平移后数对加减变化'],
    labType: 'campus-map',
    labTitle: '网格坐标与数对定位图',
    labDesc: '牢记口诀“先竖列、后横行”，向右平移列增加，向上平移行增加！',
    keyConcept: '掌握用数对 (列, 行) 精准确定平面位置，理解同列/同行规律及平移对数对的影响。',
    commonPitfall: '把数对 (3, 5) 误看成第 3 行第 5 列（必须是第 3 列第 5 行！）。',
    guidingQuestions: ['“数对 (4, 2) 向右平移 3 格后，列变还是行变？变成多少？”'],
    realLifeGame: '象棋或五子棋棋盘报坐标下棋，用 (列,行) 报出每一步落子位置！'
  },
  {
    id: '4A-u6',
    order: 6,
    title: '商不变飞站',
    subtitle: '除法（三位数除以两位数）',
    emoji: '🚀',
    color: 'coral',
    lessons: ['买文具（整十数除法）', '参观花圃（四舍五入试商）', '秋游（调商）', '商不变的规律', '路程、时间与速度'],
    skills: ['除数两位数试商调商', '商不变规律与余数变化', '路程=速度×时间', '总价=单价×数量'],
    labType: 'concept-lab',
    labTitle: '商不变规律与行程公式卡',
    labDesc: '被除数和除数同时乘或除以相同非零数，商不变——但余数会跟着变哦！',
    keyConcept: '掌握除数是两位数的除法试商调商、商不变规律（含简算有余数时余数补零还原），以及速度/时间/路程数量关系。',
    commonPitfall: '算 350 ÷ 40 简算成 35 ÷ 4 = 8……3 时，误把余数写成 3（实际余数是 30！）。',
    guidingQuestions: ['“350 ÷ 40 同时划掉一个 0 算出商 8 余 3，检验一下 8×40 + 3 是 323 还是 350？”'],
    realLifeGame: '出门看高铁时速 300 千米/时，算 2 小时半能跑多远、跑 900 千米要多久。'
  },
  {
    id: '4A-u7',
    order: 7,
    title: '极地温度站',
    subtitle: '生活中的负数',
    emoji: '🌡️',
    color: 'sky',
    lessons: ['温度（零上与零下温差）', '正负数（0既不是正数也不是负数）'],
    skills: ['0是正负数分界点', '正负数表示相反意义的量', '负数大小比较(-2 > -8)', '计算跨零温差'],
    labType: 'concept-lab',
    labTitle: '温度计与跨零温差探索台',
    labDesc: '从 −5℃ 升到 +8℃，先爬 5 格到 0℃，再爬 8 格到 8℃，温差一共 13℃！',
    keyConcept: '理解正负数表示相反意义的量，知道 0 既不是正数也不是负数，会比较负数大小及计算跨 0 温差。',
    commonPitfall: '误以为 −8℃ 比 −2℃ 高；算 −3℃ 到 5℃ 温差误答 2℃（应为 8℃）。',
    guidingQuestions: ['“哈尔滨 −12℃ 和北京 −3℃，哪个城市更冷？说明哪个温度更低？”'],
    realLifeGame: '每天看天气预报比较全国最冷和最暖两个城市，算一算两地相差多少摄氏度！'
  },
  {
    id: '4A-u8',
    order: 8,
    title: '摸球概率屋',
    subtitle: '可能性',
    emoji: '🎲',
    color: 'violet',
    lessons: ['不确定性（一定/可能/不可能）', '摸球游戏（数量多可能性大）'],
    skills: ['区分一定/可能/不可能', '数量越多摸到可能性越大', '设计公平或指定概率摸球盒'],
    labType: 'concept-lab',
    labTitle: '摸球概率与可能性分析卡',
    labDesc: '袋里 7 红 2 白，摸到红球可能性大，但不能说“一定”摸到红球哦！',
    keyConcept: '区分必然事件、不可能事件与随机事件，理解数量多少决定随机事件发生的可能性大小。',
    commonPitfall: '袋里 99 个红球和 1 个白球，孩子误说“一定摸出红球”（应该是可能性很大，不是一定）。',
    guidingQuestions: ['“只要盒子里还有哪怕 1 个白球，我们能说‘一定’摸到红球吗？”'],
    realLifeGame: '拿不透明袋子装不同数量彩笔，轮流抽 10 次放回统计，验证数量多的是不是被抽到更多。'
  }
]);

const G4A_OLYMPIAD = makeOly('4A', '四年级上册', [
  {
    id: '4A-oly-distributive',
    title: '分配律神算馆',
    subtitle: '拆数构造公因数高阶巧算',
    emoji: '⚡',
    color: 'sun',
    linkedUnit: '衔接：四上第四单元运算律',
    labType: 'concept-lab',
    coreIdea: '表面没有公因数？把倍数拆开或移动小数点/零（如 36×28 + 72×36 变成 36×(28+72)）！',
    keyConcept: '熟练运用变倍构造公因数、拆分接近整百数（998、102）和连除性质巧算。',
    commonPitfall: '提取公因数时搞错加减符号，或漏掉隐藏的“×1”。',
    guidingQuestions: ['“45×68 + 90×16 里，90 和 45 是几倍关系？能把 90×16 变成 45 乘几吗？”'],
    realLifeGame: '自创巧算题互考：让孩子设计一道能用“乘法分配律”秒算的题来考家长！'
  },
  {
    id: '4A-oly-speed',
    title: '高铁行程馆',
    subtitle: '路程、速度、时间与往返平均速度',
    emoji: '🚄',
    color: 'coral',
    linkedUnit: '衔接：四上第六单元路程时间速度',
    labType: 'concept-lab',
    coreIdea: '三量互求记三角：路=速×时；往返平均速度 = 总路程 ÷ 总时间（绝不是两个速度简单相加除2）！',
    keyConcept: '掌握基本行程公式、火车过桥（路程=桥长+车长）与平均速度核心思想。',
    commonPitfall: '上山速度 3 千米/时、下山 6 千米/时，误把平均速度算成 (3+6)÷2 = 4.5（实际是 4！）。',
    guidingQuestions: ['“火车完全通过一座大桥，从车头上桥到车尾离开桥，车头一共往前跑了哪两段长度？”'],
    realLifeGame: '拿一支铅笔当火车、一本书当大桥，亲手推一遍感受“车长+桥长”。'
  },
  {
    id: '4A-oly-mistake',
    title: '错中求解馆',
    subtitle: '看错数字/漏写括号逆推正解',
    emoji: '🔍',
    color: 'violet',
    linkedUnit: '衔接：四上乘除与混合运算',
    labType: 'concept-lab',
    coreIdea: '将错就错先求出没看错的那个数（或未知数），再代入正确算式算出真答案！',
    keyConcept: '利用加减乘除互逆关系，从错误结果倒推原数，培养严谨逆向思维。',
    commonPitfall: '直接用错误答案去加减差值时搞错方向，不如“将错就错先还原原数”稳妥。',
    guidingQuestions: ['“把除数 24 看成 42 算出商 12，说明被除数是 42 × 12 还是 24 × 12？”'],
    realLifeGame: '玩“糊涂小马虎”角色扮演：家长假装把题目抄错算出结果，孩子当裁判反推正确答案。'
  },
  {
    id: '4A-oly-coords',
    title: '数对几何馆',
    subtitle: '数对与图形对称平移顶点推理',
    emoji: '🗺️',
    color: 'mint',
    linkedUnit: '衔接：四上第五单元方向与位置',
    labType: 'campus-map',
    coreIdea: '长方形对边平行且等长：已知三个顶点坐标，直接对比列差与行差就能秒出第四个顶点！',
    keyConcept: '将平面数对与长方形/正方形/轴对称结合，提升坐标系空间直觉。',
    commonPitfall: '混淆列（左右）和行（上下）的增减方向。',
    guidingQuestions: ['“长方形底边两个顶点在同一行，那顶边两个顶点的行号一定怎么样？”'],
    realLifeGame: '在方格本上定出三个点，让孩子不用尺子直接报出能拼成平行四边形的第四个点数对。'
  }
]);

// ======================= 4B 四年级下册 =======================
const G4B_UNITS = makeUnits('4B', '四年级下册', [
  {
    id: '4B-u1',
    order: 1,
    title: '小数精算谷',
    subtitle: '小数的意义和加减法',
    emoji: '🔬',
    color: 'mint',
    lessons: ['小数的意义（一位/两位/三位小数）', '比大小与小数性质', '买菜与比身高（小数加减）', '歌手大赛（小数加减混合巧算）'],
    skills: ['十分位/百分位/千分位计数单位', '小数末尾添去0大小不变', '小数位数不同补0再减', '小数凑整巧算'],
    labType: 'concept-lab',
    labTitle: '小数数位与末尾补零减法卡',
    labDesc: '看懂 0.1 = 0.10 大小相同但计数单位不同；算 8.2 − 3.45 先把 8.2 补成 8.20！',
    keyConcept: '深入理解小数计数单位（0.1、0.01、0.001）与小数的性质，熟练计算小数加减混合及凑整巧算。',
    commonPitfall: '把 12 − 4.78 误算成 8.78 或 7.32（忘了给整数 12 补成 12.00 再连续退位）。',
    guidingQuestions: ['“0.5 和 0.50 大小一样吗？它们的计数单位一样吗？”', '“算 10 − 2.35，先把 10 写成 10.00 再列竖式！”'],
    realLifeGame: '看跳远或短跑成绩单（如 9.85 秒 vs 10.12 秒），让孩子比快慢并算相差几秒。'
  },
  {
    id: '4B-u2',
    order: 2,
    title: '三角稳固城',
    subtitle: '认识三角形和四边形',
    emoji: '🔺',
    color: 'coral',
    lessons: ['图形分类（三角形稳定性）', '三角形分类（按角/按边）', '探索与发现：三角形内角和180°', '三角形边的关系（两边之和大于第三边）', '四边形分类（平行四边形与梯形）'],
    skills: ['内角和恒等于180°', '任意两边之和大于第三边', '等腰/等边三角形角度', '梯形只有一组对边平行'],
    labType: 'concept-lab',
    labTitle: '三角形内角和与三边关系实验',
    labDesc: '记住两条黄金法则：内角和永远 180°；较短两边相加必须大于最长边才能围成三角形！',
    keyConcept: '掌握三角形按角/按边分类、内角和 180°、三边关系及平行四边形与梯形的包含关系。',
    commonPitfall: '判断 3cm、4cm、7cm 能否围成三角形时误选“能”（3+4=7 只能压成一条直线，必须严格大于！）。',
    guidingQuestions: ['“等腰三角形一个底角是 50°，那另一个底角和顶角分别是多少度？”', '“3、4、7 这三根小棒，把短的两根接起来和最长的比，够不够拱起一个尖角？”'],
    realLifeGame: '拿不同长度的吸管段（如 3cm、4cm、5cm、8cm）亲手拼三角形，验证哪些能围成、哪些不行！'
  },
  {
    id: '4B-u3',
    order: 3,
    title: '小数点搬家站',
    subtitle: '小数乘法',
    emoji: '🚚',
    color: 'sun',
    lessons: ['买文具（小数乘整数）', '小数点搬家（乘除10/100/1000）', '街心广场（积的小数位数）', '包装与蚕丝（小数乘小数）', '手拉手（小数乘法分配律）'],
    skills: ['小数点左移缩小右移扩大', '积的小数位数=两因数位数和', '乘小于1的数积变小', '小数乘法简便运算'],
    labType: 'concept-lab',
    labTitle: '小数点搬家与位值缩放台',
    labDesc: '小数点向右跳 1 位 ×10，向左跳 1 位 ÷10；计算小数乘法先按整数算，再从右数齐小数位！',
    keyConcept: '掌握小数点移动规律、小数乘法竖式（先算整数再点小数点再化简末尾 0）及小数简便运算。',
    commonPitfall: '给 0.25 × 0.4 = 0.100 点小数点前就先划掉了末尾的 0，导致少点小数位！',
    guidingQuestions: ['“先算整数 25 × 4 = 100，两个乘数一共有几位小数？先从右数 3 位点小数点，最后才去掉末尾 0！”'],
    realLifeGame: '去水果店称 1.8 千克苹果、每千克 6.5 元，让孩子在纸上算出应付多少钱。'
  },
  {
    id: '4B-u4',
    order: 4,
    title: '积木三视图塔',
    subtitle: '观察物体（三视图还原积木）',
    emoji: '🧊',
    color: 'violet',
    lessons: ['看一看（画正/上/左视图）', '我说你搭', '搭一搭（由三视图还原正方体个数）'],
    skills: ['画正面/上面/左面平面图', '由三视图推算正方体个数', '判断最多与最少需要几块'],
    labType: 'concept-lab',
    labTitle: '三视图空间还原推理卡',
    labDesc: '上面视图定“地基占位”，正面和左面视图定“最高楼层”，标数字法秒解积木题！',
    keyConcept: '能画出 4 个小正方体组合的三视图，并能根据三视图反推出立体图形形状与小正方体个数范围。',
    commonPitfall: '画左视图时左右颠倒，或漏看被前排遮挡的后排正方体。',
    guidingQuestions: ['“先看上面图知道底层铺了几块地基，再看正面图把每一列最高层数标在地基格子上！”'],
    realLifeGame: '用 4~5 块魔方/乐高方块搭造型，家长口述三视图指令让孩子盲搭，再比对结果！'
  },
  {
    id: '4B-u5',
    order: 5,
    title: '方程天平殿',
    subtitle: '认识方程',
    emoji: '⚖️',
    color: 'sky',
    lessons: ['字母表示数', '等量关系', '方程（含未知数的等式）', '解方程（等式性质一与二）', '猜数游戏（解 ax±b=c）'],
    skills: ['用字母表示数与公式', '找准等量关系列方程', '等式两边同加减/同乘除', '代入检验方程解'],
    labType: 'equation-balance',
    labTitle: '交互式代数方程天平实验室',
    labDesc: '亲手点击「两边同时减去」「两边同时除以」，看着天平始终保持平衡，把未知数 x 解出来！',
    keyConcept: '理解方程是“含有未知数的等式”，运用等式两条性质解简易方程并能用方程解决逆向应用题。',
    commonPitfall: '把 2a 和 a² 混淆（a=3 时 2a=6 而 a²=9）；解方程忘写“解：”或等号没对齐。',
    guidingQuestions: ['“天平左边是 3x + 5，右边是 20，我们先从两边同时拿走几，才能让左边只剩 3x？”'],
    realLifeGame: '猜数魔术：让孩子心里想一个数，乘 3 再加 7 报出结果，你秒猜出来再教孩子怎么列方程反推！'
  },
  {
    id: '4B-u6',
    order: 6,
    title: '平均数气象台',
    subtitle: '数据的表示和分析',
    emoji: '📈',
    color: 'mint',
    lessons: ['生日（条形统计图）', '栽蒜苗（一格多单位与折线统计图）', '平均数（移多补少与总和÷份数）'],
    skills: ['区分条形图与折线图特点', '平均数=总数量÷总份数', '平均数介于最大最小之间', '由平均数反推总和'],
    labType: 'equalize-blocks',
    labTitle: '移多补少与平均数实验台',
    labDesc: '把高的柱子切下来补给矮的柱子，一眼看清平均数的本质是“拉平后的水平线”！',
    keyConcept: '认识条形图（比多少）与折线图（看增减趋势）；深刻理解平均数的代表性及“总和 = 平均数 × 份数”。',
    commonPitfall: '以为平均水深 1.2 米的池塘，身高 1.4 米的孩子一定没危险（平均数掩盖了局部极值！）。',
    guidingQuestions: ['“小明前 3 次测验平均 90 分，第 4 次考了 98 分，现在 4 次平均分是多少？多出来的 8 分平摊给 4 次每人涨几分？”'],
    realLifeGame: '记录一周每天最高气温画折线图，算出本周平均最高温。'
  }
]);

const G4B_OLYMPIAD = makeOly('4B', '四年级下册', [
  {
    id: '4B-oly-average',
    title: '平均数巧推馆',
    subtitle: '移多补少与平均数增减问题',
    emoji: '⚖️',
    color: 'mint',
    linkedUnit: '衔接：四下第六单元平均数',
    labType: 'equalize-blocks',
    coreIdea: '总和 = 平均数 × 个数！新加一个数让平均分涨了 k 分，说明新数比原平均分多出“人数×k”！',
    keyConcept: '灵活运用总数法与移多补少法解决“最后一次要考多少分”“去掉最高最低分”等经典平均数题。',
    commonPitfall: '求“第 5 次要考几分才能让平均分提高 2 分”时，忘了第 5 次自己也要多出 2 分（要乘 5 不是乘 4）。',
    guidingQuestions: ['“要把 5 次考试全部拉高 2 分，第 5 次除了考到原来的平均分，还要多带多少分来分给大家？”'],
    realLifeGame: '模拟跳水比赛打分：5 个评委打分，去掉一个最高分和最低分算最终平均分。'
  },
  {
    id: '4B-oly-triangle',
    title: '角度推理馆',
    subtitle: '等腰/外角与多边形内角和',
    emoji: '📐',
    color: 'coral',
    linkedUnit: '衔接：四下第二单元三角形',
    labType: 'concept-lab',
    coreIdea: '任意 n 边形可切成 (n−2) 个三角形，内角和 = (n−2)×180°；三角形外角 = 不相邻两内角之和！',
    keyConcept: '结合三角形内角和 180°、平角 180° 和等腰三角形两底角相等进行多步角度推理。',
    commonPitfall: '等腰三角形已知一个角是 70° 时，漏考虑它可能是顶角也可能是底角两种情况！',
    guidingQuestions: ['“把一个五边形从一个顶点连对角线，可以分成几个三角形？内角和就是几个 180°？”'],
    realLifeGame: '把四边形、五边形卡纸撕下各个角拼在一点，验证四边形刚好拼成 360° 周角！'
  },
  {
    id: '4B-oly-equation',
    title: '方程应用馆',
    subtitle: '列方程巧解和差倍与年龄问题',
    emoji: '🧮',
    color: 'sky',
    linkedUnit: '衔接：四下第五单元认识方程',
    labType: 'equation-balance',
    coreIdea: '设 1 倍数（或较小数）为 x，年龄问题牢记“两人年龄差永远不变”！',
    keyConcept: '体验方程“顺向翻译题意”的威力，轻松拿下年龄、盈亏与和差倍难题。',
    commonPitfall: '过 5 年后，只给爸爸加了 5 岁忘了给孩子也加 5 岁。',
    guidingQuestions: ['“今年爸爸比小明大 28 岁，10 年后爸爸比小明大几岁？”'],
    realLifeGame: '算算自己和爸爸妈妈的年龄差，推算“几年后爸爸年龄刚好是我的 2 倍”。'
  },
  {
    id: '4B-oly-patterns',
    title: '图形规律馆',
    subtitle: '火柴棒摆图形与数图形规律',
    emoji: '🔺',
    color: 'sun',
    linkedUnit: '衔接：四下数学好玩《图形中的规律》',
    labType: 'concept-lab',
    coreIdea: '第 1 个三角形 3 根小棒，以后每多拼 1 个只多 2 根！摆 n 个需要 2n + 1 根！',
    keyConcept: '学会列表找相邻两项的公差，用含字母 n 的式子表达等差图形规律。',
    commonPitfall: '误把连着拼的 n 个三角形算成 3n 根（忘了公用边）。',
    guidingQuestions: ['“第 1 个三角形用 3 根，往后每接 1 个共用 1 条边，所以每次只多加几根？”'],
    realLifeGame: '用棉签或牙签在桌上连着摆三角形和正方形，数 1 个、2 个、3 个、4 个分别要几根，归纳公式！'
  }
]);

// ======================= 5A 五年级上册 =======================
const G5A_UNITS = makeUnits('5A', '五年级上册', [
  {
    id: '5A-u1',
    order: 1,
    title: '小数除法港',
    subtitle: '小数除法',
    emoji: '➗',
    color: 'coral',
    lessons: ['精打细算（除数是整数）', '打扫卫生（添0继续除）', '谁打电话的时间长（除数是小数）', '人民币兑换（求商近似值）', '除得尽吗（认识循环小数）'],
    skills: ['除数变整数同步移小数点', '商的小数点对齐被除数', '认识循环小数', '商近似值与进一去尾'],
    labType: 'concept-lab',
    labTitle: '小数除法转整数与循环小数卡',
    labDesc: '一看除数有几位小数，二把被除数和除数小数点同时向右搬家，转化成整数除法！',
    keyConcept: '掌握小数除法竖式算理（商不变转化为除数是整数），认识循环小数，会根据情境用四舍五入/进一/去尾取商近似值。',
    commonPitfall: '除数和被除数小数点移动位数不一致；被除数小数位数不够时忘记补 0。',
    guidingQuestions: ['“算 7.2 ÷ 0.08，要把 0.08 变成整数 8，小数点向右移 2 位，7.2 移 2 位变成多少？”'],
    realLifeGame: '超市比单价：大瓶洗衣液 2.5 千克 32.5 元，小瓶 1.2 千克 16.8 元，算一算哪瓶更划算！'
  },
  {
    id: '5A-u2',
    order: 2,
    title: '镜像平移殿',
    subtitle: '轴对称和平移',
    emoji: '🪞',
    color: 'mint',
    lessons: ['轴对称再认识（一）（二）', '平移（画平移后图形）', '欣赏与设计'],
    skills: ['找对称点连线垂直对称轴', '判断常见图形对称轴条数', '按点平移画完整图形'],
    labType: 'symmetry-huarong',
    labTitle: '对称点作图与平移工坊',
    labDesc: '对称点到对称轴距离相等！先找关键顶点，再连线，图形对称平移绝不画歪！',
    keyConcept: '理解轴对称图形对应点到对称轴距离相等的性质，能准确在方格纸上补画对称图形与平移图形。',
    commonPitfall: '误以为平行四边形是轴对称图形（一般平行四边形对折不重合，0 条对称轴！）。',
    guidingQuestions: ['“一般平行四边形有几条对称轴？等腰梯形呢？等边三角形呢？”'],
    realLifeGame: '在方格纸上玩“镜像画图”：家长在左半边画折线图案，孩子在右半边画出精准对称图。'
  },
  {
    id: '5A-u3',
    order: 3,
    title: '质数筛探秘',
    subtitle: '倍数与因数',
    emoji: '🔢',
    color: 'violet',
    lessons: ['倍数与因数', '探索活动：2、5、3的倍数特征', '找因数', '找质数（100以内质数表）'],
    skills: ['2/3/5倍数特征', '找齐成对因数', '区分质数与合数', '1既非质数也非合数，2是唯一偶质数'],
    labType: 'concept-lab',
    labTitle: '2/3/5倍数特征与质合数筛查',
    labDesc: '看个位辨 2 和 5，看各位数字之和辨 3；牢记 2 是最小也是唯一的偶质数！',
    keyConcept: '掌握 2、3、5 的倍数特征，会成对找一个数的所有因数，准确区分质数、合数及特殊数 1 与 2。',
    commonPitfall: '误把 1 当成质数、把 2 当成合数，或者误把 51、57、91 当成质数（51=3×17, 57=3×19, 91=7×13！）。',
    guidingQuestions: ['“51 是质数吗？把 5+1=6 加起来看看能不能被 3 整除？”', '“既是 2 的倍数又是 5 的倍数，个位只能是几？”'],
    realLifeGame: '车牌号快问快答：看路上车牌后 3 位数，抢答它是不是 2、3、5 的倍数！'
  },
  {
    id: '5A-u4',
    order: 4,
    title: '多边形面积岛',
    subtitle: '多边形的面积',
    emoji: '📐',
    color: 'sun',
    lessons: ['比较图形的面积', '认识底和高', '平行四边形的面积 (ah)', '三角形的面积 (ah÷2)', '梯形的面积 ((a+b)h÷2)'],
    skills: ['底与高必须互相垂直', '平行四边形=底×高', '三角形=底×高÷2', '梯形=(上底+下底)×高÷2', '等底等高面积相等'],
    labType: 'perimeter-area',
    labTitle: '多边形面积转化与高底实验台',
    labDesc: '平行四边形剪拼变长方形，两个相同三角形/梯形拼成平行四边形——彻底懂公式来源！',
    keyConcept: '通过割补与倍拼转化推导平行四边形、三角形、梯形面积公式，掌握逆向求底或高（先 ×2 再除以已知边）。',
    commonPitfall: '求三角形和梯形面积忘记 ÷2；已知三角形面积和底求高时忘记先 ×2！',
    guidingQuestions: ['“为什么三角形面积要除以 2？那已知面积 24 和底 6 求高时，为什么第一步要先 24 × 2？”'],
    realLifeGame: '用两张完全一样的梯形便利贴倒扣拼在一起，亲眼看看拼成了什么图形、底变成了什么！'
  },
  {
    id: '5A-u5',
    order: 5,
    title: '分数王国城',
    subtitle: '分数的意义',
    emoji: '🍕',
    color: 'sky',
    lessons: ['分数的再认识（整体与部分）', '分饼（真分数/假分数/带分数）', '分数与除法 (a÷b=a/b)', '分数基本性质', '最大公因数与约分', '最小公倍数与通分'],
    skills: ['真假带分数互化', '分数基本性质', '短除法求最大公因数与最小公倍数', '约分至最简分数与通分比大小'],
    labType: 'fraction-pie',
    labTitle: '分数基本性质与约分通分实验',
    labDesc: '拖动滑块看 1/2 = 2/4 = 3/6 = 4/8，明白分子分母同乘除相同非零数大小不变！',
    keyConcept: '理解分数意义、分数与除法关系、分数基本性质，熟练进行约分、通分和求公因数/公倍数。',
    commonPitfall: '约分不彻底（如 6/12 只约成 3/6 未约成 1/2）；把“把 3 米长绳子平均分 5 段，每段长几米 vs 占全长几分之几”搞混！',
    guidingQuestions: ['“每段占全长的几分之几看单位‘1’（1÷5）；每段长多少米看具体总长（3÷5）！”'],
    realLifeGame: '分披萨大比拼：问孩子“吃掉 2/3 和 5/8 哪个吃得多？怎么通分一眼分胜负？”'
  },
  {
    id: '5A-u6',
    order: 6,
    title: '公顷丈量原',
    subtitle: '组合图形的面积',
    emoji: '🏞️',
    color: 'mint',
    lessons: ['组合图形的面积（分割与添补）', '探索活动：成长的脚印（不规则估测）', '公顷、平方千米（土地面积大单位）'],
    skills: ['分割法与添补法算组合面积', '1公顷=10000平方米', '1平方千米=100公顷', '1平方千米=1000000平方米'],
    labType: 'perimeter-area',
    labTitle: '组合面积与公顷换算实验台',
    labDesc: '边长 100 米的正方形是 1 公顷（10000 m²），边长 1000 米是 1 平方千米（100 公顷）！',
    keyConcept: '会用分割法、添补法求复杂组合图形面积，牢记公顷与平方千米进率（1 km² = 100 公顷 = 1000000 m²）。',
    commonPitfall: '误把 1 公顷 = 10000 m² 错记成 1000 m² 或 100 m²。',
    guidingQuestions: ['“1 公顷是边长多少米的正方形？100 × 100 等于多少平方米？”'],
    realLifeGame: '查一查自己学校占地面积和故宫面积（72 公顷），换算成平方米感受有多大！'
  },
  {
    id: '5A-u7',
    order: 7,
    title: '公平游戏馆',
    subtitle: '可能性（游戏公平性）',
    emoji: '🎯',
    color: 'coral',
    lessons: ['谁先走（设计公平规则）', '摸球游戏（用分数表示可能性大小）'],
    skills: ['双方获胜概率相等才公平', '用分数表示可能性', '根据频数反推盒中球数多少'],
    labType: 'concept-lab',
    labTitle: '游戏规则公平性裁判台',
    labDesc: '掷骰子比大小、抽数字卡片奇偶，只有双方赢的机会完全一样才算公平！',
    keyConcept: '能用等可能性判断游戏规则是否公平，会修改规则使之公平，并能根据多次试验结果推测数量分布。',
    commonPitfall: '掷两颗骰子看点数之和，误以为“和为双数”与“和为单数”之外，“和大于 7”与“和小于 7”也相等（和等于 7 没人赢）。',
    guidingQuestions: ['“从 1~9 九张牌里抽一张，单数有几张、双数有几张？按奇偶分输赢公平吗？”'],
    realLifeGame: '设计一个绝对公平的“今晚谁洗碗”抽签或掷骰子方案，检查双方概率是否相等！'
  }
]);

const G5A_OLYMPIAD = makeOly('5A', '五年级上册', [
  {
    id: '5A-oly-chicken',
    title: '鸡兔同笼馆',
    subtitle: '尝试与猜测 · 假设法解鸡兔同笼',
    emoji: '🐔',
    color: 'coral',
    linkedUnit: '衔接：五上数学好玩《尝试与猜测》',
    labType: 'concept-lab',
    coreIdea: '假设全是鸡，算出总脚数比实际少了多少，每把 1 只鸡换成兔多 2 只脚，一除即得兔数！',
    keyConcept: '掌握列表法与“假设法”解决鸡兔同笼、租大船小船、答对加分答错扣分等变形题。',
    commonPitfall: '假设全是鸡时，算出来的商误当成鸡的数量（其实是兔的数量！）。',
    guidingQuestions: ['“假设 20 只全是鸡应该有 40 条腿，实际有 54 条腿，多出的 14 条腿是谁藏起来的？”'],
    realLifeGame: '用 1 元和 5 元硬币/纸币凑总张数和总金额，让孩子用假设法猜出各有几张！'
  },
  {
    id: '5A-oly-polyarea',
    title: '等积变形馆',
    subtitle: '拉窗帘模型与等底等高面积转化',
    emoji: '🪟',
    color: 'mint',
    linkedUnit: '衔接：五上第四单元多边形面积',
    labType: 'perimeter-area',
    coreIdea: '平行线之间，三角形底不变、顶点沿着平行线随便滑（拉窗帘），面积永远一分不变！',
    keyConcept: '掌握等底等高转化、一半模型（平行四边形内任意点连四顶点，上下三角形和=总面积一半）。',
    commonPitfall: '看到阴影三角形不在规则位置就放弃，忘了用平行线等高转化。',
    guidingQuestions: ['“梯形里的两条对角线切出左右两个‘蝴蝶翅膀’三角形，为什么它们的面积一定相等？”'],
    realLifeGame: '在平行线格本上固定底边，把顶点向右拉远画三个三角形，算完对比面积是否一模一样！'
  },
  {
    id: '5A-oly-gcdlcm',
    title: '公因公倍馆',
    subtitle: '裁正方形(最大公因数)与相遇(最小公倍数)',
    emoji: '🧩',
    color: 'violet',
    linkedUnit: '衔接：五上第五单元分数的意义',
    labType: 'concept-lab',
    coreIdea: '往里切小块无剩余求“最大公因数”；往外拼大块或同时再相遇求“最小公倍数”！',
    keyConcept: '准确区分 GCD 与 LCM 的生活场景，掌握余同加余、缺同减缺的进阶公倍数题。',
    commonPitfall: '分不清一道应用题该求最大公因数还是最小公倍数。',
    guidingQuestions: ['“用长方形瓷砖拼成一个大正方形，边长比瓷砖大还是小？大就求公倍数，小就求公因数！”'],
    realLifeGame: '爸爸每 4 天跑步、妈妈每 6 天跑步，今天一起跑，几天后再次同天跑？'
  },
  {
    id: '5A-oly-dots',
    title: '点阵规律馆',
    subtitle: '正方形数、三角形数与高斯求和',
    emoji: '💠',
    color: 'sun',
    linkedUnit: '衔接：五上数学好玩《点阵中的规律》',
    labType: 'concept-lab',
    coreIdea: '1+3+5+…+(2n−1) = n²；1+2+3+…+n = n(n+1)÷2（首尾配对高斯求和）！',
    keyConcept: '结合点阵图形理解平方数、连续奇数和与等差数列高斯求和公式。',
    commonPitfall: '高斯求和时数错项数（项数 = (末项−首项)÷公差 + 1）。',
    guidingQuestions: ['“1+3=4=2²，1+3+5=9=3²，那从 1 加到 19 一共 10 个连续奇数相加等于几的平方？”'],
    realLifeGame: '用围棋子一层层往外拐弯包边摆正方形，亲眼看到每多一层刚好加 3、5、7、9 颗！'
  }
]);

// ======================= 5B 五年级下册 =======================
const G5B_UNITS = makeUnits('5B', '五年级下册', [
  {
    id: '5B-u1',
    order: 1,
    title: '异分母折纸站',
    subtitle: '分数加减法',
    emoji: '📄',
    color: 'coral',
    lessons: ['折纸（异分母通分加减）', '星期日的安排（分数加减混合巧算）', '“分数王国”与“小数王国”（分小互化）'],
    skills: ['先通分再加减并约分', '分数凑整简便计算', '常见分数与小数互化', '分小混合比大小'],
    labType: 'fraction-pie',
    labTitle: '异分母通分与分小互化实验',
    labDesc: '牢记黄金互化表：1/2=0.5、1/4=0.25、3/4=0.75、1/8=0.125、3/8=0.375、5/8=0.625！',
    keyConcept: '熟练通分计算异分母分数加减（结果化最简分数），熟记分母为 2/4/5/8/20 的常用分小互化。',
    commonPitfall: '结果忘记约成最简分数；异分母直接把分母相加减。',
    guidingQuestions: ['“1/2 + 1/3 为什么不能直接算？把它们都变成以几为分母的相同‘小块’？”'],
    realLifeGame: '背诵“1/8 家族”闪电抢答：家长喊 3/8、5/8、7/8，孩子秒答 0.375、0.625、0.875！'
  },
  {
    id: '5B-u2',
    order: 2,
    title: '立体折盒坊',
    subtitle: '长方体（一）· 棱长与表面积',
    emoji: '📦',
    color: 'sun',
    lessons: ['长方体的认识（12条棱6个面）', '展开与折叠（11种正方体展开图）', '长方体的表面积', '露在外面的面'],
    skills: ['棱长总和=(a+b+h)×4', '正方体表面积=6a²', '长方体表面积=2(ab+ah+bh)', '无盖鱼缸/粉刷教室算5个面'],
    labType: 'concept-lab',
    labTitle: '长方体棱长与表面积速查台',
    labDesc: '区分“6个面全算”“无盖算5面”“烟囱通风管算4面”，别多算也别漏面！',
    keyConcept: '掌握长/正方体棱长总和与表面积计算，能根据无盖鱼缸、通风管、墙角堆叠“露在外面的面”灵活增减面数。',
    commonPitfall: '做无盖鱼缸或刷教室墙壁时，照搬 6 面公式多算了顶面或底面！',
    guidingQuestions: ['“给没有盖子的玻璃鱼缸算需要多少玻璃，少算了哪一个面？”'],
    realLifeGame: '拿一个牙膏盒剪开成展开图，标出“前/后/左/右/上/下”六个面再重新折回去！'
  },
  {
    id: '5B-u3',
    order: 3,
    title: '分数乘法园',
    subtitle: '分数乘法与倒数',
    emoji: '✖️',
    color: 'mint',
    lessons: ['分数乘法（一）（分数乘整数）', '分数乘法（二）（求一个数的几分之几）', '分数乘法（三）（分数乘分数）', '倒数（乘积为1的两个数）'],
    skills: ['先交叉约分再相乘', '求一个数的几分之几用乘法', '打八折即原价×8/10', '0没有倒数，1的倒数是1'],
    labType: 'fraction-pie',
    labTitle: '分数乘法与倒数探索台',
    labDesc: '先约分再相乘又快又不易错；乘积是 1 的两个数互为倒数（0 没有倒数）！',
    keyConcept: '理解分数乘法意义（求一个数的几分之几），掌握先约分再计算与倒数概念（含小数/带分数求倒数）。',
    commonPitfall: '求带分数或小数倒数时忘记先化成假分数（如 0.4 = 2/5，倒数是 5/2 不是 4）。',
    guidingQuestions: ['“0.25 的倒数是多少？先把 0.25 写成分数 1/4，颠倒分子分母立刻出来！”'],
    realLifeGame: '商场打折实算：一件 240 元外套打七五折（3/4），现价多少钱、省了多少钱？'
  },
  {
    id: '5B-u4',
    order: 4,
    title: '排水体积站',
    subtitle: '长方体（二）· 体积与容积',
    emoji: '🧊',
    color: 'sky',
    lessons: ['体积与容积', '体积单位（cm³、dm³=L、m³）', '长方体的体积 (V=abh=Sh)', '体积单位的换算（进率1000）', '有趣的测量（不规则物体排水法）'],
    skills: ['V=长×宽×高=底面积×高', '1m³=1000dm³=1000L', '1dm³=1L, 1cm³=1mL', '石块体积=底面积×水面上升高度'],
    labType: 'concept-lab',
    labTitle: '体积千进率与排水法实验室',
    labDesc: '牢记体积相邻进率 1000，1升=1立方分米，不规则石块体积 = 容器底面积 × 水位上升高度！',
    keyConcept: '掌握长/正方体体积公式 V=Sh、体积容积单位换算（1000进率）及排水法测不规则物体体积。',
    commonPitfall: '体积进率错写成 100；排水法把“水面上升到 12cm”误当成“上升了 12cm”！',
    guidingQuestions: ['“原来水深 8cm，放进石头后水深‘上升到’11cm，水面实际升高了几厘米？”'],
    realLifeGame: '家里用有刻度的量杯放水，扔进一颗土豆看看水面涨了多少毫升，那就是土豆的体积（cm³）！'
  },
  {
    id: '5B-u5',
    order: 5,
    title: '倒数除法塔',
    subtitle: '分数除法',
    emoji: '🔄',
    color: 'violet',
    lessons: ['分数除法（一）（除以整数）', '分数除法（二）（除以一个非零数=乘倒数）', '分数除法（三）（已知部分求单位“1”）'],
    skills: ['除以非零数=乘它的倒数', '已知单位“1”用乘法', '求单位“1”用除法或方程', '除以小于1的数商变大'],
    labType: 'fraction-pie',
    labTitle: '分数除法与单位“1”判别台',
    labDesc: '口诀“除以谁就乘谁的倒数”；找准单位“1”：单位“1”已知用乘法，未知用除法！',
    keyConcept: '掌握分数除法法则，理解除以真分数商比被除数大，能精准区分乘除法解决分数应用题。',
    commonPitfall: '做分数除法时错把被除数也颠倒成了倒数（只能颠倒除数！）。',
    guidingQuestions: ['“一本书看了 2/5 刚好是 40 页，整本书（单位‘1’）已知还是未知？用乘还是用除？”'],
    realLifeGame: '用半瓶牛奶（3/4 升）倒进 1/4 升的小杯子，直观算 3/4 ÷ 1/4 能倒几杯！'
  },
  {
    id: '5B-u6',
    order: 6,
    title: '雷达航向站',
    subtitle: '确定位置（方向角与距离）',
    emoji: '📡',
    color: 'mint',
    lessons: ['确定位置（一）（偏转角度+距离）', '确定位置（二）（数对与方向综合）'],
    skills: ['方向+角度+距离三要素', 'A在B东偏北30°则B在A西偏南30°', '辨清北偏东与东偏北互余'],
    labType: 'campus-map',
    labTitle: '航向角度与相对方向雷达图',
    labDesc: '记住“反过来观测：方向完全相反、角度和距离保持不变”！',
    keyConcept: '能用“方向（如东偏北 30°）+ 距离”精准描述物体位置，熟练掌握相互观测的方向转换规律。',
    commonPitfall: '已知甲在乙的东偏北 35° 方向 200 米，反问乙在甲的哪面时误把角度改成了 55°（东偏北→西偏南角度不变，仍是 35°！）。',
    guidingQuestions: ['“北偏东 40° 和东偏北多少度是同一个方向？（90° − 40° = 50°）”'],
    realLifeGame: '打开手机地图看家里到公园的相对方位，口头练习“东偏北 / 西偏南”互换！'
  },
  {
    id: '5B-u7',
    order: 7,
    title: '相遇方程桥',
    subtitle: '用方程解决问题',
    emoji: '🤝',
    color: 'coral',
    lessons: ['邮票的张数（解 ax±bx=c）', '相遇问题（速度和×时间=总路程）'],
    skills: ['设1倍数为x解和倍差倍', '解 ax+bx=c 与 ax−bx=c', '速度和×相遇时间=总路程'],
    labType: 'equation-balance',
    labTitle: '方程解倍差与相遇行程实验',
    labDesc: '用方程把两车相向而行翻译成“甲路程 + 乙路程 = 总路程”，思路清晰零失误！',
    keyConcept: '会解形如 ax±bx=c 的方程，熟练列方程解决和倍、差倍及双人相向相遇问题。',
    commonPitfall: '列相遇方程时只算了一辆车的路程，或把相对而行误算成速度差。',
    guidingQuestions: ['“两车面对面开，每小时合起来一共拉近多少千米？（甲速 + 乙速）”'],
    realLifeGame: '两辆玩具小车从桌子两头同时对开，让孩子体会“速度和 × 相遇时间 = 桌长”！'
  },
  {
    id: '5B-u8',
    order: 8,
    title: '复式统计厅',
    subtitle: '数据的表示和分析（复式图）',
    emoji: '📉',
    color: 'sky',
    lessons: ['复式条形统计图', '复式折线统计图', '平均数的再认识（去极值）'],
    skills: ['看懂图例对比两组数据', '用复式折线图比趋势与差距', '理解极端数据对平均数的影响'],
    labType: 'concept-lab',
    labTitle: '复式统计图与极端值分析卡',
    labDesc: '两条折线同时画在一张图上，谁涨得快、哪月差距最大，一眼全看透！',
    keyConcept: '会读懂并分析复式条形图与复式折线图，深刻理解去掉最高分、最低分防止极端值干扰平均数的意义。',
    commonPitfall: '读复式图时看串了图例颜色，把甲乙两组数据读反。',
    guidingQuestions: ['“为什么唱歌比赛要去掉一个最高分和一个最低分再算平均分？”'],
    realLifeGame: '对比自己最近 4 次数学和语文成绩画一张简单的双色折线图看进步趋势！'
  }
]);

const G5B_OLYMPIAD = makeOly('5B', '五年级下册', [
  {
    id: '5B-oly-surface',
    title: '切拼表面积馆',
    subtitle: '立体切拼与挖角表面积变化',
    emoji: '🧊',
    color: 'sun',
    linkedUnit: '衔接：五下第二单元长方体(一)',
    labType: 'concept-lab',
    coreIdea: '切 1 刀多出 2 个切面，拼 1 次减少 2 个拼接面；在顶点挖掉小正方体表面积不变！',
    keyConcept: '精准分析切割、拼接、表面挖坑（顶点/棱上/面心）引起的表面积增减规律。',
    commonPitfall: '锯成 3 段误以为切了 3 刀（实际切 2 刀，增加 4 个面！）。',
    guidingQuestions: ['“从大正方体的一个顶角挖掉一块小正方体，少了 3 个旧面，里面又露出了几个新面？”'],
    realLifeGame: '用一块豆腐或橡皮泥切一刀，摸一摸新多出来的两个截面，终生难忘！'
  },
  {
    id: '5B-oly-volume',
    title: '等积排水馆',
    subtitle: '熔铸变形、溢出排水与铁棒插水',
    emoji: '💧',
    color: 'sky',
    linkedUnit: '衔接：五下第四单元长方体(二)',
    labType: 'concept-lab',
    coreIdea: '无论怎么熔铸倒水，体积守恒不变！铁棒竖直插到底，等于容器底面积变小了！',
    keyConcept: '掌握体积守恒（倒水/熔铸）、溢出型排水（石块体积=原有空隙+溢出水）与铁棒浸没问题。',
    commonPitfall: '水本来就是满的或溢出一部分时，忘记把“还没满的那部分空隙体积”也加上。',
    guidingQuestions: ['“把水从甲缸全部倒入乙缸，什么变了？什么绝对没有变？（水的体积不变！）”'],
    realLifeGame: '把一杯水分别倒进细高杯和宽矮碗，观察底面积越大水深越浅的反比关系！'
  },
  {
    id: '5B-oly-meeting',
    title: '相遇追及馆',
    subtitle: '相遇、追及与环形跑道行程',
    emoji: '🏃',
    color: 'coral',
    linkedUnit: '衔接：五下第七单元相遇问题',
    labType: 'equation-balance',
    coreIdea: '相对走用速度和：遇时 = 路程 ÷ 速度和；同向追用速度差：追时 = 距离差 ÷ 速度差！',
    keyConcept: '系统掌握直线相遇、直线追及与环形跑道同向/反向首次相遇核心模型。',
    commonPitfall: '追及问题错用了速度和，或没算清“先出发的那个人提前走出的距离差”。',
    guidingQuestions: ['“弟弟先走 5 分钟，哥哥再去追，哥哥要追平的‘路程差’是谁走出来的？”'],
    realLifeGame: '在小区跑道和孩子反向走一圈碰头、再同向快走追赶，切身感受速度和与速度差！'
  },
  {
    id: '5B-oly-unit1',
    title: '单位一秘境馆',
    subtitle: '量率对应与分数裂项巧算',
    emoji: '🔮',
    color: 'violet',
    linkedUnit: '衔接：五下分数乘除法综合',
    labType: 'fraction-pie',
    coreIdea: '具体数量 ÷ 对应分率 = 单位“1”！裂项法：1/[n(n+1)] = 1/n − 1/(n+1)，中间全抵消！',
    keyConcept: '掌握“量率对应”找单位 1，以及经典裂项相消法 1/(1×2) + 1/(2×3) + … + 1/(9×10)。',
    commonPitfall: '用剩余数量除以“已看分率”而不是“剩余分率”（数量与分率必须一一对应！）。',
    guidingQuestions: ['“算 1/2 + 1/6 + 1/12 + 1/20，把 1/6 拆成 1/2 − 1/3，看看相邻两项发生了什么魔术？”'],
    realLifeGame: '写下 1/2 − 1/3 = 1/6、1/3 − 1/4 = 1/12，让孩子找规律秒算到 1/90！'
  }
]);

// ======================= 6A 六年级上册 =======================
const G6A_UNITS = makeUnits('6A', '六年级上册', [
  {
    id: '6A-u1',
    order: 1,
    title: '圆周秘境岛',
    subtitle: '圆（周长、面积与圆环）',
    emoji: '⭕',
    color: 'coral',
    lessons: ['圆的认识（d=2r）', '圆的周长 (C=πd=2πr)', '圆的面积 (S=πr²)', '半圆周长与圆环面积'],
    skills: ['C=2πr=πd', 'S=πr² (π取3.14)', '半圆周长=πr+2r (含直径!)', '圆环面积=π(R²−r²)'],
    labType: 'perimeter-area',
    labTitle: '圆周长、面积与圆环计算台',
    labDesc: '拖动半径 r，熟记 1π~9π 常用值（3.14, 6.28, 9.42, 12.56, 15.7…），算圆题快人一步！',
    keyConcept: '熟练掌握圆的周长、面积、半圆周长（必加直径！）及圆环面积 π(R²−r²)，知道半径扩 n 倍面积扩 n² 倍。',
    commonPitfall: '求半圆周长忘了加上直径 2r！算圆环面积错写成 π(R−r)²（应是 π(R²−r²)！）。',
    guidingQuestions: ['“把一个圆切成两半，半圆的外圈除了半条弯弧，下面还多了一条什么线？”'],
    realLifeGame: '背 1π~9π 快问快答（如 4π=12.56、9π=28.26），六年级计算提速 3 倍！'
  },
  {
    id: '6A-u2',
    order: 2,
    title: '分数混合营',
    subtitle: '分数混合运算',
    emoji: '🧮',
    color: 'mint',
    lessons: ['分数混合运算（一）（连乘）', '分数混合运算（二）（比单位1多/少几分之几）', '分数混合运算（三）（方程解复杂单位1）'],
    skills: ['整数运算律适用分数', '比a多1/n即a×(1+1/n)', '已知多/少几分之几求原数', '除法不可直接用分配律'],
    labType: 'equation-balance',
    labTitle: '分数多/少几分之几建模台',
    labDesc: '牢记“比谁多/少几分之几，‘比’字后面就是单位 1”：已知用乘，未知用除或方程！',
    keyConcept: '熟练进行分数四则混合巧算，掌握“比一个数多/少几分之几”的正推与逆推（方程/量率对应）。',
    commonPitfall: '甲比乙多 1/4，误以为乙比甲也少 1/4（单位 1 变了，乙比甲少 1/5！）。',
    guidingQuestions: ['“甲比乙多 1/4，把乙看成 4 份，甲是几份？那乙比甲少 1 份，是少甲的几分之几？”'],
    realLifeGame: '用涨价再降价考逻辑：100 元玩具先涨价 1/5，再降价 1/5，最后还是 100 元吗？'
  },
  {
    id: '6A-u3',
    order: 3,
    title: '视野搭积木塔',
    subtitle: '观察物体（积木最值与视野范围）',
    emoji: '👀',
    color: 'violet',
    lessons: ['搭积木比赛（根据两视图求最多/最少块数）', '观察的范围（盲区与光线）', '天安门广场（判断拍摄先后顺序）'],
    skills: ['由正+左视图推最多与最少块数', '站得越高/离障碍越远看得越多', '由物体大小变化辨拍摄顺序'],
    labType: 'concept-lab',
    labTitle: '两视图块数极值与视野分析',
    labDesc: '越靠近路灯影子越短，离路灯越远影子越长；两视图推块数用网格标数最稳！',
    keyConcept: '能由正面和左面视图推算搭立体图形所需正方体的最多与最少块数，理解视点高低与观察范围变化规律。',
    commonPitfall: '求最少块数时忘了对角错位摆放可以同时满足行高与列高。',
    guidingQuestions: ['“晚上走在路灯下，当你从路灯正下方越走越远时，地上的影子是变长还是变短？”'],
    realLifeGame: '晚上散步实测路灯影子长短变化，或用台灯+铅笔在桌面演示盲区变化！'
  },
  {
    id: '6A-u4',
    order: 4,
    title: '百分数工坊',
    subtitle: '百分数',
    emoji: '💯',
    color: 'sun',
    lessons: ['百分数的认识', '合格率（小数/分数化百分数）', '营养含量（求一个数的百分之几）', '这月我当家（已知百分之几求总数）'],
    skills: ['小数右移2位加%化百分数', '合格率/出勤率/发芽率≤100%', '百分数不带具体单位', '已知部分求整体用除法'],
    labType: 'fraction-pie',
    labTitle: '分数·小数·百分数三合一转换台',
    labDesc: '拖动滑块一键看懂 3/4 = 0.75 = 75%，牢记合格率/发芽率最高只能是 100%！',
    keyConcept: '理解百分数表示两个数的倍比关系（不能带单位），熟练进行分小百三者互化及各种百分率计算。',
    commonPitfall: '写出“绳子长 50% 米”（百分数不能带单位！）；算成活率种 105 棵活 105 棵误答 105%（应是 100%）。',
    guidingQuestions: ['“种了 102 棵树全部成活，成活率是 102% 还是 100%？”'],
    realLifeGame: '看牛奶盒或衣服吊牌上的成分表（如棉 85%、聚酯纤维 15%），算总和是不是 100%！'
  },
  {
    id: '6A-u5',
    order: 5,
    title: '扇形数据盘',
    subtitle: '数据处理（扇形统计图）',
    emoji: '🥧',
    color: 'sky',
    lessons: ['扇形统计图', '统计图的选择（条形/折线/扇形）', '身高的情况（分段整理）'],
    skills: ['扇形图表示各部分占总体百分比', '部分=总体×百分比', '总体=部分÷百分比', '按目的选对统计图'],
    labType: 'fraction-pie',
    labTitle: '扇形占比与统计图选择指南',
    labDesc: '比多少选条形、看变化选折线、看各部分占总体百分比选扇形！',
    keyConcept: '掌握扇形统计图特点及“部分/总体/百分比”三量互求，能根据实际需求准确选用三类统计图。',
    commonPitfall: '拿两个不同总数的扇形图直接比百分比大小就断定具体人数更多（总数不同不能直接比！）。',
    guidingQuestions: ['“甲班女生占 50%，乙班女生占 45%，能直接说甲班女生人数一定比乙班多吗？为什么？”'],
    realLifeGame: '统计家里一个月水电、买菜、交通、教育支出占比，口算各项占总开支的百分之几。'
  },
  {
    id: '6A-u6',
    order: 6,
    title: '黄金比例城',
    subtitle: '比的认识',
    emoji: '⚖️',
    color: 'coral',
    lessons: ['生活中的比', '比的化简（最简整数比）', '比的应用（按比分配）'],
    skills: ['比与分数除法的关系', '小数/分数比化最简整数比', '比值是一个数，化简仍是比', '按比分配先求总份数'],
    labType: 'concept-lab',
    labTitle: '化简比与按比分配实战台',
    labDesc: '分清“化简比（写 a:b）”和“求比值（写一个数）”；长方形周长按比分配记得先除以 2！',
    keyConcept: '理解比的意义与基本性质，能熟练化简整数/小数/分数比，并用份数法或分数法解决按比分配问题。',
    commonPitfall: '长方形周长 40cm，长宽比 3:2，直接拿 40 按 3:2 分（忘了周长含 2 组长+宽，必须先 40÷2=20！）。',
    guidingQuestions: ['“长方形周长 40 厘米，长和宽的和是多少？为什么按比分配前要先除以 2？”'],
    realLifeGame: '调蜂蜜水：按蜂蜜与水 1:9 的比例调一杯 200mL 的蜂蜜水，需要蜂蜜和水各多少毫升？'
  },
  {
    id: '6A-u7',
    order: 7,
    title: '财商百分街',
    subtitle: '百分数的应用',
    emoji: '💰',
    color: 'mint',
    lessons: ['百分数的应用（一）（增减幅度）', '百分数的应用（二）（求增减后的量）', '百分数的应用（三）（方程解百分数）', '百分数的应用（四）（本金×利率×时间）'],
    skills: ['多/少百分之几 = 差量 ÷ 单位“1”', '几折=百分之几十，几成=百分之几十', '利息=本金×利率×存期', '区分赚亏基准（进价）'],
    labType: 'equation-balance',
    labTitle: '增减幅度、折扣与利息公式台',
    labDesc: '牢记“增加/减少百分之几 = 相差数 ÷ 单位 1”；存款利息 = 本金 × 利率 × 时间！',
    keyConcept: '熟练解决增减幅度、折扣成数、银行储蓄利息及复杂方程百分数应用题。',
    commonPitfall: '求“到期一共取回多少钱”时只算了利息，忘了加上本金！',
    guidingQuestions: ['“从 40 涨到 50 涨了百分之几？从 50 降回 40 降了百分之几？为什么分母不一样？”'],
    realLifeGame: '对比商场的“打八折”和“满 200 减 40”，算一算买 250 元和 200 元商品分别哪种便宜！'
  }
]);

const G6A_OLYMPIAD = makeOly('6A', '六年级上册', [
  {
    id: '6A-oly-circle',
    title: '圆方阴影馆',
    subtitle: '外方内圆、外圆内方与割补阴影面积',
    emoji: '☯️',
    color: 'coral',
    linkedUnit: '衔接：六上第一单元圆',
    labType: 'perimeter-area',
    coreIdea: '外方内圆面积比 4:π，外圆内方面积比 π:2；叶子阴影 = 2×(1/4圆) − 正方形 = 0.57r²！',
    keyConcept: '掌握容斥法、旋转割补法和“r² 整体代入法”巧求圆与多边形组合阴影面积。',
    commonPitfall: '非要死求出半径 r 是多少，其实已知正方形面积就是 r² 直接乘 3.14 即可！',
    guidingQuestions: ['“如果已知以半径为边长的小正方形面积是 10，那 r² 等于几？圆面积直接 3.14 × 10！”'],
    realLifeGame: '在纸上画一个正方形和它的内切圆、外接圆，用半径 r 推一遍 4:π:2 的神奇比例！'
  },
  {
    id: '6A-oly-work',
    title: '工程合作馆',
    subtitle: '工程问题（设总量为单位“1”）',
    emoji: '🏗️',
    color: 'sun',
    linkedUnit: '衔接：六上第二单元分数混合运算',
    labType: 'fraction-pie',
    coreIdea: '把总工程设为“1”，甲独做 a 天每天效率就是 1/a；合作时间 = 1 ÷ (1/a + 1/b)！',
    keyConcept: '掌握基本合作、中途请假/接力、进水管与排水管同时开等工程核心模型。',
    commonPitfall: '甲 6 天乙 4 天合作，误算成 (6+4)÷2 = 5 天（合作一定比最快的 4 天还要少！）。',
    guidingQuestions: ['“甲每天干 1/6，乙每天干 1/3，两人合干一天一共完成整项工程的几分之几？”'],
    realLifeGame: '打扫房间：爸爸单独扫要 20 分钟，妈妈要 30 分钟，两人合作几分钟扫完？'
  },
  {
    id: '6A-oly-percent',
    title: '浓度利润馆',
    subtitle: '利润折扣与盐水浓度抓不变量',
    emoji: '🧪',
    color: 'mint',
    linkedUnit: '衔接：六上第七单元百分数应用',
    labType: 'equation-balance',
    coreIdea: '利润率 = (售价−成本)÷成本；加水稀释抓“溶质(盐)不变”，加盐浓缩抓“水不变”！',
    keyConcept: '掌握商品成本/定价/折扣/利润关系，以及盐水加水或加盐浓度计算的“不变量法”。',
    commonPitfall: '两件都卖 120 元，一件赚 20% 一件亏 20%，误以为不赚不亏（实际两件成本和是 250 元，亏了 10 元！）。',
    guidingQuestions: ['“100 克 10% 的盐水里盐有多少克？如果只往里加水不加盐，盐的质量会变吗？”'],
    realLifeGame: '看饮料配料表和超市促销牌，现场算一件商品“先提价 20% 再打八折”是涨了还是跌了！'
  },
  {
    id: '6A-oly-ratio',
    title: '不变量比馆',
    subtitle: '统一年龄差/总数/单量不变量解比',
    emoji: '⚖️',
    color: 'violet',
    linkedUnit: '衔接：六上第六单元比的认识',
    labType: 'concept-lab',
    coreIdea: '相互转借抓“总数不变”，同增同减抓“差不变”，只变一方抓“另一方不变”，统一份数！',
    keyConcept: '利用最小公倍数统一“不变量”的份数，把两段不同比例无缝连通。',
    commonPitfall: '直接把变化前后的份数相减而没有先统一不变量的份数。',
    guidingQuestions: ['“甲给乙 10 本书后比例变了，甲少了、乙多了，但什么量从头到尾一点没变？”'],
    realLifeGame: '用两堆硬币互相转移，体验无论怎么互给，两堆总枚数始终不变！'
  }
]);

// ======================= 6B 六年级下册 =======================
const G6B_UNITS = makeUnits('6B', '六年级下册', [
  {
    id: '6B-u1',
    order: 1,
    title: '圆柱圆锥殿',
    subtitle: '圆柱与圆锥',
    emoji: '🗼',
    color: 'coral',
    lessons: ['面的旋转（点动成线、面动成体）', '圆柱的表面积 (S侧=Ch)', '圆柱的体积 (V=πr²h)', '圆锥的体积 (V=1/3Sh)'],
    skills: ['S侧=2πrh，S表=S侧+2πr²', '圆柱V=πr²h', '圆锥V=1/3×πr²h', '等底等高圆柱体积是圆锥3倍'],
    labType: 'concept-lab',
    labTitle: '圆柱圆锥公式与等底等高转化',
    labDesc: '等底等高时：圆柱 = 3 圆锥，削去部分 = 2 圆锥；已知圆锥体积求高记得先 ×3！',
    keyConcept: '熟练计算圆柱侧面积/表面积/体积及圆锥体积，精通“等底等高 3 倍关系”及烟囱/压路机/水桶等生活变形。',
    commonPitfall: '求圆锥体积忘记 × 1/3；反求圆锥的高或底面积时忘记先 × 3！',
    guidingQuestions: ['“把一个圆柱削成最大的圆锥，削去部分的体积是圆锥体积的几倍？占圆柱的几分之几？”'],
    realLifeGame: '拿一张长方形 A4 纸分别按长边和宽边卷成圆柱，猜猜哪种卷法装的米更多（体积更大）！'
  },
  {
    id: '6B-u2',
    order: 2,
    title: '比例尺地图城',
    subtitle: '比例',
    emoji: '🗺️',
    color: 'sky',
    lessons: ['比例的认识（内项积=外项积）', '比例的应用（解比例）', '比例尺（图上距离:实际距离）', '图形的放大和缩小'],
    skills: ['a:b=c:d ⇒ ad=bc', '解比例方程', '比例尺单位先统一成厘米', '放大比例尺后项为1(如20:1)'],
    labType: 'equation-balance',
    labTitle: '比例基本性质与比例尺换算台',
    labDesc: '解比例一步到位：外项之积 = 内项之积！算比例尺先把千米化成厘米（加 5 个 0）！',
    keyConcept: '掌握比例基本性质、解比例、缩小/放大两类比例尺换算（1 km = 100000 cm）及按比缩放图形。',
    commonPitfall: '求比例尺时直接拿厘米比千米没有统一单位；把图形按 2:1 放大时以为面积也只放大 2 倍（面积放大 4 倍！）。',
    guidingQuestions: ['“1 千米等于多少米？再乘 100 等于多少厘米？（记住千米变厘米添 5 个 0！）”'],
    realLifeGame: '拿一张中国地图找右下角比例尺（如 1:6000000），量两座城市图上距离算实际有多远！'
  },
  {
    id: '6B-u3',
    order: 3,
    title: '旋转万花筒',
    subtitle: '图形的运动（旋转与变换）',
    emoji: '🎡',
    color: 'violet',
    lessons: ['图形的旋转（一）（二）（三要素）', '图形的运动（平移+旋转+轴对称组合）', '欣赏与设计'],
    skills: ['旋转三要素：中心/方向/角度', '顺时针与逆时针区分', '旋转不改变大小和形状', '分清钟面每大格30°'],
    labType: 'symmetry-huarong',
    labTitle: '图形旋转三要素与对称工坊',
    labDesc: '描述旋转必须说清“绕哪点、顺/逆时针、旋转多少度”，形状和大小永远不变！',
    keyConcept: '准确用三要素描述图形旋转（90°/180°），能综合运用平移、旋转、轴对称还原图形变换过程。',
    commonPitfall: '描述旋转只写了“旋转 90°”漏说旋转中心或顺/逆时针方向。',
    guidingQuestions: ['“从 12 点走到 3 点，时针绕中心点按什么方向旋转了多少度？”'],
    realLifeGame: '在桌面放一块直角三角尺，按住直角顶点顺时针转 90°、逆时针转 90°，观察斜边位置。'
  },
  {
    id: '6B-u4',
    order: 4,
    title: '正反比例桥',
    subtitle: '正比例与反比例',
    emoji: '📈',
    color: 'mint',
    lessons: ['变化的量', '正比例（y/x=k 商一定）', '画一画（正比例过原点直线）', '反比例（x×y=k 积一定）'],
    skills: ['比值(商)一定成正比例', '乘积一定成反比例', '和/差一定不成比例', '用比例解实际问题'],
    labType: 'concept-lab',
    labTitle: '正比例 vs 反比例一键判别台',
    labDesc: '一看商定是正比，二看积定是反比，如果只是和一定或差一定——那就不成比例！',
    keyConcept: '准确辨别正比例（商一定，图像过原点直线）、反比例（积一定）与不成比例（和/差一定，如年龄、已看与未看页数）。',
    commonPitfall: '误以为“一增一减就是反比例”（如一本书已看页数和未看页数是和一定，不成比例！）；圆的面积与半径不成正比例（与 r² 才成正比例！）。',
    guidingQuestions: ['“长方形面积一定时，长和宽成什么比例？如果周长一定，长和宽成比例吗？”'],
    realLifeGame: '日常快问：买单价固定的铅笔（总价和数量？正比例！）、分一箱固定的糖（人数和每人块数？反比例！）。'
  },
  {
    id: '6B-u5',
    order: 5,
    title: '小升初总览塔',
    subtitle: '小学数学总复习',
    emoji: '🎓',
    color: 'sun',
    lessons: ['数与代数（整数/小数/分数/百分数/方程/比）', '图形与几何（周长/面积/表面积/体积）', '统计与概率综合', '解决问题的策略'],
    skills: ['四则混合与简算综合', '平面与立体几何公式通览', '方程与比例综合建模', '小学核心易错点扫雷'],
    labType: 'concept-lab',
    labTitle: '小升初核心知识全图谱',
    labDesc: '串起 2~6 年级全部数与代数、图形几何、比例方程精华，查漏补缺稳步冲刺！',
    keyConcept: '系统融通小学阶段四大板块知识，熟练根据题目特征在算术法、方程法、比例法之间选最优解。',
    commonPitfall: '综合题里单位不统一（如 cm 与 m、分与时）、圆锥漏乘 1/3、百分比找错单位 1。',
    guidingQuestions: ['“拿到一道综合压轴题，先圈出所有单位看是否统一，再想想算术法、方程法、比例法哪个最省力？”'],
    realLifeGame: '让孩子当小老师，用 3 分钟把“平面图形面积公式的推导链条（长方形→平行四边形→三角形/梯形→圆）”讲一遍！'
  }
]);

const G6B_OLYMPIAD = makeOly('6B', '六年级下册', [
  {
    id: '6B-oly-cylinder',
    title: '圆柱等积馆',
    subtitle: '酒瓶倒置、切片与圆柱圆锥等积变换',
    emoji: '🍾',
    color: 'coral',
    linkedUnit: '衔接：六下第一单元圆柱与圆锥',
    labType: 'concept-lab',
    coreIdea: '不规则酒瓶正放看水柱、倒放看空气柱，合起来刚好是一个规则圆柱！圆锥装水半高体积只占 1/8！',
    keyConcept: '掌握酒瓶容积转化、旋转直角三角形得圆锥（绕哪边转哪边是高）及高/半径按比缩放对体积的立方影响。',
    commonPitfall: '把圆锥装水装到一半高度误以为装了一半体积（相似比 1:2，体积比 1:8！）。',
    guidingQuestions: ['“把半瓶矿泉水倒过来放，上面空出来的体积变了吗？所以瓶子总容积 = 正放水柱 + 倒放空气柱！”'],
    realLifeGame: '拿半瓶喝剩的矿泉水正放、倒放量一量，直接算出这个不规则瓶子的容积！'
  },
  {
    id: '6B-oly-scale',
    title: '比例行程馆',
    subtitle: '比例解行程与齿轮反比例应用',
    emoji: '⚙️',
    color: 'sky',
    linkedUnit: '衔接：六下第二/四单元比例',
    labType: 'equation-balance',
    coreIdea: '时间一定，路程与速度成正比；路程一定，速度与时间成反比；咬合齿轮齿数与转数成反比！',
    keyConcept: '用正反比例秒解复杂行程提速/变速问题与机械齿轮啮合问题，大幅减少繁琐分数运算。',
    commonPitfall: '路程一定时把速度比和时间比直接相等（速度越快时间越短，应该是反比！）。',
    guidingQuestions: ['“去学校路程不变，骑车速度是步行的 3 倍，那骑车用的时间是步行的几分之几？”'],
    realLifeGame: '观察变速自行车的前后齿轮，大盘转 1 圈，小飞轮转好几圈——这就是最活的反比例！'
  },
  {
    id: '6B-oly-pigeon',
    title: '抽屉容斥馆',
    subtitle: '抽屉原理（鸽巢）与两集/三集容斥',
    emoji: '🧦',
    color: 'violet',
    linkedUnit: '衔接：六下小升初核心思维专题',
    labType: 'concept-lab',
    coreIdea: '抽屉原理按“最倒霉情况”先平均分再 +1！两集合容斥：A ∪ B = A + B − (A ∩ B)！',
    keyConcept: '掌握抽屉原理（最不利原则：摸手套/袜子/同月生日）及韦恩图容斥原理。',
    commonPitfall: '“红黄蓝三种颜色袜子各 5 只，至少摸几只保证有一双同色？”误答 6 只（最倒霉每种 1 只共 3 只，再摸 1 只必成双，只需 4 只！）。',
    guidingQuestions: ['“想要‘保证’拿到同色袜子，先想象自己运气最差每次都摸不同颜色，最多摸几次就会重复？”'],
    realLifeGame: '闭眼从抽屉里摸两种颜色的袜子，亲手试一试是不是最多摸 3 只一定能配出一双！'
  },
  {
    id: '6B-oly-final',
    title: '小升初压轴馆',
    subtitle: '牛吃草、浓度配比与综合思维冲刺',
    emoji: '🏆',
    color: 'sun',
    linkedUnit: '衔接：六下小升初综合拔高',
    labType: 'equation-balance',
    coreIdea: '牛吃草分清“原有草量”和“每天新长草量”；压轴题学会画图 + 设未知数 + 找不变量三板斧！',
    keyConcept: '攻克小升初高频经典模型：牛吃草问题、时钟追及夹角、十字交叉浓度与数形结合。',
    commonPitfall: '牛吃草问题忽略草每天都在匀速生长，直接按反比例算天数。',
    guidingQuestions: ['“把牛分成两队：一队专门吃每天新长出来的草，另一队专门吃原来草地上的老草！”'],
    realLifeGame: '把检票口排队想象成“牛吃草”：原来排着的人是老草，每分钟新来的人是新草，检票口就是吃草的牛！'
  }
]);

// Tag 2A units & olympiad halls cleanly with bookId: '2A'
const G2A_STANDARD_UNITS: UnitMeta[] = G2A_UNITS.filter((u) => u.id !== 'olympiad').map((u) => ({
  ...u,
  bookId: '2A'
}));
const G2A_OLYMPIAD_TAGGED: OlympiadHallMeta[] = G2A_OLYMPIAD.map((h) => ({
  ...h,
  bookId: '2A'
}));

export const MATH_BOOKS: MathBookInfo[] = [
  {
    id: '2A',
    grade: 2,
    semester: '上册',
    label: '二年级上册',
    shortLabel: '2上',
    edition: '2025新版+经典对照',
    tagline: '百以内加减、测量、乘除启蒙与购物',
    units: G2A_STANDARD_UNITS,
    olympiadHalls: G2A_OLYMPIAD_TAGGED
  },
  {
    id: '2B',
    grade: 2,
    semester: '下册',
    label: '二年级下册',
    shortLabel: '2下',
    edition: '2026新版北师大',
    tagline: '有余数除法、万以内大数、角与时分秒',
    units: G2B_UNITS,
    olympiadHalls: G2B_OLYMPIAD
  },
  {
    id: '3A',
    grade: 3,
    semester: '上册',
    label: '三年级上册',
    shortLabel: '3上',
    edition: '2025新版北师大',
    tagline: '混合运算、里程表、周长、多位数乘法与小数',
    units: G3A_UNITS,
    olympiadHalls: G3A_OLYMPIAD
  },
  {
    id: '3B',
    grade: 3,
    semester: '下册',
    label: '三年级下册',
    shortLabel: '3下',
    edition: '2026新版北师大',
    tagline: '多位数除法、两位数乘法、面积与认识分数',
    units: G3B_UNITS,
    olympiadHalls: G3B_OLYMPIAD
  },
  {
    id: '4A',
    grade: 4,
    semester: '上册',
    label: '四年级上册',
    shortLabel: '4上',
    edition: '北师大版同步',
    tagline: '亿以内大数、线与角、运算律、数对与负数',
    units: G4A_UNITS,
    olympiadHalls: G4A_OLYMPIAD
  },
  {
    id: '4B',
    grade: 4,
    semester: '下册',
    label: '四年级下册',
    shortLabel: '4下',
    edition: '北师大版同步',
    tagline: '小数加减乘、三角形内角和、方程与平均数',
    units: G4B_UNITS,
    olympiadHalls: G4B_OLYMPIAD
  },
  {
    id: '5A',
    grade: 5,
    semester: '上册',
    label: '五年级上册',
    shortLabel: '5上',
    edition: '北师大版同步',
    tagline: '小数除法、倍数因数质数、多边形面积与分数',
    units: G5A_UNITS,
    olympiadHalls: G5A_OLYMPIAD
  },
  {
    id: '5B',
    grade: 5,
    semester: '下册',
    label: '五年级下册',
    shortLabel: '5下',
    edition: '北师大版同步',
    tagline: '分数加减乘除、长方体表面积体积与方程相遇',
    units: G5B_UNITS,
    olympiadHalls: G5B_OLYMPIAD
  },
  {
    id: '6A',
    grade: 6,
    semester: '上册',
    label: '六年级上册',
    shortLabel: '6上',
    edition: '北师大版同步',
    tagline: '圆的周长面积、分数混合、百分数与比的认识',
    units: G6A_UNITS,
    olympiadHalls: G6A_OLYMPIAD
  },
  {
    id: '6B',
    grade: 6,
    semester: '下册',
    label: '六年级下册',
    shortLabel: '6下',
    edition: '北师大版同步',
    tagline: '圆柱与圆锥、比例尺、正反比例与小升初总复习',
    units: G6B_UNITS,
    olympiadHalls: G6B_OLYMPIAD
  }
];

export const ALL_MATH_UNITS: UnitMeta[] = MATH_BOOKS.flatMap((b) => b.units);
export const ALL_OLYMPIAD_HALLS: OlympiadHallMeta[] = MATH_BOOKS.flatMap((b) => b.olympiadHalls);

export function getMathBookById(bookId?: MathBookId): MathBookInfo {
  return MATH_BOOKS.find((b) => b.id === bookId) ?? MATH_BOOKS[0];
}

export function getAnyUnitById(unitId: string): UnitMeta {
  if (unitId === 'olympiad') {
    return G2A_UNITS.find((u) => u.id === 'olympiad') ?? ALL_MATH_UNITS[0];
  }
  return ALL_MATH_UNITS.find((u) => u.id === unitId) ?? ALL_MATH_UNITS[0];
}

export function getAnyOlympiadHallById(topicId: string): OlympiadHallMeta {
  return ALL_OLYMPIAD_HALLS.find((h) => h.id === topicId) ?? ALL_OLYMPIAD_HALLS[0];
}

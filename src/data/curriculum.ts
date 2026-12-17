import type { OlympiadHallMeta, UnitMeta } from '../types';

export const CURRICULUM_UNITS: UnitMeta[] = [
  {
    id: 'unit1-addsub',
    order: 1,
    title: '丰收算术谷',
    subtitle: '100以内数加与减（二）',
    emoji: '🍎',
    color: 'coral',
    bgClass: 'from-[#FFF1EB] to-[#FFE1D4]',
    accentHex: '#FF7A59',
    textbookNew: '2025新版 · 第一单元《100以内数加与减（二）》',
    textbookClassic: '经典版 · 第一单元《加与减》',
    lessons: ['图书角（进位加法）', '摘苹果 / 收玉米（退位减法）', '借阅图书 / 跳绳（连加连减与加减混合）', '套圈游戏（多几少几实际问题）', '数学好玩：猜数游戏'],
    skills: ['满十进一竖式', '退一当十借位', '连加连减混合', '谁比谁多/少几'],
    labType: 'base-ten',
    labTitle: '小棒与计数器进退位工坊',
    labDesc: '亲手把 10 根小棒捆成 1 捆、把 1 捆拆成 10 根，彻底看懂竖式里的进位小“1”和退位小圆点！',
    treasureIds: ['tr-abacus', 'tr-apple-basket'],
    parentGuide: {
      textbookRef: '北师大版二年级上册 第一单元（新旧版本均在第一单元）',
      keyConcept: '理解“满十进一”和“退一当十”的算理，能正确列竖式做连加、连减、加减混合，并解决“比一个数多几/少几”的问题。',
      commonPitfall: '孩子最容易忘记加进位的“1”，或退位后十位忘了减“1”；读题时看到“多”就加、看到“少”就减，没有判断谁是大数谁是小数。',
      guidingQuestions: [
        '“个位上 7 加 8 等于 15，15 根小棒能捆出几捆？剩下的几根留在个位？”',
        '“十位上刚借走了 1 捆给个位，现在十位还剩几捆呀？”',
        '“先别急着列式，我们来画两条长短条，看看谁多谁少，要求的是长条还是短条？”'
      ],
      realLifeGame: '超市小算账：每次结账选 2~3 件 50 元以内的零食，让孩子先估一估合起来超过 100 元吗，再口算差多少元。'
    }
  },
  {
    id: 'unit2-measure',
    order: 2,
    title: '巨人尺子国',
    subtitle: '测量（一）· 厘米与米',
    emoji: '📏',
    color: 'sky',
    bgClass: 'from-[#EAF6FF] to-[#D4EDFF]',
    accentHex: '#3E9CE6',
    textbookNew: '2025新版 · 第二单元《测量（一）》',
    textbookClassic: '经典版 · 第六单元《测量》',
    lessons: ['教室有多长（统一度量单位）', '课桌有多长（认识厘米 cm）', '1米有多长（认识米 m 与 1米=100厘米）'],
    skills: ['厘米与米的感知', '1米 = 100厘米', '零刻度与断尺测量', '选对长度单位'],
    labType: 'ruler',
    labTitle: '魔法直尺与断尺实验室',
    labDesc: '拖动真实刻度尺量铅笔和小恐龙！把尺子前端藏起来变成“断尺”，看看怎么量出准确长度！',
    treasureIds: ['tr-luban-ruler', 'tr-dino-tape'],
    parentGuide: {
      textbookRef: '2025新版 第二单元 / 经典版 第六单元《测量》',
      keyConcept: '建立 1 厘米（约食指指甲宽）和 1 米（约张开双臂或门宽）的真实身体尺概念；掌握 1米=100厘米 及“终点刻度 − 起点刻度 = 物体长度”。',
      commonPitfall: '用断尺测量时直接读右端刻度（如从 3cm 量到 9cm 误答 9cm）；分不清身高“1米30厘米”还是“1厘米30米”。',
      guidingQuestions: [
        '“用你的小食指比一比，1 厘米大概有多宽？黑板长度用食指量累不累？”',
        '“铅笔是从 2 厘米开始的，0 到 2 厘米这一段上面有铅笔吗？那该怎么算？”',
        '“我们数一数，从 2 厘米到 7 厘米中间一共跨过了几个 1 厘米大格？”'
      ],
      realLifeGame: '“身体尺”寻宝：带一把卷尺量出孩子的一拃（约12cm）、一步（约45cm）和身高，让孩子先用身体估测茶几和沙发，再拿卷尺验证！'
    }
  },
  {
    id: 'unit3-mult-intro',
    order: 3,
    title: '点子乘法工厂',
    subtitle: '数一数与乘法',
    emoji: '🍫',
    color: 'sun',
    bgClass: 'from-[#FFF8E1] to-[#FFEAB0]',
    accentHex: '#F59E0B',
    textbookNew: '2025新版 · 第三单元《数一数与乘法》',
    textbookClassic: '经典版 · 第三单元《数一数与乘法》',
    lessons: ['小小清点员 / 儿童乐园（同数连加→乘法）', '点子图中的乘法（横看与竖看）', '动物聚会（乘法算式的两种意义）'],
    skills: ['同数连加改写乘法', '区分几个几', '乘数×乘数=积', '点子阵横竖互换'],
    labType: 'array-dot',
    labTitle: '魔法巧克力点子工厂',
    labDesc: '亲手摆出巧克力阵列，一键 90° 旋转方块，看清为什么“3个5”和“5个3”总数一模一样！',
    treasureIds: ['tr-choco-grid', 'tr-magic-gear'],
    parentGuide: {
      textbookRef: '北师大版二年级上册 第三单元《数一数与乘法》',
      keyConcept: '体会乘法是“求几个相同加数之和”的简便运算；能从行列两个角度把同一幅点子图解释成两种含义。',
      commonPitfall: '把“3个5相加”写成 3+5，或者把 4+4+4 误当成 4×4（搞混“相同的加数”和“加数的个数”）。',
      guidingQuestions: [
        '“这道加法里每个加数都一样吗？一样的那个数是谁？它一共出现了几次？”',
        '“这排巧克力横着看是几行、每行几个？如果把盘子转一下竖着看呢？”',
        '“你能用画圆圈的方式，把 3×4 的两种不同意思都画出来吗？”'
      ],
      realLifeGame: '超市货架寻乘法：鸡蛋盒（2×5、3×5）、酸奶排（2×4）、药板、地砖，都是现成的活点子图，逛超市时比赛谁先说出两个乘法算式！'
    }
  },
  {
    id: 'unit4-times-2to5',
    order: 4,
    title: '秦简口诀林',
    subtitle: '乘法口诀（一）· 2~5的口诀',
    emoji: '🎋',
    color: 'mint',
    bgClass: 'from-[#E8FBF8] to-[#CCF4EE]',
    accentHex: '#20B2A6',
    textbookNew: '2025新版 · 第四单元《乘法口诀（一）》',
    textbookClassic: '经典版 · 第五单元《2~5的乘法口诀》',
    lessons: ['文物中的乘法口诀 / 数松果（5的口诀）', '做家务（2的口诀）', '需要几个轮子（3与4的口诀）', '回家路上（2~5口诀综合应用）'],
    skills: ['2/3/4/5乘法口诀', '一句口诀写两道算式', '顺口溜背后的加数规律', '看图列乘加/乘法'],
    labType: 'times-2to5-dots',
    labTitle: '装轮子 & 古秦简口诀工坊',
    labDesc: '给自行车、三轮车、小汽车装轮子，亲手点亮 2000 年前的《里耶秦简》乘法口诀竹简！',
    treasureIds: ['tr-qin-bamboo', 'tr-tricycle'],
    parentGuide: {
      textbookRef: '2025新版 第四单元 / 经典版 第五单元《2~5的乘法口诀》',
      keyConcept: '先经历“每次多加一个相同的数”编制口诀的过程，再熟记 2~5 口诀，并能根据一句口诀写出两道乘法算式。',
      commonPitfall: '死记硬背导致跳背卡壳，或把“三四十二”写成“三四一十二”、把“四五二十”与“四加五得九”混淆。',
      guidingQuestions: [
        '“如果忘了四五是多少，想想三五十五，再多加 1 个 5 是多少呀？”',
        '“看 5 的口诀得数个位有什么秘密？怎么只有 0 和 5 轮流出现？”',
        '“一句‘三四十二’能帮我们算哪两道乘法题？为什么‘四四十六’只能写一道？”'
      ],
      realLifeGame: '吃饭摆筷子（2的口诀）、停车场数汽车轮子（4的口诀）、拍手数五指（5的口诀），每天饭前玩 1 分钟“对口诀接龙”。'
    }
  },
  {
    id: 'unit5-direction',
    order: 5,
    title: '校园寻宝图',
    subtitle: '综合实践 · 东南西北与路线图',
    emoji: '🧭',
    color: 'violet',
    bgClass: 'from-[#F3EEFF] to-[#E3D8FF]',
    accentHex: '#7D62C9',
    textbookNew: '2025新版 · 综合实践《画校园路线图》',
    textbookClassic: '拓展衔接 · 方向与位置（东南西北）',
    lessons: ['认识东、南、西、北', '地图上的“上北下南、左西右东”', '画校园路线图与按指令寻宝'],
    skills: ['东与西相对、南与北相对', '面对某方向判断左右', '地图上北下南左西右东', '用方向和格数描述路线'],
    labType: 'campus-map',
    labTitle: '校园东南西北探险地图',
    labDesc: '拿上指南针，在魔法校园里按东、南、西、北走格子寻宝，掌握地图和现实方向的秘密！',
    treasureIds: ['tr-compass', 'tr-treasure-map'],
    parentGuide: {
      textbookRef: '2025新版北师大二上 综合实践《画校园路线图》',
      keyConcept: '能辨认现实与平面图上的东、南、西、北四个方向；知道东与西相对、南与北相对，会看“上北下南左西右东”的路线图。',
      commonPitfall: '在“A 在 B 的哪面”这类相对位置题中找错参照物！比如问“食堂在操场的北面”，孩子容易反过来以食堂为中心看。',
      guidingQuestions: [
        '“早上太阳从哪边升起？你面向东站好，背后、左手、右手分别是什么方向？”',
        '“题目问‘图书馆在教学楼的哪面’，我们要先站到谁的身上往外看呀？”（站到“在”字后面的教学楼！）',
        '“在纸上画地图时，大家约定了哪边是北？怎么用‘向东走几格’指路？”'
      ],
      realLifeGame: '客厅指南针游戏：在房间四面墙贴上东/南/西/北便签，蒙眼或原地转半圈听口令“向北走两步，再向东走一步”找藏起来的小零食！'
    }
  },
  {
    id: 'unit6-division',
    order: 6,
    title: '小熊甜品屋',
    subtitle: '分一分与除法 · 倍的认识',
    emoji: '🍓',
    color: 'coral',
    bgClass: 'from-[#FFF0F4] to-[#FFD9E5]',
    accentHex: '#E85D75',
    textbookNew: '2025新版 · 第五单元《分一分与除法》',
    textbookClassic: '经典版 · 第七单元《分一分与除法》',
    lessons: ['分物游戏 / 分水果（平均分的两种方式）', '分香蕉（认识除法算式各部分名称）', '小熊开店（用2~5口诀求商）', '快乐的动物 / 花园（认识“倍”）'],
    skills: ['等分除与包含除', '被除数÷除数=商', '用乘法口诀求商', '求几倍与求一个数的几倍'],
    labType: 'fair-share',
    labTitle: '公平分糖果 & 倍数小动物园',
    labDesc: '亲手把草莓一颗颗分进盘子感受“平均分”，再圈一圈小鸭和小猴，秒懂什么是“几倍”！',
    treasureIds: ['tr-candy-jar', 'tr-bear-apron'],
    parentGuide: {
      textbookRef: '2025新版 第五单元 / 经典版 第七单元《分一分与除法》',
      keyConcept: '理解“平均分”就是每份同样多；区分“平均分成几份”和“每几个一份”；理解除法的意义及“倍”的本质（把少的看成 1 份，多的有这样的几份）。',
      commonPitfall: '把“8 是 2 的几倍”和“8 的 2 倍是多少”弄混！另外写除法算式时容易把被除数和除数写反。',
      guidingQuestions: [
        '“这样分公平吗？怎样才算‘平均分’？”',
        '“有 12 颗糖，每 3 颗装一袋，其实就是问 12 里面有几个 3，用哪句口诀最方便？”',
        '“把小鸭的 2 只圈成 1 份，小猴的 6 只可以圈出这样的几份？所以 6 是 2 的几倍？”'
      ],
      realLifeGame: '切水果/分坚果时间：拿 12 颗蓝莓或 16 颗坚果，让孩子分别按“分给 4 个人每人几颗”和“每人分 4 颗够分给几个人”实际分一分！'
    }
  },
  {
    id: 'unit7-geometry',
    order: 7,
    title: '折纸华容殿',
    subtitle: '图形的运动（一）· 对称与华容道',
    emoji: '✂️',
    color: 'mint',
    bgClass: 'from-[#ECFBF0] to-[#D2F5DC]',
    accentHex: '#18A979',
    textbookNew: '2025新版 · 第六单元《图形的运动（一）》',
    textbookClassic: '经典版 · 第四单元《图形的变化》',
    lessons: ['折一折，做一做（轴对称与剪纸展开）', '好玩的华容道（平移与旋转现象）'],
    skills: ['辨认轴对称图形', '想象对折剪纸展开图', '区分平移与旋转', '玩转滑块华容道空间推理'],
    labType: 'symmetry-huarong',
    labTitle: '对称折纸工坊 & 好玩的华容道',
    labDesc: '在彩纸上画半边图形点击“展开”变魔术！还能亲手滑动方块，帮曹操/小车从华容道脱困！',
    treasureIds: ['tr-paper-butterfly', 'tr-huarong-seal'],
    parentGuide: {
      textbookRef: '2025新版 第六单元《图形的运动（一）》 / 经典版 第四单元《图形的变化》',
      keyConcept: '通过折剪体验轴对称（对折后两边完全重合）；结合华容道和生活实例区分平移（沿直线移动，方向不变）与旋转（绕一点转动）。',
      commonPitfall: '想象对折剪纸时搞错开口边与折痕边——剪在折痕边才会连成一整张对称图案；把摩天轮整体转动和座舱运动混为一谈。',
      guidingQuestions: [
        '“如果沿着虚线对折，左边和右边能完全严丝合缝地抱在一起吗？”',
        '“推拉窗户和电风扇扇叶，哪个是直着走（平移），哪个是绕着中心转圈（旋转）？”',
        '“华容道卡住了？看看挡路的积木需要移到哪块空位，才能给曹操让出通道？”'
      ],
      realLifeGame: '周末 5 分钟剪纸课：拿一张便签纸对折，让孩子画半颗心、半棵圣诞树或半件衣服，先猜剪开会变成什么，再真的剪开揭晓！'
    }
  },
  {
    id: 'unit8-times-6to9',
    order: 8,
    title: '西游九九山',
    subtitle: '乘法口诀（二）· 6~9的口诀',
    emoji: '🐉',
    color: 'sun',
    bgClass: 'from-[#FFF4E0] to-[#FFE0AA]',
    accentHex: '#E07A00',
    textbookNew: '2025新版 · 第七单元《乘法口诀（二）》',
    textbookClassic: '经典版 · 第八单元《6~9的乘法口诀》',
    lessons: ['有多少张贴画（6的口诀与拆点子推算）', '《西游记》中的乘法口诀（7的口诀）', '有多少无人机 / 买球（8与9的口诀）', '做个乘法表（发现乘法表秘密）'],
    skills: ['6/7/8/9乘法口诀', '用拆点子法推算难记口诀', '9的口诀与整十减己规律', '探索9×9乘法表规律'],
    labType: 'times-6to9-split',
    labTitle: '一刀切拆口诀 & 9×9秘密表',
    labDesc: '忘记 7×8 怎么办？一刀把点子阵切成 7×5 和 7×3，马上推出来！还能点亮整张 9×9 秘密乘法表！',
    treasureIds: ['tr-monkey-staff', 'tr-nine-table'],
    parentGuide: {
      textbookRef: '2025新版 第七单元 / 经典版 第八单元《6~9的乘法口诀》',
      keyConcept: '不仅会背 6~9 的口诀，更要学会“推算策略”（如 6×7 = 6×5 + 6×2，9×n = 10×n − n），这是高年级乘法分配律的启蒙种子！',
      commonPitfall: '6×7、6×8、7×8、7×9、8×9 这 5 句最容易混淆（比如七八五十四、六八四十二）。',
      guidingQuestions: [
        '“忘了 7×8 别慌！你能把它切成哪两块你会算的乘法？”',
        '“看看 9 的口诀：18、27、36、45…十位和个位加起来都是几？它离整十差几？”',
        '“孙悟空在炼丹炉里待了七七多少天？遇到妖怪不管三七多少？”'
      ],
      realLifeGame: '扑克牌“乘法翻翻乐”：抽出 6~9 和 2~9 的牌，家长孩子各翻一张，先喊出乘积者收牌！谁卡壳了就一起用“一刀切法”现场推出来。'
    }
  },
  {
    id: 'unit9-shopping',
    order: 9,
    title: '欢乐购物城',
    subtitle: '乘除法应用（一）· 人民币购物',
    emoji: '🛒',
    color: 'sky',
    bgClass: 'from-[#EAF5FF] to-[#D6E8FF]',
    accentHex: '#2F80ED',
    textbookNew: '2025新版 · 第八单元《乘除法的应用（一）》+ 综合实践《参加欢乐购物活动》',
    textbookClassic: '经典版 · 第二单元《购物》+ 第九单元《除法》',
    lessons: ['长颈鹿与小鸟（6~9口诀求商与分组）', '农家小院（看图提取信息综合解决乘除问题）', '认识元角分（1元=10角，1角=10分）', '模拟购物：多种付钱方案与找零'],
    skills: ['用6~9口诀求商', '乘除法综合决策', '元角分换算与计算', '多种凑钱付款与找零'],
    labType: 'cash-register',
    labTitle: '迷你超市收银台（元角分付款与找零）',
    labDesc: '亲手拿出 10元、5元、1元、5角、1角 付钱买玩具，发现凑钱的 N 种方法，还能帮小鸟分房子！',
    treasureIds: ['tr-coin-piggy', 'tr-giraffe-house'],
    parentGuide: {
      textbookRef: '2025新版 第八单元 + 综合实践《欢乐购物》 / 经典版 第二单元 + 第九单元',
      keyConcept: '熟练用 6~9 口诀求商解决分组与购物决策；认识人民币面值及 1元=10角、1角=10分，能完成生活付钱与找零。',
      commonPitfall: '电子支付时代孩子缺乏真实钱币手感，常把“1元5角”写成“15元”，或付 10 元买 6元5角 时找零多算 1 元（误答 4元5角）。',
      guidingQuestions: [
        '“买 6元5角 的铅笔盒，付了 10 元，先把 10 元拆成 9元 和 10角，元减元、角减角还剩多少？”',
        '“除了拿 1张5元+1张1元，还能怎么凑出 6 元钱？”',
        '“42 只小鸟，每间房子住 6 只，想 6 乘几等于 42 就能算出需要几间房！”'
      ],
      realLifeGame: '周末给孩子 20 元真现金（含 10元、5元、1元、5角）去便利店买两样东西，让孩子自己提前算好大概找回多少钱，再核对小票！'
    }
  },
  {
    id: 'olympiad',
    order: 10,
    title: '奥数星辰塔',
    subtitle: '思维提优 · 8大奥数启蒙馆',
    emoji: '🌟',
    color: 'violet',
    bgClass: 'from-[#F5EDFF] to-[#E5D4FF]',
    accentHex: '#7354C4',
    textbookNew: '二年级上册同步思维提优 · 8大经典奥数专题',
    textbookClassic: '紧扣教材加减/测量/乘除/图形的思维拔高与巧解',
    lessons: ['天平代换（等量代换）', '锯木植树（间隔问题）', '公平搬砖（移多补少）', '竖式侦探（虫食算竖式谜）', '绳尺奇想（重叠与对折）', '巧算魔法（凑整与拆数）', '排队时光（排队与还原倒推）', '魔法数阵（数阵图与巧填符号）'],
    skills: ['画图建模思维', '等量代换启蒙', '一一对应间隔观', '逆向推理与巧算'],
    labType: 'balance-scale',
    labTitle: '思维提优互动实验室',
    labDesc: '拒绝死记公式！用天平称重、咔嚓锯木头、公平搬积木、魔法数阵，像侦探一样爱上思考！',
    treasureIds: ['tr-star-crown', 'tr-detective-glass'],
    parentGuide: {
      textbookRef: '紧扣北师大二年级上册各单元核心能力的思维拓展与奥数启蒙',
      keyConcept: '二年级思维提优的核心不是背诵公式，而是学会“画图翻译题目”“动手操作发现规律”“逆向反推”三大思维武器。',
      commonPitfall: '家长一上来直接教“锯木头段数=次数+1”“移多补少=(大-小)÷2”等公式，孩子换个问法立刻懵掉。',
      guidingQuestions: [
        '“先别急着背公式，我们在纸上（或屏幕动画里）把这件事画出来看看！”',
        '“如果把数字变小一点，比如只锯 1 刀、只种 2 棵树，结果是多少？发现了什么规律？”',
        '“你做对了！能当一回小老师，把你的思考过程讲给爸爸/妈妈听吗？”'
      ],
      realLifeGame: '每天睡前 1 道“口头思维小谜语”（比如爬楼梯、分糖果、天平换动物），孩子讲出思路比答对更值得表扬！'
    }
  }
];

export const OLYMPIAD_HALLS: OlympiadHallMeta[] = [
  {
    id: 'balance',
    title: '天平代换馆',
    subtitle: '等量代换 · 代数思维启蒙',
    emoji: '⚖️',
    color: 'violet',
    linkedUnit: '衔接：乘法意义 / 人民币换算',
    labType: 'balance-scale',
    treasureId: 'tr-gold-scale',
    coreIdea: '相等的东西可以互相“变身替换”，把两个未知变成一个未知！',
    parentGuide: {
      textbookRef: '奥数启蒙：等量代换（对应二上乘法与换算）',
      keyConcept: '学会用中间桥梁（如 1只熊=3只兔，1只兔=2只猴）或用整体替换（○=△+△）求解未知图形。',
      commonPitfall: '看到两步换算直接用加法（如把 3 和 2 相加得 5，而不是 3 个 2 相乘得 6）。',
      guidingQuestions: [
        '“1 只小兔可以变身成几只小猴？那 3 只小兔一共能变身成多少只小猴？”',
        '“天平左边有 1 个圆和 2 个三角，如果把圆也变身成三角，左边一共有几个三角？”'
      ],
      realLifeGame: '积木换换乐：约定 1 块大积木=2 块中积木，1 块中积木=3 块小积木，让孩子算 2 块大积木能换几块小积木。'
    }
  },
  {
    id: 'interval',
    title: '锯木植树馆',
    subtitle: '间隔问题 · 锯木/种树/爬楼',
    emoji: '🪵',
    color: 'mint',
    linkedUnit: '衔接：测量 / 乘除法应用',
    labType: 'interval-saw',
    treasureId: 'tr-magic-saw',
    coreIdea: '看清“点”和“段”的差 1 秘密：锯的次数比段数少 1，爬的层数 = 终点楼层 − 1！',
    parentGuide: {
      textbookRef: '奥数启蒙：间隔问题（锯木头、植树、爬楼梯、敲钟）',
      keyConcept: '借助一一对应，分清“物体数”与“间隔数”的区别，绝不死背公式，永远用小例子画图验证。',
      commonPitfall: '锯成 5 段以为要锯 5 次；从 1 楼走到 4 楼以为走了 4 层楼梯。',
      guidingQuestions: [
        '“拿手指当木头：在中间切 1 刀分成几段？切 2 刀呢？那分成 5 段需要切几刀？”',
        '“从 1 楼到 2 楼要爬几层楼梯？1 楼需要爬楼梯吗？所以从 1 楼到 5 楼爬了几层？”'
      ],
      realLifeGame: '回家爬楼梯数层数，或吃香肠/黄瓜时让孩子先猜“切 4 刀会变成几小块”，切完亲自数！'
    }
  },
  {
    id: 'equalize',
    title: '公平搬砖馆',
    subtitle: '移多补少 · 画图找相差数',
    emoji: '🧱',
    color: 'coral',
    linkedUnit: '衔接：100以内加减 / 平均分',
    labType: 'equalize-blocks',
    treasureId: 'tr-fair-hat',
    coreIdea: '把多出来的那一段“切一半”给少的，两边就刚好一样多！相差数 = 移动数 × 2。',
    parentGuide: {
      textbookRef: '奥数启蒙：移多补少（正推与逆推）',
      keyConcept: '理解总数不变时，移动 1 个会让两者的差距缩小 2 个（一个少 1，另一个多 1）。',
      commonPitfall: '把相差数全部给了对方（比如 14 和 6 差 8，错把 8 全给弟弟，结果变成 6 和 14）。',
      guidingQuestions: [
        '“如果把哥哥多出来的 8 块全给弟弟，会怎么样？（两人的数量反过来了！）”',
        '“所以多出来的 8 块该怎么分，才能让两人站在一样高的台阶上？”'
      ],
      realLifeGame: '分扑克牌/乐高块：手里一边放 10 块、一边放 4 块，让孩子一块一块挪，边挪边观察差距每次变化了几个。'
    }
  },
  {
    id: 'vertical-puzzle',
    title: '竖式侦探馆',
    subtitle: '竖式谜 · 进退位逆向推理',
    emoji: '🕵️',
    color: 'sky',
    linkedUnit: '衔接：第一单元100以内竖式',
    labType: 'vertical-puzzle',
    treasureId: 'tr-detective-glass',
    coreIdea: '像侦探破案一样从个位或最高位找突破口，别忘了检查隐藏的进位“1”和退位点！',
    parentGuide: {
      textbookRef: '奥数启蒙：加减法竖式谜（虫食算）',
      keyConcept: '综合锻炼进位加法、退位减法的逆向思考能力，学会“找突破口”和“填完代入验算”。',
      commonPitfall: '看到个位 8 + □ 的末位是 3，说“8 加什么都不可能变小成 3 呀！”（忘了满十进一变成 13）。',
      guidingQuestions: [
        '“个位上 7 加一个数，结果个位变小成了 2，那它们加起来其实是几？十位要记得加谁？”',
        '“填完所有方框后，我们从头到尾当成一道普通竖式再算一遍检验！”'
      ],
      realLifeGame: '拿一张草稿纸写一道两位数加法竖式，用手遮住其中 2 个数字，父子轮流当小侦探猜被盖住的数字。'
    }
  },
  {
    id: 'overlap-fold',
    title: '绳尺奇想馆',
    subtitle: '重叠拼接 · 对折剪绳 · 断尺',
    emoji: '🎀',
    color: 'sun',
    linkedUnit: '衔接：第二单元测量 / 第六单元对折',
    labType: 'ruler',
    treasureId: 'tr-ribbon-knot',
    coreIdea: '重叠的部分被算了两次要减去一次；绳子对折剪断看弯折处有几个！',
    parentGuide: {
      textbookRef: '奥数启蒙：重叠问题、对折剪绳与断尺测量',
      keyConcept: '建立初步的容斥直觉（总长 = 甲 + 乙 − 重叠部分）和空间折叠想象力。',
      commonPitfall: '两根木条钉在一起总长直接相加，忘记减去重叠部分；对折 1 次剪一刀误以为分成 2 段（实际是 3 段）。',
      guidingQuestions: [
        '“把两根铅笔首尾重叠贴在一起，中间那段重叠的地方被我们数了几次？”',
        '“拿一根鞋带对折一次，在中间比划剪一刀，看折弯的那个头连着还是断了？”'
      ],
      realLifeGame: '用两张 10 厘米长的纸条粘成一条长纸带，如果重叠 2 厘米，让孩子先猜再拿尺子量，印象深刻一辈子！'
    }
  },
  {
    id: 'smart-calc',
    title: '巧算魔法馆',
    subtitle: '凑整好朋友 · 乘法拆数巧算',
    emoji: '✨',
    color: 'coral',
    linkedUnit: '衔接：加减法 / 乘加乘减',
    labType: 'times-6to9-split',
    treasureId: 'tr-magic-wand',
    coreIdea: '找“凑整好朋友”（如 28 和 12）、多加几就减几，以及把乘加合并成整组乘法！',
    parentGuide: {
      textbookRef: '奥数启蒙：加减巧算（凑整/基准数）与乘法拆合巧算',
      keyConcept: '培养数感！看到 19 想到 20−1，看到 3 个 7 加 2 个 7 想到 5 个 7，灵活变形远比死算强。',
      commonPitfall: '用凑整法算 `45 + 19` 时变成 `45 + 20 + 1`（多加了 1 却又加了 1，方向反了）。',
      guidingQuestions: [
        '“哪两个数的个位加起来刚好凑成 10？它们是一对好朋友，我们先让谁牵手？”',
        '“19 离 20 只差 1，如果我们先豪爽地多加了 1，最后要还回去还是再加 1？”',
        '“5×7 + 7 可以看成 5 个 7 再多加 1 个 7，一共是几个 7？”'
      ],
      realLifeGame: '找凑十好朋友：出门看车牌号里的数字，比赛谁最快把 3~4 个数字凑整加起来！'
    }
  },
  {
    id: 'queue-revert',
    title: '排队时光馆',
    subtitle: '排队问题 · 倒推时光机',
    emoji: '🐾',
    color: 'sky',
    linkedUnit: '衔接：加减法应用 / 乘除互逆',
    labType: 'number-grid',
    treasureId: 'tr-hourglass',
    coreIdea: '排队画圆点标主角：看到“第几”别重复数，看到“有几个”别漏掉自己！还原问题从最后一步倒着走！',
    parentGuide: {
      textbookRef: '奥数启蒙：排队重叠问题 & 还原（倒推）问题',
      keyConcept: '分清基数（前面有 4 人，不含自己）与序数（从前往后排第 4，含自己）；理解加减互逆、乘半互逆的倒推思想。',
      commonPitfall: '把“前面有 4 人，后面有 5 人”算成 4+5=9（忘了加自己）；把“从前数第 4，从后数第 5”算成 4+5=9（自己数了两遍没减 1）。',
      guidingQuestions: [
        '“我们来画一排小圆圈，把主角涂成小红点！‘前面有 4 人’包含小红点自己吗？”',
        '“小猴吃掉一半还剩 6 个桃，说明吃掉的那一半也是几个？把时光倒流合起来是多少？”'
      ],
      realLifeGame: '拿 7~8 个玩偶或积木排成一队，指定一个小熊当主角，亲自数一数“它前面有几个”“从左数它排第几”。'
    }
  },
  {
    id: 'number-grid',
    title: '魔法数阵馆',
    subtitle: '三角形数阵图 · 巧填符号',
    emoji: '🔮',
    color: 'violet',
    linkedUnit: '衔接：加减乘除综合推理',
    labType: 'number-grid',
    treasureId: 'tr-star-crown',
    coreIdea: '数阵图的秘密藏在“角落/中心重叠格”里！先定公共格，再凑每条边！',
    parentGuide: {
      textbookRef: '奥数启蒙：辐射型/封闭型数阵图 & 巧填运算符号',
      keyConcept: '培养全局眼光、有序列举和试错调整的韧性，不害怕尝试，在调整中找到数学平衡美感。',
      commonPitfall: '没有策略地乱填，一出错就气馁。引导孩子发现“角上的数字被两条边共用”这个妙招！',
      guidingQuestions: [
        '“看这条边已经有两个数了，还差多少才能凑成目标和？”',
        '“三角形三个角上的数最厉害，因为它们同时帮两条边干活！如果放大的数在角上，每条边的和会变大还是变小？”'
      ],
      realLifeGame: '拿 1~6 六张扑克牌在桌上摆成三角形，每边 3 张，挑战让每条边相加都等于 9、10、11、12！'
    }
  }
];

export function getUnitById(id: string): UnitMeta {
  return CURRICULUM_UNITS.find((u) => u.id === id) ?? CURRICULUM_UNITS[0];
}

export function getOlympiadHallById(id: string): OlympiadHallMeta {
  return OLYMPIAD_HALLS.find((h) => h.id === id) ?? OLYMPIAD_HALLS[0];
}

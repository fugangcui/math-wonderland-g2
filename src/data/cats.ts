export type PetCategory = 'cat' | 'dog' | 'sheep' | 'squirrel' | 'duck' | 'snowman' | 'more';

export interface PetCategoryMeta {
  id: PetCategory;
  label: string;
  shortLabel: string;
  emoji: string;
  heroGradient: string;
  activeChipClass: string;
}

export const PET_CATEGORIES: PetCategoryMeta[] = [
  {
    id: 'cat',
    label: '小猫家族',
    shortLabel: '小猫',
    emoji: '🐱',
    heroGradient: 'from-[#FFFDF7] via-[#FFF6E5] to-[#FFEED8]',
    activeChipClass: 'bg-[#FF7A59] text-white border-[#FF7A59]'
  },
  {
    id: 'dog',
    label: '汪汪小狗',
    shortLabel: '小狗',
    emoji: '🐶',
    heroGradient: 'from-[#FFFDF7] via-[#FFF7E0] to-[#FFE8BD]',
    activeChipClass: 'bg-[#E69200] text-white border-[#E69200]'
  },
  {
    id: 'sheep',
    label: '软萌小羊',
    shortLabel: '小羊',
    emoji: '🐑',
    heroGradient: 'from-[#FBFFF8] via-[#F1FCEB] to-[#E3F7DC]',
    activeChipClass: 'bg-[#3EA35D] text-white border-[#3EA35D]'
  },
  {
    id: 'squirrel',
    label: '小松鼠',
    shortLabel: '小松鼠',
    emoji: '🐿️',
    heroGradient: 'from-[#FFFDF7] via-[#FFF2E0] to-[#FADEC0]',
    activeChipClass: 'bg-[#C46A2B] text-white border-[#C46A2B]'
  },
  {
    id: 'duck',
    label: '小鸭子',
    shortLabel: '小鸭子',
    emoji: '🦆',
    heroGradient: 'from-[#FFFDF4] via-[#FFF9DB] to-[#E6FAF3]',
    activeChipClass: 'bg-[#20B2A6] text-white border-[#20B2A6]'
  },
  {
    id: 'snowman',
    label: '小雪人',
    shortLabel: '小雪人',
    emoji: '⛄',
    heroGradient: 'from-[#F7FCFF] via-[#EAF6FF] to-[#DCEEFF]',
    activeChipClass: 'bg-[#3E9CE6] text-white border-[#3E9CE6]'
  },
  {
    id: 'more',
    label: '更多萌宠',
    shortLabel: '更多萌宠',
    emoji: '🐰',
    heroGradient: 'from-[#FCFFF9] via-[#EEFBF2] to-[#E5F6FF]',
    activeChipClass: 'bg-[#7D62C9] text-white border-[#7D62C9]'
  }
];

export interface CatBuddy {
  id: string;
  category: PetCategory;
  emoji: string;
  name: string;
  breedCn: string;
  personality: string;
  photo: string;
  accentBg: string;
  accentBorder: string;
  unlockStars: number;
  cheerLine: string;
}

export type PetBuddy = CatBuddy;

export const CAT_BUDDIES: CatBuddy[] = [
  // =============== 🐱 小猫家族 (12) ===============
  {
    id: 'orange-kitten',
    category: 'cat',
    emoji: '🐱',
    name: '橘团子',
    breedCn: '小橘猫',
    personality: '爱数小鱼干的暖心计算搭子',
    photo: 'cats/orange-kitten.jpg',
    accentBg: 'bg-[#FFF3DF]',
    accentBorder: 'border-[#F7C58B]',
    unlockStars: 0,
    cheerLine: '喵～画图想一想，数学题一点都不难！'
  },
  {
    id: 'ragdoll',
    category: 'cat',
    emoji: '🐱',
    name: '棉花糖',
    breedCn: '布偶猫',
    personality: '温柔耐心的几何小仙女',
    photo: 'cats/ragdoll.jpg',
    accentBg: 'bg-[#EEF6FF]',
    accentBorder: 'border-[#B5D6FA]',
    unlockStars: 0,
    cheerLine: '慢慢审题不着急，棉花糖陪你一步步推～'
  },
  {
    id: 'british-blue',
    category: 'cat',
    emoji: '🐱',
    name: '蓝莓酱',
    breedCn: '英短蓝猫',
    personality: '沉稳细心的验算小能手',
    photo: 'cats/british-blue.jpg',
    accentBg: 'bg-[#F0F4F8]',
    accentBorder: 'border-[#C2D0DE]',
    unlockStars: 0,
    cheerLine: '算完倒推验算一遍，满星稳稳到手！'
  },
  {
    id: 'siamese',
    category: 'cat',
    emoji: '🐱',
    name: '可可豆',
    breedCn: '暹罗猫',
    personality: '机灵好问的奥数小侦探',
    photo: 'cats/siamese.jpg',
    accentBg: 'bg-[#F7EFE6]',
    accentBorder: 'border-[#DCC3A8]',
    unlockStars: 0,
    cheerLine: '哇！你发现这道题隐藏的规律了吗？'
  },
  {
    id: 'cow-kitten',
    category: 'cat',
    emoji: '🐱',
    name: '奥利奥',
    breedCn: '奶牛小猫',
    personality: '古灵精怪的速算小旋风',
    photo: 'cats/cow-kitten.jpg',
    accentBg: 'bg-[#F5F5F7]',
    accentBorder: 'border-[#D1D5DB]',
    unlockStars: 0,
    cheerLine: '凑整好朋友牵牵手，口算快得像闪电！'
  },
  {
    id: 'fluffy-grey',
    category: 'cat',
    emoji: '🐱',
    name: '灰团团',
    breedCn: '长毛灰猫',
    personality: '毛茸茸的分数切饼大师',
    photo: 'cats/fluffy-grey.jpg',
    accentBg: 'bg-[#F3EFFA]',
    accentBorder: 'border-[#D4C7F0]',
    unlockStars: 0,
    cheerLine: '平均分清楚，分数和比例一眼看穿！'
  },
  {
    id: 'bengal-highfive',
    category: 'cat',
    emoji: '🐱',
    name: '小老虎',
    breedCn: '虎斑豹猫',
    personality: '每闯一关都要击掌庆祝',
    photo: 'cats/bengal-highfive.jpg',
    accentBg: 'bg-[#FFF1E6]',
    accentBorder: 'border-[#F2B88D]',
    unlockStars: 0,
    cheerLine: '击个掌！又攻克了一座数学魔法岛！'
  },
  {
    id: 'fold-kitten',
    category: 'cat',
    emoji: '🐱',
    name: '布丁',
    breedCn: '折耳小猫',
    personality: '最喜欢解方程和天平推理',
    photo: 'cats/fold-kitten.jpg',
    accentBg: 'bg-[#FFF8E4]',
    accentBorder: 'border-[#F0D68C]',
    unlockStars: 0,
    cheerLine: '天平两边保持平衡，未知数 x 自己跑出来！'
  },
  {
    id: 'leaf-kitten',
    category: 'cat',
    emoji: '🐱',
    name: '森森',
    breedCn: '花园虎斑',
    personality: '在树荫下探索测量与周长面积',
    photo: 'cats/leaf-kitten.jpg',
    accentBg: 'bg-[#E9F9F1]',
    accentBorder: 'border-[#A7E3C6]',
    unlockStars: 0,
    cheerLine: '量一量、剪一剪，几何图形活起来啦！'
  },
  {
    id: 'cream-blue',
    category: 'cat',
    emoji: '🐱',
    name: '芝士',
    breedCn: '奶油蓝眼猫',
    personality: '软萌的错题守护者',
    photo: 'cats/cream-blue.jpg',
    accentBg: 'bg-[#FFF5EC]',
    accentBorder: 'border-[#F4CFAF]',
    unlockStars: 0,
    cheerLine: '错题不是扣分，是找到提分宝藏的地图！'
  },
  {
    id: 'tabby-tiny',
    category: 'cat',
    emoji: '🐱',
    name: '芝麻糊',
    breedCn: '小狸花',
    personality: '中华田园学霸猫，最擅鸡兔同笼',
    photo: 'cats/tabby-tiny.jpg',
    accentBg: 'bg-[#F2F0EC]',
    accentBorder: 'border-[#D5CFC6]',
    unlockStars: 0,
    cheerLine: '用假设法想一想，难题秒变送分题！'
  },
  {
    id: 'calico-duo',
    category: 'cat',
    emoji: '🐱',
    name: '花花&点点',
    breedCn: '三花双宝',
    personality: '双倍好运，陪你玩转压轴题',
    photo: 'cats/calico-duo.jpg',
    accentBg: 'bg-[#FFF0F5]',
    accentBorder: 'border-[#F5BDD1]',
    unlockStars: 0,
    cheerLine: '两只小猫一起给你加油，你是小小数学家！'
  },

  // =============== 🐶 汪汪小狗 (3) ===============
  {
    id: 'dog-corgi',
    category: 'dog',
    emoji: '🐶',
    name: '豆包',
    breedCn: '小柯基',
    personality: '摇着小尾巴陪你冲刺口算关',
    photo: 'pets/corgi-puppy.jpg',
    accentBg: 'bg-[#FFF4DF]',
    accentBorder: 'border-[#F2C379]',
    unlockStars: 0,
    cheerLine: '汪汪！豆包最佩服认真读题的小朋友啦！'
  },
  {
    id: 'dog-shiba',
    category: 'dog',
    emoji: '🐶',
    name: '旺财',
    breedCn: '微笑柴犬',
    personality: '永远带着灿烂笑容的元气学伴',
    photo: 'pets/shiba-smile.jpg',
    accentBg: 'bg-[#FFF2DE]',
    accentBorder: 'border-[#EBB471]',
    unlockStars: 0,
    cheerLine: '答对一题摇摇尾巴，今天也要满星过关哦！'
  },
  {
    id: 'dog-golden',
    category: 'dog',
    emoji: '🐶',
    name: '蛋黄',
    breedCn: '金毛宝宝',
    personality: '暖烘烘的大暖男，做错也温柔鼓励',
    photo: 'pets/golden-puppy.jpg',
    accentBg: 'bg-[#FFF7E2]',
    accentBorder: 'border-[#F0CE7A]',
    unlockStars: 0,
    cheerLine: '别怕难，蛋黄蹲在旁边等你慢慢算出来～'
  },

  // =============== 🐑 软萌小羊 (2) ===============
  {
    id: 'sheep-smile',
    category: 'sheep',
    emoji: '🐑',
    name: '咩咩',
    breedCn: '微笑小羊',
    personality: '爱笑软绵绵，慢慢陪你把每题想透',
    photo: 'pets/smiling-lamb.jpg',
    accentBg: 'bg-[#F2FBEF]',
    accentBorder: 'border-[#B4E0AD]',
    unlockStars: 0,
    cheerLine: '咩～别着急，一步一步算，小羊陪你稳稳拿满星！'
  },
  {
    id: 'sheep-meadow',
    category: 'sheep',
    emoji: '🐑',
    name: '云朵羊',
    breedCn: '草地小羊',
    personality: '在青草地上排排站，擅长画图解应用题',
    photo: 'pets/meadow-lamb.jpg',
    accentBg: 'bg-[#EEF9EA]',
    accentBorder: 'border-[#A7D99F]',
    unlockStars: 0,
    cheerLine: '像数草地上的小羊一样画个图，难题一下就明白啦！'
  },

  // =============== 🐿️ 小松鼠 (2) ===============
  {
    id: 'squirrel-red',
    category: 'squirrel',
    emoji: '🐿️',
    name: '果果',
    breedCn: '小红松鼠',
    personality: '爱数松果的囤粮算账小天才',
    photo: 'pets/red-squirrel.jpg',
    accentBg: 'bg-[#FFF1E2]',
    accentBorder: 'border-[#E7B584]',
    unlockStars: 0,
    cheerLine: '咔嚓咔嚓！把大问题拆成小松果，一颗颗解决！'
  },
  {
    id: 'squirrel-chipmunk',
    category: 'squirrel',
    emoji: '🐿️',
    name: '条纹宝',
    breedCn: '小花栗鼠',
    personality: '鼓着腮帮子专攻找规律与植树题',
    photo: 'pets/chipmunk.jpg',
    accentBg: 'bg-[#F8EFE4]',
    accentBorder: 'border-[#D9BE9D]',
    unlockStars: 0,
    cheerLine: '背上的条纹都有规律，这道题的规律也难不倒你！'
  },

  // =============== 🦆 小鸭子 (2) ===============
  {
    id: 'duck-yellow',
    category: 'duck',
    emoji: '🦆',
    name: '嘎嘎',
    breedCn: '毛绒小黄鸭',
    personality: '软乎乎的排队与间隔问题小达人',
    photo: 'pets/yellow-duckling.jpg',
    accentBg: 'bg-[#FFF9DC]',
    accentBorder: 'border-[#F3D86B]',
    unlockStars: 0,
    cheerLine: '嘎嘎～排好小队伍数一数，别漏掉自己哦！'
  },
  {
    id: 'duck-swim',
    category: 'duck',
    emoji: '🦆',
    name: '波波',
    breedCn: '戏水小鸭',
    personality: '在池塘里划水思考相遇与行程问题',
    photo: 'pets/swim-duckling.jpg',
    accentBg: 'bg-[#E8FBF6]',
    accentBorder: 'border-[#9ADFD0]',
    unlockStars: 0,
    cheerLine: '噗通！画出线段小水波，行程应用题一眼懂！'
  },

  // =============== ⛄ 小雪人 (2) ===============
  {
    id: 'snowman-scarf',
    category: 'snowman',
    emoji: '⛄',
    name: '雪宝',
    breedCn: '蓝围巾雪人',
    personality: '雪地里的冷静推理大师，专克正负数',
    photo: 'pets/scarf-snowman.jpg',
    accentBg: 'bg-[#EAF6FF]',
    accentBorder: 'border-[#A7D5FA]',
    unlockStars: 0,
    cheerLine: '零下几度我最熟！冷静想一想，冰雪聪明就是你！'
  },
  {
    id: 'snowman-redhat',
    category: 'snowman',
    emoji: '⛄',
    name: '团团雪',
    breedCn: '红帽小雪人',
    personality: '圆滚滚爱研究圆周长与圆柱圆锥',
    photo: 'pets/redhat-snowman.jpg',
    accentBg: 'bg-[#EEF5FF]',
    accentBorder: 'border-[#B6CCF7]',
    unlockStars: 0,
    cheerLine: '滚个大雪球！圆的周长和面积记得乘 π 哦！'
  },

  // =============== 🐰 更多萌宠 (4) ===============
  {
    id: 'more-bunny',
    category: 'more',
    emoji: '🐰',
    name: '糯米',
    breedCn: '垂耳小兔',
    personality: '爱窝在书架旁做鸡兔同笼的学霸兔',
    photo: 'pets/lop-bunny.jpg',
    accentBg: 'bg-[#FFF4EC]',
    accentBorder: 'border-[#F2C7AD]',
    unlockStars: 0,
    cheerLine: '竖起长耳朵认真读题，鸡兔同笼我最拿手！'
  },
  {
    id: 'more-panda',
    category: 'more',
    emoji: '🐼',
    name: '滚滚',
    breedCn: '大熊猫宝宝',
    personality: '稳坐竹林的压轴奥数小国宝',
    photo: 'pets/panda-cub.jpg',
    accentBg: 'bg-[#EEF9F1]',
    accentBorder: 'border-[#A8DFB8]',
    unlockStars: 0,
    cheerLine: '吃口竹子慢思考，稳扎稳打拿满分！'
  },
  {
    id: 'more-penguin',
    category: 'more',
    emoji: '🐧',
    name: '胖墩',
    breedCn: '毛绒小企鹅',
    personality: '摇摇摆摆爱玩几何图形与对称轴',
    photo: 'pets/penguin-chick.jpg',
    accentBg: 'bg-[#EEF4FA]',
    accentBorder: 'border-[#BCCEE3]',
    unlockStars: 0,
    cheerLine: '拍拍小翅膀！左右对称想清楚，几何超好玩！'
  },
  {
    id: 'more-hamster',
    category: 'more',
    emoji: '🐹',
    name: '米粒',
    breedCn: '吃瓜小仓鼠',
    personality: '抱着青提帮孩子守住每一分细节',
    photo: 'pets/grape-hamster.jpg',
    accentBg: 'bg-[#FFF6E6]',
    accentBorder: 'border-[#EFCF99]',
    unlockStars: 0,
    cheerLine: '单位有没有换算？小数点别看丢，米粒提醒你！'
  }
];

export const PET_BUDDIES = CAT_BUDDIES;

export function getCatBuddyById(id?: string): CatBuddy {
  return CAT_BUDDIES.find((c) => c.id === id) ?? CAT_BUDDIES[0];
}

export function getPetCategoryMeta(category: PetCategory): PetCategoryMeta {
  return PET_CATEGORIES.find((c) => c.id === category) ?? PET_CATEGORIES[0];
}

export function getNextCatBuddy(currentId?: string): CatBuddy {
  const cur = getCatBuddyById(currentId);
  const sameCategory = CAT_BUDDIES.filter((c) => c.category === cur.category);
  if (sameCategory.length > 1) {
    const idx = sameCategory.findIndex((c) => c.id === cur.id);
    return sameCategory[(idx + 1) % sameCategory.length];
  }
  const idx = CAT_BUDDIES.findIndex((c) => c.id === cur.id);
  return CAT_BUDDIES[(idx + 1) % CAT_BUDDIES.length];
}

export function pickBuddyForCategory(category: PetCategory, currentId?: string): CatBuddy {
  const list = CAT_BUDDIES.filter((c) => c.category === category);
  if (list.length === 0) return CAT_BUDDIES[0];
  const curIdx = list.findIndex((c) => c.id === currentId);
  if (curIdx >= 0) {
    return list[(curIdx + 1) % list.length];
  }
  return list[0];
}

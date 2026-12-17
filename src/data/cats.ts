export interface CatBuddy {
  id: string;
  name: string;
  breedCn: string;
  personality: string;
  photo: string;
  accentBg: string;
  accentBorder: string;
  unlockStars: number;
  cheerLine: string;
}

export const CAT_BUDDIES: CatBuddy[] = [
  {
    id: 'orange-kitten',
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
    name: '奥利奥',
    breedCn: '奶牛小猫',
    personality: '古灵精怪的速算小旋风',
    photo: 'cats/cow-kitten.jpg',
    accentBg: 'bg-[#F5F5F7]',
    accentBorder: 'border-[#D1D5DB]',
    unlockStars: 3,
    cheerLine: '凑整好朋友牵牵手，口算快得像闪电！'
  },
  {
    id: 'fluffy-grey',
    name: '灰团团',
    breedCn: '长毛灰猫',
    personality: '毛茸茸的分数切饼大师',
    photo: 'cats/fluffy-grey.jpg',
    accentBg: 'bg-[#F3EFFA]',
    accentBorder: 'border-[#D4C7F0]',
    unlockStars: 6,
    cheerLine: '平均分清楚，分数和比例一眼看穿！'
  },
  {
    id: 'bengal-highfive',
    name: '小老虎',
    breedCn: '虎斑豹猫',
    personality: '每闯一关都要击掌庆祝',
    photo: 'cats/bengal-highfive.jpg',
    accentBg: 'bg-[#FFF1E6]',
    accentBorder: 'border-[#F2B88D]',
    unlockStars: 10,
    cheerLine: '击个掌！又攻克了一座数学魔法岛！'
  },
  {
    id: 'fold-kitten',
    name: '布丁',
    breedCn: '折耳小猫',
    personality: '最喜欢解方程和天平推理',
    photo: 'cats/fold-kitten.jpg',
    accentBg: 'bg-[#FFF8E4]',
    accentBorder: 'border-[#F0D68C]',
    unlockStars: 15,
    cheerLine: '天平两边保持平衡，未知数 x 自己跑出来！'
  },
  {
    id: 'leaf-kitten',
    name: '森森',
    breedCn: '花园虎斑',
    personality: '在树荫下探索测量与周长面积',
    photo: 'cats/leaf-kitten.jpg',
    accentBg: 'bg-[#E9F9F1]',
    accentBorder: 'border-[#A7E3C6]',
    unlockStars: 20,
    cheerLine: '量一量、剪一剪，几何图形活起来啦！'
  },
  {
    id: 'cream-blue',
    name: '芝士',
    breedCn: '奶油蓝眼猫',
    personality: '像芝士一样软萌的错题守护者',
    photo: 'cats/cream-blue.jpg',
    accentBg: 'bg-[#FFF5EC]',
    accentBorder: 'border-[#F4CFAF]',
    unlockStars: 28,
    cheerLine: '错题不是扣分，是找到提分宝藏的地图！'
  },
  {
    id: 'tabby-tiny',
    name: '芝麻糊',
    breedCn: '小狸花',
    personality: '中华田园学霸猫，最擅鸡兔同笼',
    photo: 'cats/tabby-tiny.jpg',
    accentBg: 'bg-[#F2F0EC]',
    accentBorder: 'border-[#D5CFC6]',
    unlockStars: 38,
    cheerLine: '用假设法想一想，难题秒变送分题！'
  },
  {
    id: 'calico-duo',
    name: '花花&点点',
    breedCn: '三花双宝',
    personality: '双倍好运，陪你玩转小升初压轴题',
    photo: 'cats/calico-duo.jpg',
    accentBg: 'bg-[#FFF0F5]',
    accentBorder: 'border-[#F5BDD1]',
    unlockStars: 50,
    cheerLine: '两只小猫一起给你加油，你是小小数学家！'
  }
];

export function getCatBuddyById(id?: string): CatBuddy {
  return CAT_BUDDIES.find((c) => c.id === id) ?? CAT_BUDDIES[0];
}

export function getNextCatBuddy(currentId?: string): CatBuddy {
  const idx = CAT_BUDDIES.findIndex((c) => c.id === currentId);
  return CAT_BUDDIES[(idx + 1) % CAT_BUDDIES.length];
}

// Centralized product catalog used by list + detail pages.
// In a real app this would come from an API.

export const products = [
  {
    id: 1,
    name: '全价无谷鸡肉猫粮',
    price: '¥128',
    image:
      'https://image.chukouplus.com/upload/C_1127/file/20220802/5aa418446e209646c6d2a8ff1e64941a.jpg',
    category: 'cat',
    tags: ['热销', '全年龄'],
    bg: 'bg-orange-50',
    description: '精选农场走地鸡，0谷物添加，呵护肠胃。',
    highlights: [
      '0 谷物配方，温和不易敏',
      '优质动物蛋白，适口性更佳',
      '添加益生元，帮助消化吸收',
    ],
    specs: {
      weight: '1.5kg',
      stage: '全龄猫',
      flavor: '鸡肉',
      origin: '国内',
    },
  },
  {
    id: 2,
    name: '深海鱼油亮毛配方',
    price: '¥156',
    image:
      'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'supplements',
    tags: ['美毛', '护肤'],
    bg: 'bg-blue-50',
    description: '富含Omega-3，焕发毛发自然光泽。',
    highlights: ['高含量 Omega-3', '支持皮肤屏障健康', '每日一粒，轻松喂食'],
    specs: {
      weight: '120粒',
      stage: '全龄猫犬',
      flavor: '鱼油',
      origin: '进口',
    },
  },
  {
    id: 3,
    name: '冻干生骨肉双拼',
    price: '¥188',
    image:
      'https://images.unsplash.com/photo-1623366302587-b38b1ddaefd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'dog',
    tags: ['高蛋白', '适口性佳'],
    bg: 'bg-green-50',
    description: '还原猎食天性，每一口都是肉肉。',
    highlights: ['真肉冻干，香气十足', '骨肉同补，营养更全面', '可拌粮/可做奖励'],
    specs: {
      weight: '500g',
      stage: '全龄犬',
      flavor: '鸡/牛双拼',
      origin: '国内',
    },
  },
  {
    id: 4,
    name: '天然有机洁牙骨',
    price: '¥45',
    image:
      'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'snacks',
    tags: ['洁牙', '耐咬'],
    bg: 'bg-yellow-50',
    description: '清新口气，边吃边刷牙。',
    highlights: ['帮助减少牙垢', '耐咬更解馋', '无人工色素添加'],
    specs: {
      weight: '6支装',
      stage: '成犬',
      flavor: '原味',
      origin: '国内',
    },
  },
  {
    id: 5,
    name: '幼猫离乳期奶糕',
    price: '¥89',
    image:
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'cat',
    tags: ['易消化', '高营养'],
    bg: 'bg-pink-50',
    description: '特别添加羊奶粉，营养好吸收。',
    highlights: ['添加羊奶粉', '颗粒更小更软', '呵护肠胃，成长更稳'],
    specs: {
      weight: '800g',
      stage: '幼猫',
      flavor: '奶香',
      origin: '国内',
    },
  },
  {
    id: 6,
    name: '大型犬关节养护片',
    price: '¥210',
    image:
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'supplements',
    tags: ['关节', '老年犬'],
    bg: 'bg-purple-50',
    description: '含软骨素和葡萄糖胺，强健骨骼。',
    highlights: ['软骨素 + 葡萄糖胺', '支持关节灵活', '适合大型犬与中老年犬'],
    specs: {
      weight: '90片',
      stage: '中老年犬',
      flavor: '牛肉味',
      origin: '进口',
    },
  },
  {
    id: 7,
    name: '冻干鸡胸肉零食',
    price: '¥39',
    image:
      'https://images.unsplash.com/photo-1608408843596-f31b5646f5b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'snacks',
    tags: ['纯肉', '0添加'],
    bg: 'bg-red-50',
    description: '整块鸡胸肉切片，高蛋白低脂肪。',
    highlights: ['100% 鸡胸肉', '高蛋白低脂', '训练奖励更合适'],
    specs: {
      weight: '80g',
      stage: '全龄猫犬',
      flavor: '鸡胸肉',
      origin: '国内',
    },
  },
  {
    id: 8,
    name: '三文鱼低敏狗粮',
    price: '¥258',
    image:
      'https://images.unsplash.com/photo-1597843786271-105124152c74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'dog',
    tags: ['低敏', '亮毛'],
    bg: 'bg-indigo-50',
    description: '单一肉源，减少过敏风险。',
    highlights: ['单一肉源更低敏', '添加鱼油支持亮毛', '更适合敏感体质狗狗'],
    specs: {
      weight: '2kg',
      stage: '成犬',
      flavor: '三文鱼',
      origin: '进口',
    },
  },
];

export const getProductById = (id) => products.find((p) => String(p.id) === String(id));

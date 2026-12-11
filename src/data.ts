// 品牌数据 - 硒小薯

export interface Product {
  id: string;
  category: string;      // 商品大类：giftbox/regular/retro/merch
  series: string;        // 口味系列：original/pepper/cheese/truffle
  name: string;          // 完整名称
  flavor: string;        // 口味
  spec: string;          // 规格名称
  weight: string;        // 重量显示
  price: number;         // 现价
  originalPrice: number; // 原价
  image: string;         // emoji图代替图片（替换时换成 '/images/xxx.jpg'）
  bgColor: string;       // 卡片背景色
  tags: string[];
  stock: number;
  sales: number;         // 销量
  description: string;
  nutrition: { name: string; value: string }[];
}

export interface Series {
  id: string;
  name: string;
  icon: string;
  bgColor: string;
  tagline: string;
  color: string;
}

// ========== 四大口味系列（跨所有商品类型） ==========
export const SERIES: Series[] = [
  { id: 'original', name: '原味经典', icon: '🥔', bgColor: '#FFF3E0', tagline: '最纯粹的富硒滋味', color: '#FF8C00' },
  { id: 'pepper', name: '藤椒麻辣', icon: '🌶️', bgColor: '#FFF1F0', tagline: '麻辣鲜香 越吃越爱', color: '#FF4D4F' },
  { id: 'cheese', name: '海盐芝士', icon: '🧀', bgColor: '#FFFBE6', tagline: '奶香浓郁 咸甜交织', color: '#FAAD14' },
  { id: 'truffle', name: '黑松露', icon: '🍄', bgColor: '#F0F5FF', tagline: '高端稀缺 匠心调味', color: '#2F54EB' },
];

// ========== 全部商品 ==========
export const PRODUCTS: Product[] = [

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  //  🎁 四季限定款（4个季节 × 单一规格）
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  { id: 'gift-spring', category: 'giftbox', series: 'original', name: '春日青芽款', flavor: '原味', spec: '鲜爽解馋单包', weight: '120g×4袋', price: 59.9, originalPrice: 79.6, image: '/product-spring.png', bgColor: '#FFF3E0', tags: ['春天尝饮盒', '清新治愈系零食', '踏青必备', '富硒无添加薯片'], stock: 300, sales: 10,
    description: '一口咬到春天的味道！清新治愈的抹茶绿底色，点缀着软萌小花与破土嫩芽，wink表情的硒小薯自带春日俏皮感，把整个春天的生机与温柔都藏进了盒子里。严选当季新鲜富硒土豆，采用传统炕烤工艺非油炸制作，拒绝防腐剂与多余添加，保留土豆最纯粹的清甜与酥脆。无论是春日踏青携带、办公室摸鱼解馋，还是作为春日限定伴手礼送给闺蜜，都能让人瞬间感受到春日的美好与治愈。', nutrition: [{name:'热量', value:'132kcal'},{name:'蛋白质', value:'2.1g'},{name:'脂肪', value:'5.6g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'gift-summer', category: 'giftbox', series: 'pepper', name: '夏日流萤款', flavor: '藤椒麻辣', spec: '清凉脆爽单包', weight: '120g×4袋', price: 59.9, originalPrice: 79.6, image: '/product-summer.png', bgColor: '#FFF1F0', tags: ['阳光元气礼盒', '夏日清爽零食', '野餐必备', '富硒健康食品'], stock: 200, sales: 5,
    description: '把夏日的热烈与阳光装进盒子里！明亮耀眼的柠檬黄底色，搭配盛放的向日葵与清雅荷花，满满的夏日元气扑面而来，元气满满的硒小薯带你解锁夏日清爽滋味。采用当季新鲜采摘的富硒土豆，传统炕烤工艺低温慢烘，最大程度保留土豆的天然营养与本真风味，0添加防腐剂，酥脆爽口不腻人。适合夏日野餐、海边度假携带，或是作为夏日解暑小零食，一口下去，仿佛置身于夏日的向日葵花海，元气满满一整天。', nutrition: [{name:'热量', value:'138kcal'},{name:'蛋白质', value:'2.0g'},{name:'脂肪', value:'6.2g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'gift-autumn', category: 'giftbox', series: 'cheese', name: '秋日金穗款', flavor: '海盐芝士', spec: '丰收醇香单包', weight: '120g×4袋', price: 59.9, originalPrice: 79.6, image: '/product-autumn.png', bgColor: '#FFFBE6', tags: ['丰收主题礼盒', '富硒健康薯片', '秋游必备零食', '无添加炕烤薯片'], stock: 200, sales: 6,
    description: '把金秋的暖阳与山野丰收的喜悦打包带回家！暖橙主色调铺满整个礼盒，搭配层叠红枫、向阳葵花与饱满果实，立体毛绒质感的硒小薯站在秋日花海中，一眼就被治愈。内里依旧是来自恩施崔家坝茅田坪镇的富硒好薯，当地96.4%含硒率的土壤孕育出自带清甜的土豆，传承土家族传统炕烤技艺，低温慢火锁住原生薯香，0添加防腐剂，每一口都是秋日大地的馈赠。适合秋游野餐分享、秋日下午茶搭配，或是送给喜欢秋日氛围的朋友，一口酥脆，解锁整个秋天的美好。', nutrition: [{name:'热量', value:'145kcal'},{name:'蛋白质', value:'2.5g'},{name:'脂肪', value:'7.0g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'gift-winter', category: 'giftbox', series: 'truffle', name: '冬日暖雪款', flavor: '黑松露', spec: '绵酥暖心单包', weight: '120g×4袋', price: 59.9, originalPrice: 79.6, image: '/product-winter.png', bgColor: '#F0F5FF', tags: ['冰雪主题礼盒', '冬日宅家零食', '节日小礼物', '传统炕烤薯片'], stock: 80, sales: 9,
    description: '冬日专属的暖心治愈美味！冰蓝色礼盒搭配晶莹雪花与冰棱纹样，仿佛置身于浪漫的冰雪世界，软乎乎的硒小薯站在雪地里，为寒冷的冬天增添一抹温暖。内里薯片坚守品质初心：崔家坝茅田坪镇核心产区富硒土豆，古法炕烤技艺制作，0防腐剂0油炸，咸香酥脆不油腻。适合冬日宅家追剧、围炉煮茶搭配，或是作为圣诞、元旦的节日小礼物，在寒冷的冬天，用一口暖乎乎的富硒薯片治愈所有不开心。', nutrition: [{name:'热量', value:'135kcal'},{name:'蛋白质', value:'2.3g'},{name:'脂肪', value:'6.0g'},{name:'硒含量', value:'0.78μg'}] },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  //  🥔 经典款（4个口味，与首页店长推荐一致）
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  { id: 'reg-original', category: 'regular', series: 'original', name: '原味', flavor: '原味', spec: '', weight: '', price: 9.9, originalPrice: 12.9, image: '/product-original.jpg', bgColor: '#FFF3E0', tags: ['经典口味', '热销'], stock: 999, sales: 100,
    description: '精选恩施高山富硒小土豆，经非遗慢烤工艺制成，保留最纯粹的薯香。', nutrition: [{name:'热量', value:'132kcal'},{name:'蛋白质', value:'2.1g'},{name:'脂肪', value:'5.6g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'reg-spicy', category: 'regular', series: 'pepper', name: '香辣味', flavor: '香辣', spec: '', weight: '', price: 9.9, originalPrice: 12.9, image: '/product-spicy.jpg', bgColor: '#FFF1F0', tags: ['经典口味', '越吃越爱'], stock: 999, sales: 60,
    description: '精选香辣调味，麻辣鲜香，越吃越爱。', nutrition: [{name:'热量', value:'138kcal'},{name:'蛋白质', value:'2.0g'},{name:'脂肪', value:'6.2g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'reg-honey-cheese', category: 'regular', series: 'cheese', name: '蜂蜜芝士味', flavor: '蜂蜜芝士', spec: '', weight: '', price: 9.9, originalPrice: 12.9, image: '/product-honey-cheese.jpg', bgColor: '#FFFBE6', tags: ['经典口味', '奶香浓郁'], stock: 999, sales: 40,
    description: '蜂蜜与芝士的完美融合，甜咸交织，奶香浓郁。', nutrition: [{name:'热量', value:'145kcal'},{name:'蛋白质', value:'2.5g'},{name:'脂肪', value:'7.0g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'reg-plum-yogurt', category: 'regular', series: 'truffle', name: '话梅酸奶味', flavor: '话梅酸奶', spec: '', weight: '', price: 9.9, originalPrice: 12.9, image: '/product-plum-yogurt.jpg', bgColor: '#F0F5FF', tags: ['经典口味', '酸甜清爽'], stock: 999, sales: 30,
    description: '话梅与酸奶的创新搭配，酸甜可口，清爽解腻。', nutrition: [{name:'热量', value:'135kcal'},{name:'蛋白质', value:'2.3g'},{name:'脂肪', value:'6.0g'},{name:'硒含量', value:'0.78μg'}] },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  //  🎎 非遗特色（西兰卡普纹样，3款）
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  { id: 'retro-pink', category: 'retro', series: 'original', name: '粉色菱格纹样款', flavor: '原味', spec: '民族风零食礼盒', weight: '120g×4袋', price: 59.9, originalPrice: 79.6, image: '/product-pink-diamond.jpg', bgColor: '#FFF0F6', tags: ['樱花粉少女款', '西兰卡普文创零食', '宿舍必备零食', '下午茶搭档'], stock: 500, sales: 6,
    description: '少女心爆棚的治愈系美味礼盒！温柔樱花粉底色搭配灵动的蝴蝶花卉西兰卡普纹样，打破传统非遗的厚重感，清新又可爱，侧边波点设计更添俏皮。内里薯片依旧坚守品质：富硒核心产区直供土豆，传统炕烤技艺制作，无防腐剂添加，每一口都是阳光与土地的味道。无论是闺蜜下午茶分享、学生党宿舍囤货，还是送给喜欢可爱事物的朋友，都能瞬间戳中少女心，是颜值与实力双在线的宝藏零食礼盒。', nutrition: [{name:'热量', value:'132kcal'},{name:'蛋白质', value:'2.1g'},{name:'脂肪', value:'5.6g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'retro-blue', category: 'retro', series: 'original', name: '蓝白青花纹样款', flavor: '混合', spec: '民族风零食礼盒', weight: '120g×4袋', price: 59.9, originalPrice: 79.6, image: '/product-blue-pattern.png', bgColor: '#E6F4FF', tags: ['藏青蓝质感款', '商务伴手礼', '富硒健康食品', '传统炕烤工艺'], stock: 300, sales: 11,
    description: '沉稳大气的文化质感伴手礼！藏青蓝底色搭配烫金描边的西兰卡普纹样，将土家族织锦的厚重底蕴与现代审美完美融合，低调中尽显高级感。同样采用崔家坝茅田坪镇富硒土豆为原料，遵循古法炕烤工艺，拒绝油炸、拒绝防腐剂，最大程度保留土豆的天然营养与本真风味，咸香酥脆不油腻。适合作为商务往来伴手礼、拜访长辈的心意之选，或是企业定制员工福利，让收礼人在品尝美味的同时，感受恩施非遗文化的独特魅力。', nutrition: [{name:'热量', value:'138kcal'},{name:'蛋白质', value:'2.2g'},{name:'脂肪', value:'6.3g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'retro-red', category: 'retro', series: 'original', name: '红彩团花纹样款', flavor: '混合', spec: '民族风零食礼盒', weight: '120g×4袋', price: 59.9, originalPrice: 79.6, image: '/product-red-flower.jpg', bgColor: '#FFF1F0', tags: ['西兰卡普非遗礼盒', '朱砂红喜庆款', '节日送礼首选', '无添加健康零食'], stock: 150, sales: 4,
    description: '非遗美学与富硒美味的双重献礼！礼盒封面复刻土家族西兰卡普经典八芒星纹样，朱砂红主色调自带喜庆氛围感，锯齿边与几何纹交织尽显千年非遗工艺的精致底蕴。内里严选湖北恩施崔家坝茅田坪镇核心产区土豆，当地土壤含硒率高达96.4%，每一片都自带天然富硒buff；传承土家族传统炕烤技艺，低温慢火烘烤锁住土豆原生清甜，全程0添加防腐剂，入口酥脆化渣，薯香浓郁纯粹。无论是春节走亲访友、乔迁贺喜还是节日团建，都是既有文化心意又有健康品质的绝佳伴手礼。', nutrition: [{name:'热量', value:'137kcal'},{name:'蛋白质', value:'2.2g'},{name:'脂肪', value:'6.1g'},{name:'硒含量', value:'0.78μg'}] },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  //  👕 IP周边（每个商品独立详情页，无规格选择）
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  { id: 'merch-keychain', category: 'merch', series: 'original', name: '硒小薯钥匙扣', flavor: '', spec: '精致小巧', weight: '约15g', price: 4.0, originalPrice: 4.0, image: '/product-keychain.png', bgColor: '#FFF0F6', tags: ['亚克力钥匙扣', '萌系配饰', '日常百搭'], stock: 500, sales: 21,
    description: '萌力爆表的平价百搭神器！采用高透加厚亚克力材质，双面高清印刷清晰不褪色，边缘精细打磨光滑无毛刺。这款限定眯眼笑表情的硒小薯软萌加倍，搭配便捷龙虾扣设计，拆卸随心，挂在钥匙、耳机壳、笔袋上都超亮眼~', nutrition: [] },
  { id: 'merch-notebook', category: 'merch', series: 'original', name: '硒小薯非遗创意笔记本（附书签）', flavor: '', spec: 'A5/附书签', weight: '约280g', price: 25.5, originalPrice: 25.5, image: '/product-notebook.png', bgColor: '#F0F5FF', tags: ['民族风笔记本', '西兰卡普', '伴手礼首选', '高颜值文具'], stock: 300, sales: 2,
    description: '把恩施非遗纹样与萌趣IP完美融合的高颜值文化伴手礼！封面采用烫印工艺呈现土家族经典几何纹与西兰卡普花卉纹样，搭配立体浮雕质感的硒小薯形象，触感高级又自带地域文化底蕴。内页选用80g道林纸，书写顺滑不洇墨，附赠同系列流苏书签，读书写字都有小土豆相伴。无论是自用记录生活，还是作为恩施特色伴手礼赠送亲友，都兼具实用性与纪念意义~', nutrition: [] },
  { id: 'merch-badge', category: 'merch', series: 'original', name: '硒小薯金属徽章一对', flavor: '', spec: '直径3cm×2', weight: '约20g', price: 3.5, originalPrice: 3.5, image: '/product-badge.png', bgColor: '#FFFBE6', tags: ['金属浮雕徽章', '收藏级周边', '穿搭配饰', 'IP周边好物'], stock: 400, sales: 41,
    description: '收藏党与穿搭达人必入的质感周边！采用精致锌合金浮雕工艺，细腻还原硒小薯软萌神态，两款不同的家族组合设计，满足不同收藏喜好。背面加固别针牢固耐用，别在帆布包、牛仔外套、JK制服上，瞬间成为穿搭吸睛亮点，也可以装在展示框里作为桌面摆件，把可爱的土豆家族永久珍藏~', nutrition: [] },
  { id: 'merch-pendant', category: 'merch', series: 'original', name: '硒小薯毛绒挂件', flavor: '', spec: '约8cm', weight: '约35g', price: 10.9, originalPrice: 10.9, image: '/product-plush-pendant.png', bgColor: '#E6F4FF', tags: ['毛绒钥匙扣', '治愈系挂件', '软萌周边', '随身解压好物'], stock: 350, sales: 13,
    description: '谁能拒绝揣在口袋里的软萌土豆崽！采用亲肤不掉毛的短绒材质，1:1还原IP标志性白绒连帽造型，圆滚滚的立体身形搭配水汪汪的琥珀眼，捏一下软fufu超解压。加固金属挂环结实耐用，挂在钥匙、书包、行李箱上，走到哪都有治愈小土豆贴身陪伴，是日常出行的零差评萌系搭子，用一杯奶茶钱就能把可爱焊在身边~', nutrition: [] },
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  //  👑 店长推荐 = 经典款（首页展示用，引用 regular 分类的商品）
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
];

// ========== 首页轮播图 ==========
export const BANNERS = [
  { id: 1, image: '/banner1.png', title: '四季礼盒上市', badge: 'NEW' },
  { id: 2, image: '/banner2.png', title: '助农公益', badge: '公益' },
  { id: 3, image: '/banner3.jpg', title: '品牌故事', badge: 'STORY' },
];

// ========== 商品分类（首页展示用） ==========
export const CATEGORIES = [
  { id: 'regular', name: '经典款', icon: '/category-regular.png', bgColor: '#FFF3E0', tagline: '日常追剧必备' },
  { id: 'giftbox', name: '四季限定款', icon: '/category-giftbox.png', bgColor: '#FFF0F6', tagline: '送礼自用两相宜' },
  { id: 'retro', name: '情怀礼盒款', icon: '/category-retro.png', bgColor: '#FFF7E6', tagline: '致敬恩施老味道' },
  { id: 'merch', name: 'IP周边', icon: '/category-merch.png', bgColor: '#F0F5FF', tagline: '收藏送礼好选择' },
];

// ========== 购物车 ==========
export interface CartItem {
  productId: string;
  quantity: number;
}

// ========== 收货地址 ==========
export interface Address {
  id: string;
  name: string;
  phone: string;
  region: string;
  detail: string;
  isDefault: boolean;
}

export const DEFAULT_ADDRESSES: Address[] = [
  { id: 'addr1', name: '我嘞个豆', phone: '178****0965', region: '湖北省 恩施州 恩施市', detail: '舞阳坝街道湖北恩施学院菜鸟驿站', isDefault: true },
  { id: 'addr2', name: '胡长文', phone: '139****6666', region: '湖北省 武汉市 洪山区', detail: '光谷大道88号科技园B座2102', isDefault: false },
];

// ========== 订单 ==========
export interface Order {
  id: string;
  orderNo: string;
  status: 'pending_pay' | 'pending_ship' | 'pending_receive' | 'completed' | 'after_sale';
  statusText: string;
  items: { product: Product; quantity: number }[];
  totalAmount: number;
  address: Address;
  createTime: string;
  remark?: string;
  expressNo?: string;
  expressCompany?: string;
}

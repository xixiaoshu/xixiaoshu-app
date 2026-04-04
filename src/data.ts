// 品牌数据 - 硒小薯

export interface Product {
  id: string;
  series: string;        // 产品系列
  name: string;          // 完整名称
  flavor: string;        // 口味
  spec: string;          // 规格
  weight: string;        // 重量显示
  price: number;         // 现价
  originalPrice: number; // 原价
  image: string;         // emoji图代替图片
  bgColor: string;       // 背景色
  tags: string[];
  stock: number;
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

export const SERIES: Series[] = [
  { id: 'original', name: '原味经典', icon: '🥔', bgColor: '#FFF3E0', tagline: '最纯粹的富硒滋味', color: '#FF8C00' },
  { id: 'pepper', name: '藤椒麻辣', icon: '🌶️', bgColor: '#FFF1F0', tagline: '麻辣鲜香 越吃越爱', color: '#FF4D4F' },
  { id: 'cheese', name: '海盐芝士', icon: '🧀', bgColor: '#FFFBE6', tagline: '奶香浓郁 咸甜交织', color: '#FAAD14' },
  { id: 'truffle', name: '黑松露', icon: '🍄', bgColor: '#F0F5FF', tagline: '高端稀缺 匠心调味', color: '#2F54EB' },
];

export const PRODUCTS: Product[] = [
  // 原味经典系列
  { id: 'orig-80', series: 'original', name: '原味经典薯片', flavor: '原味', spec: '80g便携装', weight: '80g', price: 9.9, originalPrice: 12.9, image: '🥔', bgColor: '#FFF3E0', tags: ['热销', '0反式脂肪'], stock: 999, description: '精选恩施高山富硒小土豆，经非遗慢烤工艺制成，保留最纯粹的薯香。每100g含硒0.78μg，富含维生素C、氨基酸。', nutrition: [{name:'热量', value:'132kcal'},{name:'蛋白质', value:'2.1g'},{name:'脂肪', value:'5.6g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'orig-150', series: 'original', name: '原味经典薯片', flavor: '原味', spec: '150g家庭装', weight: '150g', price: 16.9, originalPrice: 22.9, image: '🥔', bgColor: '#FFF3E0', tags: ['家庭装', '更划算'], stock: 500, description: '精选恩施高山富硒小土豆，经非遗慢烤工艺制成，保留最纯粹的薯香。', nutrition: [{name:'热量', value:'132kcal'},{name:'蛋白质', value:'2.1g'},{name:'脂肪', value:'5.6g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'orig-gift', series: 'original', name: '原味经典礼盒', flavor: '原味', spec: '礼盒装', weight: '4×80g', price: 39.9, originalPrice: 51.6, image: '🎁', bgColor: '#FFF3E0', tags: ['礼品首选', '限量包装'], stock: 200, description: '四袋原味经典，精美礼盒包装，送礼自用两相宜。含硒小薯IP贴纸×4。', nutrition: [{name:'热量', value:'132kcal'},{name:'蛋白质', value:'2.1g'},{name:'脂肪', value:'5.6g'},{name:'硒含量', value:'0.78μg'}] },
  // 藤椒麻辣系列
  { id: 'pepper-80', series: 'pepper', name: '藤椒麻辣薯片', flavor: '藤椒麻辣', spec: '80g便携装', weight: '80g', price: 12.9, originalPrice: 15.9, image: '🌶️', bgColor: '#FFF1F0', tags: ['限定口味', '网红爆款'], stock: 800, description: '采用正宗藤椒与恩施腊肉酸辣秘方调味，麻中带香，辣而不燥，一口上瘾。', nutrition: [{name:'热量', value:'138kcal'},{name:'蛋白质', value:'2.0g'},{name:'脂肪', value:'6.2g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'pepper-150', series: 'pepper', name: '藤椒麻辣薯片', flavor: '藤椒麻辣', spec: '150g家庭装', weight: '150g', price: 22.9, originalPrice: 29.9, image: '🌶️', bgColor: '#FFF1F0', tags: ['大容量', '性价比高'], stock: 300, description: '采用正宗藤椒与恩施腊肉酸辣秘方调味，麻中带香，辣而不燥。', nutrition: [{name:'热量', value:'138kcal'},{name:'蛋白质', value:'2.0g'},{name:'脂肪', value:'6.2g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'pepper-gift', series: 'pepper', name: '藤椒麻辣礼盒', flavor: '藤椒麻辣', spec: '礼盒装', weight: '4×80g', price: 49.9, originalPrice: 63.6, image: '🎁', bgColor: '#FFF1F0', tags: ['节日限定', '西兰卡普包装'], stock: 100, description: '四袋藤椒麻辣，西兰卡普非遗纹样礼盒，含AR互动卡，扫码看IP动画。', nutrition: [{name:'热量', value:'138kcal'},{name:'蛋白质', value:'2.0g'},{name:'脂肪', value:'6.2g'},{name:'硒含量', value:'0.78μg'}] },
  // 海盐芝士系列
  { id: 'cheese-80', series: 'cheese', name: '海盐芝士薯片', flavor: '海盐芝士', spec: '80g便携装', weight: '80g', price: 12.9, originalPrice: 15.9, image: '🧀', bgColor: '#FFFBE6', tags: ['儿童友好', '奶香浓郁'], stock: 600, description: '进口切达芝士粉配天然海盐，咸甜平衡，奶香浓郁，儿童最爱的口味。', nutrition: [{name:'热量', value:'145kcal'},{name:'蛋白质', value:'2.5g'},{name:'脂肪', value:'7.0g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'cheese-150', series: 'cheese', name: '海盐芝士薯片', flavor: '海盐芝士', spec: '150g家庭装', weight: '150g', price: 22.9, originalPrice: 29.9, image: '🧀', bgColor: '#FFFBE6', tags: ['亲子零食', '家庭装'], stock: 400, description: '进口切达芝士粉配天然海盐，咸甜平衡，奶香浓郁。', nutrition: [{name:'热量', value:'145kcal'},{name:'蛋白质', value:'2.5g'},{name:'脂肪', value:'7.0g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'cheese-gift', series: 'cheese', name: '海盐芝士礼盒', flavor: '海盐芝士', spec: '礼盒装', weight: '4×80g', price: 49.9, originalPrice: 63.6, image: '🎁', bgColor: '#FFFBE6', tags: ['送礼佳品', '限量设计'], stock: 150, description: '四袋海盐芝士，精美节日礼盒，内含硒小薯毛绒挂件，送娃娃首选。', nutrition: [{name:'热量', value:'145kcal'},{name:'蛋白质', value:'2.5g'},{name:'脂肪', value:'7.0g'},{name:'硒含量', value:'0.78μg'}] },
  // 黑松露系列
  { id: 'truffle-80', series: 'truffle', name: '黑松露薯片', flavor: '黑松露', spec: '80g便携装', weight: '80g', price: 19.9, originalPrice: 25.9, image: '🍄', bgColor: '#F0F5FF', tags: ['高端口味', '稀缺珍品'], stock: 200, description: '采用法国进口黑松露精华调味，浓郁的大地芬芳与富硒薯片完美融合，尊贵享受。', nutrition: [{name:'热量', value:'135kcal'},{name:'蛋白质', value:'2.3g'},{name:'脂肪', value:'6.0g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'truffle-150', series: 'truffle', name: '黑松露薯片', flavor: '黑松露', spec: '150g家庭装', weight: '150g', price: 35.9, originalPrice: 45.9, image: '🍄', bgColor: '#F0F5FF', tags: ['高端', '大容量'], stock: 100, description: '采用法国进口黑松露精华调味，浓郁的大地芬芳与富硒薯片完美融合。', nutrition: [{name:'热量', value:'135kcal'},{name:'蛋白质', value:'2.3g'},{name:'脂肪', value:'6.0g'},{name:'硒含量', value:'0.78μg'}] },
  { id: 'truffle-gift', series: 'truffle', name: '黑松露尊享礼盒', flavor: '黑松露', spec: '礼盒装', weight: '4×80g', price: 79.9, originalPrice: 103.6, image: '🎁', bgColor: '#F0F5FF', tags: ['尊享限定', '商务礼品'], stock: 50, description: '四袋黑松露，高端商务礼盒，内含定制硒小薯瓷质摆件，彰显品位。', nutrition: [{name:'热量', value:'135kcal'},{name:'蛋白质', value:'2.3g'},{name:'脂肪', value:'6.0g'},{name:'硒含量', value:'0.78μg'}] },
];

export const SEASONAL_PRODUCTS = [
  { id: 'spring-gift', name: '春·青硒萌脆礼盒', spec: '四季限定', price: 49.9, originalPrice: 65.0, image: '🌸', bgColor: '#F6FFED', tags: ['春季限定', '清甜可口'] },
  { id: 'winter-gift', name: '冬·暖硒厚脆礼盒', spec: '四季限定', price: 49.9, originalPrice: 65.0, image: '❄️', bgColor: '#E6F4FF', tags: ['冬季限定', '暖心礼品'] },
];

export const BANNERS = [
  { id: 1, title: '新品上市', subtitle: '黑松露尊享礼盒 限量发售', bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', accent: '#C0A060', icon: '🍄', badge: 'NEW' },
  { id: 2, title: '助农公益', subtitle: '每售一包 捐赠1元 爱心助力山区教育', bg: 'linear-gradient(135deg, #FF8C00 0%, #FF6B00 100%)', accent: '#FFF', icon: '💝', badge: '公益' },
  { id: 3, title: '四季礼盒', subtitle: '春·青硒萌脆 西兰卡普非遗包装', bg: 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)', accent: '#FFF', icon: '🌸', badge: '季节限定' },
  { id: 4, title: '国潮IP', subtitle: '"硒小薯"AR互动 扫包装看动画', bg: 'linear-gradient(135deg, #722ed1 0%, #531dab 100%)', accent: '#FFD700', icon: '🎭', badge: 'AR体验' },
];

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  region: string;
  detail: string;
  isDefault: boolean;
}

export const DEFAULT_ADDRESSES: Address[] = [
  { id: 'addr1', name: '张馨月', phone: '138****8888', region: '湖北省 恩施州 恩施市', detail: '舞阳坝街道湖北民族大学1栋101', isDefault: true },
  { id: 'addr2', name: '胡长文', phone: '139****6666', region: '湖北省 武汉市 洪山区', detail: '光谷大道88号科技园B座2102', isDefault: false },
];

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

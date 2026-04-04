import { useState } from 'react';
import { ChevronLeft, ShoppingCart, Star, Shield, Leaf, Award } from 'lucide-react';
import { useAppStore } from '../store';
import { PRODUCTS, SERIES } from '../data';

export default function ProductDetailPage() {
  const { selectedProductId, navigate, goBack, addToCart, getCartCount } = useAppStore();

  const baseProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];
  const series = SERIES.find(s => s.id === baseProduct.series)!;
  const seriesProducts = PRODUCTS.filter(p => p.series === baseProduct.series);
  const flavors = [...new Set(seriesProducts.map(p => p.flavor))];

  const [selectedFlavor, setSelectedFlavor] = useState(baseProduct.flavor);
  const [selectedSpec, setSelectedSpec] = useState(baseProduct.spec);
  const [imgIdx, setImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'detail' | 'reviews'>('detail');
  const [added, setAdded] = useState(false);

  const specs = [...new Set(seriesProducts.filter(p => p.flavor === selectedFlavor).map(p => p.spec))];
  const currentProduct = seriesProducts.find(p => p.flavor === selectedFlavor && p.spec === selectedSpec) || baseProduct;
  const canAdd = !!(selectedFlavor && selectedSpec);

  const handleAddCart = () => {
    if (!canAdd) return;
    for (let i = 0; i < quantity; i++) addToCart(currentProduct.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    if (!canAdd) return;
    for (let i = 0; i < quantity; i++) addToCart(currentProduct.id);
    navigate('order_confirm');
  };

  const mockImages = [currentProduct.image, '📦', '🌿', '✨'];

  const reviews = [
    { name: '张**', avatar: '👩', rating: 5, content: '味道真的很好，比超市的薯片更香！包装精美，西兰卡普的纹样好漂亮～', images: ['🍀', '🎁'], date: '2026-03-15' },
    { name: '李**', avatar: '👦', rating: 5, content: '买来送爸妈的，老人很喜欢，咸淡适中，松脆可口。以后会继续购买！', images: [], date: '2026-03-10' },
    { name: '王**', avatar: '👧', rating: 4, content: '恩施的硒土豆确实不一样，营养价值高。就是量有点少，期待出更大包装。', images: ['📸'], date: '2026-03-05' },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* 顶部导航 */}
      <div className="flex-shrink-0 bg-white px-4 py-3 flex items-center justify-between shadow-sm safe-top">
        <button onClick={goBack} className="btn-press w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <span className="font-bold text-gray-800">商品详情</span>
        <button onClick={() => navigate('cart')} className="relative btn-press w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ShoppingCart size={18} className="text-gray-600" />
          {getCartCount() > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
              {getCartCount()}
            </span>
          )}
        </button>
      </div>

      {/* 滚动主体 */}
      <div className="scroll-view flex-1">
        {/* 商品图片区 */}
        <div className="bg-white">
          <div className="relative h-64 flex items-center justify-center" style={{ background: currentProduct.bgColor }}>
            <div key={imgIdx} className="text-8xl anim-fade-in">{mockImages[imgIdx]}</div>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {mockImages.map((img, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                  className={`w-9 h-9 rounded-lg border-2 flex items-center justify-center text-lg bg-white transition-all ${i === imgIdx ? 'border-orange-400 scale-110' : 'border-gray-200'}`}>
                  {img}
                </button>
              ))}
            </div>
          </div>

          {/* 基本信息 */}
          <div className="px-4 pt-3 pb-4">
            <div className="flex items-baseline gap-2 mb-1.5">
              <span className="text-2xl font-bold text-orange-500">¥{currentProduct.price.toFixed(1)}</span>
              <span className="text-gray-400 text-sm line-through">¥{currentProduct.originalPrice}</span>
              <span className="bg-red-50 text-red-500 text-xs px-2 py-0.5 rounded-full font-medium">
                省¥{(currentProduct.originalPrice - currentProduct.price).toFixed(1)}
              </span>
            </div>
            <div className="font-bold text-gray-800 text-base mb-0.5">{currentProduct.name}</div>
            <div className="text-gray-500 text-xs mb-2">{currentProduct.spec}</div>
            <div className="flex flex-wrap gap-1.5">
              {currentProduct.tags.map(t => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: '#FFF3E0', color: '#FF8C00' }}>{t}</span>
              ))}
            </div>
            <div className="flex gap-4 mt-2.5 text-xs text-gray-400">
              <span className="flex items-center gap-1"><Shield size={11} className="text-green-500" />品质保证</span>
              <span className="flex items-center gap-1"><Leaf size={11} className="text-green-500" />绿色健康</span>
              <span className="flex items-center gap-1"><Award size={11} className="text-orange-400" />非遗工艺</span>
            </div>
          </div>
        </div>

        {/* SKU选择 */}
        <div className="bg-white mt-2 px-4 py-3">
          <div className="font-bold text-gray-800 mb-3">规格选择</div>

          {/* ①系列 */}
          <div className="mb-3">
            <div className="text-xs text-gray-400 mb-1.5">① 选系列</div>
            <div className="flex flex-wrap gap-2">
              {SERIES.map(s => (
                <button key={s.id}
                  onClick={() => navigate('product_detail', { productId: PRODUCTS.find(p => p.series === s.id)?.id || selectedProductId! })}
                  className={`px-2.5 py-1.5 rounded-xl text-xs border-2 flex items-center gap-1 btn-press transition-all ${baseProduct.series === s.id ? 'border-orange-400 text-orange-500 bg-orange-50 font-bold' : 'border-gray-200 text-gray-500'}`}
                >{s.icon} {s.name}</button>
              ))}
            </div>
          </div>

          {/* ②口味 */}
          <div className="mb-3">
            <div className="text-xs text-gray-400 mb-1.5">② 选口味</div>
            <div className="flex flex-wrap gap-2">
              {flavors.map(f => (
                <button key={f}
                  onClick={() => { setSelectedFlavor(f); setSelectedSpec(''); }}
                  className={`px-2.5 py-1.5 rounded-xl text-xs border-2 btn-press transition-all ${selectedFlavor === f ? 'border-orange-400 text-orange-500 bg-orange-50 font-bold' : 'border-gray-200 text-gray-500'}`}
                >{f}</button>
              ))}
            </div>
          </div>

          {/* ③规格 */}
          <div className="mb-3">
            <div className="text-xs text-gray-400 mb-1.5">③ 选规格</div>
            <div className="flex flex-wrap gap-2">
              {specs.map(s => {
                const prod = seriesProducts.find(p => p.flavor === selectedFlavor && p.spec === s);
                return (
                  <button key={s}
                    onClick={() => setSelectedSpec(s)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs border-2 btn-press transition-all ${selectedSpec === s ? 'border-orange-400 text-orange-500 bg-orange-50 font-bold' : 'border-gray-200 text-gray-500'}`}
                  >{s}{prod && <span className="ml-1 opacity-60">¥{prod.price}</span>}</button>
                );
              })}
            </div>
          </div>

          {/* 数量 */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-sm text-gray-500">购买数量</span>
            <div className="flex items-center gap-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 btn-press font-bold text-base">−</button>
              <span className="text-gray-800 font-medium w-6 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white btn-press font-bold text-base"
                style={{ background: '#FF8C00' }}>+</button>
            </div>
          </div>
        </div>

        {/* 详情 & 评价 */}
        <div className="bg-white mt-2">
          <div className="flex border-b border-gray-100">
            {(['detail', 'reviews'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-orange-400 text-orange-500' : 'border-transparent text-gray-400'}`}>
                {tab === 'detail' ? '商品详情' : `用户评价 (${reviews.length})`}
              </button>
            ))}
          </div>

          {activeTab === 'detail' ? (
            <div className="p-4">
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{currentProduct.description}</p>
              <div className="bg-orange-50 rounded-2xl p-3 mb-4">
                <div className="font-medium text-gray-800 mb-2 text-sm flex items-center gap-1">📊 营养成分（每100g）</div>
                <div className="grid grid-cols-2 gap-2">
                  {currentProduct.nutrition.map(n => (
                    <div key={n.name} className="bg-white rounded-xl px-3 py-2 flex justify-between">
                      <span className="text-gray-400 text-xs">{n.name}</span>
                      <span className="text-gray-800 font-medium text-xs">{n.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2.5">
                {[['🌱', '原料溯源', '崔家坝茅田坪镇 · 土壤含硒率96.4%', '#F6FFED'],
                  ['🔥', '非遗慢烤', '传统炕烤技艺，不添加防腐剂，保留天然薯香', '#FFF3E0'],
                  ['🎭', '西兰卡普', '土家族非遗纹样赋能包装，文化与产品双价值', '#F0F5FF'],
                  ['💝', '消费公益', '每袋捐赠1元，透明公示，爱心可追溯', '#FFF0F6']].map(([icon, title, desc, color]) => (
                  <div key={title} className="flex items-start gap-2.5 p-3 rounded-xl" style={{ background: color }}>
                    <span className="text-xl flex-shrink-0">{icon}</span>
                    <div>
                      <div className="font-medium text-gray-800 text-sm">{title}</div>
                      <div className="text-gray-500 text-xs mt-0.5 leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl font-bold text-orange-500">4.9</div>
                <div>
                  <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} size={13} fill="#FF8C00" className="text-orange-400" />)}</div>
                  <div className="text-gray-400 text-xs mt-0.5">共{reviews.length}条评价</div>
                </div>
              </div>
              <div className="space-y-3">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-gray-50 rounded-2xl p-3">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xl">{r.avatar}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-700">{r.name}</div>
                        <div className="flex gap-0.5">{[...Array(r.rating)].map((_, j) => <Star key={j} size={10} fill="#FF8C00" className="text-orange-400" />)}</div>
                      </div>
                      <div className="text-gray-300 text-xs">{r.date}</div>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed">{r.content}</p>
                    {r.images.length > 0 && (
                      <div className="flex gap-2 mt-2">
                        {r.images.map((img, j) => (
                          <div key={j} className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-xl">{img}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* 底部占位 */}
          <div className="h-4" />
        </div>
      </div>

      {/* 底部操作栏（跟随页面流，不fixed） */}
      <div className="flex-shrink-0 bg-white border-t border-gray-100 px-4 py-3 flex gap-3">
        <button
          onClick={handleAddCart}
          disabled={!canAdd}
          className={`flex-1 py-3 rounded-2xl text-sm font-bold border-2 btn-press transition-all ${canAdd ? 'border-orange-400 text-orange-500 bg-orange-50' : 'border-gray-200 text-gray-400 bg-gray-50'}`}
        >
          {added ? '✓ 已加入' : '加入购物车'}
        </button>
        <button
          onClick={handleBuyNow}
          disabled={!canAdd}
          className="flex-1 py-3 rounded-2xl text-sm font-bold text-white btn-press shadow-lg"
          style={{ background: canAdd ? 'linear-gradient(135deg, #FF8C00, #FF6B00)' : '#ccc' }}
        >
          立即购买
        </button>
      </div>
    </div>
  );
}

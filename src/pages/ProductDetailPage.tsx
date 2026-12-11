import { useState } from 'react';
import { ChevronLeft, ShoppingCart, Star, Shield, Leaf, Award } from 'lucide-react';
import { useAppStore } from '../store';
import { PRODUCTS } from '../data';

export default function ProductDetailPage() {
  const { selectedProductId, navigate, goBack, addToCart, setCartItem, getCartCount, getProductSales } = useAppStore();

  // 找到当前商品
  const currentProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];
  // 同一分类下的所有商品（作为规格选项）
  const categoryProducts = PRODUCTS.filter(p => p.category === currentProduct.category && p.category !== 'recommended');
  // 是否是无规格类型（IP周边）
  const isMerch = currentProduct.category === 'merch';

  const [selectedId, setSelectedId] = useState(currentProduct.id);
  const [quantity, setQuantity] = useState(0);
  const [activeTab, setActiveTab] = useState<'detail' | 'reviews'>('detail');
  const [added, setAdded] = useState(false);

  const displayProduct = PRODUCTS.find(p => p.id === selectedId) || currentProduct;
  const canAdd = quantity > 0;

  const handleAddCart = () => {
    if (!canAdd) return;
    for (let i = 0; i < quantity; i++) addToCart(displayProduct.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    if (!canAdd) return;
    // 立即购买只买当前选中商品，先清购物车再写入
    useAppStore.setState({ cart: [] });
    setCartItem(displayProduct.id, quantity);
    navigate('order_confirm');
  };

  // 食品类评价
  const foodReviews = [
    { name: '张**', avatar: '👩', rating: 5, content: '味道真的很好，比超市的薯片更香！包装精美，西兰卡普的纹样好漂亮～', date: '2026-03-15' },
    { name: '李**', avatar: '👦', rating: 5, content: '买来送爸妈的，老人很喜欢，咸淡适中，松脆可口。以后会继续购买！', date: '2026-03-10' },
    { name: '王**', avatar: '👧', rating: 4, content: '恩施的硒土豆确实不一样，营养价值高。就是量有点少，期待出更大包装。', date: '2026-03-05' },
  ];

  // IP周边评价
  const merchReviews = [
    { name: '陈**', avatar: '👩', rating: 5, content: '钥匙扣质感超好！亚克力通透度高，印花很清晰，龙虾扣也很方便，挂在耳机壳上超可爱～', date: '2026-04-02' },
    { name: '刘**', avatar: '👦', rating: 5, content: '毛绒挂件太软萌了！白绒帽子造型还原度很高，捏起来解压，已安利给全宿舍～', date: '2026-03-28' },
    { name: '赵**', avatar: '👧', rating: 5, content: '笔记本颜值绝了！烫印纹样很有质感，流苏书签也超精致，送人特别有面子。', date: '2026-03-22' },
    { name: '周**', avatar: '👦', rating: 4, content: '徽章做工精细，浮雕细节到位，别在帆布包上回头率超高！就是希望多出几款组合。', date: '2026-03-18' },
  ];

  const reviews = isMerch ? merchReviews : foodReviews;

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
          <div className="relative h-64 flex items-center justify-center" style={{ background: displayProduct.bgColor }}>
            {displayProduct.image.startsWith('/') ? (
              <img src={displayProduct.image} alt={displayProduct.name} className="w-48 h-48 object-contain anim-fade-in" />
            ) : (
              <div className="text-8xl anim-fade-in">{displayProduct.image}</div>
            )}
          </div>

          {/* 基本信息 */}
          <div className="px-4 pt-3 pb-4">
            <div className="flex items-baseline gap-2 mb-1.5">
              <span className="text-2xl font-bold" style={{ color: '#FFA54F' }}>¥{displayProduct.price.toFixed(1)}</span>
              <span className="text-gray-300 text-xs">已售{getProductSales(displayProduct.id)}+</span>
            </div>
            <div className="font-bold text-gray-800 text-base mb-0.5">{displayProduct.name}</div>
            {displayProduct.spec && <div className="text-gray-500 text-xs mb-2">{displayProduct.spec}</div>}
            <div className="flex flex-wrap gap-1.5">
              {displayProduct.tags.map(t => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: '#FFF3E0', color: '#FFA54F' }}>{t}</span>
              ))}
            </div>
            {!isMerch && (
              <div className="flex gap-4 mt-2.5 text-xs text-gray-400">
                <span className="flex items-center gap-1"><Shield size={11} className="text-green-500" />品质保证</span>
                <span className="flex items-center gap-1"><Leaf size={11} className="text-green-500" />绿色健康</span>
                <span className="flex items-center gap-1"><Award size={11} className="text-[#FFA54F]" />非遗工艺</span>
              </div>
            )}
          </div>
        </div>

        {/* 规格选择（非周边类展示，周边类不展示） */}
        {!isMerch && categoryProducts.length > 1 && (
          <div className="bg-white mt-2 px-4 py-3">
            <div className="font-bold text-gray-800 mb-3">规格选择</div>
            <div className="flex flex-wrap gap-2">
              {categoryProducts.map(p => (
                <button key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={`px-3 py-2 rounded-xl text-xs border-2 btn-press transition-all ${selectedId === p.id ? 'border-[#FFA54F] text-[#FFA54F] bg-[#FFF5EB] font-bold' : 'border-gray-200 text-gray-500'}`}
                >{p.name}<span className="ml-1 opacity-60">¥{p.price}</span></button>
              ))}
            </div>
            {/* 数量 */}
            <div className="flex items-center justify-between pt-4 mt-3 border-t border-gray-100">
              <span className="text-sm text-gray-500">购买数量</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(Math.max(0, quantity - 1))}
                  className="w-8 h-8 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 btn-press font-bold text-base">−</button>
                <span className="text-gray-800 font-medium w-6 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white btn-press font-bold text-base"
                  style={{ background: '#FFA54F' }}>+</button>
              </div>
            </div>
          </div>
        )}

        {/* 周边类：只显示数量选择 */}
        {isMerch && (
          <div className="bg-white mt-2 px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">购买数量</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(Math.max(0, quantity - 1))}
                  className="w-8 h-8 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 btn-press font-bold text-base">−</button>
                <span className="text-gray-800 font-medium w-6 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white btn-press font-bold text-base"
                  style={{ background: '#FFA54F' }}>+</button>
              </div>
            </div>
          </div>
        )}

        {/* 详情 & 评价 */}
        <div className="bg-white mt-2">
          <div className="flex border-b border-gray-100">
            {(['detail', 'reviews'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-[#FFA54F] text-[#FFA54F]' : 'border-transparent text-gray-400'}`}>
                {tab === 'detail' ? '商品详情' : `用户评价 (${reviews.length})`}
              </button>
            ))}
          </div>

          {activeTab === 'detail' ? (
            <div className="p-4">
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{displayProduct.description}</p>
              {displayProduct.nutrition && displayProduct.nutrition.length > 0 && (
                <div className="bg-[#FFF5EB] rounded-2xl p-3 mb-4">
                  <div className="font-medium text-gray-800 mb-2 text-sm flex items-center gap-1">📊 营养成分（每100g）</div>
                  <div className="grid grid-cols-2 gap-2">
                    {displayProduct.nutrition.map(n => (
                      <div key={n.name} className="bg-white rounded-xl px-3 py-2 flex justify-between">
                        <span className="text-gray-400 text-xs">{n.name}</span>
                        <span className="text-gray-800 font-medium text-xs">{n.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="space-y-2.5">
                {(isMerch
                  ? [['🎭', '西兰卡普', '土家族非遗纹样赋能包装，文化与产品双价值', '#F0F5FF'],
                     ['💝', '消费公益', '每件捐赠1元，透明公示，爱心可追溯', '#FFF0F6']]
                  : [['🌱', '原料溯源', '崔家坝茅田坪镇 · 土壤含硒率96.4%', '#F6FFED'],
                     ['🔥', '非遗慢烤', '传统炕烤技艺，不添加防腐剂，保留天然薯香', '#FFF3E0'],
                     ['🎭', '西兰卡普', '土家族非遗纹样赋能包装，文化与产品双价值', '#F0F5FF'],
                     ['💝', '消费公益', '每袋捐赠1元，透明公示，爱心可追溯', '#FFF0F6']]
                ).map(([icon, title, desc, color]) => (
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
                <div className="text-3xl font-bold" style={{ color: '#FFA54F' }}>4.9</div>
                <div>
                  <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} size={13} fill="#FFA54F" className="text-[#FFA54F]" />)}</div>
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
                        <div className="flex gap-0.5">{[...Array(r.rating)].map((_, j) => <Star key={j} size={10} fill="#FFA54F" className="text-[#FFA54F]" />)}</div>
                      </div>
                      <div className="text-gray-300 text-xs">{r.date}</div>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed">{r.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="h-4" />
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="flex-shrink-0 bg-white border-t border-gray-100 px-4 py-3 flex gap-3">
        <button
          onClick={handleAddCart}
          disabled={!canAdd}
          className={`flex-1 py-3 rounded-2xl text-sm font-bold border-2 btn-press transition-all ${!canAdd ? 'border-gray-200 text-gray-300 bg-gray-50 cursor-not-allowed' : added ? 'border-green-400 text-green-500 bg-green-50' : 'border-[#FFA54F] text-[#FFA54F] bg-[#FFF5EB]'}`}
        >
          {added ? '✓ 已加入' : canAdd ? '加入购物车' : '请选择商品'}
        </button>
        <button
          onClick={handleBuyNow}
          disabled={!canAdd}
          className={`flex-1 py-3 rounded-2xl text-sm font-bold text-white btn-press shadow-lg transition-all ${!canAdd ? 'bg-gray-300 cursor-not-allowed shadow-none' : ''}`}
          style={canAdd ? { background: 'linear-gradient(135deg, #FFA54F, #FF8C00)' } : undefined}
        >
          {canAdd ? '立即购买' : '请选择商品'}
        </button>
      </div>
    </div>
  );
}

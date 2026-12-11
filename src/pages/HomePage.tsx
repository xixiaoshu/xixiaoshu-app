import { useState, useEffect, useRef } from 'react';
import { Search, ChevronRight, Gift, Heart, ShoppingBag } from 'lucide-react';
import { useAppStore } from '../store';
import { PRODUCTS, BANNERS, CATEGORIES } from '../data';

export default function HomePage() {
  const { navigate, addToCart } = useAppStore();
  const [bannerIdx, setBannerIdx] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setBannerIdx(i => (i + 1) % BANNERS.length), 3000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  // 店长推荐 = 经典款（同一商品，不再重复数据）
  const recommendedProducts = PRODUCTS.filter(p => p.category === 'regular');
  const giftProducts = PRODUCTS.filter(p => p.category === 'giftbox');
  const retroProducts = PRODUCTS.filter(p => p.category === 'retro');
  const merchProducts = PRODUCTS.filter(p => p.category === 'merch');

  const handleAddCart = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    addToCart(id);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 900);
  };

  return (
    <div className="flex flex-col h-full" style={{ background: '#FFF8F0' }}>
      {/* 顶部搜索栏 */}
      <div className="flex-shrink-0 relative">
        <img src="/header-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'rgba(255, 140, 0, 0.18)' }}></div>
        <div className="relative safe-top px-4 pb-3 flex items-center gap-2">
          <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-full flex items-center gap-2 px-3 py-2">
            <Search size={15} className="text-gray-400 flex-shrink-0" />
            <span className="text-gray-400 text-sm">搜索硒小薯好物...</span>
          </div>
        </div>
      </div>

      {/* 可滚动内容区 */}
      <div className="scroll-view pb-nav">
        {/* 轮播图 */}
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/7' }}>
          {BANNERS.map((banner, idx) => (
            <img
              key={banner.id}
              src={banner.image}
              alt={banner.title}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
              style={{
                transform: idx === bannerIdx ? 'translateX(0)' : idx < bannerIdx ? 'translateX(-100%)' : 'translateX(100%)',
                opacity: idx === bannerIdx ? 1 : 0,
              }}
            />
          ))}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {BANNERS.map((_, i) => (
              <button key={i} onClick={() => setBannerIdx(i)}
                className={`rounded-full transition-all ${i === bannerIdx ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/40'}`}
              />
            ))}
          </div>
        </div>

        {/* 四大分类导航 */}
        <div className="bg-white mx-3 mt-3 rounded-2xl p-3 card-shadow relative z-10">
          <div className="grid grid-cols-4 gap-1">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                className="btn-press flex flex-col items-center gap-1 py-1.5 px-1 rounded-xl hover:bg-[#FFF5EB] transition-colors"
                onClick={() => {
                  navigate('category');
                  useAppStore.getState().setActiveCategoryId(c.id);
                }}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden" style={{ background: c.bgColor }}>
                  {c.icon.startsWith('/') ? (
                    <img src={c.icon} alt={c.name} className="w-8 h-8 object-contain" />
                  ) : (
                    <span className="text-xl">{c.icon}</span>
                  )}
                </div>
                <span className="text-xs text-gray-700 font-medium text-center leading-tight">{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 西兰卡普科普 */}
        <div className="mx-3 mt-3 rounded-2xl overflow-hidden card-shadow">
          <img src="/xilankapu-intro.jpg" alt="西兰卡普科普" className="w-full object-cover object-top" style={{ height: '160px' }} />
        </div>

        {/* 店长推荐 */}
        <div className="mx-3 mt-3 bg-white rounded-2xl p-4 card-shadow">
          <div className="flex justify-center mb-3 pr-4">
            <span className="text-base font-bold text-gray-800">店长推荐（经典款）</span>
          </div>
          <div className="flex justify-center">
            <div className="grid grid-cols-2 gap-3">
              {recommendedProducts.map(p => (
                <ProductCard key={p.id} product={p} added={addedId === p.id} onAddCart={(e) => handleAddCart(e, p.id)} onDetail={() => navigate('product_detail', { productId: p.id })} />
              ))}
            </div>
          </div>
        </div>

        {/* 公益横幅 */}
        <div className="mx-3 mt-3 rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #FFA54F, #FF8C00)' }}>
          <div className="flex items-center justify-between px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xl">💝</span>
              <div>
                <div className="text-white text-xs font-bold">消费即公益 · 每包捐1元</div>
                <div className="text-white/75 text-xs">助力山区教育，共建美好乡村</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-white/80" />
          </div>
        </div>

        {/* 四季限定 */}
        <Section title="🎁 四季限定" icon={<Gift size={14} className="text-red-500" />} onMore={() => { navigate('category'); useAppStore.getState().setActiveCategoryId('giftbox'); }}>
          <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {giftProducts.map(p => (
              <ProductCard key={p.id} product={p} added={addedId === p.id} onAddCart={(e) => handleAddCart(e, p.id)} onDetail={() => navigate('product_detail', { productId: p.id })} />
            ))}
          </div>
        </Section>

        {/* 非遗特色 */}
        <Section title="🏮 非遗特色" icon={<Heart size={14} className="text-[#FFA54F]" />} onMore={() => { navigate('category'); useAppStore.getState().setActiveCategoryId('retro'); }}>
          <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {retroProducts.map(p => (
              <ProductCard key={p.id} product={p} added={addedId === p.id} onAddCart={(e) => handleAddCart(e, p.id)} onDetail={() => navigate('product_detail', { productId: p.id })} />
            ))}
          </div>
        </Section>

        {/* IP周边 */}
        <Section title="🧸 IP周边" icon={<ShoppingBag size={14} className="text-purple-500" />} onMore={() => { navigate('category'); useAppStore.getState().setActiveCategoryId('merch'); }}>
          <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {merchProducts.map(p => (
              <ProductCard key={p.id} product={p} added={addedId === p.id} onAddCart={(e) => handleAddCart(e, p.id)} onDetail={() => navigate('product_detail', { productId: p.id })} />
            ))}
          </div>
        </Section>

        {/* 品牌故事 */}
        <div className="mx-3 mb-4 mt-4 rounded-2xl overflow-hidden card-shadow relative">
          <img src="/brand-story-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'rgba(60, 40, 20, 0.8)' }}></div>
          <div className="relative p-4">
            <div className="text-yellow-300 text-xs font-medium mb-1.5 tracking-wider">BRAND STORY · 品牌故事</div>
            <div className="text-white font-bold text-base mb-2">承西兰韵 · 兴农策筑振兴篇</div>
            <div className="text-white/70 text-xs leading-relaxed">
              源自恩施"世界硒都"，融合土家族西兰卡普非遗文化，以富硒小土豆为载体，让每一片薯片都承载着文化与健康的双重价值。
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[['96.4%', '土壤含硒率'], ['0.78μg', '硒含量/100g'], ['非遗', '慢烤工艺']].map(([v, l]) => (
                <div key={l} className="bg-white/10 rounded-xl py-2">
                  <div className="text-yellow-300 font-bold text-sm">{v}</div>
                  <div className="text-white/60 text-xs mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, onMore, children }: {
  title: string; icon: React.ReactNode; onMore: () => void; children: React.ReactNode
}) {
  return (
    <div className="mx-3 mt-4">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          {icon}
          <span className="font-bold text-gray-800 text-sm">{title}</span>
        </div>
        <button onClick={onMore} className="text-gray-400 text-xs flex items-center gap-0.5 btn-press">
          更多 <ChevronRight size={12} />
        </button>
      </div>
      {children}
    </div>
  );
}

function ProductCard({ product: p, rank, onAddCart, onDetail, added }: {
  product: typeof PRODUCTS[0];
  rank?: number;
  onAddCart: (e: React.MouseEvent) => void;
  onDetail: () => void;
  added: boolean;
}) {
  const getProductSales = useAppStore(s => s.getProductSales);
  const salesCount = getProductSales(p.id);
  return (
    <div className="flex-shrink-0 bg-white rounded-2xl overflow-hidden card-shadow btn-press" style={{ width: '150px' }} onClick={onDetail}>
      <div className="h-24 flex items-center justify-center text-3xl relative" style={{ background: p.bgColor }}>
        {p.image.startsWith('/') ? (
          <img src={p.image} alt={p.name} className="h-16 w-16 object-contain" />
        ) : (
          p.image
        )}
        {rank && (
          <div className={`absolute top-1.5 left-1.5 w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold ${rank === 1 ? 'bg-red-500' : rank === 2 ? 'bg-[#FFA54F]' : rank === 3 ? 'bg-yellow-500' : 'bg-gray-400'}`}>
            {rank}
          </div>
        )}
        {added && (
          <div className="absolute inset-0 bg-[#FFB870]/80 flex items-center justify-center">
            <span className="text-white font-bold text-sm">✓ 已加入</span>
          </div>
        )}
      </div>
      <div className="p-2">
        <div className="text-xs font-medium text-gray-800 mb-0.5 leading-tight line-clamp-2">{p.name}</div>
        {p.spec && <div className="text-gray-400 text-xs mb-1.5">{p.spec}</div>}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[#FFA54F] font-bold text-sm">¥{p.price}</span>
            <span className="text-gray-300 text-xs ml-1">已售{salesCount}+</span>
          </div>
          <button
            className="w-6 h-6 rounded-full flex items-center justify-center text-white btn-press shadow text-sm font-bold"
            style={{ background: '#FFA54F' }}
            onClick={onAddCart}
          >+</button>
        </div>
      </div>
    </div>
  );
}

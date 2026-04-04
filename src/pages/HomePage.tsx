import { useState, useEffect, useRef } from 'react';
import { Search, Bell, ChevronRight, Zap, Star, Gift } from 'lucide-react';
import { useAppStore } from '../store';
import { PRODUCTS, SERIES, BANNERS, SEASONAL_PRODUCTS } from '../data';

export default function HomePage() {
  const { navigate, addToCart } = useAppStore();
  const [bannerIdx, setBannerIdx] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setBannerIdx(i => (i + 1) % BANNERS.length), 3000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const hotProducts = PRODUCTS.filter(p => ['orig-80', 'pepper-80', 'cheese-80', 'truffle-80'].includes(p.id));
  const newProducts = PRODUCTS.filter(p => ['pepper-gift', 'truffle-80', 'truffle-gift'].includes(p.id));

  const handleAddCart = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    addToCart(id);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 900);
  };

  return (
    <div className="flex flex-col h-full" style={{ background: '#FFF8F0' }}>
      {/* 顶部搜索栏 */}
      <div className="flex-shrink-0" style={{ background: 'linear-gradient(180deg, #FF8C00 0%, #FF7000 100%)' }}>
        <div className="safe-top px-4 pb-3 flex items-center gap-2">
          <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-full flex items-center gap-2 px-3 py-2">
            <Search size={15} className="text-white/70 flex-shrink-0" />
            <span className="text-white/60 text-sm">搜索硒小薯好物...</span>
          </div>
          <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bell size={16} className="text-white" />
          </button>
        </div>
      </div>

      {/* 可滚动内容区 */}
      <div className="scroll-view pb-nav">
        {/* 轮播图 */}
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/7' }}>
          {BANNERS.map((banner, idx) => (
            <div
              key={banner.id}
              className="absolute inset-0 flex items-center justify-between px-5 transition-all duration-500"
              style={{
                background: banner.bg,
                transform: idx === bannerIdx ? 'translateX(0)' : idx < bannerIdx ? 'translateX(-100%)' : 'translateX(100%)',
                opacity: idx === bannerIdx ? 1 : 0,
              }}
            >
              <div className="flex-1">
                <div className="inline-block px-2 py-0.5 rounded-full text-xs mb-2 bg-white/25 text-white">
                  {banner.badge}
                </div>
                <div className="text-white text-lg font-bold mb-1">{banner.title}</div>
                <div className="text-white/80 text-xs leading-relaxed max-w-40">{banner.subtitle}</div>
                <button className="mt-2 bg-white/20 border border-white/40 rounded-full px-3 py-1 text-white text-xs btn-press">
                  立即查看 →
                </button>
              </div>
              <div className="text-5xl flex-shrink-0">{banner.icon}</div>
            </div>
          ))}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {BANNERS.map((_, i) => (
              <button key={i} onClick={() => setBannerIdx(i)}
                className={`rounded-full transition-all ${i === bannerIdx ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/40'}`}
              />
            ))}
          </div>
        </div>

        {/* 分类导航卡片 */}
        <div className="bg-white mx-3 -mt-2 rounded-2xl p-3 card-shadow relative z-10">
          <div className="grid grid-cols-4 gap-1">
            {SERIES.map(s => (
              <button
                key={s.id}
                className="btn-press flex flex-col items-center gap-1 py-1.5 px-1 rounded-xl hover:bg-orange-50 transition-colors"
                onClick={() => {
                  navigate('category');
                  useAppStore.getState().setActiveCategoryId(s.id);
                }}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: s.bgColor }}>
                  {s.icon}
                </div>
                <span className="text-xs text-gray-700 font-medium text-center leading-tight">{s.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 公益横幅 */}
        <div className="mx-3 mt-3 rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #FF8C00, #FF6B00)' }}>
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

        {/* 热销榜 */}
        <Section title="🔥 热销榜" icon={<Zap size={14} className="text-orange-500" />} onMore={() => navigate('category')}>
          <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {hotProducts.map((p, idx) => (
              <ProductCard
                key={p.id}
                product={p}
                rank={idx + 1}
                added={addedId === p.id}
                onAddCart={(e) => handleAddCart(e, p.id)}
                onDetail={() => navigate('product_detail', { productId: p.id })}
              />
            ))}
          </div>
        </Section>

        {/* 新品上市 */}
        <Section title="✨ 新品上市" icon={<Star size={14} className="text-yellow-500" />} onMore={() => navigate('category')}>
          <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {newProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                added={addedId === p.id}
                onAddCart={(e) => handleAddCart(e, p.id)}
                onDetail={() => navigate('product_detail', { productId: p.id })}
              />
            ))}
          </div>
        </Section>

        {/* 四季礼盒 */}
        <Section title="🎁 四季礼盒" icon={<Gift size={14} className="text-red-500" />} onMore={() => navigate('category')}>
          <div className="grid grid-cols-2 gap-2.5">
            {SEASONAL_PRODUCTS.map(p => (
              <div
                key={p.id}
                className="bg-white rounded-2xl overflow-hidden card-shadow btn-press"
                onClick={() => navigate('product_detail', { productId: 'orig-gift' })}
              >
                <div className="h-20 flex items-center justify-center text-3xl" style={{ background: p.bgColor }}>
                  {p.image}
                </div>
                <div className="p-2.5">
                  <div className="text-xs font-medium text-gray-800 mb-1 leading-tight">{p.name}</div>
                  <div className="flex gap-1 mb-1.5 flex-wrap">
                    {p.tags.slice(0,2).map(t => <span key={t} className="tag text-orange-600" style={{ background: '#FFF3E0' }}>{t}</span>)}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-orange-500 font-bold text-sm">¥{p.price}</span>
                      <span className="text-gray-300 text-xs line-through ml-1">¥{p.originalPrice}</span>
                    </div>
                    <button
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white btn-press shadow text-sm font-bold"
                      style={{ background: '#FF8C00' }}
                      onClick={(e) => { e.stopPropagation(); handleAddCart(e, 'orig-gift'); }}
                    >+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 品牌故事 */}
        <div className="mx-3 mb-4 mt-4 rounded-2xl overflow-hidden card-shadow pattern-bg" style={{ background: 'linear-gradient(135deg, #5C3A1E 0%, #3D2B10 100%)' }}>
          <div className="p-4">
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
  return (
    <div className="flex-shrink-0 bg-white rounded-2xl overflow-hidden card-shadow btn-press" style={{ width: '130px' }} onClick={onDetail}>
      <div className="h-20 flex items-center justify-center text-3xl relative" style={{ background: p.bgColor }}>
        {p.image}
        {rank && (
          <div className={`absolute top-1.5 left-1.5 w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold ${rank === 1 ? 'bg-red-500' : rank === 2 ? 'bg-orange-400' : rank === 3 ? 'bg-yellow-500' : 'bg-gray-400'}`}>
            {rank}
          </div>
        )}
        {added && (
          <div className="absolute inset-0 bg-green-500/80 flex items-center justify-center">
            <span className="text-white font-bold text-sm">✓ 已加入</span>
          </div>
        )}
      </div>
      <div className="p-2">
        <div className="text-xs font-medium text-gray-800 mb-0.5 leading-tight line-clamp-2">{p.name}</div>
        <div className="text-gray-400 text-xs mb-1.5">{p.spec}</div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-orange-500 font-bold text-sm">¥{p.price}</span>
            <span className="text-gray-300 text-xs line-through ml-1">¥{p.originalPrice}</span>
          </div>
          <button
            className="w-6 h-6 rounded-full flex items-center justify-center text-white btn-press shadow text-sm font-bold"
            style={{ background: '#FF8C00' }}
            onClick={onAddCart}
          >+</button>
        </div>
      </div>
    </div>
  );
}

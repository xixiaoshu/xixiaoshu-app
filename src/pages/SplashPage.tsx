import { useState } from 'react';
import { useAppStore } from '../store';

export default function SplashPage() {
  const navigate = useAppStore(s => s.navigate);
  const [closing, setClosing] = useState(false);

  const handleStart = () => {
    setClosing(true);
    setTimeout(() => navigate('home'), 350);
  };

  return (
    <div
      className={`absolute inset-0 z-50 flex flex-col items-center justify-between py-10 transition-all duration-350 ${closing ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
    >
      {/* 西兰卡普四十八勾纹样底图 - 使用淡化后的图片 */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/xilankapu-pattern-light.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* 橙色渐变遮罩 - 上方较透明让纹样可见，底部保持可见性 */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: 'linear-gradient(180deg, rgba(255,140,0,0.25) 0%, rgba(255,107,0,0.45) 40%, rgba(230,80,0,0.65) 100%)' }}
      />

      {/* 顶部装饰 */}
      <div className="relative z-[2] text-white/30 text-xs tracking-widest pt-4">XT · SELENIUM POTATO</div>

      {/* 核心Logo区 */}
      <div className="relative z-[2] flex flex-col items-center anim-bounce-in">
        {/* IP形象 */}
        <div className="relative mb-5">
          {/* 外圈旋转装饰 */}
          <div className="absolute inset-0 w-40 h-40 rounded-full border-2 border-dashed border-white/30"
            style={{ animation: 'spin-slow 12s linear infinite reverse', margin: '-12px' }} />
          <div className="absolute inset-0 w-36 h-36 rounded-full border-2 border-white/20"
            style={{ animation: 'spin-slow 8s linear infinite' }} />
          {/* 主图标 */}
          <div className="w-32 h-32 rounded-full bg-white/20 border-4 border-white/50 flex items-center justify-center shadow-2xl overflow-hidden">
            <img src="/xixiaoshu-mascot.png" alt="硒小薯" className="w-24 h-24 object-contain" />
          </div>
        </div>

        {/* 品牌名 */}
        <div className="text-5xl font-bold text-white tracking-widest mb-1" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.25)' }}>
          硒小薯
        </div>
        <div className="text-white/70 text-xs tracking-wider mb-5">XT · 世界硒都 · 恩施出品</div>

        {/* 品牌口号 */}
        <div className="text-center px-8">
          <div className="text-white font-semibold text-lg leading-relaxed">承西兰韵 · 兴农策筑</div>
          <div className="text-white/75 text-sm mt-1">恩施富硒 · 非遗慢烤 · 国潮健康零食</div>
        </div>

        {/* 卖点标签 */}
        <div className="flex gap-2 mt-5 flex-wrap justify-center px-8">
          {['0反式脂肪', '富硒土豆', '非遗工艺', '儿童友好'].map(tag => (
            <span key={tag} className="bg-white/20 text-white text-xs px-3 py-1 rounded-full border border-white/30">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 底部 */}
      <div className="relative z-[2] w-full px-8 flex flex-col gap-3">
        {/* 公益提示 */}
        <div className="bg-white/15 rounded-2xl p-3 text-center border border-white/20">
          <div className="text-white/90 text-xs">💝 每售出一包，捐赠1元，助力山区教育</div>
        </div>

        {/* 立即探索按钮 */}
        <button
          onClick={handleStart}
          className="btn-press w-full py-4 bg-white rounded-2xl font-bold text-lg shadow-lg active:bg-orange-50"
          style={{ color: '#FF8C00' }}
        >
          🛒 立即探索
        </button>

        <div className="text-white/40 text-xs text-center">湖北恩施 · 世界硒都出品 · © 2026 硒豆团队</div>
      </div>
    </div>
  );
}

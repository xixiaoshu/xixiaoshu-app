import { ChevronRight, Package, Truck, CheckCircle, RotateCcw, Share2, Headphones, Info, Settings } from 'lucide-react';
import { useAppStore } from '../store';

export default function MinePage() {
  const { navigate, orders } = useAppStore();

  const counts = {
    pending_pay: orders.filter(o => o.status === 'pending_pay').length,
    pending_ship: orders.filter(o => o.status === 'pending_ship').length,
    pending_receive: orders.filter(o => o.status === 'pending_receive').length,
    after_sale: orders.filter(o => o.status === 'after_sale').length,
  };

  return (
    <div className="flex flex-col h-full" style={{ background: '#F5F5F5' }}>
      {/* 主体内容（整体滚动，头部不固定） */}
      <div className="scroll-view flex-1 pb-nav">
        {/* 用户头部 - 背景图作为底图 */}
        <div className="relative" style={{ height: '160px' }}>
          <img src="/header-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
          <div className="absolute inset-0 px-4 pt-3 safe-top flex items-start">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-2 border-white/80 overflow-hidden shadow-lg flex-shrink-0">
                <img src="/avatar.jpg" alt="头像" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-gray-900 font-bold text-lg">我嘞个豆</div>
                <div className="text-gray-700 text-xs mt-0.5">恩施会员 · 爱心大使</div>
                <div className="mt-1.5 flex gap-1.5">
                  <span className="bg-yellow-300 text-yellow-800 text-xs px-2 py-0.5 rounded-full font-medium">🏅 金豆会员</span>
                  <span className="bg-white/80 text-gray-700 text-xs px-2 py-0.5 rounded-full">已捐赠 ¥13</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 我的订单 */}
        <div className="mx-3 mt-3 bg-white rounded-2xl overflow-hidden card-shadow relative z-10">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
            <span className="font-bold text-gray-800 text-sm">我的订单</span>
            <button onClick={() => navigate('order_list')} className="text-gray-400 text-xs flex items-center gap-0.5 btn-press">
              全部订单 <ChevronRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-4 py-1">
            {[
              { icon: <Package size={22} className="text-[#FFB870]" />, label: '待付款', count: counts.pending_pay },
              { icon: <Truck size={22} className="text-blue-400" />, label: '待发货', count: counts.pending_ship },
              { icon: <CheckCircle size={22} className="text-green-400" />, label: '待收货', count: counts.pending_receive },
              { icon: <RotateCcw size={22} className="text-red-400" />, label: '售后', count: counts.after_sale },
            ].map(item => (
              <button key={item.label} onClick={() => navigate('order_list')}
                className="flex flex-col items-center gap-1 py-3 btn-press relative">
                {item.icon}
                {item.count > 0 && (
                  <span className="absolute top-2 right-3 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                    {item.count}
                  </span>
                )}
                <span className="text-gray-500 text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 我的服务 */}
        <div className="mx-3 mt-3 bg-white rounded-2xl overflow-hidden card-shadow">
          {[
            { icon: '🎁', label: '我的优惠券', extra: '2张可用' },
            { icon: '⭐', label: '我的收藏', extra: '4件商品' },
            { icon: '📍', label: '收货地址', extra: '' },
          ].map((item, i) => (
            <div key={item.label}>
              {i > 0 && <div className="mx-4 h-px bg-gray-50" />}
              <button className="w-full flex items-center gap-3 px-4 py-3.5 btn-press">
                <span className="text-lg w-7 text-center">{item.icon}</span>
                <span className="flex-1 text-gray-700 text-sm text-left">{item.label}</span>
                {item.extra && <span className="text-gray-400 text-xs">{item.extra}</span>}
                <ChevronRight size={14} className="text-gray-300" />
              </button>
            </div>
          ))}
        </div>

        {/* 更多功能 */}
        <div className="mx-3 mt-3 bg-white rounded-2xl overflow-hidden card-shadow">
          {[
            { icon: <Headphones size={16} className="text-[#FFB870]" />, label: '联系客服', extra: '24小时在线' },
            { icon: <Share2 size={16} className="text-blue-400" />, label: '分享海报', extra: '生成专属海报' },
            { icon: <Info size={16} className="text-gray-400" />, label: '关于我们', extra: '品牌故事' },
            { icon: <Settings size={16} className="text-gray-400" />, label: '设置', extra: '' },
          ].map((item, i) => (
            <div key={item.label}>
              {i > 0 && <div className="mx-4 h-px bg-gray-50" />}
              <button className="w-full flex items-center gap-3 px-4 py-3 btn-press">
                <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0">{item.icon}</div>
                <span className="flex-1 text-gray-700 text-sm text-left">{item.label}</span>
                {item.extra && <span className="text-gray-400 text-xs">{item.extra}</span>}
                <ChevronRight size={14} className="text-gray-300" />
              </button>
            </div>
          ))}
        </div>

        {/* 品牌信息 */}
        <div className="mx-3 mt-3 mb-4 rounded-2xl p-4 text-center" style={{ background: 'linear-gradient(135deg, #FFF5EB, #FFE8D0)' }}>
          <img src="/xidou-logo.png" alt="硒豆" className="w-16 h-16 mx-auto mb-1.5 object-contain" />
          <div className="font-bold text-sm mb-1" style={{ color: '#FFA54F' }}>硒小薯 · 硒豆团队出品</div>
          <div className="text-gray-400 text-xs leading-relaxed">湖北恩施 · 世界硒都 · 非遗工艺<br />富硒健康 · 国潮IP · 助农公益</div>
          <div className="mt-2 text-gray-300 text-xs">v1.0.0 · © 2026 硒豆团队版权所有</div>
        </div>
      </div>
    </div>
  );
}

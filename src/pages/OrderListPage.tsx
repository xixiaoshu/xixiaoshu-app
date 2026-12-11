import { useState } from 'react';
import { ChevronLeft, Package, Truck, CheckCircle, RotateCcw, Trash2 } from 'lucide-react';
import { useAppStore } from '../store';

const statusConfig = {
  pending_pay: { label: '待付款', color: 'text-red-500', bg: 'bg-red-50', icon: <Package size={14} className="text-red-400" /> },
  pending_ship: { label: '待发货', color: 'text-[#FFA54F]', bg: 'bg-[#FFF5EB]', icon: <Package size={14} className="text-[#FFA54F]" /> },
  pending_receive: { label: '待收货', color: 'text-blue-500', bg: 'bg-blue-50', icon: <Truck size={14} className="text-blue-400" /> },
  completed: { label: '已完成', color: 'text-green-500', bg: 'bg-green-50', icon: <CheckCircle size={14} className="text-green-400" /> },
  after_sale: { label: '售后中', color: 'text-gray-500', bg: 'bg-gray-50', icon: <RotateCcw size={14} className="text-gray-400" /> },
};

export default function OrderListPage() {
  const { goBack, orders, deleteOrder } = useAppStore();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = (orderId: string) => {
    if (deletingId === orderId) {
      // 二次确认：真正删除
      deleteOrder(orderId);
      setDeletingId(null);
    } else {
      // 第一次点击：进入确认状态
      setDeletingId(orderId);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="flex-shrink-0 bg-white px-4 flex items-center gap-3 shadow-sm safe-top" style={{ paddingBottom: '12px' }}>
        <button onClick={goBack} className="btn-press w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <span className="font-bold text-gray-800 text-lg">全部订单</span>
      </div>

      <div className="scroll-view flex-1 pb-nav">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="text-6xl mb-4 opacity-30">📦</div>
            <div className="text-gray-400">暂无订单记录</div>
          </div>
        ) : (
          <div className="mx-3 mt-3 space-y-3">
            {orders.map(order => {
              const cfg = statusConfig[order.status];
              return (
                <div key={order.id} className="bg-white rounded-2xl overflow-hidden card-shadow">
                  {/* 订单头 */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
                    <div className="text-xs text-gray-400">{order.createTime}</div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1 ${cfg.color} ${cfg.bg}`}>
                        {cfg.icon} {cfg.label}
                      </span>
                      <button
                        onClick={() => handleDelete(order.id)}
                        className={`btn-press p-1.5 rounded-lg transition-all ${deletingId === order.id ? 'bg-red-50 text-red-500' : 'text-gray-300 hover:text-red-400 hover:bg-red-50'}`}
                        title={deletingId === order.id ? '再次点击确认删除' : '删除订单'}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  {deletingId === order.id && (
                    <div className="px-4 py-2 bg-red-50 flex items-center justify-between">
                      <span className="text-red-500 text-xs">确认删除此订单？</span>
                      <div className="flex gap-2">
                        <button onClick={() => setDeletingId(null)} className="text-xs text-gray-500 px-2 py-1 rounded btn-press">取消</button>
                        <button onClick={() => handleDelete(order.id)} className="text-xs text-white bg-red-500 px-2 py-1 rounded btn-press">删除</button>
                      </div>
                    </div>
                  )}
                  {/* 商品预览 */}
                  <div className="px-4 py-3">
                    {order.items.slice(0, 2).map(item => (
                      <div key={item.product.id} className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: item.product.bgColor }}>
                          {item.product.image.startsWith('/') ? (
                            <img src={item.product.image} alt={item.product.name} className="w-9 h-9 object-contain" />
                          ) : (
                            item.product.image
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-gray-800 font-medium truncate">{item.product.name}</div>
                          <div className="text-gray-400 text-xs">{item.product.spec} × {item.quantity}</div>
                        </div>
                        <div className="text-gray-600 text-sm font-medium">¥{(item.product.price * item.quantity).toFixed(2)}</div>
                      </div>
                    ))}
                    {order.items.length > 2 && (
                      <div className="text-gray-400 text-xs ml-15">...等{order.items.length}件商品</div>
                    )}
                  </div>
                  {/* 订单底部 */}
                  <div className="flex items-center justify-between px-4 py-3 border-t border-gray-50">
                    <div className="text-xs text-gray-400">
                      订单号：{order.orderNo.slice(-8)}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600 text-sm">共付：</span>
                      <span className="text-[#FFA54F] font-bold">¥{order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                  {/* 操作按钮 */}
                  <div className="flex gap-2 px-4 pb-3">
                    <button className="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 text-sm btn-press">
                      查看物流
                    </button>
                    {order.status === 'pending_receive' && (
                      <button className="flex-1 py-2 rounded-xl text-white text-sm btn-press shadow-sm"
                        style={{ background: 'linear-gradient(135deg, #FFA54F, #FF8C00)' }}>
                        确认收货
                      </button>
                    )}
                    {order.status === 'pending_pay' && (
                      <button className="flex-1 py-2 rounded-xl text-white text-sm btn-press shadow-sm"
                        style={{ background: 'linear-gradient(135deg, #FFA54F, #FF8C00)' }}>
                        立即付款
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

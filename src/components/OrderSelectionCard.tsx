import React from 'react';
import { Order } from '../types';
import { Package, Clock, CheckCircle2, ChevronRight, Truck, AlertCircle } from 'lucide-react';

interface OrderSelectionCardProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onViewAllOrders?: () => void;
}

export const OrderSelectionCard: React.FC<OrderSelectionCardProps> = ({
  orders,
  onSelectOrder,
  onViewAllOrders,
}) => {
  return (
    <div className="w-full space-y-2.5 my-2 text-left">
      {orders.map((order) => {
        const firstItem = order.items[0];
        const isOutForDelivery = order.status === 'Out for Delivery';
        const isDelivered = order.status === 'Delivered';
        const isRefundProcessing = order.status === 'Refund Processing';

        return (
          <div
            key={order.id}
            id={`order-select-${order.orderNumber}`}
            className="group bg-white rounded-2xl p-3.5 border border-slate-200/90 hover:border-[rgb(0,172,212)] shadow-2xs hover:shadow-md transition-all duration-200"
          >
            {/* Top row: Order number & status badge */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 mb-2.5">
              <div className="flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-bold text-slate-900 font-mono">
                  Order #{order.orderNumber}
                </span>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                  isOutForDelivery
                    ? 'bg-pink-50 text-[rgb(236,0,140)] border border-pink-200/60 animate-pulse'
                    : isDelivered
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                    : isRefundProcessing
                    ? 'bg-amber-50 text-amber-700 border border-amber-200/60'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {isOutForDelivery && <Truck className="w-3 h-3" />}
                {isDelivered && <CheckCircle2 className="w-3 h-3" />}
                {order.status}
              </span>
            </div>

            {/* Middle: Product image & details */}
            <div className="flex items-center gap-3">
              <img
                src={firstItem?.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150'}
                alt={firstItem?.name || 'Product'}
                className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0 bg-slate-50"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-semibold text-slate-900 truncate">
                  {firstItem?.name}
                </h4>
                <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500">
                  <span className="font-bold text-slate-900">৳{order.totalAmount.toLocaleString()}</span>
                  <span>•</span>
                  <span>{order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}</span>
                  {order.expectedDate && (
                    <>
                      <span>•</span>
                      <span className="text-slate-600 truncate">{order.expectedDate}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom: Select CTA */}
            <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">Placed on {order.orderDate}</span>
              <button
                id={`btn-select-order-${order.orderNumber}`}
                onClick={() => onSelectOrder(order)}
                className="py-1.5 px-3 bg-[rgb(236,0,140)] hover:bg-[#d4007d] active:scale-98 text-white rounded-xl text-xs font-semibold flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
              >
                Select Order
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}

      {onViewAllOrders && (
        <button
          id="btn-view-all-orders"
          onClick={onViewAllOrders}
          className="w-full py-2 bg-white hover:bg-gray-100 text-slate-700 border border-gray-200 rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          View all orders (4)
        </button>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { X, Search, ChevronRight, Package, Clock, Truck, CheckCircle2, AlertCircle } from 'lucide-react';
import { Order } from '../types';

interface MyOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onViewOrderDetails?: (order: Order) => void;
}

export const MyOrdersModal: React.FC<MyOrdersModalProps> = ({
  isOpen,
  onClose,
  orders,
  onSelectOrder,
  onViewOrderDetails,
}) => {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'returns' | 'cancelled'>('all');
  const [detailModalOrder, setDetailModalOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  // Filter orders according to tab and search
  const filteredOrders = orders.filter((ord) => {
    const searchLower = search.toLowerCase();
    const matchesSearch =
      ord.orderNumber.toLowerCase().includes(searchLower) ||
      ord.items.some((i) => i.name.toLowerCase().includes(searchLower)) ||
      (ord.sellerName && ord.sellerName.toLowerCase().includes(searchLower));

    if (!matchesSearch) return false;

    if (activeTab === 'returns') {
      return (
        ord.status === 'Refund Processing' ||
        ord.status === 'Refund Completed' ||
        ord.returnRequestId !== undefined ||
        ord.refundAmount !== undefined
      );
    }

    if (activeTab === 'cancelled') {
      return ord.status === 'Cancelled' || ord.statusBadge === 'Cancelled';
    }

    return true; // 'all'
  });

  const handleSelect = (order: Order) => {
    onSelectOrder(order);
    onClose();
  };

  const handleOpenDetails = (order: Order) => {
    if (onViewOrderDetails) {
      onViewOrderDetails(order);
      onClose();
    } else {
      setDetailModalOrder(order);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="my-orders-modal"
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full p-4 sm:p-5 shadow-2xl border border-gray-100 text-left flex flex-col max-h-[90vh] h-[85vh] sm:h-auto animate-in slide-in-from-bottom sm:zoom-in-95 duration-200"
      >
        {/* Top Drag Handle (from Reference Image 4) */}
        <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-2 shrink-0" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 shrink-0">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
            Select Order to Check
          </h3>
          <button
            id="btn-close-my-orders-modal"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar (from Reference Image 4) */}
        <div className="pt-3 pb-2 shrink-0">
          <div className="relative">
            <input
              id="orders-search-input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order ID or item name..."
              className="w-full pl-9 pr-4 py-2 bg-white text-xs rounded-xl border border-gray-300 focus:border-[#00acc1] focus:ring-1 focus:ring-[#00acc1] outline-none transition-all placeholder:text-slate-400 font-normal"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Tabs: All Orders / Returns / Cancelled (from Reference Image 4) */}
        <div className="flex items-center gap-1 pb-3 shrink-0 text-xs">
          <button
            id="tab-all-orders"
            onClick={() => setActiveTab('all')}
            className={`px-4 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-pink-50 text-[rgb(236,0,140)]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Orders
          </button>
          <button
            id="tab-returns"
            onClick={() => setActiveTab('returns')}
            className={`px-4 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
              activeTab === 'returns'
                ? 'bg-pink-50 text-[rgb(236,0,140)]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Returns
          </button>
          <button
            id="tab-cancelled"
            onClick={() => setActiveTab('cancelled')}
            className={`px-4 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
              activeTab === 'cancelled'
                ? 'bg-pink-50 text-[rgb(236,0,140)]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Cancelled
          </button>
        </div>

        {/* Order Cards List (from Reference Image 4) */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-1">
          {filteredOrders.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs">
              <Package className="w-8 h-8 mx-auto text-slate-300 mb-2 stroke-[1.5]" />
              <p className="font-semibold text-slate-600">No orders found</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Try searching with a different order ID or keyword
              </p>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const primaryItem = order.items[0];
              const seller = order.sellerName || 'Cartup Retail';
              const fulfillment = order.fulfilledBy || 'Fulfilled by Cartup';
              const isPaid = order.paymentStatus === 'Successful' || order.paymentStatus === 'Refunded';

              // Determine status badge (Pending / Confirmed / Cancelled)
              const badgeStatus: 'Pending' | 'Confirmed' | 'Cancelled' = 
                order.statusBadge ||
                (order.status === 'Cancelled'
                  ? 'Cancelled'
                  : order.status === 'Order Placed' || order.status === 'Delivered'
                  ? 'Confirmed'
                  : 'Pending');

              return (
                <div
                  key={order.id}
                  id={`order-card-${order.orderNumber}`}
                  className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-3.5 text-left space-y-2.5 transition-all hover:border-cyan-300"
                >
                  {/* Top Row: Seller Name, Fulfillment, Paid/Unpaid Badge */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#008ba3] tracking-wide text-xs">
                        {seller}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {fulfillment}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${
                        isPaid
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isPaid ? 'Paid' : 'Unpaid'}
                    </span>
                  </div>

                  {/* Middle Row: Product Image, Details, Variant, Qty & Price, Status Badge */}
                  <div className="flex items-start gap-3">
                    <div className="w-14 h-14 rounded-lg bg-slate-50 border border-slate-200/80 p-0.5 shrink-0 overflow-hidden flex items-center justify-center">
                      <img
                        src={primaryItem?.image}
                        alt={primaryItem?.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          // Clean SVG fallback
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-semibold text-slate-900 leading-snug line-clamp-2">
                          {primaryItem?.name}
                        </h4>

                        {/* Status Badge from Reference Image 4 */}
                        <span
                          className={`shrink-0 ml-1 px-2 py-0.5 rounded text-[10px] font-bold text-white ${
                            badgeStatus === 'Pending'
                              ? 'bg-amber-500'
                              : badgeStatus === 'Confirmed'
                              ? 'bg-emerald-600'
                              : 'bg-red-500'
                          }`}
                        >
                          {badgeStatus}
                        </span>
                      </div>

                      {/* Variant Tag */}
                      {primaryItem?.variant && (
                        <div className="mt-1">
                          <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium inline-block">
                            {primaryItem.variant}
                          </span>
                        </div>
                      )}

                      {/* Quantity & Bangladeshi Taka Price */}
                      <div className="flex items-center justify-between mt-1 text-xs">
                        <span className="text-slate-500 text-[11px] font-mono">
                          {primaryItem?.quantity || 1} ×
                          <strong className="text-slate-900 text-xs ml-1.5 font-sans font-bold">
                            ৳ {primaryItem?.price ? primaryItem.price.toLocaleString() : order.totalAmount.toLocaleString()}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Order ID, Details Button, Select Button */}
                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block leading-tight">
                        Order ID:
                      </span>
                      <span className="text-xs font-mono font-medium text-slate-700 tracking-tight">
                        {order.orderNumber}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        id={`btn-order-details-${order.orderNumber}`}
                        onClick={() => handleOpenDetails(order)}
                        className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        id={`btn-order-select-${order.orderNumber}`}
                        onClick={() => handleSelect(order)}
                        className="px-4 py-1.5 bg-[#00acc1] hover:bg-[#0097a7] active:scale-95 text-white rounded-lg text-xs font-bold transition-all shadow-2xs cursor-pointer"
                      >
                        Select
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Quick Footer hint */}
        <div className="pt-2 border-t border-gray-100 text-center shrink-0">
          <p className="text-[11px] text-slate-500">
            Select an order to continue your assistance flow with Carto.
          </p>
        </div>
      </div>

      {/* Internal Details Modal if opened */}
      {detailModalOrder && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-gray-100 text-left space-y-3 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Order Details
                </span>
                <h4 className="text-sm font-bold text-slate-900 font-mono">
                  #{detailModalOrder.orderNumber}
                </h4>
              </div>
              <button
                onClick={() => setDetailModalOrder(null)}
                className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                <span className="text-slate-500 block text-[11px]">Status</span>
                <p className="font-bold text-slate-800">{detailModalOrder.statusDescription}</p>
                <p className="text-[11px] text-slate-500">Expected: {detailModalOrder.expectedDate}</p>
              </div>

              <div className="space-y-1.5">
                <span className="text-slate-500 font-bold block text-[11px]">Items:</span>
                {detailModalOrder.items.map((it) => (
                  <div key={it.id} className="flex items-center justify-between p-2 border border-slate-100 rounded-lg">
                    <span className="truncate flex-1 font-medium text-slate-800 pr-2">{it.name}</span>
                    <span className="font-bold text-slate-900 shrink-0 font-mono">৳{it.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between font-bold border-t border-slate-100">
                <span>Total Amount:</span>
                <span className="text-sm font-mono text-[rgb(236,0,140)]">৳{detailModalOrder.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => setDetailModalOrder(null)}
                className="flex-1 py-2 border border-slate-300 text-slate-700 rounded-xl font-semibold text-xs hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const sel = detailModalOrder;
                  setDetailModalOrder(null);
                  handleSelect(sel);
                }}
                className="flex-1 py-2 bg-[#00acc1] hover:bg-[#0097a7] text-white rounded-xl font-bold text-xs"
              >
                Select This Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

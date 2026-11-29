import React, { useState } from 'react';
import { X, Search, ChevronRight, RotateCcw, Clock, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { Order } from '../types';

interface MyReturnsModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onSelectReturn: (order: Order) => void;
  onViewReturnDetails?: (order: Order) => void;
}

export const MyReturnsModal: React.FC<MyReturnsModalProps> = ({
  isOpen,
  onClose,
  orders,
  onSelectReturn,
  onViewReturnDetails,
}) => {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'processing' | 'eligible'>('all');
  const [detailModalReturn, setDetailModalReturn] = useState<Order | null>(null);

  if (!isOpen) return null;

  // Filter return-related orders
  const returnOrders = orders.filter((ord) => {
    const isReturnRelated = 
      ord.status === 'Refund Processing' || 
      ord.status === 'Refund Completed' || 
      ord.status === 'Delivered' || 
      ord.returnRequestId !== undefined ||
      ord.refundAmount !== undefined;

    if (!isReturnRelated) return false;

    const searchLower = search.toLowerCase();
    const matchesSearch =
      ord.orderNumber.toLowerCase().includes(searchLower) ||
      (ord.returnRequestId && ord.returnRequestId.toLowerCase().includes(searchLower)) ||
      ord.items.some((i) => i.name.toLowerCase().includes(searchLower)) ||
      (ord.sellerName && ord.sellerName.toLowerCase().includes(searchLower));

    if (!matchesSearch) return false;

    if (activeTab === 'processing') {
      return ord.status === 'Refund Processing' || ord.returnStatus === 'Refund Processing';
    }

    if (activeTab === 'eligible') {
      return ord.status === 'Delivered' && ord.status !== 'Refund Processing' && ord.status !== 'Refund Completed';
    }

    return true; // 'all'
  });

  const handleSelect = (order: Order) => {
    onSelectReturn(order);
    onClose();
  };

  const handleOpenDetails = (order: Order) => {
    if (onViewReturnDetails) {
      onViewReturnDetails(order);
      onClose();
    } else {
      setDetailModalReturn(order);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="my-returns-modal"
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full p-4 sm:p-5 shadow-2xl border border-gray-100 text-left flex flex-col max-h-[90vh] h-[85vh] sm:h-auto animate-in slide-in-from-bottom sm:zoom-in-95 duration-200"
      >
        {/* Top Drag Handle (Matching My Orders) */}
        <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-2 shrink-0" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 shrink-0">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
            Select Return to Check
          </h3>
          <button
            id="btn-close-my-returns-modal"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="pt-3 pb-2 shrink-0">
          <div className="relative">
            <input
              id="returns-search-input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Return ID, Order ID, or item..."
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

        {/* Tabs: All Returns / Refund Processing / Eligible */}
        <div className="flex items-center gap-1 pb-3 shrink-0 text-xs">
          <button
            id="tab-all-returns"
            onClick={() => setActiveTab('all')}
            className={`px-4 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-pink-50 text-[rgb(236,0,140)]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Returns
          </button>
          <button
            id="tab-processing-returns"
            onClick={() => setActiveTab('processing')}
            className={`px-4 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
              activeTab === 'processing'
                ? 'bg-pink-50 text-[rgb(236,0,140)]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Processing
          </button>
          <button
            id="tab-eligible-returns"
            onClick={() => setActiveTab('eligible')}
            className={`px-4 py-1.5 rounded-full font-bold transition-all cursor-pointer ${
              activeTab === 'eligible'
                ? 'bg-pink-50 text-[rgb(236,0,140)]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            7-Day Eligible
          </button>
        </div>

        {/* Return Cards List (Visual language matches My Orders) */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-1">
          {returnOrders.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs">
              <RotateCcw className="w-8 h-8 mx-auto text-slate-300 mb-2 stroke-[1.5]" />
              <p className="font-semibold text-slate-600">No returns found</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Delivered orders within 7 days are eligible for easy returns
              </p>
            </div>
          ) : (
            returnOrders.map((order) => {
              const primaryItem = order.items[0];
              const seller = order.sellerName || 'Cartup Retail';
              const fulfillment = order.fulfilledBy || 'Fulfilled by Cartup';
              const isProcessing = order.status === 'Refund Processing' || order.returnStatus === 'Refund Processing';
              const returnReqId = order.returnRequestId || `RET-${order.orderNumber.slice(-6)}`;

              return (
                <div
                  key={order.id}
                  id={`return-card-${returnReqId}`}
                  className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-3.5 text-left space-y-2.5 transition-all hover:border-pink-300"
                >
                  {/* Top Row: Seller Name, Return Request ID, Status Badge */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#008ba3] tracking-wide text-xs">
                        {seller}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {fulfillment}
                      </span>
                    </div>

                    {isProcessing ? (
                      <span className="bg-amber-500 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                        Refund Processing
                      </span>
                    ) : (
                      <span className="bg-emerald-600 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                        Eligible
                      </span>
                    )}
                  </div>

                  {/* Middle Row: Product Image, Details, Variant, Return Value */}
                  <div className="flex items-start gap-3">
                    <div className="w-14 h-14 rounded-lg bg-slate-50 border border-slate-200/80 p-0.5 shrink-0 overflow-hidden flex items-center justify-center">
                      <img
                        src={primaryItem?.image}
                        alt={primaryItem?.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-900 leading-snug line-clamp-2">
                        {primaryItem?.name}
                      </h4>

                      {/* Variant and Distinct Return Request ID */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        {primaryItem?.variant && (
                          <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium">
                            {primaryItem.variant}
                          </span>
                        )}
                        <span className="bg-pink-50 text-[rgb(236,0,140)] border border-pink-200/70 text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                          Return ID: {returnReqId}
                        </span>
                      </div>

                      {/* Refund Amount & Method */}
                      <div className="flex items-center justify-between mt-1 text-xs">
                        <span className="text-slate-500 text-[11px] font-mono">
                          {primaryItem?.quantity || 1} ×
                          <strong className="text-[rgb(236,0,140)] text-xs ml-1.5 font-sans font-bold">
                            ৳ {(order.refundAmount || order.totalAmount).toLocaleString()}
                          </strong>
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {order.refundMethod || order.paymentMethod}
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
                        id={`btn-return-details-${order.orderNumber}`}
                        onClick={() => handleOpenDetails(order)}
                        className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        id={`btn-return-select-${order.orderNumber}`}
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

        {/* Footer */}
        <div className="pt-2 border-t border-gray-100 text-center shrink-0">
          <p className="text-[11px] text-slate-500">
            Cartup 7-day buyer protection ensures safe returns and verified refunds.
          </p>
        </div>
      </div>

      {/* Internal Return Details Modal */}
      {detailModalReturn && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-gray-100 text-left space-y-3 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div>
                <span className="text-[10px] text-[rgb(236,0,140)] font-bold uppercase tracking-wider">
                  Return & Refund Details
                </span>
                <h4 className="text-sm font-bold text-slate-900 font-mono">
                  Order #{detailModalReturn.orderNumber}
                </h4>
              </div>
              <button
                onClick={() => setDetailModalReturn(null)}
                className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-pink-50/60 border border-pink-100 rounded-xl space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 text-[11px] font-bold">Return Request ID:</span>
                  <span className="font-mono font-bold text-[rgb(236,0,140)]">
                    {detailModalReturn.returnRequestId || `RET-${detailModalReturn.orderNumber.slice(-6)}`}
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 pt-1">
                  {detailModalReturn.statusDescription}
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Refund Amount:</span>
                  <span className="font-extrabold text-slate-900 font-mono text-sm">
                    ৳{(detailModalReturn.refundAmount || detailModalReturn.totalAmount).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Transfer Destination:</span>
                  <span className="font-medium text-slate-700">{detailModalReturn.refundMethod || detailModalReturn.paymentMethod}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Estimated Timeframe:</span>
                  <span className="font-medium text-slate-700">{detailModalReturn.refundExpectedDays || '2-3 business days'}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => setDetailModalReturn(null)}
                className="flex-1 py-2 border border-slate-300 text-slate-700 rounded-xl font-semibold text-xs hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const sel = detailModalReturn;
                  setDetailModalReturn(null);
                  handleSelect(sel);
                }}
                className="flex-1 py-2 bg-[#00acc1] hover:bg-[#0097a7] text-white rounded-xl font-bold text-xs"
              >
                Track This Return
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

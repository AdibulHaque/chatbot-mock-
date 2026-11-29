import React, { useState } from 'react';
import { 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  ChevronRight, 
  Package, 
  ArrowRight,
  FileText,
  DollarSign,
  Truck,
  Check
} from 'lucide-react';
import { Order, OrderItem } from '../types';
import { CartoAvatar } from './CartoAvatar';

interface ReturnRefundViewProps {
  orders: Order[];
  selectedOrder: Order;
  onSelectOrder: (order: Order) => void;
  onOpenReturnsModal: () => void;
  onOpenOrdersModal: () => void;
  onCreateCase: (issue: string, category: string) => void;
  onBackToHome: () => void;
  onResolved: () => void;
  onUnresolved: () => void;
}

export const ReturnRefundView: React.FC<ReturnRefundViewProps> = ({
  orders,
  selectedOrder,
  onSelectOrder,
  onOpenReturnsModal,
  onOpenOrdersModal,
  onCreateCase,
  onBackToHome,
  onResolved,
  onUnresolved,
}) => {
  const [activeTab, setActiveTab] = useState<'options' | 'return_form' | 'return_success' | 'refund_info' | 'eligibility'>('options');
  const [selectedReason, setSelectedReason] = useState('Product damaged / not functioning');
  const [returnType, setReturnType] = useState<'pickup' | 'dropoff'>('pickup');
  const [generatedReturnId, setGeneratedReturnId] = useState<string | null>(null);

  const handleStartReturn = () => {
    setActiveTab('return_form');
  };

  const handleSubmitReturnRequest = () => {
    const retId = `RET-${Math.floor(700000 + Math.random() * 99999)}`;
    setGeneratedReturnId(retId);
    setActiveTab('return_success');
  };

  return (
    <div className="space-y-3 animate-in fade-in duration-200 text-left">
      {/* Bot Greeting Bubble */}
      <div className="flex items-start gap-3">
        <CartoAvatar size="md" className="mt-0.5" />
        <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200 shadow-2xs text-slate-800 w-full space-y-1">
          <div className="flex items-center gap-1.5 text-[rgb(236,0,140)] font-bold text-[10px] uppercase tracking-wider">
            <RotateCcw className="w-3.5 h-3.5" />
            Returns & Refunds Assistant
          </div>
          <h4 className="font-bold text-slate-900 text-xs">
            How can we assist you with returns or refunds?
          </h4>
          <p className="text-[11px] text-slate-600">
            Select an action or check your return eligibility:
          </p>
        </div>
      </div>

      {/* Main Options Menu */}
      {activeTab === 'options' && (
        <div className="pl-10 space-y-2">
          <button
            onClick={handleStartReturn}
            className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center shrink-0">
                <RotateCcw className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Initiate 7-Day Return</span>
                <span className="text-[10px] text-slate-500 font-normal">Return an eligible item from your delivered orders</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0" />
          </button>

          <button
            onClick={onOpenReturnsModal}
            className="w-full p-3 bg-white hover:bg-cyan-50/60 border border-slate-200 hover:border-cyan-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-cyan-50 text-[#00acc1] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">My Returns Pop-up (Track Status)</span>
                <span className="text-[10px] text-slate-500 font-normal">View ongoing return approvals & refund status</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#00acc1] shrink-0" />
          </button>

          <button
            onClick={() => setActiveTab('refund_info')}
            className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <DollarSign className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Check Refund Timelines & Bank SLAs</span>
                <span className="text-[10px] text-slate-500 font-normal">bKash (24-48 hrs), Card (5-7 days), Voucher (Instant)</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0" />
          </button>

          <button
            onClick={() => setActiveTab('eligibility')}
            className="w-full p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Cartup 7-Day Return Policy & Rules</span>
                <span className="text-[10px] text-slate-500 font-normal">Eligibility requirements, packaging guidelines</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 shrink-0" />
          </button>
        </div>
      )}

      {/* Return Request Form */}
      {activeTab === 'return_form' && (
        <div className="pl-10 space-y-3">
          {/* Selected Item Card */}
          <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Item to Return (Order #{selectedOrder?.orderNumber})
            </span>
            <div className="flex items-center gap-3">
              <img
                src={selectedOrder?.items[0]?.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150'}
                alt="Product"
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h5 className="font-bold text-slate-900 text-xs truncate">
                  {selectedOrder?.items[0]?.name}
                </h5>
                <p className="text-[11px] text-slate-500">
                  {selectedOrder?.items[0]?.variant || 'Standard'} • Qty: {selectedOrder?.items[0]?.quantity} • ৳{selectedOrder?.totalAmount?.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Select Reason */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              Reason for Return:
            </label>
            {[
              'Product defective / stopped functioning',
              'Item arrived damaged or broken',
              'Received wrong item, size, or color',
              'Item does not match website description',
              'Missing accessories / parts in box',
              'Changed mind / No longer needed',
            ].map((reason) => (
              <button
                key={reason}
                onClick={() => setSelectedReason(reason)}
                className={`w-full p-2.5 rounded-xl text-left text-xs font-medium border flex items-center justify-between cursor-pointer transition-all ${
                  selectedReason === reason
                    ? 'bg-pink-50 border-[rgb(236,0,140)] text-[rgb(176,0,98)] font-bold shadow-2xs'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span>{reason}</span>
                <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                  selectedReason === reason ? 'border-[rgb(236,0,140)] bg-[rgb(236,0,140)] text-white' : 'border-slate-300'
                }`}>
                  {selectedReason === reason && '✓'}
                </span>
              </button>
            ))}
          </div>

          {/* Return Handover Method */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              Return Handover Method:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setReturnType('pickup')}
                className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                  returnType === 'pickup'
                    ? 'bg-[#d8f6ff] border-[#00acc1] text-[#00828a] font-bold shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <Truck className="w-4 h-4 mb-1" />
                <span className="text-xs block">Free Doorstep Pickup</span>
                <span className="text-[10px] font-normal opacity-80">Rider collects from address</span>
              </button>

              <button
                onClick={() => setReturnType('dropoff')}
                className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                  returnType === 'dropoff'
                    ? 'bg-[#d8f6ff] border-[#00acc1] text-[#00828a] font-bold shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <Package className="w-4 h-4 mb-1" />
                <span className="text-xs block">Drop-off at Hub</span>
                <span className="text-[10px] font-normal opacity-80">At 120+ partner outlets</span>
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmitReturnRequest}
            className="w-full py-2.5 bg-[rgb(236,0,140)] hover:bg-[#d4007d] text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
          >
            Submit Return Request
          </button>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            Cancel & Go Back
          </button>
        </div>
      )}

      {/* Return Created Success */}
      {activeTab === 'return_success' && (
        <div className="pl-10 space-y-3">
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-emerald-700 font-bold text-[10px] border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Return Request #{generatedReturnId} Authorized
            </div>
            <h4 className="font-bold text-slate-900 text-sm">
              Your return has been booked successfully!
            </h4>
            <div className="bg-white/80 p-2.5 rounded-xl border border-emerald-200/60 text-xs space-y-1 text-slate-700">
              <p><strong>Item:</strong> {selectedOrder?.items[0]?.name}</p>
              <p><strong>Refund Amount:</strong> ৳{selectedOrder?.totalAmount?.toLocaleString()}</p>
              <p><strong>Handover:</strong> {returnType === 'pickup' ? 'Free Courier Pickup (Within 48h)' : 'Drop-off at Hub'}</p>
              <p className="text-[10px] text-slate-500">Please keep the item in its original box with all accessories ready for the rider.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onOpenReturnsModal}
              className="py-2.5 bg-[#00acc1] hover:bg-[#0097a7] text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Track in My Returns
            </button>
            <button
              onClick={() => setActiveTab('options')}
              className="py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
            >
              Back to Menu
            </button>
          </div>
        </div>
      )}

      {/* Refund Information */}
      {activeTab === 'refund_info' && (
        <div className="pl-10 space-y-3">
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <h5 className="font-bold text-slate-900 text-xs">Standard Refund Processing Timelines</h5>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">Cartup Store Voucher / Wallet</span>
                  <span className="text-[10px] text-slate-500 block">Instant after item quality check</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Instant</span>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">bKash / Nagad / Upay (MFS)</span>
                  <span className="text-[10px] text-slate-500 block">Credited directly to original sender number</span>
                </div>
                <span className="text-[10px] font-bold text-[#00828a] bg-[#d8f6ff] px-2 py-0.5 rounded-full">24 - 48 Hours</span>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">Debit / Credit Card (Visa/Mastercard)</span>
                  <span className="text-[10px] text-slate-500 block">Dependent on your card issuer bank settlement</span>
                </div>
                <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">5 - 7 Bank Days</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            ← Back to Return Topics
          </button>
        </div>
      )}

      {/* Return Eligibility Rules */}
      {activeTab === 'eligibility' && (
        <div className="pl-10 space-y-3">
          <div className="p-3.5 bg-pink-50/60 border border-pink-200 rounded-2xl space-y-2 text-xs">
            <span className="font-bold text-[rgb(176,0,98)] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[rgb(236,0,140)]" />
              7-Day Return Policy Checklist
            </span>
            <ul className="text-slate-700 space-y-1 pl-4 list-disc text-[11px]">
              <li>Claim must be placed within <strong>7 days</strong> of delivery date.</li>
              <li>Product must have original brand tags, labels, and warranty cards attached.</li>
              <li>All original accessories, chargers, and free gifts must be returned.</li>
              <li>Electronic items must be factory reset with personal accounts unlinked.</li>
            </ul>
          </div>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            ← Back to Return Topics
          </button>
        </div>
      )}

      {/* Resolution Check */}
      <div className="pl-10 pt-2">
        <div className="bg-white p-3 rounded-2xl border border-gray-200 shadow-2xs">
          <p className="font-bold text-slate-800 text-xs mb-2">
            Is your issue resolved?
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onResolved}
              className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1 shadow-2xs transition-all cursor-pointer"
            >
              👍 Yes, it&apos;s resolved
            </button>
            <button
              onClick={onUnresolved}
              className="py-2 bg-white hover:bg-gray-50 text-slate-700 border border-gray-300 rounded-xl font-bold text-xs transition-all cursor-pointer"
            >
              👎 No, I need help
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

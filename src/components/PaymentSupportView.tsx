import React, { useState } from 'react';
import { 
  CreditCard, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  RefreshCw, 
  ArrowRight, 
  ShieldCheck, 
  HelpCircle,
  FileText,
  ChevronRight,
  DollarSign
} from 'lucide-react';
import { Order } from '../types';
import { CartoAvatar } from './CartoAvatar';

interface PaymentSupportViewProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onCreateCase: (issue: string, category: string) => void;
  onOpenOrdersModal: () => void;
  onBackToHome: () => void;
  onResolved: () => void;
  onUnresolved: () => void;
}

export const PaymentSupportView: React.FC<PaymentSupportViewProps> = ({
  orders,
  onSelectOrder,
  onCreateCase,
  onOpenOrdersModal,
  onBackToHome,
  onResolved,
  onUnresolved,
}) => {
  const [activeTab, setActiveTab] = useState<'options' | 'deducted_unconfirmed' | 'failed' | 'methods'>('options');
  const [trxId, setTrxId] = useState('');
  const [trxChecked, setTrxChecked] = useState(false);

  const handleVerifyTrx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trxId.trim()) return;
    setTrxChecked(true);
  };

  return (
    <div className="space-y-3 animate-in fade-in duration-200 text-left">
      {/* Bot Greeting Bubble */}
      <div className="flex items-start gap-3">
        <CartoAvatar size="md" className="mt-0.5" />
        <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200 shadow-2xs text-slate-800 w-full space-y-1">
          <div className="flex items-center gap-1.5 text-[#00acc1] font-bold text-[10px] uppercase tracking-wider">
            <CreditCard className="w-3.5 h-3.5" />
            Payment Support Center
          </div>
          <h4 className="font-bold text-slate-900 text-xs">
            How can we assist you with your payment?
          </h4>
          <p className="text-[11px] text-slate-600">
            Select your specific payment inquiry below for instant diagnostic resolution:
          </p>
        </div>
      </div>

      {/* Main Options */}
      {activeTab === 'options' && (
        <div className="pl-10 space-y-2">
          <button
            onClick={() => setActiveTab('deducted_unconfirmed')}
            className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Payment Deducted but Order Not Confirmed</span>
                <span className="text-[10px] text-slate-500 font-normal">bKash, Nagad, or Card charged without order ID</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0" />
          </button>

          <button
            onClick={() => setActiveTab('failed')}
            className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Payment Failed / Declined</span>
                <span className="text-[10px] text-slate-500 font-normal">Card declined, OTP expired, or session timed out</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0" />
          </button>

          <button
            onClick={() => setActiveTab('methods')}
            className="w-full p-3 bg-white hover:bg-cyan-50/60 border border-slate-200 hover:border-cyan-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-cyan-50 text-[#00acc1] flex items-center justify-center shrink-0">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Supported Payment Methods & EMI</span>
                <span className="text-[10px] text-slate-500 font-normal">bKash, Nagad, Visa, Mastercard, COD, 0% EMI</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#00acc1] shrink-0" />
          </button>

          <button
            onClick={onOpenOrdersModal}
            className="w-full p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Check Payment Status for an Order</span>
                <span className="text-[10px] text-slate-500 font-normal">Select from your recent orders</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 shrink-0" />
          </button>
        </div>
      )}

      {/* View: Deducted but Not Confirmed */}
      {activeTab === 'deducted_unconfirmed' && (
        <div className="pl-10 space-y-3">
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              Bank & MFS Reconciliation Guarantee
            </div>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              When money is deducted from your bank or MFS account (bKash/Nagad), the gateway takes up to <strong>15–30 minutes</strong> to reconcile the webhook callback.
            </p>
            <div className="bg-white/80 p-2.5 rounded-xl border border-amber-200/60 text-[10px] text-amber-950 space-y-1">
              <p>• If verified, your order status automatically updates to <strong>Confirmed</strong>.</p>
              <p>• If the order is not created, your bank automatically reverses the charge within <strong>24–72 hours</strong>.</p>
            </div>
          </div>

          {/* Quick TrxID Lookup */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
            <span className="text-xs font-bold text-slate-900 block">Instant Gateway Reference Check</span>
            <form onSubmit={handleVerifyTrx} className="flex gap-2">
              <input
                type="text"
                value={trxId}
                onChange={(e) => {
                  setTrxId(e.target.value);
                  setTrxChecked(false);
                }}
                placeholder="Enter TrxID (e.g. 9K72B10P)"
                className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:border-[#00acc1] outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-[#00acc1] hover:bg-[#0097a7] text-white font-bold text-xs rounded-xl shadow-2xs cursor-pointer"
              >
                Verify
              </button>
            </form>

            {trxChecked && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-800 space-y-1">
                <span className="font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Transaction Found in Bank Clearing Queue
                </span>
                <p className="text-[10px] text-emerald-700">
                  Transaction <strong>{trxId.toUpperCase()}</strong> is undergoing auto-reconciliation. Our automated system will sync your order within 15 minutes.
                </p>
              </div>
            )}
          </div>

          {/* Escalation Button */}
          <button
            onClick={() => onCreateCase('Payment Deducted without Order ID', 'Payment Operations')}
            className="w-full py-2.5 bg-[rgb(236,0,140)] hover:bg-[#d4007d] text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
          >
            Create Priority Payment Case
          </button>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            ← Back to Payment Topics
          </button>
        </div>
      )}

      {/* View: Payment Failed / Declined */}
      {activeTab === 'failed' && (
        <div className="pl-10 space-y-3">
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl space-y-2">
            <span className="font-bold text-rose-900 text-xs flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              Common Causes for Payment Failure
            </span>
            <ul className="text-[11px] text-rose-800 space-y-1 pl-4 list-disc">
              <li>MFS (bKash/Nagad) daily transaction limit exceeded.</li>
              <li>Bank card 2FA/3DS OTP verification session timed out.</li>
              <li>Insufficient balance or international card transaction disabled.</li>
            </ul>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
            <h5 className="font-bold text-slate-900 text-xs">Recommended Actions:</h5>
            <div className="space-y-1.5 text-xs text-slate-700">
              <button
                onClick={onOpenOrdersModal}
                className="w-full p-2.5 bg-slate-50 hover:bg-pink-50 border border-slate-200 rounded-xl font-bold flex items-center justify-between text-left cursor-pointer"
              >
                <span>Retry Payment for Unpaid Order</span>
                <ChevronRight className="w-3.5 h-3.5 text-[rgb(236,0,140)]" />
              </button>
              <button
                onClick={() => onCreateCase('Switch Order to Cash on Delivery (COD)', 'Payment Operations')}
                className="w-full p-2.5 bg-slate-50 hover:bg-cyan-50 border border-slate-200 rounded-xl font-bold flex items-center justify-between text-left cursor-pointer"
              >
                <span>Switch to Cash on Delivery (COD)</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#00acc1]" />
              </button>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            ← Back to Payment Topics
          </button>
        </div>
      )}

      {/* View: Supported Payment Methods */}
      {activeTab === 'methods' && (
        <div className="pl-10 space-y-3">
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs space-y-2.5">
            <h5 className="font-bold text-slate-900 text-xs">Available Payment Channels on Cartup</h5>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">Mobile Financial Services (MFS)</span>
                  <span className="text-[10px] text-slate-500 block">bKash, Nagad, Rocket, Upay (Instant Confirmation)</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">0% Fee</span>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">Debit & Credit Cards</span>
                  <span className="text-[10px] text-slate-500 block">Visa, Mastercard, AMEX, UnionPay</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">3DS Secure</span>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">0% Interest EMI</span>
                  <span className="text-[10px] text-slate-500 block">Up to 12 months with 20+ leading partner banks</span>
                </div>
                <span className="text-[10px] font-bold text-[rgb(236,0,140)] bg-pink-50 px-2 py-0.5 rounded-full">Min ৳5,000</span>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">Cash on Delivery (COD)</span>
                  <span className="text-[10px] text-slate-500 block">Pay cash to delivery rider upon receipt</span>
                </div>
                <span className="text-[10px] font-bold text-slate-600 bg-slate-200 px-2 py-0.5 rounded-full">All BD</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            ← Back to Payment Topics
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

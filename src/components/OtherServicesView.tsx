import React, { useState } from 'react';
import { 
  Tag, 
  ShieldCheck, 
  MessageSquareHeart, 
  Copy, 
  Check, 
  ChevronRight, 
  Headphones, 
  ExternalLink,
  Award,
  Sparkles
} from 'lucide-react';
import { CartoAvatar } from './CartoAvatar';

interface OtherServicesViewProps {
  onOpenWarranty: () => void;
  onOpenLiveAgent: () => void;
  onOpenRating: () => void;
  onBackToHome: () => void;
  onResolved: () => void;
  onUnresolved: () => void;
}

export const OtherServicesView: React.FC<OtherServicesViewProps> = ({
  onOpenWarranty,
  onOpenLiveAgent,
  onOpenRating,
  onBackToHome,
  onResolved,
  onUnresolved,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-3 animate-in fade-in duration-200 text-left">
      {/* Bot Greeting Bubble */}
      <div className="flex items-start gap-3">
        <CartoAvatar size="md" className="mt-0.5" />
        <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200 shadow-2xs text-slate-800 w-full space-y-1">
          <div className="flex items-center gap-1.5 text-[rgb(0,172,212)] font-bold text-[10px] uppercase tracking-wider">
            <Tag className="w-3.5 h-3.5" />
            Offers, Warranty & Customer Care
          </div>
          <h4 className="font-bold text-slate-900 text-xs">
            What else can we help you explore?
          </h4>
          <p className="text-[11px] text-slate-600">
            Check active promotional vouchers, submit warranty claims, or leave customer feedback:
          </p>
        </div>
      </div>

      <div className="pl-10 space-y-3">
        {/* Active Vouchers Box */}
        <div className="bg-gradient-to-r from-pink-50 to-cyan-50 p-3.5 rounded-2xl border border-pink-200 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[rgb(236,0,140)] font-bold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            Active Promo Codes for You
          </div>

          <div className="space-y-2">
            <div className="bg-white p-2.5 rounded-xl border border-pink-100 flex items-center justify-between shadow-2xs">
              <div>
                <span className="font-extrabold text-[rgb(236,0,140)] text-xs">CARTUPNEW</span>
                <span className="text-[10px] text-slate-600 block">৳200 OFF on your first purchase</span>
              </div>
              <button
                onClick={() => handleCopy('CARTUPNEW')}
                className="px-2.5 py-1 bg-pink-50 hover:bg-pink-100 border border-pink-200 rounded-lg text-xs font-bold text-[rgb(236,0,140)] flex items-center gap-1 cursor-pointer"
              >
                {copiedCode === 'CARTUPNEW' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                {copiedCode === 'CARTUPNEW' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="bg-white p-2.5 rounded-xl border border-cyan-100 flex items-center justify-between shadow-2xs">
              <div>
                <span className="font-extrabold text-[#00acc1] text-xs">FREEDELIVERY</span>
                <span className="text-[10px] text-slate-600 block">Free shipping on orders above ৳1,500</span>
              </div>
              <button
                onClick={() => handleCopy('FREEDELIVERY')}
                className="px-2.5 py-1 bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 rounded-lg text-xs font-bold text-[#00828a] flex items-center gap-1 cursor-pointer"
              >
                {copiedCode === 'FREEDELIVERY' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                {copiedCode === 'FREEDELIVERY' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>

        {/* Warranty Claim Button */}
        <button
          onClick={onOpenWarranty}
          className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-slate-900 font-bold">Official Brand Warranty Claim</span>
              <span className="text-[10px] text-slate-500 font-normal">1-Year Authorized Brand Warranty on all electronics</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0" />
        </button>

        {/* CSAT / Feedback Button */}
        <button
          onClick={onOpenRating}
          className="w-full p-3 bg-white hover:bg-cyan-50/60 border border-slate-200 hover:border-cyan-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-cyan-50 text-[#00acc1] flex items-center justify-center shrink-0">
              <MessageSquareHeart className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-slate-900 font-bold">Share Chat Feedback & Rate Carto</span>
              <span className="text-[10px] text-slate-500 font-normal">Help us improve your shopping experience</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#00acc1] shrink-0" />
        </button>

        {/* Live Agent Direct */}
        <button
          onClick={onOpenLiveAgent}
          className="w-full p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-slate-900 font-bold">Connect with Customer Care Representative</span>
              <span className="text-[10px] text-slate-500 font-normal">Talk to our live support team</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 shrink-0" />
        </button>

        {/* Back to Home */}
        <button
          onClick={onBackToHome}
          className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
        >
          ← Back to Support Home
        </button>
      </div>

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

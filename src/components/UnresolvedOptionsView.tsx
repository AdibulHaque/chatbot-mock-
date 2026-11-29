import React from 'react';
import { 
  Headphones, 
  FileText, 
  Package, 
  HelpCircle, 
  Phone, 
  ArrowRight,
  ShieldAlert,
  Clock,
  Sparkles
} from 'lucide-react';
import { CartoAvatar } from './CartoAvatar';

interface UnresolvedOptionsViewProps {
  onConnectLiveAgent: () => void;
  onCreateSupportCase: () => void;
  onOpenOrdersModal: () => void;
  onOpenGuides: () => void;
  onBackToHome: () => void;
}

export const UnresolvedOptionsView: React.FC<UnresolvedOptionsViewProps> = ({
  onConnectLiveAgent,
  onCreateSupportCase,
  onOpenOrdersModal,
  onOpenGuides,
  onBackToHome,
}) => {
  return (
    <div className="space-y-3 animate-in fade-in duration-200 text-left">
      {/* Bot Greeting Bubble matching Unresolved 1.png */}
      <div className="flex items-start gap-3">
        <CartoAvatar size="md" className="mt-0.5" />
        <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-pink-100 shadow-2xs text-slate-800 w-full space-y-1">
          <div className="flex items-center gap-1.5 text-[rgb(236,0,140)] font-bold text-[10px] uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5" />
            Priority Escalation
          </div>
          <h4 className="font-bold text-slate-900 text-xs">
            We&apos;re sorry your issue hasn&apos;t been resolved yet.
          </h4>
          <p className="text-[11px] text-slate-600">
            Please choose the best way for us to assist you right now:
          </p>
        </div>
      </div>

      {/* Action Options Cards */}
      <div className="pl-10 space-y-2">
        {/* Connect to Live Human Agent */}
        <button
          id="btn-unresolved-live-agent"
          onClick={onConnectLiveAgent}
          className="w-full p-3 bg-gradient-to-r from-pink-500 to-[rgb(236,0,140)] text-white rounded-xl text-left font-bold text-xs flex items-center justify-between shadow-xs hover:brightness-105 active:scale-98 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <Headphones className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="block font-bold">Connect with a Live Agent</span>
              <span className="text-[10px] text-pink-100 font-normal flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Wait time: ~1-2 mins • Active Now
              </span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-white shrink-0" />
        </button>

        {/* Create Automated NFCR Support Case */}
        <button
          id="btn-unresolved-create-case"
          onClick={onCreateSupportCase}
          className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-slate-900 font-bold">Generate Priority Support Ticket (NFCR)</span>
              <span className="text-[10px] text-slate-500 font-normal">Escalated to our Operations Team within 4 hours</span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0" />
        </button>

        {/* Select another order */}
        <button
          id="btn-unresolved-another-order"
          onClick={onOpenOrdersModal}
          className="w-full p-3 bg-white hover:bg-cyan-50/60 border border-slate-200 hover:border-cyan-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-50 text-[#00acc1] flex items-center justify-center shrink-0">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-slate-900 font-bold">Ask About Another Order</span>
              <span className="text-[10px] text-slate-500 font-normal">Select a different order from your history</span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#00acc1] shrink-0" />
        </button>

        {/* Browse FAQ guides */}
        <button
          id="btn-unresolved-guides"
          onClick={onOpenGuides}
          className="w-full p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-slate-900 font-bold">Browse How-To Guides & Policy FAQs</span>
              <span className="text-[10px] text-slate-500 font-normal">Step-by-step interactive self-service solutions</span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 shrink-0" />
        </button>

        {/* Back to Home */}
        <button
          onClick={onBackToHome}
          className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer transition-colors"
        >
          ← Back to Support Home
        </button>
      </div>
    </div>
  );
};

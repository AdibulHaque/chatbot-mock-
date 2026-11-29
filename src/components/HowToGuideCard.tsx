import React, { useState } from 'react';
import { HowToGuide } from '../types';
import { ChevronLeft, ChevronRight, CheckCircle2, ThumbsUp, ThumbsDown, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';

interface HowToGuideCardProps {
  guide: HowToGuide;
  onHelpfulFeedback: (isHelpful: boolean) => void;
  onDeepLinkAction?: (action: string) => void;
}

export const HowToGuideCard: React.FC<HowToGuideCardProps> = ({
  guide,
  onHelpfulFeedback,
  onDeepLinkAction,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = guide.steps[currentStepIndex];
  const totalSteps = guide.steps.length;

  const renderVisualFrame = (type: string, stepNum: number) => {
    switch (type) {
      case 'orders_list':
        return (
          <div className="bg-slate-900 rounded-lg p-3 text-white text-[11px] font-sans shadow-inner border border-slate-700">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[10px] text-slate-400">
              <span>Cartup &gt; My Account</span>
              <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">Active Session</span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="p-2 bg-slate-800/90 rounded border border-blue-500/40 flex items-center justify-between animate-pulse">
                <span className="font-semibold text-blue-300">👉 1. Click "My Orders" tab</span>
                <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded font-bold">Selected</span>
              </div>
              <div className="p-1.5 bg-slate-800/40 rounded text-slate-400">2. Saved Addresses</div>
              <div className="p-1.5 bg-slate-800/40 rounded text-slate-400">3. Vouchers & Rewards</div>
            </div>
          </div>
        );
      case 'order_select':
        return (
          <div className="bg-slate-900 rounded-lg p-3 text-white text-[11px] font-sans border border-slate-700">
            <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5">
              <span>Order #260825123456</span>
              <span className="text-amber-400 font-medium">Pending Packing</span>
            </div>
            <div className="p-2 bg-slate-800 rounded border border-amber-400/40 flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-lg">📱</div>
              <div className="flex-1">
                <div className="font-semibold text-white">Samsung Galaxy A55 5G</div>
                <div className="text-[10px] text-emerald-400">Eligible for cancellation</div>
              </div>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-1 rounded font-bold">Click Card</span>
            </div>
          </div>
        );
      case 'cancel_button':
        return (
          <div className="bg-slate-900 rounded-lg p-3 text-white text-[11px] font-sans border border-slate-700">
            <div className="text-slate-400 text-[10px] mb-2">Order Action Center</div>
            <div className="flex gap-2">
              <button className="flex-1 py-1.5 bg-slate-800 text-slate-400 rounded text-center text-[10px]">
                Invoice
              </button>
              <button className="flex-1 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded font-bold text-[10px] flex items-center justify-center gap-1 ring-2 ring-red-400 animate-bounce">
                🛑 Tap "Cancel Order"
              </button>
            </div>
          </div>
        );
      case 'reason_select':
        return (
          <div className="bg-slate-900 rounded-lg p-3 text-white text-[11px] font-sans border border-slate-700">
            <div className="text-[10px] text-slate-400 mb-1">Select Cancellation Reason:</div>
            <div className="space-y-1">
              <div className="p-1.5 bg-blue-600/30 border border-blue-400 rounded text-blue-200 font-medium text-[10px] flex items-center justify-between">
                <span>✓ Need to change delivery address / phone</span>
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              </div>
              <div className="p-1 bg-slate-800 rounded text-slate-400 text-[10px]">Found lower price elsewhere</div>
              <div className="p-1 bg-slate-800 rounded text-slate-400 text-[10px]">Decided to order a different model</div>
            </div>
          </div>
        );
      case 'confirm_dialog':
        return (
          <div className="bg-slate-900 rounded-lg p-3 text-white text-[11px] font-sans border border-emerald-500/50">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs mb-1">
              <CheckCircle2 className="w-4 h-4" />
              Instant Refund Guarantee
            </div>
            <p className="text-[10px] text-slate-300 mb-2">
              Paid via bKash? ৳42,999 will be returned instantly to your account.
            </p>
            <div className="w-full py-1.5 bg-emerald-600 text-white text-center font-bold text-[11px] rounded shadow-md">
              Confirm Instant Cancellation
            </div>
          </div>
        );
      case 'voucher_box':
        return (
          <div className="bg-slate-900 rounded-lg p-3 text-white text-[11px] font-sans border border-pink-500/40">
            <div className="flex items-center justify-between bg-gradient-to-r from-pink-900/60 to-purple-900/60 p-2 rounded border border-pink-500/30">
              <div>
                <span className="font-bold text-pink-300 text-xs">CARTUP500</span>
                <span className="block text-[10px] text-slate-300">৳500 Flat Off on ৳2,000+</span>
              </div>
              <span className="bg-pink-500 text-white font-bold text-[10px] px-2.5 py-1 rounded-full animate-pulse">
                Claimed
              </span>
            </div>
          </div>
        );
      case 'address_form':
        return (
          <div className="bg-slate-900 rounded-lg p-3 text-white text-[11px] font-sans border border-slate-700">
            <div className="text-[10px] text-slate-400 mb-1">Delivery Address Form</div>
            <div className="bg-slate-800 p-2 rounded text-[10px] space-y-1">
              <div className="text-slate-300">House 42, Road 11, Banani, Dhaka</div>
              <div className="text-emerald-400 font-semibold">Saved as Default</div>
            </div>
          </div>
        );
      default:
        return (
          <div className="bg-slate-900 rounded-lg p-3 text-white text-center text-xs">
            Step {stepNum} Illustration
          </div>
        );
    }
  };

  return (
    <div id={`how-to-guide-${guide.id}`} className="w-full bg-white rounded-2xl border border-gray-200 shadow-2xs p-4 text-left my-2 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-gray-100 mb-3">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center font-bold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <div>
            <h4 className="text-xs font-bold text-slate-900">{guide.title}</h4>
            <span className="text-[10px] text-slate-400">{guide.category} • Guided Walkthrough</span>
          </div>
        </div>
        <span className="text-[11px] font-bold text-[rgb(236,0,140)] bg-pink-50 px-2 py-0.5 rounded-full border border-pink-100">
          Step {currentStepIndex + 1} of {totalSteps}
        </span>
      </div>

      {/* Step Content */}
      <div className="space-y-2.5">
        <div className="flex items-start gap-2">
          <span className="w-5 h-5 rounded-full bg-[rgb(236,0,140)] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
            {currentStep.stepNumber}
          </span>
          <div>
            <h5 className="text-xs font-bold text-slate-800">{currentStep.title}</h5>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
              {currentStep.description}
            </p>
          </div>
        </div>

        {/* Animated / Mock UI GIF Preview Frame */}
        <div className="my-2">
          {renderVisualFrame(currentStep.uiFrameType, currentStep.stepNumber)}
        </div>

        {/* Step Navigation Dots & Arrows */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <button
            onClick={() => setCurrentStepIndex(Math.max(0, currentStepIndex - 1))}
            disabled={currentStepIndex === 0}
            className="p-1.5 rounded-lg border border-gray-200 text-slate-600 hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none text-xs flex items-center gap-1 font-medium cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Prev
          </button>

          <div className="flex items-center gap-1">
            {guide.steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStepIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentStepIndex ? 'w-5 bg-[rgb(236,0,140)]' : 'w-1.5 bg-gray-200'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentStepIndex(Math.min(totalSteps - 1, currentStepIndex + 1))}
            disabled={currentStepIndex === totalSteps - 1}
            className="p-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none text-xs flex items-center gap-1 font-medium cursor-pointer"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Deep Link action button if present */}
      {guide.deepLinkText && (
        <div className="mt-3 pt-2.5 border-t border-gray-100">
          <button
            id={`btn-deeplink-${guide.id}`}
            onClick={() => onDeepLinkAction && onDeepLinkAction(guide.deepLinkAction || 'orders_view')}
            className="w-full py-2 bg-cyan-50 hover:bg-cyan-100 text-[rgb(0,172,212)] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-cyan-200/60"
          >
            {guide.deepLinkText}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Helpful Feedback Box */}
      <div className="mt-3.5 pt-3 border-t border-dashed border-gray-200 flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-600">Did this guide help?</span>
        <div className="flex items-center gap-2">
          <button
            id={`btn-guide-helpful-yes-${guide.id}`}
            onClick={() => onHelpfulFeedback(true)}
            className="px-3 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-lg flex items-center gap-1 border border-emerald-200 transition-colors cursor-pointer"
          >
            <ThumbsUp className="w-3 h-3" />
            Yes
          </button>
          <button
            id={`btn-guide-helpful-no-${guide.id}`}
            onClick={() => onHelpfulFeedback(false)}
            className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-slate-600 text-xs font-semibold rounded-lg flex items-center gap-1 border border-gray-200 transition-colors cursor-pointer"
          >
            <ThumbsDown className="w-3 h-3" />
            No
          </button>
        </div>
      </div>
    </div>
  );
};

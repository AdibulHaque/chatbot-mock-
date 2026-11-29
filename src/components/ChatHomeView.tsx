import React, { useState } from 'react';
import { 
  Package, 
  CreditCard, 
  RotateCcw, 
  Truck, 
  UserCircle, 
  MoreHorizontal, 
  ChevronDown, 
  ChevronUp,
  Sparkles, 
  ShieldCheck,
  Video,
  FileQuestion,
  Tag
} from 'lucide-react';
import { JourneyType } from '../types';
import { CartoAvatar } from './CartoAvatar';

interface ChatHomeViewProps {
  onSelectCategory: (category: JourneyType) => void;
  onQuickHelpAction: (action: string) => void;
  onOpenOfferDetails: () => void;
  onSelectOption: (optionText: string, journey?: JourneyType) => void;
}

export const ChatHomeView: React.FC<ChatHomeViewProps> = ({
  onSelectCategory,
  onQuickHelpAction,
  onOpenOfferDetails,
  onSelectOption,
}) => {
  const [showAllCategories, setShowAllCategories] = useState(false);

  // 4 Primary Reference Options from Images 1 & 2
  const primaryOptions = [
    {
      id: 'opt-bangla',
      text: 'বাংলায় চ্যাট করুন',
      action: () => onSelectOption('বাংলায় চ্যাট করুন'),
    },
    {
      id: 'opt-tutorials',
      text: 'Watch Tutorials',
      action: () => onSelectOption('Watch Tutorials', 'how_to_faq'),
    },
    {
      id: 'opt-offers',
      text: 'Exciting Offers and Discounts',
      action: () => onSelectOption('Exciting Offers and Discounts'),
    },
    {
      id: 'opt-warranty',
      text: 'Warranty Claim',
      action: () => onSelectOption('Warranty Claim'),
    },
  ];

  return (
    <div className="space-y-4 text-left animate-in fade-in duration-200">
      {/* Bot Greeting Bubble (Matches Reference Image 1 & 2) */}
      <div className="flex items-start gap-3">
        <CartoAvatar size="md" className="mt-0.5" />
        <div className="space-y-1 text-slate-900 leading-snug">
          <p className="text-[13px] font-semibold text-slate-900">
            Hi! I&apos;m Carto, here to assist you.
          </p>
          <p className="text-[13px] text-slate-700">
            Please choose one of the following options or describe your issue.
          </p>
        </div>
      </div>

      {/* Suggested 4 Primary Option Cards (Matches Reference Image 1 & 2) */}
      <div className="pl-10 space-y-2.5">
        {primaryOptions.map((opt) => (
          <button
            key={opt.id}
            id={opt.id}
            onClick={opt.action}
            className="w-full text-left py-3 px-4 bg-[#d8f6ff] hover:bg-[#c6f0fc] active:scale-[0.99] text-slate-900 font-semibold text-xs sm:text-[13px] rounded-xl transition-all shadow-2xs border border-[#bfe9f7]/60 cursor-pointer"
          >
            {opt.text}
          </button>
        ))}
      </div>

      {/* Secondary: Support Topics & Quick Access (Preserving Full Capabilities) */}
      <div className="pl-10 pt-2 space-y-2">
        <button
          onClick={() => setShowAllCategories(!showAllCategories)}
          className="text-[11px] font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>More Support Categories</span>
          {showAllCategories ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showAllCategories && (
          <div className="grid grid-cols-2 gap-2 animate-in fade-in duration-150">
            <button
              id="cat-orders"
              onClick={() => onSelectCategory('order_related')}
              className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl text-left transition-all flex items-center gap-2 cursor-pointer shadow-2xs hover:border-pink-300 group"
            >
              <Package className="w-4 h-4 text-[rgb(236,0,140)] shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block group-hover:text-[rgb(236,0,140)]">Orders</span>
                <span className="text-[10px] text-slate-500">Track & Details</span>
              </div>
            </button>

            <button
              id="cat-payments"
              onClick={() => onSelectCategory('payment_related')}
              className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl text-left transition-all flex items-center gap-2 cursor-pointer shadow-2xs hover:border-cyan-300 group"
            >
              <CreditCard className="w-4 h-4 text-[rgb(0,172,212)] shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block group-hover:text-[rgb(0,172,212)]">Payments</span>
                <span className="text-[10px] text-slate-500">bKash, Cards, Sync</span>
              </div>
            </button>

            <button
              id="cat-returns"
              onClick={() => onSelectCategory('return_refund')}
              className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl text-left transition-all flex items-center gap-2 cursor-pointer shadow-2xs hover:border-pink-300 group"
            >
              <RotateCcw className="w-4 h-4 text-[rgb(236,0,140)] shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block group-hover:text-[rgb(236,0,140)]">Returns</span>
                <span className="text-[10px] text-slate-500">7-Day & Refunds</span>
              </div>
            </button>

            <button
              id="cat-delivery"
              onClick={() => onSelectCategory('something_wrong_delivery')}
              className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl text-left transition-all flex items-center gap-2 cursor-pointer shadow-2xs hover:border-cyan-300 group"
            >
              <Truck className="w-4 h-4 text-[rgb(0,172,212)] shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block group-hover:text-[rgb(0,172,212)]">Delivery</span>
                <span className="text-[10px] text-slate-500">Delays & Address</span>
              </div>
            </button>

            <button
              id="cat-account"
              onClick={() => onSelectCategory('account_help')}
              className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl text-left transition-all flex items-center gap-2 cursor-pointer shadow-2xs hover:border-pink-300 group"
            >
              <UserCircle className="w-4 h-4 text-[rgb(236,0,140)] shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block group-hover:text-[rgb(236,0,140)]">Account</span>
                <span className="text-[10px] text-slate-500">Phone, OTP & Info</span>
              </div>
            </button>

            <button
              id="cat-other"
              onClick={() => onSelectCategory('other_services')}
              className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl text-left transition-all flex items-center gap-2 cursor-pointer shadow-2xs hover:border-cyan-300 group"
            >
              <Tag className="w-4 h-4 text-[rgb(0,172,212)] shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-800 block group-hover:text-[rgb(0,172,212)]">Other Help</span>
                <span className="text-[10px] text-slate-500">Warranty, Policies</span>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

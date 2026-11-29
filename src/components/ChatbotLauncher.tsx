import React from 'react';
import { MessageSquare, Headphones, Sparkles, X, ChevronUp } from 'lucide-react';

interface ChatbotLauncherProps {
  isOpen: boolean;
  onToggle: () => void;
  unreadCount?: number;
}

export const ChatbotLauncher: React.FC<ChatbotLauncherProps> = ({
  isOpen,
  onToggle,
  unreadCount = 1,
}) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 pointer-events-auto">
      {/* Floating Prompt Bubble (Visible when closed) */}
      {!isOpen && (
        <div
          onClick={onToggle}
          className="cursor-pointer bg-white text-slate-800 px-3.5 py-2 rounded-2xl rounded-br-xs shadow-xl border border-slate-200/90 text-xs font-semibold flex items-center gap-2 animate-bounce [animation-duration:3s] hover:scale-105 transition-transform max-w-[220px] text-left"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="text-[11px] text-slate-700 leading-snug">
            Need help with your order? <strong>Chat with us</strong>
          </span>
        </div>
      )}

      {/* Primary Floating Button */}
      <button
        id="cartup-chatbot-floating-launcher"
        onClick={onToggle}
        className={`relative group flex items-center justify-center rounded-2xl shadow-xl transition-all duration-300 active:scale-95 cursor-pointer ${
          isOpen
            ? 'w-13 h-13 bg-slate-900 text-white rotate-90'
            : 'w-14 h-14 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] hover:opacity-95 text-white shadow-pink-500/25 ring-4 ring-pink-100 hover:ring-cyan-100'
        }`}
        aria-label={isOpen ? 'Close Support' : 'Open Support'}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <Headphones className="w-7 h-7 stroke-[2.2]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                {unreadCount}
              </span>
            )}
          </>
        )}
      </button>
    </div>
  );
};

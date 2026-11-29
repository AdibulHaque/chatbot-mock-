import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, 
  MoreHorizontal, 
  X, 
  Minus, 
  Copy, 
  Check, 
  RotateCcw, 
  Trash2, 
  ShieldCheck,
  Headphones
} from 'lucide-react';
import { AgentAccessMetrics } from '../types';

interface ChatHeaderProps {
  chatId: string;
  canGoBack: boolean;
  onBack: () => void;
  onMinimize: () => void;
  onClose: () => void;
  agentMetrics: AgentAccessMetrics;
  onReset?: () => void;
  isLiveChat?: boolean;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  chatId,
  canGoBack,
  onBack,
  onMinimize,
  onClose,
  agentMetrics,
  onReset,
  isLiveChat = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleCopyId = () => {
    navigator.clipboard.writeText(chatId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Close dropdown menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  return (
    <div
      id="cartup-chat-header"
      className="relative bg-gradient-to-b from-[#daf3fc] via-[#e8f7fd]/80 to-white px-4 py-3 shrink-0 flex items-center justify-between border-b border-slate-100 z-30 select-none"
    >
      {/* Left side: Back Arrow (<) and Brand "Carto" with squircle logo */}
      <div className="flex items-center gap-2.5">
        <button
          id="chat-header-back-btn"
          onClick={onBack}
          aria-label={canGoBack ? 'Back to previous view' : 'Home'}
          className="w-8 h-8 -ml-1 rounded-full hover:bg-slate-200/60 flex items-center justify-center text-slate-800 transition-colors cursor-pointer active:scale-95"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="flex items-center gap-2">
          {/* Carto squircle logo as seen in Reference Images */}
          <div className="w-8 h-8 rounded-xl bg-white p-1 border border-pink-100 shadow-2xs flex items-center justify-center shrink-0">
            <img 
              src="/assets/aistudio/cartologo_c913e7ea.png" 
              alt="Carto" 
              className="w-6 h-6 object-contain"
            />
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <h2 className="text-[15px] font-bold text-slate-900 tracking-tight leading-none">
                {isLiveChat ? 'Carto Live Agent' : 'Carto'}
              </h2>
              {isLiveChat && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-100 animate-pulse" />
              )}
            </div>
            <span className="text-[10px] text-slate-500 font-medium leading-tight mt-0.5">
              Your Cartup support companion
            </span>
          </div>
        </div>
      </div>

      {/* Right side: Session ID (subtle) & Options (...) */}
      <div className="flex items-center gap-1.5" ref={menuRef}>
        {/* Three Dots Button (...) */}
        <button
          id="chat-header-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Chat options"
          className="w-8 h-8 rounded-full hover:bg-slate-200/60 flex items-center justify-center text-slate-700 transition-colors cursor-pointer active:scale-95"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>

        {/* Window controls for desktop */}
        <button
          id="chat-header-minimize-btn"
          onClick={onMinimize}
          title="Minimize Chat"
          className="w-7 h-7 rounded-full hover:bg-slate-200/50 hidden sm:flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>

        <button
          id="chat-header-close-btn"
          onClick={onClose}
          title="Close Chat"
          className="w-7 h-7 rounded-full hover:bg-rose-50 flex items-center justify-center text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Dropdown Menu */}
        {isMenuOpen && (
          <div className="absolute right-3 top-12 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in zoom-in-95 duration-150 text-left text-xs space-y-1">
            <div className="px-3 py-1.5 border-b border-slate-100 mb-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                Session ID
              </span>
              <button
                onClick={handleCopyId}
                className="w-full mt-0.5 flex items-center justify-between font-mono font-bold text-slate-700 hover:text-[rgb(236,0,140)] transition-colors text-[11px]"
              >
                <span>{chatId}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
            </div>

            {onReset && (
              <button
                id="menu-btn-restart-chat"
                onClick={() => {
                  onReset();
                  setIsMenuOpen(false);
                }}
                className="w-full px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-[rgb(236,0,140)] rounded-xl flex items-center gap-2 font-semibold transition-colors cursor-pointer text-left"
              >
                <RotateCcw className="w-4 h-4 text-slate-400" />
                Restart Conversation
              </button>
            )}

            <button
              id="menu-btn-clear-chat"
              onClick={() => {
                if (onReset) onReset();
                setIsMenuOpen(false);
              }}
              className="w-full px-3 py-2 text-slate-700 hover:bg-slate-50 rounded-xl flex items-center gap-2 font-semibold transition-colors cursor-pointer text-left"
            >
              <Trash2 className="w-4 h-4 text-slate-400" />
              Clear Messages
            </button>

            <div className="pt-1 border-t border-slate-100">
              <button
                id="menu-btn-close-session"
                onClick={() => {
                  setIsMenuOpen(false);
                  onClose();
                }}
                className="w-full px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-xl flex items-center gap-2 font-semibold transition-colors cursor-pointer text-left"
              >
                <X className="w-4 h-4" />
                End Support Session
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { 
  Headphones, 
  Send, 
  CheckCircle2, 
  FileText, 
  ShieldAlert, 
  UserCheck, 
  Clock, 
  ArrowLeft, 
  Sparkles,
  MessageSquareQuote
} from 'lucide-react';
import { Order, SupportCase } from '../types';

interface LiveAgentViewProps {
  chatId: string;
  order?: Order;
  issueSummary?: string;
  supportCase?: SupportCase;
  onEndChat: () => void;
  onResolved?: () => void;
}

interface AgentMessage {
  id: string;
  sender: 'agent' | 'user' | 'system';
  text: string;
  timestamp: string;
}

export const LiveAgentView: React.FC<LiveAgentViewProps> = ({
  chatId,
  order,
  issueSummary,
  supportCase,
  onEndChat,
}) => {
  const [connecting, setConnecting] = useState(true);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [isAgentTyping, setIsAgentTyping] = useState(false);

  useEffect(() => {
    // Simulate connection flow
    const connectTimer = setTimeout(() => {
      setConnecting(false);
      setMessages([
        {
          id: 'sys-1',
          sender: 'system',
          text: 'Connected with Tanvir Ahmed (Senior Logistics & Escalation Specialist)',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        {
          id: 'msg-agent-1',
          sender: 'agent',
          text: `Hello Adibul! I've reviewed your previous conversation and order details for #${order?.orderNumber || '260825123456'}. I can see your delivery at the Dhaka Delivery Hub is taking longer than usual. Let me contact the hub supervisor immediately for priority delivery today.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1800);

    return () => clearTimeout(connectTimer);
  }, [order]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: AgentMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Simulate Agent response
    setIsAgentTyping(true);
    setTimeout(() => {
      setIsAgentTyping(false);
      let replyText = "I've flagged this with delivery rider coordinator Kamal. He confirmed your package is assigned on priority vehicle #DH-771 and will be delivered by 7:30 PM today. I have also issued a ৳200 apology voucher to your account.";
      if (text.toLowerCase().includes('refund') || text.toLowerCase().includes('cancel')) {
        replyText = "If you prefer, I can initiate an immediate cancellation with full instant refund to your payment method right away.";
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `ag-${Date.now()}`,
          sender: 'agent',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1500);
  };

  if (connecting) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center space-y-4 my-auto h-full">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[rgb(236,0,140)] to-[rgb(0,172,212)] text-white flex items-center justify-center shadow-lg animate-pulse">
            <Headphones className="w-8 h-8" />
          </div>
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-3 border-white flex items-center justify-center text-[10px] text-white font-bold">
            1
          </span>
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Connecting you to a Customer Service Agent...
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            Passing your issue context & order history. Estimated wait: ~10 seconds.
          </p>
        </div>
        <div className="w-48 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] animate-indeterminate" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full text-left">
      {/* Context handoff strip */}
      <div className="bg-slate-900 text-white p-3 rounded-2xl mb-3 text-xs space-y-2 shadow-2xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px]">
          <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
            <UserCheck className="w-3.5 h-3.5" />
            Agent Tanvir Ahmed (Online)
          </div>
          <span className="font-mono text-[10px] text-slate-400">{chatId}</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-300">
          <div>
            <span className="text-slate-500">Order:</span> #{order?.orderNumber || '260825123456'}
          </div>
          <div>
            <span className="text-slate-500">Issue:</span> {issueSummary || 'Delivery Late'}
          </div>
          {supportCase && (
            <div className="col-span-2 text-pink-300">
              <span className="text-slate-500">Linked NFCR:</span> {supportCase.caseId}
            </div>
          )}
        </div>

        <div className="bg-slate-800/80 p-2 rounded-xl text-[10px] text-slate-300 flex items-start gap-1.5 border border-slate-700">
          <MessageSquareQuote className="w-3.5 h-3.5 text-[rgb(236,0,140)] shrink-0 mt-0.5" />
          <span>
            The agent can see your previous conversation, so you don&apos;t need to explain everything again.
          </span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-1">
        {messages.map((m) => {
          if (m.sender === 'system') {
            return (
              <div key={m.id} className="text-center my-2">
                <span className="text-[10px] bg-gray-100 text-slate-600 px-3 py-1 rounded-full border border-gray-200 inline-block">
                  {m.text}
                </span>
              </div>
            );
          }

          const isAgent = m.sender === 'agent';
          return (
            <div
              key={m.id}
              className={`flex items-start gap-2 ${isAgent ? '' : 'flex-row-reverse'}`}
            >
              {isAgent ? (
                <div className="w-7 h-7 rounded-full bg-[rgb(236,0,140)] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  TA
                </div>
              ) : (
                <div className="w-7 h-7 rounded-full bg-slate-700 text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  You
                </div>
              )}

              <div
                className={`p-3 rounded-2xl max-w-[82%] text-xs leading-relaxed ${
                  isAgent
                    ? 'bg-white text-slate-900 border border-gray-200 rounded-tl-xs shadow-2xs'
                    : 'bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(210,0,120)] text-white rounded-tr-xs shadow-2xs'
                }`}
              >
                <p>{m.text}</p>
                <span
                  className={`text-[9px] block text-right mt-1 ${
                    isAgent ? 'text-slate-400' : 'text-pink-200'
                  }`}
                >
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isAgentTyping && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[rgb(236,0,140)] text-white flex items-center justify-center text-[10px] font-bold">
              TA
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-xs px-3 py-2 text-slate-500 text-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-[rgb(236,0,140)] rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-[rgb(236,0,140)] rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-[rgb(236,0,140)] rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      {/* Suggested Quick Replies for Live Chat */}
      <div className="py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        <button
          onClick={() => handleSend('Thank you, please make sure it arrives before 8 PM.')}
          className="text-[11px] px-2.5 py-1 bg-white hover:bg-gray-100 text-slate-700 rounded-full whitespace-nowrap border border-gray-200 shrink-0 cursor-pointer"
        >
          &quot;Thank you, before 8 PM please&quot;
        </button>
        <button
          onClick={() => handleSend('Can I change the delivery address to my office?')}
          className="text-[11px] px-2.5 py-1 bg-white hover:bg-gray-100 text-slate-700 rounded-full whitespace-nowrap border border-gray-200 shrink-0 cursor-pointer"
        >
          &quot;Change address?&quot;
        </button>
        <button
          onClick={() => handleSend('Issue resolved, thank you!')}
          className="text-[11px] px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-full whitespace-nowrap border border-emerald-200 shrink-0 font-medium cursor-pointer"
        >
          &quot;Issue resolved 👍&quot;
        </button>
      </div>

      {/* Input bar */}
      <div className="pt-2 border-t border-gray-200 flex items-center gap-2 shrink-0">
        <input
          id="live-chat-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Message Agent Tanvir..."
          className="flex-1 bg-gray-100 focus:bg-white text-slate-900 px-3.5 py-2 rounded-xl text-xs border border-transparent focus:border-[rgb(236,0,140)] outline-none transition-all"
        />
        <button
          id="btn-send-live-chat"
          onClick={() => handleSend()}
          disabled={!inputText.trim()}
          className="w-9 h-9 bg-[rgb(236,0,140)] hover:bg-[#d4007d] disabled:opacity-40 text-white rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

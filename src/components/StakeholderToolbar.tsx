import React, { useState } from 'react';
import { 
  Play, 
  ToggleLeft, 
  ToggleRight, 
  RotateCcw, 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  Activity, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  Cpu
} from 'lucide-react';
import { JourneyType, AgentAccessMetrics, ConversationOutcome } from '../types';

interface StakeholderToolbarProps {
  onTriggerFlow: (flowId: string, journey: JourneyType) => void;
  isAgentOnline: boolean;
  onToggleAgentOnline: () => void;
  agentMetrics: AgentAccessMetrics;
  outcome: ConversationOutcome;
  onReset: () => void;
  onOpenChat: () => void;
}

export const StakeholderToolbar: React.FC<StakeholderToolbarProps> = ({
  onTriggerFlow,
  isAgentOnline,
  onToggleAgentOnline,
  agentMetrics,
  outcome,
  onReset,
  onOpenChat,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const getOutcomeBadge = () => {
    switch (outcome) {
      case 'BOT_FCR':
        return <span className="bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-emerald-500/30">Bot FCR (Self-Service)</span>;
      case 'NFCR_CREATED':
        return <span className="bg-cyan-500/20 text-cyan-300 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-cyan-500/30">NFCR Case Logged</span>;
      case 'LIVE_AGENT':
        return <span className="bg-pink-500/20 text-pink-300 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-pink-500/30">Live Agent Escalated</span>;
      default:
        return <span className="bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full text-[11px] border border-slate-700">Active Session</span>;
    }
  };

  return (
    <div id="stakeholder-demo-bar" className="w-full bg-slate-900 text-white border-b border-slate-800 shadow-md sticky top-0 z-40 text-left font-sans">
      {/* Top Main Bar */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Product branding & core philosophy */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] flex items-center justify-center font-bold text-base text-white shadow-xs">
              C
            </span>
            <div>
              <span className="font-bold text-xs text-white block leading-tight">
                Cartup Support Prototype
              </span>
              <span className="text-[10px] text-[rgb(0,172,212)] font-semibold tracking-wide">
                &quot;Resolve First. Escalate Last.&quot;
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 pl-3 border-l border-slate-700">
            <span className="text-[11px] text-slate-400">Current Outcome:</span>
            {getOutcomeBadge()}
          </div>
        </div>

        {/* Center: Agent Score & Agent Availability */}
        <div className="flex items-center gap-3">
          {/* Agent Access Score Meter */}
          <div className="flex items-center gap-1.5 bg-slate-800/90 px-2.5 py-1 rounded-xl border border-slate-700 text-xs">
            <Activity className="w-3.5 h-3.5 text-[rgb(236,0,140)]" />
            <span className="text-[11px] text-slate-400">Agent Score:</span>
            <span className={`font-bold font-mono ${agentMetrics.score >= 4 ? 'text-[rgb(236,0,140)] font-black' : 'text-slate-200'}`}>
              {agentMetrics.score}/10
            </span>
            {agentMetrics.isEligible && (
              <span className="text-[9px] bg-pink-500/20 text-pink-300 font-bold px-1.5 py-0.2 rounded">
                Eligible
              </span>
            )}
          </div>

          {/* Live Agent Online/Offline Toggle */}
          <button
            id="btn-toggle-agent-online"
            onClick={onToggleAgentOnline}
            className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-750 px-2.5 py-1 rounded-xl border border-slate-700 text-xs transition-colors cursor-pointer"
            title="Toggle whether live agents are available for testing escalation"
          >
            <span className={`w-2 h-2 rounded-full ${isAgentOnline ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
            <span className="text-[11px] text-slate-300">Agent Queue:</span>
            <strong className={`text-[11px] ${isAgentOnline ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isAgentOnline ? 'Online' : 'Offline'}
            </strong>
          </button>

          {/* Reset button */}
          <button
            id="btn-reset-demo"
            onClick={onReset}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Reset Chat Session"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Expand/Collapse flows */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-semibold text-[rgb(0,172,212)] hover:text-cyan-300 flex items-center gap-0.5 ml-1 cursor-pointer"
          >
            <span>{isExpanded ? 'Hide Test Flows' : 'Show Test Flows'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Preset Flows for Stakeholders (Flow A to Flow G) */}
      {isExpanded && (
        <div className="bg-slate-950/90 border-t border-slate-800 px-4 py-2 text-xs">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider shrink-0 mr-1">
              1-Click Demo Flows:
            </span>

            {/* Flow A */}
            <button
              id="demo-flow-a"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow A', 'delivery');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-emerald-950/80 hover:border-emerald-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-emerald-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
              <span><strong>Flow A:</strong> Order Status → FCR</span>
            </button>

            {/* Flow B */}
            <button
              id="demo-flow-b"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow B', 'something_wrong_delivery');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-pink-950/80 hover:border-pink-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-pink-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-[rgb(236,0,140)] fill-[rgb(236,0,140)]" />
              <span><strong>Flow B:</strong> Late Delivery → NFCR Case</span>
            </button>

            {/* Flow C */}
            <button
              id="demo-flow-c"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow C', 'payment_paid_pending');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-cyan-950/80 hover:border-cyan-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-cyan-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-[rgb(0,172,212)] fill-[rgb(0,172,212)]" />
              <span><strong>Flow C:</strong> Payment Pending → NFCR</span>
            </button>

            {/* Flow D */}
            <button
              id="demo-flow-d"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow D', 'refund_status');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-cyan-950/80 hover:border-cyan-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-cyan-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-[rgb(0,172,212)] fill-[rgb(0,172,212)]" />
              <span><strong>Flow D:</strong> Refund Timeline</span>
            </button>

            {/* Flow E */}
            <button
              id="demo-flow-e"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow E', 'how_to_detail');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-pink-950/80 hover:border-pink-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-pink-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-[rgb(236,0,140)] fill-[rgb(236,0,140)]" />
              <span><strong>Flow E:</strong> How-To GIF Steps</span>
            </button>

            {/* Flow F */}
            <button
              id="demo-flow-f"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow F', 'live_agent_chat');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-pink-950/80 hover:border-pink-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-pink-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-[rgb(236,0,140)] fill-[rgb(236,0,140)]" />
              <span><strong>Flow F:</strong> Live Agent Chat</span>
            </button>

            {/* Flow G */}
            <button
              id="demo-flow-g"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow G', 'live_agent_queue');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-rose-950/80 hover:border-rose-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-rose-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-rose-400 fill-rose-400" />
              <span><strong>Flow G:</strong> Agent Offline → NFCR</span>
            </button>

            {/* Flow H: Payment Diagnostics */}
            <button
              id="demo-flow-payment"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow Payment', 'payment_related');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-cyan-950/80 hover:border-cyan-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-cyan-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-[#00acc1] fill-[#00acc1]" />
              <span><strong>Payment:</strong> Gateway Diagnostics</span>
            </button>

            {/* Flow I: 7-Day Returns */}
            <button
              id="demo-flow-return"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow Return', 'return_refund');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-pink-950/80 hover:border-pink-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-pink-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-[rgb(236,0,140)] fill-[rgb(236,0,140)]" />
              <span><strong>Returns:</strong> 7-Day Item Return</span>
            </button>

            {/* Flow J: Unresolved Escalation */}
            <button
              id="demo-flow-unresolved"
              onClick={() => {
                onOpenChat();
                onTriggerFlow('Flow Unresolved', 'unresolved_menu');
              }}
              className="px-2.5 py-1 bg-slate-800/90 hover:bg-amber-950/80 hover:border-amber-500/60 border border-slate-700 rounded-lg text-[11px] text-slate-200 hover:text-amber-200 transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span><strong>Unresolved:</strong> Escalation Menu</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

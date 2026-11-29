import React, { useState } from 'react';
import { SupportCase } from '../types';
import { ShieldAlert, Check, Circle, ExternalLink, Clock, UserCheck, ChevronRight, X, FileText } from 'lucide-react';

interface CaseCardProps {
  supportCase: SupportCase;
  onTrackCase?: (c: SupportCase) => void;
  compact?: boolean;
}

const CASE_STEPS = [
  { key: 'created', label: 'Case Created' },
  { key: 'received', label: 'Case Received' },
  { key: 'under_review', label: 'Under Review' },
  { key: 'resolution', label: 'Resolution' },
  { key: 'closed', label: 'Closed' },
];

export const CaseCard: React.FC<CaseCardProps> = ({ supportCase, onTrackCase, compact = false }) => {
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Derive simplified status: Resolved, Pending, or On Hold
  const simpleStatus: 'Resolved' | 'Pending' | 'On Hold' = 
    supportCase.simpleStatus ||
    (supportCase.status === 'Closed' ? 'Resolved' : supportCase.status === 'Case Created' ? 'On Hold' : 'Pending');

  const getStatusBadge = (status: 'Resolved' | 'Pending' | 'On Hold') => {
    switch (status) {
      case 'Resolved':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Resolved
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-bold text-xs border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            Pending
          </span>
        );
      case 'On Hold':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-xs border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            On Hold
          </span>
        );
    }
  };

  let activeIndex = 2; // Default 'Under Review'
  if (supportCase.status === 'Case Created') activeIndex = 0;
  else if (supportCase.status === 'Case Received') activeIndex = 1;
  else if (supportCase.status === 'Under Review') activeIndex = 2;
  else if (supportCase.status === 'Resolution') activeIndex = 3;
  else if (supportCase.status === 'Closed') activeIndex = 4;

  const solveAgentMsg = supportCase.agentMessage || supportCase.statusMessage || 'Our dedicated support agent has investigated your case and contacted logistics dispatch for expedited resolution.';

  return (
    <>
      <div id={`case-card-${supportCase.caseId}`} className="w-full bg-white rounded-2xl border border-gray-200 shadow-2xs p-4 text-left my-2 overflow-hidden relative">
        {/* Top Header Badge */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[rgb(236,0,140)] text-white font-bold text-xs shadow-2xs">
              NFCR
            </span>
            <div>
              <span className="text-xs font-bold text-slate-900 tracking-wide block">
                {supportCase.caseId}
              </span>
              <span className="text-[11px] text-slate-500">{supportCase.issueType}</span>
            </div>
          </div>
          <div>
            {getStatusBadge(simpleStatus)}
          </div>
        </div>

        {/* Order Reference if present */}
        {supportCase.orderNumber && (
          <div className="text-[11px] text-slate-600 bg-slate-50 rounded-xl px-2.5 py-1.5 mb-3 flex items-center justify-between border border-gray-100">
            <span>Linked Order: <strong className="text-slate-800">#{supportCase.orderNumber}</strong></span>
            <span className="text-slate-400">{supportCase.createdAt}</span>
          </div>
        )}

        {/* Visual Timeline */}
        <div className="relative flex items-center justify-between px-1 my-3">
          <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-1 bg-gray-200 rounded-full" />
          <div
            className="absolute left-3 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] rounded-full transition-all duration-500"
            style={{ width: `${(activeIndex / (CASE_STEPS.length - 1)) * 88}%` }}
          />

          {CASE_STEPS.map((step, idx) => {
            const isCompleted = idx < activeIndex;
            const isCurrent = idx === activeIndex;

            return (
              <div key={step.key} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                    isCompleted
                      ? 'bg-[rgb(236,0,140)] text-white ring-2 ring-pink-100 shadow-2xs'
                      : isCurrent
                      ? 'bg-[rgb(0,172,212)] text-white ring-4 ring-cyan-200 animate-pulse'
                      : 'bg-white text-slate-300 border border-gray-200'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  ) : isCurrent ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-white block" />
                  ) : (
                    <Circle className="w-1.5 h-1.5 text-slate-300" />
                  )}
                </div>

                <span
                  className={`mt-1.5 text-[8px] font-medium text-center leading-tight max-w-[48px] ${
                    isCurrent
                      ? 'text-[rgb(0,172,212)] font-bold'
                      : isCompleted
                      ? 'text-[rgb(236,0,140)]'
                      : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Customer-facing support message */}
        <div className="mt-3 p-2.5 bg-pink-50/60 border border-pink-100 rounded-xl text-xs text-slate-800 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-[rgb(236,0,140)] shrink-0 mt-0.5" />
          <div className="text-[11px] leading-relaxed">
            {supportCase.statusMessage}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
          <button
            id={`btn-view-details-${supportCase.caseId}`}
            onClick={() => setShowDetailModal(true)}
            className="text-xs font-semibold text-[rgb(236,0,140)] hover:text-[#d4007d] flex items-center gap-1 transition-colors py-1 px-2 rounded-lg hover:bg-pink-50 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            View Case Details
          </button>
          {onTrackCase && (
            <button
              id={`btn-track-action-${supportCase.caseId}`}
              onClick={() => onTrackCase(supportCase)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-0.5 cursor-pointer"
            >
              Track Updates
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Case Details Modal: ONLY showing Case ID, Order Number, Issued Problem, Solve with Agent Message, and Status */}
      {showDetailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 text-left space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] text-white font-bold text-xs rounded-xl shadow-2xs">
                  Case Dossier
                </span>
              </div>
              <button
                id="btn-close-case-dossier"
                onClick={() => setShowDetailModal(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Dossier Body - Only requested 5 items */}
            <div className="space-y-3.5 text-xs">
              {/* 1. Case ID & 2. Order Number */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-gray-200/70">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">
                    Case ID
                  </span>
                  <span className="font-extrabold text-[rgb(236,0,140)] text-sm tracking-tight font-mono">
                    {supportCase.caseId}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">
                    Order Number
                  </span>
                  <span className="font-extrabold text-slate-900 text-sm tracking-tight font-mono">
                    #{supportCase.orderNumber || '260825123456'}
                  </span>
                </div>
              </div>

              {/* 3. Issued Problem */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-gray-200/70">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-1">
                  Issued Problem
                </span>
                <p className="font-bold text-slate-800 text-xs leading-relaxed">
                  {supportCase.issueType || 'Customer Inquiry / Delivery Escalation'}
                </p>
              </div>

              {/* 4. Status (Resolved / Pending / On Hold) */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-gray-200/70 flex items-center justify-between">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">
                    Case Status
                  </span>
                  <span className="text-slate-600 text-[11px]">Current resolution state</span>
                </div>
                <div>
                  {getStatusBadge(simpleStatus)}
                </div>
              </div>

              {/* 5. Solve / Message from Agent */}
              <div className="bg-gradient-to-br from-pink-50/70 to-cyan-50/50 p-4 rounded-2xl border border-pink-200/60 shadow-2xs">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-[rgb(236,0,140)] text-white flex items-center justify-center font-bold text-[10px]">
                    CA
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-xs block leading-none">
                      Solve & Message from Agent
                    </span>
                    <span className="text-[10px] text-slate-500">Cartup Assigned Support Specialist</span>
                  </div>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed bg-white/80 p-3 rounded-xl border border-pink-100 font-medium">
                  &quot;{solveAgentMsg}&quot;
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-2">
              <button
                id="btn-dismiss-case-dossier"
                onClick={() => setShowDetailModal(false)}
                className="w-full py-2.5 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] hover:opacity-95 active:scale-98 text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer"
              >
                Close Case Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

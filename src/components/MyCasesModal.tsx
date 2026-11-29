import React, { useState } from 'react';
import { X, FolderClock, Search, ChevronRight, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { SupportCase } from '../types';

interface MyCasesModalProps {
  isOpen: boolean;
  onClose: () => void;
  cases: SupportCase[];
  onSelectCase: (c: SupportCase) => void;
  onOpenCaseDossier?: (c: SupportCase) => void;
}

export const MyCasesModal: React.FC<MyCasesModalProps> = ({
  isOpen,
  onClose,
  cases,
  onSelectCase,
  onOpenCaseDossier,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCaseForDossier, setSelectedCaseForDossier] = useState<SupportCase | null>(null);

  if (!isOpen) return null;

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.caseId.toLowerCase().includes(search.toLowerCase()) ||
      (c.orderNumber && c.orderNumber.toLowerCase().includes(search.toLowerCase())) ||
      c.issueType.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  const getStatusBadge = (c: SupportCase) => {
    const simpleStatus = c.simpleStatus || (c.status === 'Closed' ? 'Resolved' : c.status === 'Case Created' ? 'On Hold' : 'Pending');
    switch (simpleStatus) {
      case 'Resolved':
        return (
          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Resolved
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Pending
          </span>
        );
      case 'On Hold':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            On Hold
          </span>
        );
    }
  };

  const handleOpenDossier = (c: SupportCase, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedCaseForDossier(c);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
        <div
          id="my-cases-modal"
          className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 text-left space-y-4 max-h-[88vh] flex flex-col animate-in zoom-in-95 duration-150"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-pink-50 text-[rgb(236,0,140)] border border-pink-200 flex items-center justify-center font-bold">
                <FolderClock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  My Support Cases (NFCR)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Select a case to track progress or view the case dossier
                </p>
              </div>
            </div>
            <button
              id="btn-close-my-cases-modal"
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Case ID (e.g. NFCR-789456) or issue..."
              className="w-full pl-9 pr-4 py-2 bg-gray-50 focus:bg-white text-xs rounded-xl border border-gray-200 focus:border-[rgb(236,0,140)] outline-none transition-all placeholder:text-slate-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Cases List */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {filteredCases.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs">
                No support cases found matching your search.
              </div>
            ) : (
              filteredCases.map((supportCase) => {
                const solveMsg = supportCase.agentMessage || supportCase.statusMessage;

                return (
                  <div
                    key={supportCase.caseId}
                    id={`case-select-card-${supportCase.caseId}`}
                    onClick={() => {
                      onSelectCase(supportCase);
                      onClose();
                    }}
                    className="p-4 bg-white hover:bg-pink-50/40 rounded-2xl border border-gray-200 hover:border-pink-200 shadow-2xs transition-all cursor-pointer group text-left space-y-2.5"
                  >
                    {/* Top Meta */}
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs font-mono text-[rgb(236,0,140)] bg-pink-50 px-2 py-0.5 rounded-lg border border-pink-100">
                          {supportCase.caseId}
                        </span>
                        {supportCase.orderNumber && (
                          <span className="text-[11px] text-slate-500 font-mono">
                            Order #{supportCase.orderNumber}
                          </span>
                        )}
                      </div>
                      {getStatusBadge(supportCase)}
                    </div>

                    {/* Problem */}
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">
                        Reported Issue
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-[rgb(236,0,140)] transition-colors">
                        {supportCase.issueType}
                      </h4>
                    </div>

                    {/* Agent Solve Preview */}
                    <div className="p-2.5 bg-slate-50 group-hover:bg-white rounded-xl border border-gray-100 text-[11px] text-slate-700">
                      <span className="font-semibold text-slate-900 block mb-0.5">
                        Agent Solution:
                      </span>
                      <p className="line-clamp-2 text-slate-600 italic">
                        &quot;{solveMsg}&quot;
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        id={`btn-open-dossier-${supportCase.caseId}`}
                        onClick={(e) => handleOpenDossier(supportCase, e)}
                        className="text-xs font-bold text-[rgb(236,0,140)] hover:text-[#d4007d] flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-pink-50 transition-colors cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        View Case Dossier
                      </button>

                      <span className="text-xs font-bold text-slate-700 group-hover:text-[rgb(236,0,140)] group-hover:translate-x-1 transition-all flex items-center gap-0.5">
                        Select & Track
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="pt-2 border-t border-gray-100 text-center">
            <p className="text-[11px] text-slate-500">
              Cases are handled by Cartup Tier-2 customer advocacy and hub coordinators.
            </p>
          </div>
        </div>
      </div>

      {/* Case Dossier Popup: ONLY shows Case ID, Order Number, Issued Problem, Solve with message from Agent, and Status */}
      {selectedCaseForDossier && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 text-left space-y-4 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] text-white font-bold text-xs rounded-xl shadow-2xs">
                  Case Dossier
                </span>
              </div>
              <button
                onClick={() => setSelectedCaseForDossier(null)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Dossier Content - ONLY the 5 requested fields */}
            <div className="space-y-3.5 text-xs">
              {/* 1. Case ID & 2. Order Number */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-gray-200/70">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">
                    Case ID
                  </span>
                  <span className="font-extrabold text-[rgb(236,0,140)] text-sm tracking-tight font-mono">
                    {selectedCaseForDossier.caseId}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">
                    Order Number
                  </span>
                  <span className="font-extrabold text-slate-900 text-sm tracking-tight font-mono">
                    #{selectedCaseForDossier.orderNumber || '260825123456'}
                  </span>
                </div>
              </div>

              {/* 3. Issued Problem */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-gray-200/70">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-1">
                  Issued Problem
                </span>
                <p className="font-bold text-slate-800 text-xs leading-relaxed">
                  {selectedCaseForDossier.issueType}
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
                  {getStatusBadge(selectedCaseForDossier)}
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
                  &quot;{selectedCaseForDossier.agentMessage || selectedCaseForDossier.statusMessage}&quot;
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 grid grid-cols-2 gap-2">
              <button
                onClick={() => setSelectedCaseForDossier(null)}
                className="py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Close Dossier
              </button>
              <button
                onClick={() => {
                  onSelectCase(selectedCaseForDossier);
                  setSelectedCaseForDossier(null);
                  onClose();
                }}
                className="py-2.5 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] hover:opacity-95 text-white text-xs font-bold rounded-xl shadow-xs transition-opacity cursor-pointer"
              >
                Track in Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

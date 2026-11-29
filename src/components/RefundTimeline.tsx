import React from 'react';
import { Check, Circle, RefreshCw } from 'lucide-react';

interface RefundTimelineProps {
  status?: string;
  amount?: number;
  expectedDays?: string;
  method?: string;
}

const REFUND_STEPS = [
  { key: 'requested', label: 'Refund Requested' },
  { key: 'return_received', label: 'Return Received' },
  { key: 'processing', label: 'Refund Processing' },
  { key: 'completed', label: 'Refund Completed' },
];

export const RefundTimeline: React.FC<RefundTimelineProps> = ({
  status = 'Refund Processing',
  amount,
  expectedDays = '2-3 working days',
  method = 'Original Payment Method',
}) => {
  let activeIndex = 2; // Default to 'Refund Processing'
  if (status === 'Refund Requested') activeIndex = 0;
  else if (status === 'Return Received') activeIndex = 1;
  else if (status === 'Refund Processing') activeIndex = 2;
  else if (status === 'Refund Completed') activeIndex = 3;

  return (
    <div id="refund-timeline" className="w-full bg-pink-50/40 rounded-xl p-3.5 border border-pink-100/80 my-2">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-3 px-1">
        <span className="flex items-center gap-1.5">
          <RefreshCw className="w-3.5 h-3.5 text-[rgb(236,0,140)] animate-spin" style={{ animationDuration: '8s' }} />
          Refund Timeline
        </span>
        {amount && (
          <span className="text-xs font-bold text-[rgb(236,0,140)] bg-pink-100 px-2 py-0.5 rounded-full">
            ৳{amount.toLocaleString()}
          </span>
        )}
      </div>

      <div className="relative flex items-center justify-between px-2 my-2">
        <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-gray-200 rounded-full" />
        <div
          className="absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] rounded-full transition-all duration-500"
          style={{ width: `${(activeIndex / (REFUND_STEPS.length - 1)) * 88}%` }}
        />

        {REFUND_STEPS.map((step, idx) => {
          const isCompleted = idx < activeIndex;
          const isCurrent = idx === activeIndex;

          return (
            <div key={step.key} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isCompleted
                    ? 'bg-emerald-500 text-white ring-2 ring-emerald-100 shadow-2xs'
                    : isCurrent
                    ? 'bg-[rgb(236,0,140)] text-white ring-4 ring-pink-100 animate-pulse'
                    : 'bg-white text-slate-300 border border-gray-300'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                ) : isCurrent ? (
                  <span className="w-2 h-2 rounded-full bg-white block" />
                ) : (
                  <Circle className="w-2 h-2 text-slate-300" />
                )}
              </div>

              <span
                className={`mt-1.5 text-[9px] font-medium text-center leading-tight max-w-[55px] ${
                  isCurrent
                    ? 'text-[rgb(236,0,140)] font-bold'
                    : isCompleted
                    ? 'text-emerald-800'
                    : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 pt-2.5 border-t border-pink-100/80 text-[11px] text-slate-700 space-y-1">
        <div className="flex justify-between">
          <span className="text-slate-500">Expected Settlement:</span>
          <span className="font-semibold text-slate-900">{expectedDays}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Disbursement Channel:</span>
          <span className="font-semibold text-slate-900">{method}</span>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Check } from 'lucide-react';

interface OrderTimelineProps {
  status: string;
  expectedDate?: string;
  hubLocation?: string;
  onOpenDetailedTrack?: () => void;
}

const TIMELINE_STEPS = [
  { key: 'pending', label: 'Pending', date: '4 Sep, 2026', time: '03:44 PM' },
  { key: 'confirmed', label: 'Confirmed', date: '4 Sep, 2026', time: '03:44 PM' },
  { key: 'to_ship', label: 'To Ship', date: '5 Sep, 2026', time: '03:44 PM' },
  { key: 'shipped', label: 'Shipped', date: '24 Sep, 2026', time: '03:44 PM' },
  { key: 'out_for_delivery', label: 'Out for Delivery', date: '', time: '' },
  { key: 'delivered', label: 'Delivered', date: '', time: '' },
];

export const OrderStatusTimeline: React.FC<OrderTimelineProps> = ({
  status,
  onOpenDetailedTrack,
}) => {
  // Compute active step index matching Reference Image 2:
  // Default is 'Shipped' (step index 3 completed, so steps 0, 1, 2, 3 checked)
  let completedCount = 4;
  if (status === 'Order Placed') completedCount = 1;
  else if (status === 'Confirmed') completedCount = 2;
  else if (status === 'Packed') completedCount = 3;
  else if (status === 'Shipped') completedCount = 4;
  else if (status === 'Out for Delivery') completedCount = 5;
  else if (status === 'Delivered') completedCount = 6;
  else if (status === 'Cancelled') completedCount = 2;

  return (
    <div id="order-status-timeline" className="w-full bg-white rounded-2xl p-3 border border-slate-100 shadow-2xs my-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 mb-4 px-1">
        <span>Order Milestones</span>
        {onOpenDetailedTrack && (
          <button
            onClick={onOpenDetailedTrack}
            className="text-[10px] text-[#00acc1] hover:underline font-semibold cursor-pointer"
          >
            View Full Tracking &gt;
          </button>
        )}
      </div>

      {/* Horizontal step tracker matching Reference Image 'Order Track 2.png' */}
      <div className="flex items-start justify-between relative px-1">
        {TIMELINE_STEPS.map((step, idx) => {
          const isCompleted = idx < completedCount;
          const isNext = idx === completedCount;
          const isLast = idx === TIMELINE_STEPS.length - 1;

          return (
            <div key={step.key} className="flex-1 flex flex-col items-center relative">
              {/* Connecting Line to next step */}
              {!isLast && (
                <div 
                  className={`absolute top-3 left-1/2 w-full h-[2px] -z-0 ${
                    idx < completedCount - 1
                      ? 'bg-[#00acc1]' 
                      : 'border-t-2 border-dashed border-slate-300'
                  }`}
                />
              )}

              {/* Node Circle */}
              <div 
                className={`w-6 h-6 rounded-full flex items-center justify-center relative z-10 text-[10px] ${
                  isCompleted 
                    ? 'bg-[#00acc1] text-white shadow-xs' 
                    : 'bg-white border-2 border-slate-300 text-transparent'
                }`}
              >
                {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>

              {/* Step Label */}
              <span 
                className={`text-[9px] mt-1.5 font-bold text-center leading-tight max-w-[52px] ${
                  isCompleted ? 'text-slate-800' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>

              {/* Timestamp if available */}
              {step.date && isCompleted && (
                <div className="text-[7.5px] text-slate-400 text-center leading-tight mt-0.5 whitespace-nowrap">
                  <div>{step.date}</div>
                  <div>{step.time}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

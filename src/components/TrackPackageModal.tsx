import React, { useState } from 'react';
import { X, Copy, Check, Truck, MapPin, Clock, CheckCircle2, Phone, ShieldCheck, ChevronRight } from 'lucide-react';
import { Order } from '../types';

interface TrackPackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

export const TrackPackageModal: React.FC<TrackPackageModalProps> = ({ isOpen, onClose, order }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const trackingNumber = `CP-BD-${order.orderNumber.slice(-6)}`;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const milestones = [
    {
      title: 'Order Delivered',
      location: 'Delivered to Customer (Dhaka)',
      time: 'Expected: ' + order.expectedDate,
      isCompleted: order.status === 'Delivered',
      isCurrent: false,
    },
    {
      title: 'Out for Delivery',
      location: 'Cartup Delivery Hub (Uttara Sector 7)',
      time: 'In transit with delivery hero',
      isCompleted: order.status === 'Delivered',
      isCurrent: order.status === 'Out for Delivery',
    },
    {
      title: 'Shipped from Hub',
      location: order.deliveryHub || 'Tejgaon Central Sort Facility',
      time: `${order.latestUpdateDate || '24 Sep, 2026'}, ${order.latestUpdateTime || '03:44 PM'}`,
      isCompleted: true,
      isCurrent: order.status === 'Shipped',
    },
    {
      title: 'Order Packed & Handed Over',
      location: `Seller Warehouse (${order.sellerName || 'Cartup Retail'})`,
      time: '05 Sep, 2026, 11:20 AM',
      isCompleted: true,
      isCurrent: false,
    },
    {
      title: 'Order Confirmed & Paid',
      location: 'Cartup Automated Payment System',
      time: `${order.orderDate}, ${order.placedTime}`,
      isCompleted: true,
      isCurrent: false,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in slide-in-from-bottom duration-300"
        role="dialog"
        aria-modal="true"
      >
        {/* Drag handle for mobile */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 sm:hidden" />

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#d8f6ff] text-[#00828a] flex items-center justify-center">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Track Package</h3>
              <p className="text-[11px] text-slate-500">Cartup Express Logistics</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tracking Details Banner */}
        <div className="p-4 bg-[#f0fbfe] border-b border-[#daf3fc] space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Tracking Number</span>
              <p className="font-mono font-bold text-slate-900 text-sm">{trackingNumber}</p>
            </div>
            <button
              onClick={() => handleCopy(trackingNumber, 'track')}
              className="px-2.5 py-1.5 bg-white border border-[#00c2cb] rounded-lg text-xs font-bold text-[#00828a] hover:bg-[#e6f9fb] flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
            >
              {copiedId === 'track' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId === 'track' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#d8f6ff] text-xs">
            <div>
              <span className="text-[10px] text-slate-500">Order ID:</span>
              <p className="font-semibold text-slate-800 font-mono">#{order.orderNumber}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-500">Estimated Delivery:</span>
              <p className="font-semibold text-slate-800">{order.expectedDate}</p>
            </div>
          </div>
        </div>

        {/* Milestone Vertical Timeline */}
        <div className="p-4 overflow-y-auto space-y-4">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Package Progress</h4>
          
          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative">
                {/* Node dot */}
                <div 
                  className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                    m.isCompleted 
                      ? 'bg-[#00acc1] text-white ring-4 ring-[#d8f6ff]' 
                      : m.isCurrent 
                      ? 'bg-[rgb(236,0,140)] text-white ring-4 ring-pink-100 animate-pulse'
                      : 'bg-white border-2 border-slate-300 text-slate-300'
                  }`}
                >
                  {m.isCompleted ? <Check className="w-3 h-3 stroke-[3]" /> : <span className="w-1.5 h-1.5 rounded-full bg-current" />}
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center justify-between">
                    <h5 className={`text-xs font-bold ${m.isCompleted || m.isCurrent ? 'text-slate-900' : 'text-slate-400'}`}>
                      {m.title}
                    </h5>
                    <span className="text-[10px] text-slate-400 font-medium">{m.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-600">{m.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery Support Contact */}
          <div className="mt-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#00acc1]" />
              <div>
                <p className="text-xs font-bold text-slate-800">Cartup Express Hub</p>
                <p className="text-[10px] text-slate-500">Helpline: +880 9610-000000</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#00828a] px-2.5 py-1 bg-white border border-slate-200 rounded-lg shadow-2xs">
              09 AM - 10 PM
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-[#00acc1] hover:bg-[#0097a7] text-white rounded-xl font-bold text-xs shadow-xs cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

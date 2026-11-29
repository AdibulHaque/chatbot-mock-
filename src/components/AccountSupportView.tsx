import React, { useState } from 'react';
import { 
  UserCircle, 
  Phone, 
  Mail, 
  KeyRound, 
  ShieldAlert, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  Send,
  Lock
} from 'lucide-react';
import { CartoAvatar } from './CartoAvatar';

interface AccountSupportViewProps {
  onCreateCase: (issue: string, category: string) => void;
  onBackToHome: () => void;
  onResolved: () => void;
  onUnresolved: () => void;
}

export const AccountSupportView: React.FC<AccountSupportViewProps> = ({
  onCreateCase,
  onBackToHome,
  onResolved,
  onUnresolved,
}) => {
  const [activeTab, setActiveTab] = useState<'options' | 'otp_troubleshoot' | 'change_phone' | 'reset_pw'>('options');
  const [phoneVal, setPhoneVal] = useState('+880 1712-345678');
  const [phoneSaved, setPhoneSaved] = useState(false);
  const [otpResent, setOtpResent] = useState(false);

  return (
    <div className="space-y-3 animate-in fade-in duration-200 text-left">
      {/* Bot Greeting Bubble */}
      <div className="flex items-start gap-3">
        <CartoAvatar size="md" className="mt-0.5" />
        <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200 shadow-2xs text-slate-800 w-full space-y-1">
          <div className="flex items-center gap-1.5 text-[rgb(236,0,140)] font-bold text-[10px] uppercase tracking-wider">
            <UserCircle className="w-3.5 h-3.5" />
            Account & Security Assistant
          </div>
          <h4 className="font-bold text-slate-900 text-xs">
            Manage your Cartup profile & security settings:
          </h4>
          <p className="text-[11px] text-slate-600">
            Select a self-service option below to update your account details:
          </p>
        </div>
      </div>

      {/* Main Options Menu */}
      {activeTab === 'options' && (
        <div className="pl-10 space-y-2">
          <button
            onClick={() => setActiveTab('otp_troubleshoot')}
            className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Login & OTP Not Received</span>
                <span className="text-[10px] text-slate-500 font-normal">SMS code delays or incorrect PIN troubleshooting</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0" />
          </button>

          <button
            onClick={() => setActiveTab('change_phone')}
            className="w-full p-3 bg-white hover:bg-cyan-50/60 border border-slate-200 hover:border-cyan-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-cyan-50 text-[#00acc1] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Update Mobile Phone Number</span>
                <span className="text-[10px] text-slate-500 font-normal">Change verified phone number for order updates</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#00acc1] shrink-0" />
          </button>

          <button
            onClick={() => setActiveTab('reset_pw')}
            className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <KeyRound className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Reset Password / Security Pin</span>
                <span className="text-[10px] text-slate-500 font-normal">Send secure password reset link to your email</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0" />
          </button>

          <button
            onClick={() => onCreateCase('Account Deletion or Data Privacy Request', 'Security & Compliance')}
            className="w-full p-3 bg-white hover:bg-rose-50/60 border border-slate-200 hover:border-rose-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-slate-900 font-bold">Delete Account / Data Privacy Request</span>
                <span className="text-[10px] text-slate-500 font-normal">Request account deletion or export purchase history</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 shrink-0" />
          </button>
        </div>
      )}

      {/* View: OTP Troubleshoot */}
      {activeTab === 'otp_troubleshoot' && (
        <div className="pl-10 space-y-3">
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs space-y-2">
            <span className="font-bold text-amber-900 block">OTP Delivery Troubleshooting:</span>
            <ul className="text-amber-800 space-y-1 pl-4 list-disc text-[11px]">
              <li>Ensure your phone has network signal and is not roaming.</li>
              <li>Check your SMS spam filter or blocked numbers folder.</li>
              <li>Telecom operators can take up to <strong>60 seconds</strong> during peak hours.</li>
            </ul>
          </div>

          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
            <p className="text-xs font-bold text-slate-900">Request Instant OTP Resend via Voice Call:</p>
            <button
              onClick={() => setOtpResent(true)}
              className="w-full py-2 bg-[#00acc1] hover:bg-[#0097a7] text-white font-bold text-xs rounded-xl shadow-2xs cursor-pointer"
            >
              Resend OTP via Voice Call
            </button>
            {otpResent && (
              <p className="text-[11px] text-emerald-700 font-semibold text-center">
                ✓ Automated voice verification initiated to your registered phone.
              </p>
            )}
          </div>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            ← Back to Account Topics
          </button>
        </div>
      )}

      {/* View: Change Phone */}
      {activeTab === 'change_phone' && (
        <div className="pl-10 space-y-3">
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs space-y-2.5">
            <h5 className="font-bold text-slate-900 text-xs">Update Mobile Number</h5>
            <input
              type="text"
              value={phoneVal}
              onChange={(e) => setPhoneVal(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:border-[#00acc1] outline-none"
            />
            <button
              onClick={() => setPhoneSaved(true)}
              className="w-full py-2 bg-[rgb(236,0,140)] hover:bg-[#d4007d] text-white font-bold text-xs rounded-xl shadow-2xs cursor-pointer"
            >
              Verify with OTP & Save
            </button>
            {phoneSaved && (
              <p className="text-[11px] text-emerald-700 font-semibold text-center">
                ✓ Verification OTP sent to {phoneVal}.
              </p>
            )}
          </div>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            ← Back to Account Topics
          </button>
        </div>
      )}

      {/* View: Reset Password */}
      {activeTab === 'reset_pw' && (
        <div className="pl-10 space-y-3">
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2 text-xs">
            <span className="font-bold text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Password Reset Link Dispatched
            </span>
            <p className="text-emerald-800 text-[11px]">
              A secure password reset link has been sent to your registered email address <strong>(user@cartup.com)</strong>. The link is valid for 15 minutes.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('options')}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl cursor-pointer"
          >
            ← Back to Account Topics
          </button>
        </div>
      )}

      {/* Resolution Check */}
      <div className="pl-10 pt-2">
        <div className="bg-white p-3 rounded-2xl border border-gray-200 shadow-2xs">
          <p className="font-bold text-slate-800 text-xs mb-2">
            Is your issue resolved?
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onResolved}
              className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1 shadow-2xs transition-all cursor-pointer"
            >
              👍 Yes, it&apos;s resolved
            </button>
            <button
              onClick={onUnresolved}
              className="py-2 bg-white hover:bg-gray-50 text-slate-700 border border-gray-300 rounded-xl font-bold text-xs transition-all cursor-pointer"
            >
              👎 No, I need help
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

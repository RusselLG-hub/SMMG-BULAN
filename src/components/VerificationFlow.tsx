import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Mail, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';

interface VerificationFlowProps {
  email: string;
  onVerified: () => void;
}

export default function VerificationFlow({ email, onVerified }: VerificationFlowProps) {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInput = (index: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    const newCode = [...code];
    newCode[index] = val.slice(-1);
    setCode(newCode);

    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = async () => {
    const fullCode = code.join('');
    if (fullCode.length < 6) return;

    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: fullCode })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Verification failed');
      
      setSuccess(true);
      setTimeout(onVerified, 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-center py-4">
      <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner border border-blue-100 animate-pulse">
        <Mail size={40} />
      </div>
      
      <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Verify Identity</h2>
      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-3 mb-8">
        Enter the 6-digit code sent to<br/>
        <span className="text-slate-800 font-black">{email}</span>
      </p>

      {error && (
        <div className="mb-8 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600 text-xs font-bold leading-relaxed">
          <AlertCircle size={18} className="shrink-0" />
          {error}
        </div>
      )}

      <div className="flex justify-center gap-3 mb-10">
        {code.map((digit, i) => (
          <input 
            key={i}
            id={`otp-${i}`}
            type="text"
            inputMode="numeric"
            value={digit}
            onChange={(e) => handleInput(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="w-12 h-14 bg-slate-50 border-2 border-slate-200 rounded-2xl text-center text-xl font-black text-slate-800 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all shadow-sm"
          />
        ))}
      </div>

      <button 
        onClick={handleVerify}
        disabled={loading || code.join('').length < 6 || success}
        className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl transition-all flex items-center justify-center gap-3 ${
          success 
          ? 'bg-emerald-500 text-white shadow-emerald-200 cursor-default' 
          : 'bg-slate-900 text-white shadow-slate-200 hover:bg-emerald-600 hover:shadow-emerald-100 scale-105 active:scale-95'
        }`}
      >
        {loading ? (
          <RefreshCw size={18} className="animate-spin" />
        ) : success ? (
          <>
            <ShieldCheck size={20} />
            Account Activated
          </>
        ) : (
          <>
            Verify Account
            <ArrowRight size={18} />
          </>
        )}
      </button>

      <p className="mt-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
        Didn't receive the code?<br/>
        <button className="text-emerald-600 hover:underline mt-1 font-black">Resend Code</button>
      </p>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, Calendar, ClipboardCheck, ArrowRight, ShieldCheck, MailWarning } from 'lucide-react';
import { z } from 'zod';

const registrationSchema = z.object({
  fullName: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[0-9]/, "Must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
  dob: z.string().refine(val => {
    const date = new Date(val);
    return date < new Date() && date > new Date("1900-01-01");
  }, "Invalid date of birth")
});

interface RegistrationFormProps {
  onSuccess: (email: string) => void;
}

export default function RegistrationForm({ onSuccess }: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    dob: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setApiError('');
    
    const result = registrationSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach(err => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      
      onSuccess(formData.email);
    } catch (err: any) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-100">
          <User size={32} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Create Account</h2>
        <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-2">New Patient Registration</p>
      </div>

      {apiError && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-600 text-xs font-bold leading-relaxed mb-6">
          <MailWarning size={16} className="shrink-0" />
          {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Full Name</label>
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-emerald-500 transition-colors" size={18} />
            <input 
              type="text"
              value={formData.fullName}
              onChange={e => setFormData({...formData, fullName: e.target.value})}
              className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.fullName ? 'border-rose-300' : 'border-slate-200'} rounded-2xl text-sm font-medium focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all`}
              placeholder="Dr. Jose Rizal"
            />
          </div>
          {errors.fullName && <p className="text-[10px] text-rose-500 font-bold mt-1.5 ml-1">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-emerald-500 transition-colors" size={18} />
            <input 
              type="email"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.email ? 'border-rose-300' : 'border-slate-200'} rounded-2xl text-sm font-medium focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all`}
              placeholder="jose@example.com"
            />
          </div>
          {errors.email && <p className="text-[10px] text-rose-500 font-bold mt-1.5 ml-1">{errors.email}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Date of Birth</label>
            <div className="relative group">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-emerald-500 transition-colors" size={18} />
              <input 
                type="date"
                value={formData.dob}
                onChange={e => setFormData({...formData, dob: e.target.value})}
                className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.dob ? 'border-rose-300' : 'border-slate-200'} rounded-2xl text-sm font-medium focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all appearance-none`}
              />
            </div>
            {errors.dob && <p className="text-[10px] text-rose-500 font-bold mt-1.5 ml-1">{errors.dob}</p>}
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-emerald-500 transition-colors" size={18} />
              <input 
                type="password"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.password ? 'border-rose-300' : 'border-slate-200'} rounded-2xl text-sm font-medium focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all`}
                placeholder="••••••••"
              />
            </div>
            {errors.password && <p className="text-[10px] text-rose-500 font-bold mt-1.5 ml-1">{errors.password}</p>}
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full mt-6 bg-slate-900 text-white rounded-2xl py-4 font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-slate-200 hover:bg-emerald-600 hover:shadow-emerald-100 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
        >
          {loading ? 'Processing...' : (
            <>
              Register Securely
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>

        <div className="flex items-center gap-2 justify-center py-4 text-[9px] font-bold text-slate-400 uppercase tracking-widest italic opacity-60">
          <ShieldCheck size={14} className="text-emerald-500" />
          End-to-end encrypted registration
        </div>
      </form>
    </div>
  );
}

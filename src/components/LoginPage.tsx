import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Stethoscope, User, Shield, Activity, ArrowLeft, Mail, Sparkles, CheckCircle2 } from 'lucide-react';
import SMMGLogo from './SMMGLogo';
import RegistrationForm from './RegistrationForm';
import VerificationFlow from './VerificationFlow';
import { useAuth, Role } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function LoginPage() {
  const [registrationMode, setRegistrationMode] = useState<'selection' | 'form' | 'verify'>('selection');
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
  const [loginStep, setLoginStep] = useState<'credentials' | 'otp-verify'>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [activeEmail, setActiveEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Authorized Credentials
    const demoUsers: Record<string, { role: Role; pass: string }> = {
      'patient@smmg.hospital': { role: 'patient', pass: 'password123' },
      'doctor@smmg.hospital': { role: 'doctor', pass: 'password123' },
      'admin@smmg.hospital': { role: 'admin', pass: 'password123' }
    };

    if (loginMethod === 'password') {
      const userEntry = demoUsers[email];
      if (userEntry && userEntry.pass === password) {
        login(email, userEntry.role, 'mock-jwt-token-' + Date.now());
        navigate(from, { replace: true });
      } else {
        setError('Invalid Username or Password');
      }
    } else {
      // OTP Method - Step 1
      if (demoUsers[email] || email.endsWith('@smmg.hospital')) {
        setLoginStep('otp-verify');
      } else {
        setError('Invalid Username or Password');
      }
    }
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    
    if (enteredOtp.length === 6) {
      const role: Role = email.includes('doctor') ? 'doctor' : email.includes('admin') ? 'admin' : 'patient';
      login(email, role, 'mock-otp-token-' + Date.now());
      navigate(from, { replace: true });
    } else {
      setError('Invalid Username or Password');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-slate-50 font-sans text-slate-900 justify-center items-center p-6 overflow-y-auto relative">
      {/* Background Constellation - Single Multicolored Heart-Line Shotted Up */}
      <div className="fixed inset-0 z-[50] pointer-events-none opacity-40 -translate-y-40">
        <svg className="w-full h-full" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="multiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D32F2F" /> {/* Red */}
              <stop offset="33%" stopColor="#FFC107" /> {/* Yellow */}
              <stop offset="66%" stopColor="#1976D2" /> {/* Blue */}
              <stop offset="100%" stopColor="#2E7D32" /> {/* Green */}
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Simple Starry background */}
          {[...Array(30)].map((_, i) => (
            <motion.circle
              key={i}
              cx={400 + (Math.random() - 0.5) * 800}
              cy={400 + (Math.random() - 0.5) * 800}
              r={1}
              fill="white"
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: 2 + Math.random() * 3, repeat: Infinity }}
            />
          ))}

          {/* Single Unified Multicolored Heart Constellation */}
          <motion.path
            d="M 400,320 C 400,250 250,250 250,400 C 250,550 400,700 400,700 C 400,700 550,550 550,400 C 550,250 400,250 400,320"
            fill="none"
            stroke="url(#multiGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 1, 0],
              opacity: [0, 0.8, 0.8, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{ 
              duration: 12, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          />
        </svg>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center justify-center p-6 sm:p-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] p-8"
        >
          {registrationMode !== 'selection' && (
            <button 
              onClick={() => setRegistrationMode('selection')}
              className="mb-6 flex items-center gap-2 text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest transition-colors"
            >
              <ArrowLeft size={14} />
              Go Back
            </button>
          )}

          <AnimatePresence mode="wait">
            {registrationMode === 'selection' && (
              <motion.div
                key="selection"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="flex justify-center mb-6">
                  <SMMGLogo size={80} />
                </div>
                
                {loginStep === 'credentials' ? (
                  <>
                    <h1 className="text-xl font-bold text-center text-slate-900 mb-2 tracking-tight">SMMG Hospital</h1>
                    <p className="text-center text-[10px] text-slate-500 uppercase tracking-widest font-semibold mb-8">Official Portal Login</p>
                    
                    <form onSubmit={handleLogin} className="space-y-5">
                      <AnimatePresence>
                        {error && (
                          <motion.div 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-[10px] font-bold text-rose-600 uppercase tracking-wider text-center"
                          >
                            {error}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="bg-emerald-50/30 border border-emerald-100 rounded-2xl p-4 mb-6">
                        <div className="flex items-center gap-3 mb-2">
                          <Shield className="text-emerald-500" size={16} />
                          <h3 className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">
                            {loginMethod === 'password' ? 'Secure Portal' : 'Secure OTP Login'}
                          </h3>
                        </div>
                        <p className="text-[9px] text-emerald-600 leading-relaxed font-bold uppercase tracking-tight">
                          {loginMethod === 'password' 
                            ? 'Access SMMG Hospital features for Patient, Doctor, or Admin roles using authorized credentials.'
                            : 'Receive a 6-digit verification code via email for zero-password secure access.'}
                        </p>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Username / Email</label>
                        <input 
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@smmg.hospital"
                          className="w-full px-4 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-700 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-sans"
                          required
                        />
                      </div>

                      {loginMethod === 'password' && (
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Secure Password</label>
                          <input 
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-700 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-sans"
                            required
                          />
                        </div>
                      )}

                      <button 
                        type="submit"
                        className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-slate-200 hover:bg-emerald-600 hover:shadow-emerald-200/40 transition-all flex items-center justify-center gap-2 group active:scale-95"
                      >
                        {loginMethod === 'password' ? (
                          <>
                            <Shield size={16} className="group-hover:animate-bounce" />
                            Log In
                          </>
                        ) : (
                          <>
                            <Mail size={16} className="group-hover:animate-pulse" />
                            Get OTP via Email
                          </>
                        )}
                      </button>

                      <div className="text-center mt-4">
                        <button
                          type="button"
                          onClick={() => setLoginMethod(loginMethod === 'password' ? 'otp' : 'password')}
                          className="text-[10px] font-black text-slate-400 hover:text-emerald-600 uppercase tracking-widest transition-all underline underline-offset-4 decoration-slate-200"
                        >
                          {loginMethod === 'password' ? 'Login with OTP Code instead' : 'Login with Password instead'}
                        </button>
                      </div>
                    </form>
                  </>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-600 shadow-lg shadow-emerald-500/5 border border-emerald-100">
                      <Shield size={32} />
                    </div>
                    <h2 className="text-lg font-black text-slate-900 mb-2 tracking-tight uppercase">Enter OTP Code</h2>
                    <p className="text-[10px] text-slate-500 font-bold mb-8 uppercase tracking-wider">
                      Sent to: <span className="text-slate-900">{email}</span>
                    </p>

                    <form onSubmit={handleVerifyOTP} className="space-y-8">
                      <div className="flex justify-between gap-2">
                        {otp.map((digit, idx) => (
                          <input
                            key={idx}
                            id={`otp-${idx}`}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleOtpChange(idx, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Backspace' && !digit && idx > 0) {
                                document.getElementById(`otp-${idx - 1}`)?.focus();
                              }
                            }}
                            className="w-10 h-14 bg-white border border-slate-200 rounded-xl text-center text-lg font-black text-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                          />
                        ))}
                      </div>

                      <AnimatePresence>
                        {error && (
                          <motion.p 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            className="text-[10px] font-bold text-rose-600 uppercase tracking-widest text-center"
                          >
                            {error}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      <div className="space-y-4">
                        <button 
                          type="submit"
                          className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-emerald-200/50 hover:bg-slate-900 transition-all flex items-center justify-center gap-2 active:scale-95"
                        >
                          <CheckCircle2 size={16} />
                          Verify & Login
                        </button>
                        
                        <button 
                          type="button"
                          onClick={() => setLoginStep('credentials')}
                          className="text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors flex items-center justify-center gap-2 mx-auto"
                        >
                          <ArrowLeft size={12} />
                          Back to Menu
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                  <div className="py-2 flex items-center gap-4 mt-6">
                    <div className="h-px bg-slate-100 flex-1" />
                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Registration</span>
                    <div className="h-px bg-slate-100 flex-1" />
                  </div>

                  <div className="space-y-3 mt-4">
                    <button 
                      onClick={() => setRegistrationMode('form')}
                      className="w-full flex items-center p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl hover:border-emerald-300 hover:shadow-sm transition-all group"
                    >
                      <Activity className="text-emerald-500 mr-4" size={24} />
                      <div className="text-left">
                        <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">New Patient?</h3>
                        <p className="text-[10px] text-emerald-600/70 uppercase tracking-wider mt-0.5 font-bold">Register Securely Now</p>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}

              {registrationMode === 'form' && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <RegistrationForm onSuccess={(email) => {
                    setActiveEmail(email);
                    setRegistrationMode('verify');
                  }} />
                </motion.div>
              )}

              {registrationMode === 'verify' && (
                <motion.div
                  key="verify"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <VerificationFlow email={activeEmail} onVerified={() => {
                    login(activeEmail, 'patient', 'mock-reg-token-' + Date.now());
                    navigate('/dashboard', { replace: true });
                  }} />
                </motion.div>
              )}
            </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

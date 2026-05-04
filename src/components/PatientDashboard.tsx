import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, CalendarPlus, History, Clock, FileText, ChevronRight, User, ChevronLeft, Sparkles } from 'lucide-react';
import BookingFlow from './BookingFlow';
import HealthTipCard from './HealthTipCard';
import { useAuth } from '../contexts/AuthContext';

type PatientView = 'overview' | 'booking' | 'history' | 'summary';

export default function PatientDashboard() {
  const [view, setView] = useState<PatientView>('overview');
  const [bookedData, setBookedData] = useState<any>(null);
  const { user } = useAuth();

  useEffect(() => {
    const handleTriggerBooking = () => {
      setView('booking');
    };

    window.addEventListener('smmg-trigger-booking', handleTriggerBooking);
    return () => window.removeEventListener('smmg-trigger-booking', handleTriggerBooking);
  }, []);

   return (
     <div className="space-y-6">
      
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-2">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            Hello, {user?.email.split('@')[0]} <Sparkles className="text-amber-400" size={24} />
          </h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">Sorsogon Medical Mission Group Patient Portal</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setView('booking')}
            className="group px-6 py-2.5 bg-emerald-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center shadow-lg shadow-emerald-100 hover:bg-slate-900 transition-all active:scale-95"
          >
            <CalendarPlus size={14} className="mr-2" />
            Book Now
          </button>
        </div>
      </div>

      {/* View Navigation */}
      <div className="flex flex-wrap gap-2 bg-white p-1 rounded-2xl border border-slate-200 shadow-sm w-fit">
        <button
          onClick={() => setView('overview')}
          className={`px-5 py-2 text-[10px] uppercase tracking-widest font-bold rounded-xl transition-all ${
            view === 'overview' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          Insights
        </button>
        <button
          onClick={() => setView('history')}
          className={`px-5 py-2 text-[10px] uppercase tracking-widest font-bold rounded-xl transition-all ${
            view === 'history' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          My Records
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {view === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                
                {/* Upcoming Appointment / Countdown Card */}
                <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-200 lg:col-span-3 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Next Appointment</h2>
                    <div className="flex gap-2">
                       <span className="px-3 py-1 bg-emerald-50 rounded shadow-sm text-[10px] border border-emerald-100 text-emerald-600 font-bold uppercase">Confirmed</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="flex-1 w-full space-y-4">
                      <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-center text-slate-800 flex-shrink-0">
                          <p className="flex flex-col items-center">
                            <span className="text-[8px] font-black uppercase text-slate-400">Apr</span>
                            <span className="text-sm font-black">28</span>
                          </p>
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">General Checkup</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Dr. Santos • 10:00 AM</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-colors shadow-sm active:scale-[0.98]">
                          Reschedule
                        </button>
                        <button className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-colors shadow-sm active:scale-[0.98]">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Concierge Card - ENHANCED DESIGN */}
                <div className="lg:col-span-1 bg-slate-900 rounded-3xl p-6 text-white shadow-2xl shadow-slate-900/20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-500/20 transition-all duration-700" />
                  
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 bg-emerald-500/20 border border-emerald-500/30 rounded-xl flex items-center justify-center mb-5">
                         <Sparkles size={18} className="text-emerald-400" />
                      </div>
                      <h3 className="text-sm font-black tracking-tight mb-2">Smart Assistant</h3>
                      <p className="text-[10px] text-slate-400 font-medium leading-relaxed mb-6 uppercase tracking-wider">Our AI is here to help with wellness, booking, and clinic questions 24/7.</p>
                    </div>

                    <button 
                      onClick={() => {
                        // Small bounce effect on the FAB
                        const fab = document.querySelector('button.fixed.bottom-6.right-6') as HTMLButtonElement;
                        if (fab) {
                          fab.classList.add('animate-bounce');
                          setTimeout(() => fab.classList.remove('animate-bounce'), 1000);
                          fab.click();
                        }
                      }}
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/40 active:scale-95"
                    >
                      Connect Now
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Health Tip Card */}
                <div className="lg:col-span-1">
                  <HealthTipCard />
                </div>

                {/* Interactive Calendar Overview */}
                <div className="lg:col-span-3 bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-200 w-full">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">April 2026 Calendar</h2>
                    <div className="flex gap-2">
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"><ChevronLeft size={16} /></button>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"><ChevronRight size={16} /></button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-2 sm:gap-4 text-center mb-2">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                      <div key={`${d}-${i}`} className="text-[10px] font-black text-slate-400 tracking-widest">{d}</div>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 sm:gap-2">
                    {Array.from({ length: 3 }).map((_, i) => <div key={`empty-${i}`} className="p-2 sm:p-4" />)}
                    {Array.from({ length: 30 }).map((_, i) => {
                      const day = i + 1;
                      const hasAppt = day === 28;
                      const isToday = day === 27;
                      
                      return (
                        <div key={day} className={`
                          h-10 sm:h-12 flex flex-col items-center justify-center rounded-xl border transition-all cursor-pointer relative
                          ${isToday ? 'border-amber-500 bg-amber-50/20' : hasAppt ? 'border-blue-200 bg-blue-50/20' : 'border-slate-50 hover:border-slate-200 hover:bg-slate-50'}
                        `}>
                          <span className={`text-[11px] font-black ${isToday ? 'text-amber-700' : hasAppt ? 'text-blue-700' : 'text-slate-700'}`}>{day}</span>
                          {hasAppt && <div className="absolute bottom-1.5 w-1 h-1 bg-blue-500 rounded-full"></div>}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'booking' && (
            <BookingFlow onComplete={(data) => {
              setBookedData(data);
              setView('summary');
            }} />
          )}

          {view === 'summary' && bookedData && (
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 p-8 text-center max-w-lg mx-auto">
               <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                  <FileText className="text-emerald-500" size={24} />
               </div>
               <h2 className="text-xl font-bold text-slate-800 mb-2">Final Appointment Summary</h2>
               <p className="text-slate-500 text-xs mb-6 px-4 leading-relaxed">Please review the details of your newly booked appointment.</p>

               <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-left space-y-4 mb-8">
                 <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Department</p>
                   <p className="text-sm font-bold text-slate-800 mt-1">{bookedData.department}</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date</p>
                     <p className="text-sm font-bold text-slate-800 mt-1">{bookedData.date}</p>
                   </div>
                   <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Time</p>
                     <p className="text-sm font-bold text-slate-800 mt-1">{bookedData.time}</p>
                   </div>
                 </div>
               </div>

               <button 
                onClick={() => setView('overview')}
                className="w-full bg-slate-900 text-white rounded-xl py-3 text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-slate-800 transition-all"
               >
                 Return to Overview
               </button>
            </div>
          )}

          {view === 'history' && (
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setView('overview')}
                    className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Medical Records</h2>
                </div>
              </div>
              <div className="divide-y divide-slate-100/0 p-4 space-y-2">
                {[
                  { date: 'Mar 15, 2026', doctor: 'Dr. Santos', type: 'Follow-up', status: 'Completed' },
                  { date: 'Feb 02, 2026', doctor: 'Dr. Reyes', type: 'Consultation', status: 'Completed' },
                  { date: 'Jan 10, 2026', doctor: 'Dr. Santos', type: 'Vaccination', status: 'Completed' },
                ].map((record, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between hover:border-emerald-100 transition-colors">
                    <div>
                      <p className="text-sm font-bold text-slate-800">{record.type}</p>
                      <div className="flex items-center text-xs font-medium text-slate-500 gap-4 mt-1.5">
                        <span className="flex items-center"><Calendar size={12} className="mr-1.5"/> {record.date}</span>
                        <span className="flex items-center"><User size={12} className="mr-1.5"/> {record.doctor}</span>
                      </div>
                    </div>
                    <button className="flex items-center bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-slate-600 text-[10px] uppercase font-bold tracking-widest hover:bg-slate-50 hover:text-emerald-600 transition-colors">
                      <FileText size={12} className="mr-1.5" />
                      Summary
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

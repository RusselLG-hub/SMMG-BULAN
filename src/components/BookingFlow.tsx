import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, Stethoscope as UserMd, Calendar as CalendarIcon, Clock, ChevronLeft, CalendarPlus } from 'lucide-react';

interface BookingFlowProps {
  onComplete: (data: any) => void;
}

export default function BookingFlow({ onComplete }: BookingFlowProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    department: '',
    doctor: '',
    date: '',
    time: ''
  });

  const updateForm = (key: string, val: string) => {
    setFormData(prev => ({ ...prev, [key]: val }));
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden max-w-3xl mx-auto">
      {/* Header & Progress */}
      <div className="bg-white border-b border-slate-100 p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            <CalendarPlus className="mr-2 text-emerald-600 w-5 h-5" />
            Schedule an Appointment
          </h2>
          <button onClick={() => onComplete(null)} className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-800 transition-colors">Cancel</button>
        </div>
        
        {/* Progress Bar */}
        <div className="flex items-center justify-between relative mt-8 px-4">
          <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[2px] bg-slate-100 z-0" />
          <div 
            className="absolute left-4 top-1/2 -translate-y-1/2 h-[2px] bg-emerald-600 z-0 transition-all duration-300"
            style={{ width: `calc(${((step - 1) / 2) * 100}% - 2rem)` }}
          />
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                step >= i ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-300'
              }`}
            >
              {i}
            </div>
          ))}
        </div>
      </div>

      <div className="p-6">


        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Step 1: Select Department & Doctor</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['General Medicine', 'Pediatrics', 'Cardiology', 'Dermatology'].map(dept => (
                    <div 
                      key={dept}
                      onClick={() => updateForm('department', dept)}
                      className={`p-5 border-2 rounded-2xl cursor-pointer transition-colors shadow-sm ${
                        formData.department === dept ? 'border-emerald-600 bg-emerald-50' : 'bg-white border-slate-100 hover:border-emerald-300'
                      }`}
                    >
                      <UserMd className={`${formData.department === dept ? 'text-emerald-600' : 'text-slate-400'} mb-3 h-6 w-6`} />
                      <h4 className="font-bold text-slate-800 text-sm">{dept}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Step 2: Check Availability & Select Time</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Mock Calendar */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-widest">Select Date</h4>
                  <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
                    <div className="grid grid-cols-7 gap-1 text-center mb-3">
                      {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d} className="text-[10px] uppercase font-bold text-slate-400">{d}</div>)}
                    </div>
                    <div className="grid grid-cols-7 gap-2 text-center">
                      {Array.from({length: 31}).map((_, i) => {
                        const day = i + 1;
                        const isSelected = formData.date === `2026-04-${day.toString().padStart(2, '0')}`;
                        const isAvailable = day % 3 !== 0; // arbitrary mock availability
                        
                        return (
                          <button 
                            key={i}
                            disabled={!isAvailable}
                            onClick={() => updateForm('date', `2026-04-${day.toString().padStart(2, '0')}`)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs mx-auto transition-all ${
                              isSelected ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-200' : 
                              !isAvailable ? 'text-slate-300 cursor-not-allowed' : 'text-slate-700 font-medium hover:bg-slate-100'
                            }`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Mock Time Slots */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-widest">Available Slots</h4>
                  {formData.date ? (
                    <div className="grid grid-cols-2 gap-3">
                      {['09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM'].map(time => (
                        <button
                          key={time}
                          onClick={() => updateForm('time', time)}
                          className={`py-3.5 px-4 shadow-sm rounded-xl text-xs font-bold transition-all border ${
                            formData.time === time ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-200' : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-300 hover:bg-slate-50'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50 text-slate-400 p-6 text-center text-xs font-medium">
                      Select a date to view available doctors and time slots.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center py-8">
              <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-100">
                <CheckCircle2 size={32} className="text-emerald-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">Appointment Confirmed!</h2>
              <p className="text-slate-500 text-xs mb-8 max-w-xs mx-auto leading-relaxed">Your appointment has been successfully booked. You will receive an SMS and Email reminder 24 hours before your visit.</p>
              
              <div className="bg-slate-50 rounded-3xl border border-slate-100 p-6 mx-auto text-left space-y-4 shadow-sm">
                <div className="flex items-start">
                  <UserMd className="text-slate-400 mr-3 shrink-0" size={18} />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Doctor / Department</h4>
                    <p className="font-bold text-slate-800 text-sm mt-0.5">Any Available Doctor</p>
                    <p className="text-xs text-slate-500 font-medium">{formData.department}</p>
                  </div>
                </div>
                <div className="flex items-start mt-4">
                  <CalendarIcon className="text-slate-400 mr-3 shrink-0" size={18} />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date & Time</h4>
                    <p className="font-bold text-slate-800 text-sm mt-0.5">{formData.date}</p>
                    <p className="text-xs text-slate-500 font-medium">{formData.time}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Navigation */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center">
          {step > 1 && step < 3 ? (
            <button onClick={prevStep} className="flex items-center px-4 py-2 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 rounded-xl">
              <ChevronLeft size={16} className="mr-1" /> Back
            </button>
          ) : <div></div>}
          
          {step < 3 ? (
            <button 
              onClick={nextStep}
              disabled={(step === 1 && !formData.department) || (step === 2 && !formData.time)}
              className="flex items-center px-6 py-2.5 bg-amber-500 text-amber-950 text-xs uppercase tracking-widest font-bold rounded-xl shadow-lg shadow-amber-900/40 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Continue <ChevronRight size={16} className="ml-1" />
            </button>
          ) : (
            <button 
              onClick={() => onComplete(formData)}
              className="mx-auto flex items-center px-8 py-3 bg-slate-900 text-white text-xs uppercase tracking-widest font-bold rounded-xl shadow-lg hover:bg-slate-800 transition-all"
            >
              Finish & See Summary
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

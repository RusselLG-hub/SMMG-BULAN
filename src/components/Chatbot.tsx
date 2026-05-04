import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, CheckCircle2, AlertCircle, Calendar, Clock, ClipboardList, RefreshCcw, Sparkles } from 'lucide-react';

type Message = {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  isActionable?: boolean;
  type?: 'text' | 'options';
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      sender: 'ai', 
      text: 'Hello! I\'m your SMMG Assistant. How can I help you today? I can assist with wellness tips, clinic information, or guide you through the booking process.',
      type: 'options'
    }
  ]);
  
  const endRef = useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isTyping]);

  const quickActions = [
    { label: 'Book Appointment', icon: Calendar, action: 'I want to book a new appointment' },
    { label: 'Clinic Hours', icon: Clock, action: 'What are the clinic operating hours?' },
    { label: 'Check My Status', icon: ClipboardList, action: 'How can I check my appointment status?' },
    { label: 'Wellness Tips', icon: Sparkles, action: 'Give me some quick wellness tips' },
  ];

  const handleQuickAction = (actionText: string) => {
    handleSend(undefined, actionText);
  };

  const handleSend = async (e?: React.FormEvent, customText?: string) => {
    e?.preventDefault();
    const textToSend = customText || inputVal.trim();
    if (!textToSend) return;

    const newMsg: Message = { id: Date.now().toString(), sender: 'user', text: textToSend };
    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    setInputVal('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) throw new Error('API Request Failed');

      const data = await response.json();
      let aiResponseText = data.text;
      let isActionable = false;

      if (aiResponseText.includes('[ACTION: BOOK_APPOINTMENT]')) {
        isActionable = true;
        aiResponseText = aiResponseText.replace('[ACTION: BOOK_APPOINTMENT]', '').trim();
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        isActionable,
        type: 'text'
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: 'I\'m having a bit of trouble connecting right now. Please try again in a moment or visit our help desk.'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-emerald-600 text-white rounded-2xl shadow-[0_20px_50px_rgba(16,185,129,0.4)] flex items-center justify-center z-50 focus:outline-none overflow-hidden group"
          >
            <div className="absolute inset-0 bg-slate-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <MessageSquare size={28} />
            </motion.div>
            <div className="absolute top-0 right-0 w-3 h-3 bg-white border-2 border-emerald-600 rounded-full m-3 animate-ping relative z-20 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-[calc(100vw-48px)] sm:w-[400px] bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.18)] overflow-hidden z-50 border border-white/40 flex flex-col sm:max-w-md ring-1 ring-slate-900/5"
            style={{ height: '640px', maxHeight: 'calc(100vh - 80px)' }}
          >
            {/* Header */}
            <div className="bg-slate-900 px-6 py-7 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-[1.25rem] flex items-center justify-center text-white shadow-xl shadow-emerald-500/25">
                    <Bot size={28} strokeWidth={2.5} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400 border-[4px] border-slate-900 rounded-full" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white tracking-tight leading-none mb-1.5">SMMG Assistant</h3>
                  <div className="flex items-center text-[10px] text-emerald-400 font-black uppercase tracking-[0.25em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                    Always Ready
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/30 hover:text-white p-2.5 hover:bg-white/10 rounded-2xl transition-all active:scale-90"
              >
                <X size={22} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  key={msg.id} 
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`flex items-start gap-3.5 max-w-[88%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-9 h-9 rounded-[1.1rem] flex items-center justify-center shrink-0 shadow-sm mt-0.5 border ${
                      msg.sender === 'user' 
                        ? 'bg-white border-slate-200 text-slate-400' 
                        : 'bg-emerald-50 border-emerald-100 text-emerald-600'
                    }`}>
                      {msg.sender === 'user' ? <User size={16} strokeWidth={2.5} /> : <Bot size={16} strokeWidth={2.5} />}
                    </div>
                    <div className={`p-4.5 rounded-[1.75rem] text-[14px] leading-relaxed shadow-sm font-medium ${
                      msg.sender === 'user' 
                        ? 'bg-emerald-600 text-white rounded-tr-none' 
                        : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>

                  {msg.type === 'options' && idx === 0 && (
                    <div className="mt-6 grid grid-cols-1 gap-2.5 w-full pl-12.5">
                      {quickActions.map((action, actionIdx) => (
                        <motion.button
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + (actionIdx * 0.1) }}
                          key={action.label}
                          onClick={() => handleQuickAction(action.action)}
                          className="flex items-center gap-4 px-5 py-4 bg-white border border-slate-100 rounded-[1.5rem] text-[13px] font-bold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/30 hover:text-emerald-700 transition-all shadow-sm group text-left active:scale-[0.98]"
                        >
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors group-hover:bg-white ${
                            actionIdx === 0 ? 'bg-blue-50 text-blue-500' :
                            actionIdx === 1 ? 'bg-amber-50 text-amber-500' :
                            actionIdx === 2 ? 'bg-rose-50 text-rose-500' :
                            'bg-violet-50 text-violet-500'
                          }`}>
                            <action.icon size={18} strokeWidth={2.5} />
                          </div>
                          {action.label}
                        </motion.button>
                      ))}
                    </div>
                  )}

                  {msg.isActionable && (
                    <button 
                      onClick={() => {
                        setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'user', text: 'Yes, let\'s book it!' }]);
                        // Dispatch custom event to trigger booking flow in dashboard
                        window.dispatchEvent(new CustomEvent('smmg-trigger-booking'));
                        setTimeout(() => {
                          setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'ai', text: 'Great decision! Initializing the booking assistant for you...' }]);
                          setTimeout(() => setIsOpen(false), 1200);
                        }, 400);
                      }} 
                      className="mt-4 ml-11 text-xs uppercase tracking-[0.1em] bg-emerald-600 text-white border-none py-4 px-6 rounded-2xl font-black hover:bg-slate-900 transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-600/20 active:scale-95"
                    >
                      <Calendar size={16} />
                      Start Booking Now
                    </button>
                  )}
                </motion.div>
              ))}
              
              {isTyping && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
                    <Bot size={14} />
                  </div>
                  <div className="bg-slate-100/50 px-5 py-3.5 rounded-[1.5rem] rounded-tl-none flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-duration:0.8s]" />
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input Form */}
            <div className="p-6 bg-white border-t border-slate-100 shrink-0">
              <form onSubmit={handleSend} className="relative flex items-center gap-3">
                <input
                  type="text"
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 pl-5 pr-5 py-4 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-[1.5rem] text-[14px] font-medium transition-all outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  className="p-4 bg-emerald-600 text-white rounded-[1.25rem] shadow-lg shadow-emerald-600/10 hover:bg-slate-900 disabled:opacity-40 disabled:shadow-none transition-all active:scale-95"
                >
                  <Send size={18} />
                </button>
              </form>
              <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-4 opacity-60">SMMG Intelligent Support System</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

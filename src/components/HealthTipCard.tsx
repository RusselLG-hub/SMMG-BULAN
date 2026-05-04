import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import tipsData from '../data/healthTips.json';

export default function HealthTipCard() {
  const [currentTip, setCurrentTip] = useState(tipsData[0]);
  const [isRotating, setIsRotating] = useState(false);

  const getRandomTip = () => {
    setIsRotating(true);
    const randomIndex = Math.floor(Math.random() * tipsData.length);
    setTimeout(() => {
      setCurrentTip(tipsData[randomIndex]);
      setIsRotating(false);
    }, 300);
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-200 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500">
            <Lightbulb size={18} />
          </div>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Daily Wellness Tip</h2>
        </div>
        <button 
          onClick={getRandomTip}
          className={`p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 transition-all ${isRotating ? 'animate-spin' : ''}`}
        >
          <RotateCcw size={16} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentTip.id}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
          className="flex-1 flex flex-col justify-center"
        >
          <p className="text-sm font-bold text-slate-800 mb-2">{currentTip.title}</p>
          <p className="text-xs text-slate-500 leading-relaxed italic">"{currentTip.tip}"</p>
          <div className="mt-4">
            <span className="px-2 py-1 bg-slate-50 border border-slate-100 rounded-md text-[9px] font-black uppercase tracking-widest text-slate-400">
              {currentTip.category}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

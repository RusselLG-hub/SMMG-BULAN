import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, LogOut, Menu, X } from 'lucide-react';
import SMMGLogo from './SMMGLogo';
import { useAuth } from '../contexts/AuthContext';
import { Outlet } from 'react-router-dom';
import Chatbot from './Chatbot';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-200 shrink-0 sticky top-0 z-40">
        <div className="h-16 px-6 md:px-8 max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <SMMGLogo size={40} />
            <div>
              <h1 className="text-sm font-bold tracking-tight hidden sm:block">SMMG Hospital <span className="text-slate-400 font-normal">v1.0</span></h1>
              <h1 className="text-sm font-bold tracking-tight sm:hidden">SMMG</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">{user.role} Portal</p>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-6">
            <div className="flex items-center text-xs font-medium text-slate-600">
              <User size={14} className="mr-2" />
              {user.email}
            </div>
            <button 
              onClick={logout}
              className="px-4 py-1.5 bg-slate-900 text-white text-[10px] uppercase tracking-wider rounded-full font-bold shadow-md hover:bg-slate-800 transition-colors flex items-center"
            >
              <LogOut size={14} className="mr-1.5" />
              Sign Out
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-500 hover:text-slate-700 p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="sm:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-4">
                <div className="flex items-center text-sm font-medium text-slate-700">
                  <User size={16} className="mr-2" />
                  Logged in as {user.email}
                </div>
                <button 
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center w-full text-left text-sm font-medium text-red-600 hover:text-red-700 p-2 bg-red-50 rounded-lg"
                >
                  <LogOut size={16} className="mr-2" />
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-1 p-4 sm:p-6 lg:p-8 gap-6 overflow-y-auto w-full max-w-7xl mx-auto">
        <div className="w-full flex flex-col gap-6">
          <Outlet />
        </div>
      </main>

      {/* Persistent Chatbot Widget - Only for Patients */}
      {user?.role === 'patient' && <Chatbot />}
    </div>
  );
}

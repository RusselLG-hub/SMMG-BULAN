import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Calendar, CheckCircle, Clock, XCircle, Search, Filter, Plus, UserPlus, X, TrendingUp, Activity, PieChart as PieChartIcon, ArrowUpRight, RotateCw, Shield } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Role } from '../contexts/AuthContext';

interface AdminDashboardProps {
  role: Role;
  onSignOut?: () => void;
}

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  count: number;
  clinicHours: string;
  schedule: boolean[]; // Mon-Sat
  patients: { id: string, name: string, time: string }[];
}

export default function AdminDashboard({ role, onSignOut }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'appointments' | 'doctors' | 'patients' | 'analytics' | 'settings'>(
    'appointments'
  );
  const [appointmentViewMode, setAppointmentViewMode] = useState<'list' | 'calendar'>('list');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>('1');
  const [doctors, setDoctors] = useState<Doctor[]>([
    { 
      id: '1', 
      name: 'Dr. Santos', 
      specialty: 'General Medicine', 
      count: 12, 
      clinicHours: '08:00 - 17:00', 
      schedule: [true, true, true, true, true, true],
      patients: [
        { id: '1', name: 'Maria Garcia', time: '10:00 AM' },
        { id: '2', name: 'Ana Silva', time: '11:20 AM' }
      ]
    },
    { 
      id: '2', 
      name: 'Dr. Reyes', 
      specialty: 'Pediatrics', 
      count: 8, 
      clinicHours: '08:00 - 12:00', 
      schedule: [true, true, true, true, true, false],
      patients: [
        { id: '3', name: 'Juan Dela Cruz', time: '01:30 PM' }
      ]
    },
    { 
      id: '3', 
      name: 'Dr. Lim', 
      specialty: 'Cardiology', 
      count: 5, 
      clinicHours: '13:00 - 17:00', 
      schedule: [true, false, true, false, true, false],
      patients: [
        { id: '4', name: 'Pedro Penduko', time: '11:00 AM' }
      ]
    },
  ]);

  const [newDoctor, setNewDoctor] = useState({ name: '', specialty: '' });

  const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);

  const updateDoctorSchedule = (doctorId: string, dayIndex: number) => {
    setDoctors(prev => prev.map(doc => {
      if (doc.id === doctorId) {
        const newSchedule = [...doc.schedule];
        newSchedule[dayIndex] = !newSchedule[dayIndex];
        return { ...doc, schedule: newSchedule };
      }
      return doc;
    }));
  };

  const [isAddPatientModalOpen, setIsAddPatientModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({ name: '', gender: 'N/A', age: '' });

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to add patient would go here, for now we just close and reset
    setIsAddPatientModalOpen(false);
    setNewPatient({ name: '', gender: 'N/A', age: '' });
  };

  const [activeRules, setActiveRules] = useState<string[]>(['Auto-Confirm', 'Buffer Time']);

  const toggleRule = (rule: string) => {
    setActiveRules(prev => 
      prev.includes(rule) ? prev.filter(r => r !== rule) : [...prev, rule]
    );
  };

  // Appointment State Management
  const [appointmentsData, setAppointmentsData] = useState([
    { id: 'APT-001', patient: 'Maria Garcia', doctor: 'Dr. Santos', time: 'Tomorrow, 10:00 AM', type: 'Checkup', status: 'pending' },
    { id: 'APT-002', patient: 'Juan Dela Cruz', doctor: 'Dr. Reyes', time: 'Tomorrow, 1:30 PM', type: 'Consultation', status: 'pending' },
    { id: 'APT-003', patient: 'Ana Silva', doctor: 'Dr. Santos', time: 'Wed, 9:00 AM', type: 'Follow-up', status: 'pending' },
    { id: 'APT-004', patient: 'Pedro Penduko', doctor: 'Dr. Lim', time: 'Thu, 11:00 AM', type: 'Initial Check', status: 'reschedule' },
  ]);

  const handleStatusChange = (id: string, newStatus: string) => {
    setAppointmentsData(prev => prev.map(apt => 
      apt.id === id ? { ...apt, status: newStatus } : apt
    ));
  };

  // Mock data for analytics
  const patientTrendData = [
    { day: 'Mon', count: 45 },
    { day: 'Tue', count: 52 },
    { day: 'Wed', count: 38 },
    { day: 'Thu', count: 65 },
    { day: 'Fri', count: 48 },
    { day: 'Sat', count: 30 },
    { day: 'Sun', count: 15 },
  ];

  const specialtyDistribution = [
    { name: 'General Med', value: 400, color: '#10b981' },
    { name: 'Pediatrics', value: 300, color: '#3b82f6' },
    { name: 'Cardiology', value: 200, color: '#f59e0b' },
    { name: 'Other', value: 100, color: '#64748b' },
  ];

  // Filter appointments if user is a doctor
  const appointments = role === 'doctor' 
    ? appointmentsData.filter(apt => apt.doctor === 'Dr. Santos') // Assume current logged doctor is Dr. Santos for demo
    : appointmentsData;

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoctor.name || !newDoctor.specialty) return;
    
    const doc: Doctor = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Dr. ${newDoctor.name}`,
      specialty: newDoctor.specialty,
      count: 0,
      clinicHours: '08:00 - 17:00',
      schedule: [true, true, true, true, true, false],
      patients: []
    };
    
    setDoctors([...doctors, doc]);
    setNewDoctor({ name: '', specialty: '' });
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 relative">
      
      {/* Time Picker Modal */}
      {/* Rules Modal */}
      <AnimatePresence>
        {isRulesModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRulesModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 border border-slate-100"
            >
              <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center gap-2 font-sans uppercase tracking-tight">
                Scheduling Logic
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'Auto-Confirm', desc: 'Instantly approve general checkups' },
                  { name: 'Buffer Time', desc: '15min gap between patients' },
                  { name: 'Same-Day Booking', desc: 'Allow booking on day of visit' },
                ].map((rule) => (
                  <div key={rule.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div>
                      <p className="text-xs font-bold text-slate-700">{rule.name}</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">{rule.desc}</p>
                    </div>
                    <button 
                      onClick={() => toggleRule(rule.name)}
                      className={`w-10 h-6 rounded-full transition-all flex items-center p-1 ${activeRules.includes(rule.name) ? 'bg-emerald-500' : 'bg-slate-300'}`}
                    >
                       <motion.div 
                        animate={{ x: activeRules.includes(rule.name) ? 16 : 0 }} 
                        className="w-4 h-4 bg-white rounded-full shadow-sm"
                       />
                    </button>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setIsRulesModalOpen(false)}
                className="w-full mt-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest"
              >
                Save Policies
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Patient Modal */}
      <AnimatePresence>
        {isAddPatientModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddPatientModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 border border-slate-100"
            >
              <h3 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-tight">New Patient Intake</h3>
              <form onSubmit={handleAddPatient} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Full Name</label>
                  <input 
                    type="text"
                    required
                    value={newPatient.name}
                    onChange={e => setNewPatient({...newPatient, name: e.target.value})}
                    placeholder="e.g. Maria Clara"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 transition-all font-medium"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Gender</label>
                    <select 
                      value={newPatient.gender}
                      onChange={e => setNewPatient({...newPatient, gender: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none transition-all appearance-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="N/A">Prefer not to say</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Age</label>
                    <input 
                      type="number"
                      required
                      value={newPatient.age}
                      onChange={e => setNewPatient({...newPatient, age: e.target.value})}
                      placeholder="e.g. 25"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none transition-all"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full mt-4 py-4 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-200 hover:bg-slate-900 transition-all"
                >
                  Register Patient
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isTimePickerOpen && selectedDoctor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTimePickerOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 border border-slate-100"
            >
              <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Clock size={16} className="text-emerald-600" />
                Clinic Hours for {selectedDoctor.name}
              </h3>
              
              <div className="space-y-6">
                <div>
                   <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Operating Window (24h Format)</label>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                         <p className="text-[9px] font-bold text-slate-400 mb-1">START</p>
                         <p className="text-sm font-bold text-slate-700">{selectedDoctor.clinicHours.split(' - ')[0]}</p>
                      </div>
                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                         <p className="text-[9px] font-bold text-slate-400 mb-1">END</p>
                         <p className="text-sm font-bold text-slate-700">{selectedDoctor.clinicHours.split(' - ')[1]}</p>
                      </div>
                   </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                   <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">Quick Presets</p>
                   <div className="grid grid-cols-1 gap-2">
                      {['08:00 - 17:00 (Full Day)', '08:00 - 12:00 (Morning Shift)', '13:00 - 17:00 (Afternoon Shift)'].map((p) => (
                        <button 
                          key={p}
                          onClick={() => {
                            setDoctors(prev => prev.map(d => d.id === selectedDoctor.id ? {...d, clinicHours: p.split(' (')[0]} : d));
                            setIsTimePickerOpen(false);
                          }}
                          className="w-full py-3 px-4 bg-white border border-slate-100 hover:border-emerald-300 hover:bg-emerald-50 rounded-xl text-xs font-bold text-slate-600 text-left transition-all"
                        >
                          {p}
                        </button>
                      ))}
                   </div>
                </div>
              </div>
              
              <button 
                onClick={() => setIsTimePickerOpen(false)}
                className="w-full mt-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Doctor Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 border border-slate-100"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center">
                  <UserPlus className="mr-2 text-emerald-600" size={20} />
                  Add New Doctor
                </h3>
                <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleAddDoctor} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Last Name</label>
                  <input 
                    type="text"
                    required
                    value={newDoctor.name}
                    onChange={e => setNewDoctor({...newDoctor, name: e.target.value})}
                    placeholder="e.g. Santos"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Specialization</label>
                  <select 
                    required
                    value={newDoctor.specialty}
                    onChange={e => setNewDoctor({...newDoctor, specialty: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 transition-all appearance-none"
                  >
                    <option value="">Select Speciality</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Obstetrics">Obstetrics</option>
                    <option value="Dermatology">Dermatology</option>
                  </select>
                </div>
                
                <button 
                  type="submit"
                  className="w-full mt-4 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all"
                >
                  Register Doctor
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Admin/Doctor Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-lg font-bold text-slate-800">
            {role === 'admin' ? 'Hospital Administration' : 'Doctor Workspace'}
          </h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mt-1">
            {role === 'admin' ? 'System management and clinic oversight.' : 'Your clinic schedule and patient records.'}
          </p>
        </div>
        
        <div className="flex gap-2">
          <div className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] uppercase font-bold tracking-widest flex items-center">
            <Clock className="mr-2" size={14} />
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          {role === 'admin' && (
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-[10px] uppercase font-bold tracking-widest flex items-center hover:bg-slate-900 transition-all shadow-lg shadow-emerald-200"
            >
              <Plus className="mr-2" size={14} />
              ADD DOCTOR
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-1 bg-white p-1 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto no-scrollbar mb-4">
        {[
          { id: 'appointments', label: 'Appointments', icon: Calendar },
          { id: 'doctors', label: 'Doctor Roster', icon: UserPlus },
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'analytics', label: 'Insights', icon: TrendingUp },
          { id: 'settings', label: 'Settings', icon: Filter },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <tab.icon size={14} className="mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'appointments' && (
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {role === 'doctor' ? 'My Upcoming Patients' : 'Upcoming Appointments'}
                </h2>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="flex bg-slate-100 p-1 rounded-xl mr-2">
                    <button 
                      onClick={() => setAppointmentViewMode('list')}
                      className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all ${appointmentViewMode === 'list' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      List
                    </button>
                    <button 
                      onClick={() => setAppointmentViewMode('calendar')}
                      className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all ${appointmentViewMode === 'calendar' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      Calendar
                    </button>
                  </div>
                  <div className="relative flex-1 sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input 
                      type="text" 
                      placeholder="Search patient..." 
                      className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <button className="p-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
                    <Filter size={16} />
                  </button>
                </div>
              </div>

              {appointmentViewMode === 'list' ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="text-[10px] uppercase tracking-widest font-bold text-slate-400 p-4">Patient</th>
                        <th className="text-[10px] uppercase tracking-widest font-bold text-slate-400 p-4">Doctor</th>
                        <th className="text-[10px] uppercase tracking-widest font-bold text-slate-400 p-4">Date & Time</th>
                        <th className="text-[10px] uppercase tracking-widest font-bold text-slate-400 p-4">Type</th>
                        <th className="text-[10px] uppercase tracking-widest font-bold text-slate-400 p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {appointments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-slate-50 transition-colors group">
                          <td className="p-4">
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-800">{apt.patient}</span>
                              <div className="flex items-center gap-1.5 mt-1">
                                {apt.status === 'approved' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                                {apt.status === 'reschedule' && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
                                {apt.status === 'rejected' && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
                                {apt.status === 'pending' && <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />}
                                <span className={`text-[9px] font-bold uppercase tracking-widest ${
                                  apt.status === 'approved' ? 'text-emerald-600' :
                                  apt.status === 'reschedule' ? 'text-amber-600' :
                                  apt.status === 'rejected' ? 'text-rose-600' :
                                  'text-slate-400'
                                }`}>
                                  {apt.status}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-xs font-semibold text-slate-500">{apt.doctor}</td>
                          <td className="p-4 text-xs font-semibold text-slate-500">
                            <span className="flex items-center">
                              <Clock size={12} className="mr-1.5 text-slate-400" />
                              {apt.time}
                            </span>
                          </td>
                          <td className="p-4"><span className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 text-[10px] uppercase tracking-widest font-bold rounded-xl shadow-sm">{apt.type}</span></td>
                          <td className="p-4">
                            <div className="flex justify-end gap-1">
                              <button 
                                onClick={() => handleStatusChange(apt.id, 'approved')}
                                className={`p-2 rounded-xl transition-all ${apt.status === 'approved' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : 'text-emerald-500 hover:bg-emerald-50 border border-transparent hover:border-emerald-100'}`}
                                title="Approve Appointment"
                              >
                                <CheckCircle size={16} />
                              </button>
                              <button 
                                onClick={() => handleStatusChange(apt.id, 'reschedule')}
                                className={`p-2 rounded-xl transition-all ${apt.status === 'reschedule' ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' : 'text-amber-500 hover:bg-amber-50 border border-transparent hover:border-amber-100'}`}
                                title="Reschedule / Waitlist"
                              >
                                <RotateCw size={16} />
                              </button>
                              <button 
                                onClick={() => handleStatusChange(apt.id, 'rejected')}
                                className={`p-2 rounded-xl transition-all ${apt.status === 'rejected' ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'text-rose-400 hover:bg-rose-50 border border-transparent hover:border-rose-100'}`}
                                title="Reject / Cancel"
                              >
                                <XCircle size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {appointments.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-12 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                            No appointments found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6">
                  <div className="grid grid-cols-7 gap-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <div key={day} className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center mb-2">
                        {day}
                      </div>
                    ))}
                    {Array.from({ length: 35 }).map((_, i) => {
                      const day = (i % 7) + 1; // Basic mock calendar grid
                      const hasApts = appointments.filter(() => Math.random() > 0.8); // Mock placement
                      
                      return (
                        <div key={i} className="min-h-[100px] bg-slate-50 border border-slate-100 rounded-2xl p-2 group hover:bg-white hover:border-emerald-200 transition-all cursor-pointer">
                          <span className="text-[10px] font-bold text-slate-400 group-hover:text-emerald-600">{i + 1}</span>
                          <div className="mt-2 space-y-1">
                            {i === 11 && appointments.slice(0, 2).map((apt) => (
                              <div key={apt.id} className="p-1 bg-white border border-slate-100 rounded-lg text-[9px] font-bold text-slate-600 truncate shadow-sm">
                                {apt.patient.split(' ')[0]}
                              </div>
                            ))}
                            {i === 13 && appointments.slice(2, 3).map((apt) => (
                              <div key={apt.id} className="p-1 bg-emerald-50 border border-emerald-100 rounded-lg text-[9px] font-bold text-emerald-700 truncate shadow-sm">
                                {apt.patient.split(' ')[0]}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'doctors' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1 bg-white border border-slate-200 shadow-xl shadow-slate-200/50 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Doctor Roster</h3>
                  <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <div className="space-y-3">
                  {doctors.map((doc) => (
                    <div 
                      key={doc.id} 
                      onClick={() => setSelectedDoctorId(doc.id)}
                      className={`p-4 border rounded-xl flex items-center justify-between cursor-pointer transition-all group ${
                        selectedDoctorId === doc.id ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-100 hover:border-emerald-200'
                      }`}
                    >
                      <div>
                        <span className={`block text-xs font-bold ${selectedDoctorId === doc.id ? 'text-emerald-700' : 'text-slate-800'}`}>{doc.name}</span>
                        <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wider mt-0.5">{doc.specialty}</span>
                      </div>
                      <ChevronRight size={14} className={selectedDoctorId === doc.id ? 'text-emerald-600' : 'text-slate-400 group-hover:text-emerald-600 transition-colors'} />
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="w-full mt-4 py-3 bg-white border border-slate-200 border-dashed text-slate-500 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-slate-50 hover:text-emerald-600 hover:border-emerald-200 transition-colors flex items-center justify-center gap-2"
                >
                  <UserPlus size={14} />
                  + ADD DOCTOR
                </button>
              </div>
              <div className="md:col-span-2 bg-white border border-slate-200 shadow-xl shadow-slate-200/50 rounded-3xl p-6 flex flex-col min-h-[300px]">
                {selectedDoctor ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 font-bold text-lg">
                          {selectedDoctor.name.split(' ')[1]?.[0]}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-800">{selectedDoctor.name}</h3>
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{selectedDoctor.specialty} Specialist</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setIsRulesModalOpen(true)}
                          className="px-3 py-1 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold rounded-lg hover:bg-slate-50 uppercase tracking-widest transition-all"
                        >
                          Manage Rules
                        </button>
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-lg border border-emerald-100 uppercase">Available Today</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setIsTimePickerOpen(true)}
                        className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left hover:border-emerald-300 transition-all group"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Clinic Hours</p>
                          <Clock size={10} className="text-slate-300 group-hover:text-emerald-500" />
                        </div>
                        <p className="text-xs font-bold text-slate-700">{selectedDoctor.clinicHours}</p>
                        <p className="text-[8px] text-slate-400 uppercase font-black tracking-tighter mt-1 group-hover:text-emerald-500">Pick Range</p>
                      </button>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Patients Today</p>
                        <p className="text-xs font-bold text-slate-700">{selectedDoctor.count} Booked</p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weekly Schedule Pattern</h4>
                        <span className="text-[9px] text-slate-300 font-bold uppercase tracking-widest">Click to toggle days</span>
                      </div>
                      <div className="flex justify-between gap-1">
                        {['M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                          <button 
                            key={i} 
                            onClick={() => updateDoctorSchedule(selectedDoctor.id, i)}
                            className={`flex-1 aspect-square rounded-xl flex items-center justify-center text-xs font-bold border transition-all ${
                              selectedDoctor.schedule[i] ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-slate-50 border-slate-100 text-slate-300'
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <Calendar size={32} className="mb-4 opacity-50 text-emerald-600" />
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Select a doctor to manage their schedule</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'patients' && (
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
               <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Patient Records Registry</h2>
                <button 
                  onClick={() => setIsAddPatientModalOpen(true)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-emerald-200 hover:bg-slate-900 transition-all flex items-center"
                >
                  <Plus className="mr-2" size={14} />
                  Add Patient
                </button>
              </div>
              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'Maria Garcia', age: 45, lastVisit: '2026-04-10', id: 'PT-001' },
                  { name: 'Juan Dela Cruz', age: 32, lastVisit: '2026-04-15', id: 'PT-002' },
                  { name: 'Ana Silva', age: 28, lastVisit: '2026-03-22', id: 'PT-003' },
                  { name: 'Pedro Penduko', age: 50, lastVisit: '2026-04-20', id: 'PT-004' },
                ].map((p) => (
                  <div key={p.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between hover:border-emerald-100 transition-all group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 font-bold border border-slate-100 group-hover:text-emerald-600 transition-colors">
                        {p.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{p.name}</p>
                        <p className="text-[10px] text-slate-500 font-medium">Age: {p.age} • ID: {p.id}</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-slate-300 group-hover:text-emerald-600" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 p-6">
                 <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Clinic Preferences</h3>
                 <div className="space-y-4 text-xs">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl font-bold text-slate-700">
                       <span>Hospital Mode</span>
                       <span className="text-emerald-600 uppercase tracking-widest text-[10px]">Active</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl font-bold text-slate-700">
                       <span>Database Sync</span>
                       <span className="text-blue-600 uppercase tracking-widest text-[10px]">Daily @ 00:00</span>
                    </div>
                    <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-emerald-200 hover:text-emerald-600 transition-all">
                       Configure Webhooks
                    </button>
                 </div>
              </div>
              <div className="bg-slate-900 rounded-3xl p-6 text-white">
                 <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">System Health</h3>
                 <div className="space-y-6">
                    <div>
                       <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Server Load</span>
                          <span className="text-[10px] font-bold">14%</span>
                       </div>
                       <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div initial={{width: 0}} animate={{width: '14%'}} className="h-full bg-emerald-500" />
                       </div>
                    </div>
                    <div>
                       <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Memory Usage</span>
                          <span className="text-[10px] font-bold">42%</span>
                       </div>
                       <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div initial={{width: 0}} animate={{width: '42%'}} className="h-full bg-blue-500" />
                       </div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                       <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1 italic">Uptime Status</p>
                       <p className="text-xs font-bold">99.998% Since Last Deploy (April 20)</p>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Patients', val: '1,204', sub: '+12% from last month', icon: Users, color: 'bg-emerald-900 border-transparent text-white', accent: 'bg-emerald-500/20 text-emerald-300' },
                  { label: 'Avg. Daily Bookings', val: '42.5', sub: 'Peak on Thursdays', icon: Activity, color: 'bg-slate-900 border-transparent text-white', accent: 'bg-white/10 text-slate-300' },
                  { label: 'Completion Rate', val: '95.8%', sub: '4.2% Cancellation', icon: CheckCircle, color: 'bg-white border-slate-200', accent: 'bg-emerald-50 text-emerald-600' },
                  { label: 'Wait Time (Avg)', val: '14m', sub: '-2m from goal', icon: Clock, color: 'bg-white border-slate-200', accent: 'bg-blue-50 text-blue-600' },
                ].map((stat, i) => (
                  <div key={i} className={`${stat.color} p-6 rounded-3xl border shadow-sm flex flex-col justify-between`}>
                    <div>
                      <div className={`w-10 h-10 rounded-xl ${stat.accent} flex items-center justify-center mb-4`}>
                        <stat.icon size={18} />
                      </div>
                      <p className={`text-[10px] uppercase tracking-widest font-bold mb-1 ${i < 2 ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
                      <p className="text-2xl font-bold font-mono tracking-tighter">{stat.val}</p>
                    </div>
                    <div className="mt-4 flex items-center gap-1">
                      <ArrowUpRight size={12} className={i === 2 ? 'text-emerald-500' : 'text-slate-400'} />
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{stat.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Trend Chart */}
                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-xl shadow-slate-200/50">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Patient Volume Trend</h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">Weekly consultation metrics</p>
                    </div>
                    <div className="flex items-center gap-2">
                       <TrendingUp size={14} className="text-emerald-500" />
                       <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Growth: +5.2%</span>
                    </div>
                  </div>
                  
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={patientTrendData}>
                        <defs>
                          <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="day" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                        />
                        <Tooltip 
                          contentStyle={{ 
                            borderRadius: '12px', 
                            border: 'none', 
                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                            fontSize: '10px',
                            fontWeight: 'bold',
                            textTransform: 'uppercase'
                          }} 
                        />
                        <Area 
                          type="monotone" 
                          dataKey="count" 
                          stroke="#10b981" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorCount)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Specialty Distribution */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl shadow-slate-200/50 flex flex-col">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Specialty Load</h3>
                  <div className="h-48 w-full flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={specialtyDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {specialtyDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 space-y-2">
                    {specialtyDistribution.map((s, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{s.name}</span>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400">{Math.round(s.value / 10)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recruitment / Performance Rail */}
              <div className="bg-slate-900 rounded-3xl p-6 text-white grid grid-cols-1 md:grid-cols-3 gap-8">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/5">
                       <Plus className="text-emerald-400" size={24} />
                    </div>
                    <div>
                       <p className="text-[10px] uppercase font-black tracking-widest opacity-60 italic">Recruitment Status</p>
                       <p className="text-sm font-bold tracking-tight">3 Vacancies Open</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4 border-t border-white/5 md:border-t-0 md:border-l md:pl-8 pt-4 md:pt-0">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/5">
                       <Users className="text-blue-400" size={24} />
                    </div>
                    <div>
                       <p className="text-[10px] uppercase font-black tracking-widest opacity-60 italic">Staff Retention</p>
                       <p className="text-sm font-bold tracking-tight">98.4% Efficiency</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4 border-t border-white/5 md:border-t-0 md:border-l md:pl-8 pt-4 md:pt-0">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/5">
                       <Activity className="text-amber-400" size={24} />
                    </div>
                    <div>
                       <p className="text-[10px] uppercase font-black tracking-widest opacity-60 italic">Critical Load</p>
                       <p className="text-sm font-bold tracking-tight text-amber-200">Optimal (L2 Monitor)</p>
                    </div>
                 </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Quick inline components
const ChevronRight = ({ size, className }: { size: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

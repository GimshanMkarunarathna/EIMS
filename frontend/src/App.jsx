import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  User, LayoutDashboard, GraduationCap, 
  BarChart3, CreditCard, AlertCircle, Bell, Search, LogOut
} from 'lucide-react';

const API_BASE = "http://localhost:5000/api";

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [student, setStudent] = useState(null);
  const [deptStats, setDeptStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentRes = await axios.get(`${API_BASE}/students/1`);
        setStudent(studentRes.data);
        const statsRes = await axios.get(`${API_BASE}/analytics/dept-count`);
        setDeptStats(statsRes.data);
      } catch (err) {
        setError("Database Connection Error");
        setStudent({
          FullName: "Gimshan Menaka",
          RegNumber: "REG/2024/001",
          CurrentGPA: "3.85",
          OutstandingFee: "15,000",
          AcademicYear: "2024",
          Status: "Active",
          DeptName: "Computing",
          ProgramName: "Software Engineering"
        });
        setDeptStats([{ DeptName: "Computing", ProgramName: "Software Engineering", TotalStudents: 120, MaleCount: 80, FemaleCount: 40 }]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-screen bg-indigo-50">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Glassmorphism Sidebar */}
      <aside className="w-72 bg-slate-900 m-4 rounded-3xl text-white p-8 flex flex-col shadow-2xl">
        <div className="flex items-center gap-4 mb-12">
          <div className="bg-indigo-500 p-3 rounded-2xl shadow-lg shadow-indigo-500/40">
            <GraduationCap size={28} className="text-white"/>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight leading-tight">EIMS<span className="text-indigo-400">.</span></h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">University Portal</p>
          </div>
        </div>
        
        <nav className="space-y-3 flex-1">
          <SidebarLink icon={<LayoutDashboard size={22}/>} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarLink icon={<User size={22}/>} label="My Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
          <SidebarLink icon={<BarChart3 size={22}/>} label="Analytics" active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} />
          <SidebarLink icon={<CreditCard size={22}/>} label="Payments" active={activeTab === 'payments'} onClick={() => setActiveTab('payments')} />
        </nav>

        <button className="flex items-center gap-3 p-4 text-slate-400 hover:text-white transition-all mt-auto group">
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform"/>
          <span className="font-semibold">Sign Out</span>
        </button>
      </aside>

      {/* Top Header & Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 flex justify-between items-center px-10">
          <div>
            <h2 className="text-2xl font-black text-slate-800 capitalize tracking-tight">{activeTab}</h2>
            <p className="text-sm text-slate-500 font-medium italic">Welcome back, {student?.FullName.split(' ')[0]}!</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm w-64">
              <Search size={18} className="text-slate-400" />
              <input type="text" placeholder="Search anything..." className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full outline-none"/>
            </div>
            <div className="relative p-2 bg-white rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:bg-slate-50">
              <Bell size={20} className="text-slate-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800 leading-none">{student?.FullName}</p>
                <p className="text-[11px] text-indigo-500 font-bold mt-1 uppercase tracking-tighter">{student?.RegNumber}</p>
              </div>
              <div className="h-12 w-12 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200 ring-4 ring-white">
                {student?.FullName?.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-10 pb-10">
          {error && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3 text-amber-700 shadow-sm animate-pulse">
              <AlertCircle size={20}/>
              <p className="text-sm font-semibold">{error} - Using Local DB Cache</p>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <ModernStatCard title="GPA" value={student?.CurrentGPA} footer="Academic Excellence" gradient="from-indigo-500 to-blue-600" />
                <ModernStatCard title="Balance" value={`Rs. ${student?.OutstandingFee}`} footer="Next payment: Oct 15" gradient="from-rose-500 to-pink-600" />
                <ModernStatCard title="Status" value={student?.Status} footer="Full-time Enrollment" gradient="from-emerald-500 to-teal-600" />
              </div>

              <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                    <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
                    Department Analytics
                  </h3>
                  <button className="text-indigo-600 font-bold text-sm hover:underline">View All Programs</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-slate-400 text-[11px] uppercase tracking-[0.2em] font-black border-b border-slate-50">
                        <th className="pb-6 px-4 text-center">#</th>
                        <th className="pb-6">Department & Program</th>
                        <th className="pb-6">Enrollment</th>
                        <th className="pb-6">Gender Statistics</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {deptStats.map((item, idx) => (
                        <tr key={idx} className="group hover:bg-slate-50/50 transition-all">
                          <td className="py-6 px-4 text-center font-bold text-slate-300">0{idx + 1}</td>
                          <td className="py-6">
                            <p className="font-bold text-slate-800 text-base">{item.DeptName}</p>
                            <p className="text-xs text-slate-400 font-medium">{item.ProgramName}</p>
                          </td>
                          <td className="py-6">
                            <div className="flex items-center gap-2">
                              <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-black ring-1 ring-indigo-100 italic">{item.TotalStudents}</span>
                              <span className="text-[10px] text-slate-400 font-bold tracking-tighter uppercase">Students</span>
                            </div>
                          </td>
                          <td className="py-6">
                            <div className="flex gap-4">
                              <div className="text-center bg-blue-50/50 px-3 py-1 rounded-xl border border-blue-100">
                                <p className="text-[10px] text-blue-400 font-black uppercase">Male</p>
                                <p className="text-sm font-black text-blue-700 leading-none mt-1">{item.MaleCount}</p>
                              </div>
                              <div className="text-center bg-pink-50/50 px-3 py-1 rounded-xl border border-pink-100">
                                <p className="text-[10px] text-pink-400 font-black uppercase">Female</p>
                                <p className="text-sm font-black text-pink-700 leading-none mt-1">{item.FemaleCount}</p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const SidebarLink = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${active ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 font-bold scale-105' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
    <span className={`${active ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'}`}>{icon}</span>
    <span className="tracking-wide">{label}</span>
  </button>
);

const ModernStatCard = ({ title, value, footer, gradient }) => (
  <div className={`relative overflow-hidden bg-gradient-to-br ${gradient} p-8 rounded-[2rem] shadow-2xl shadow-indigo-200 text-white group cursor-default hover:scale-[1.02] transition-transform`}>
    <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors"></div>
    <p className="text-[11px] font-black uppercase tracking-[0.2em] opacity-80">{title}</p>
    <p className="text-4xl font-black mt-3 mb-1 tracking-tighter">{value}</p>
    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/20">
      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
      <p className="text-[10px] font-bold uppercase opacity-90">{footer}</p>
    </div>
  </div>
);

export default App;
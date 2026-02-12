import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Actor, Project, Booking, BookingStatus } from '../types';
import { Users, Video, AlertCircle, DollarSign, ArrowUpRight } from 'lucide-react';

interface DashboardProps {
  actors: Actor[];
  projects: Project[];
  bookings: Booking[];
  setActiveTab: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ actors, projects, bookings, setActiveTab }) => {
  const activeProjects = projects.filter(p => p.status === 'Active').length;
  const overtimePending = bookings.filter(b => b.status === BookingStatus.OvertimePending).length;
  const totalSpend = bookings.reduce((sum, b) => sum + b.baseFee + b.overtimeFee, 0);

  // Chart Data preparation
  const bookingsByStatus = [
    { name: 'Booked', value: bookings.filter(b => b.status === BookingStatus.Booked).length },
    { name: 'Completed', value: bookings.filter(b => b.status === BookingStatus.Completed).length },
    { name: 'Overtime', value: bookings.filter(b => b.status === BookingStatus.OvertimePending).length },
  ];

  const colors = ['#6366f1', '#10b981', '#f43f5e'];

  const StatCard = ({ title, value, icon: Icon, colorClass, gradientClass, onClick }: any) => (
    <div
      className="relative overflow-hidden p-6 rounded-[2rem] glass-panel cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group border-white/50"
      onClick={onClick}
    >
      <div className={`absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity ${colorClass} scale-150`}>
        <Icon size={120} strokeWidth={1} />
      </div>

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${gradientClass} text-white shadow-xl shadow-indigo-100 group-hover:scale-110 transition-transform duration-500`}>
          <Icon size={28} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-black text-slate-900 tracking-tighter">{value}</p>
            {title.includes('Revenue') && <span className="text-xs font-bold text-emerald-500">SAR</span>}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Command Overview</h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100/50">Production Ready</span>
            <p className="text-slate-400 font-bold text-sm">
              {new Date().toLocaleDateString('en-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard
          title="Total Actors"
          value={actors.length}
          icon={Users}
          colorClass="text-indigo-500"
          gradientClass="bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-700"
          onClick={() => setActiveTab('actors')}
        />
        <StatCard
          title="Active Projects"
          value={activeProjects}
          icon={Video}
          colorClass="text-rose-500"
          gradientClass="bg-gradient-to-br from-rose-500 via-rose-600 to-rose-700"
          onClick={() => setActiveTab('projects')}
        />
        <StatCard
          title="Overtime Alerts"
          value={overtimePending}
          icon={AlertCircle}
          colorClass="text-amber-500"
          gradientClass={overtimePending > 0 ? "bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 animate-pulse" : "bg-gradient-to-br from-slate-400 to-slate-500"}
          onClick={() => setActiveTab('projects')}
        />
        <StatCard
          title="Est. Revenue"
          value={totalSpend.toLocaleString()}
          icon={DollarSign}
          colorClass="text-emerald-500"
          gradientClass="bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700"
          onClick={() => { }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 glass-panel p-10 rounded-[2.5rem] border-white/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[120px] -mr-32 -mt-32"></div>
          <div className="flex justify-between items-center mb-10 relative z-10">
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Booking Performance</h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-indigo-500"></span>
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
            </div>
          </div>
          <div className="w-full relative z-10">
            <ResponsiveContainer width="100%" aspect={2}>
              <BarChart data={bookingsByStatus} barSize={80} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
                  dy={15}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                  contentStyle={{
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.5)',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                    padding: '16px'
                  }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="value" radius={[12, 12, 2, 2]}>
                  {bookingsByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-10 rounded-[2.5rem] border-white/50 flex flex-col items-center justify-center text-center group">
          <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform duration-500">
            <Video size={40} className="text-indigo-600" />
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-2 tracking-tight">Initiate New Flow</h3>
          <p className="text-slate-500 mb-8 font-medium">Ready to coordinate the next casting sequence?</p>

          <div className="w-full space-y-4">
            <button
              onClick={() => setActiveTab('actors')}
              className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] transition-all active:scale-95"
            >
              Add New Talent
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className="w-full py-5 glass-panel text-slate-800 rounded-2xl font-black text-sm uppercase tracking-widest border-slate-200 hover:bg-white transition-all active:scale-95"
            >
              New Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
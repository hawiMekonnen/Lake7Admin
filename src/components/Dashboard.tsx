import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Car, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { apiFetch, cn } from '../lib/utils';
import { Stats } from '../types';
import { motion } from 'motion/react';

const chartData = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

export function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    apiFetch<Stats>('/stats').then(setStats).catch(console.error);
  }, []);

  if (!stats) return <div className="p-8 font-mono animate-pulse text-slate-400">Mounting stats engine...</div>;

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900">Dashboard Overview</h1>
        <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          System Status: Operational
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Revenue" 
          value={`$${stats.totalRevenue.toLocaleString()}`} 
          trend="+12% weekly" 
          positive={true} 
          icon={DollarSign}
        />
        <StatCard 
          label="Active Drivers" 
          value={stats.activeDrivers.toString()} 
          trend="Real-time" 
          positive={true} 
          icon={Users}
        />
        <StatCard 
          label="Pending Approval" 
          value={stats.pendingApprovals.toString()} 
          trend="Verification required" 
          positive={false} 
          icon={Car}
          isWarning={stats.pendingApprovals > 0}
        />
        <StatCard 
          label="Total Users" 
          value={stats.totalUsers.toString()} 
          trend="Registered" 
          positive={true} 
          icon={TrendingUp}
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
      >
        <div className="flex items-center justify-between mb-8 border-b border-slate-50 pb-4">
          <h2 className="font-bold text-slate-700">Earnings Performance</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-[10px] font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-100 transition-colors">Download Report</button>
          </div>
        </div>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({ label, value, trend, positive, icon: Icon, isWarning }: { 
  label: string; 
  value: string; 
  trend: string; 
  positive: boolean; 
  icon: any;
  isWarning?: boolean;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all duration-200 hover:border-blue-200"
    >
      <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">{label}</div>
      <div className={cn(
        "text-2xl font-bold tracking-tight",
        isWarning ? "text-amber-600" : "text-slate-900"
      )}>
        {value}
      </div>
      <div className={cn(
        "text-[11px] mt-1 font-medium",
        isWarning ? "text-amber-500" : positive ? "text-emerald-600" : "text-slate-400"
      )}>
        {trend}
      </div>
    </motion.div>
  );
}

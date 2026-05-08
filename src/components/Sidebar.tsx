import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  Car, 
  Package, 
  CreditCard, 
  Settings,
  LogOut,
  Shield,
  LayoutDashboard
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Drivers', path: '/drivers' },
  { icon: Shield, label: 'Users', path: '/users' },
  { icon: Car, label: 'Rides', path: '/rides' },
  { icon: Package, label: 'Deliveries', path: '/deliveries' },
  { icon: CreditCard, label: 'Payments', path: '/payments' },
  { icon: Settings, label: 'Admins', path: '/admins' },
];

export function Sidebar() {
  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    window.location.href = '/login';
  };

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen sticky top-0 border-r border-slate-800">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg">L7</div>
          <span className="font-sans font-semibold text-lg tracking-tight text-white">LAKE7 ADMIN</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative",
              isActive 
                ? "bg-blue-600 text-white font-medium shadow-md shadow-blue-900/20" 
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            )}
          >
            <item.icon size={20} />
            <span className="font-sans text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 bg-slate-950">
        <p className="text-[10px] uppercase font-bold text-slate-500 mb-2 px-2">System Commands</p>
        <code className="text-[11px] block bg-black p-3 rounded border border-slate-800 text-emerald-500 font-mono leading-relaxed">
          npm run dev<br/>
          ready on :3000<br/>
          status: active
        </code>
      </div>
      
      <div className="p-4 mt-auto border-t border-slate-800">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-400/5 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-sans text-sm font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  );
}

import React, { useEffect, useState } from 'react';
import { Users, Mail, Phone, Hash } from 'lucide-react';
import { apiFetch, cn } from '../lib/utils';
import { User } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setLoading(true);
    apiFetch<User[]>('/users')
      .then(setUsers)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900">User Directory</h1>
          <p className="text-slate-500 mt-1 font-sans text-sm">Managing all registered passengers and senders</p>
        </div>
      </header>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-slate-500">User Information</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-slate-500">Contact Details</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-slate-500">Activity Stats</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <AnimatePresence mode="popLayout">
              {users.map((user) => (
                <motion.tr 
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key={user.id} 
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-600 text-xs">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-sans font-bold text-slate-800 text-sm">{user.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">ID: {user.id.substring(0, 8)}...</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-slate-600 text-xs">
                        <Mail size={12} className="text-slate-400" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 text-xs">
                        <Phone size={12} className="text-slate-400" />
                        {user.phoneNumber}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col">
                        <span className="text-slate-900 font-bold text-sm">{user.totalRides}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Rides</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-slate-900 font-bold text-sm">{user.totalDeliveries}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Deliveries</span>
                      </div>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        {users.length === 0 && !loading && (
          <div className="p-12 text-center text-slate-400 font-medium">No users found in the database.</div>
        )}
      </div>
    </div>
  );
}

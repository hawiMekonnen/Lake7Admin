import React, { useEffect, useState } from 'react';
import { Mail, Phone, X, Calendar } from 'lucide-react';
import { apiFetch, cn } from '../lib/utils';
import { User, Ride } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [rides, setRides] = useState<Ride[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setLoading(true);
    Promise.all([
      apiFetch<User[]>('/users'),
      apiFetch<Ride[]>('/rides').catch(() => [] as Ride[])
    ])
      .then(([usersData, ridesData]) => {
        setUsers(usersData.filter(u => u.role !== 'Restaurant'));
        setRides(ridesData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const selectedUserRides = selectedUser 
    ? rides.filter(r => r.passenger.toLowerCase() === selectedUser.name.toLowerCase())
    : [];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900">User Directory</h1>
          <p className="text-slate-500 mt-1 font-sans text-sm">Managing all registered passengers and senders. Click on any row to view their rides.</p>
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
                  onClick={() => setSelectedUser(user)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-600 text-xs">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-sans font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">{user.name}</span>
                          <span className="px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-wider bg-blue-100 text-blue-800">Passenger</span>
                        </div>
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

      {/* Rides Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-end z-50">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-slate-50 w-full max-w-xl h-full shadow-2xl p-8 flex flex-col justify-between overflow-hidden border-l border-slate-200"
            >
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-xl font-sans font-extrabold text-slate-900">{selectedUser.name}'s History</h2>
                    <p className="text-slate-500 text-xs font-sans mt-1">Viewing historical rides for passenger</p>
                  </div>
                  <button 
                    onClick={() => setSelectedUser(null)}
                    className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                  {selectedUserRides.length > 0 ? (
                    selectedUserRides.map(ride => (
                      <div key={ride.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono font-medium">
                            <Calendar size={12} /> {ride.date}
                          </div>
                          <span className="text-sm font-sans font-extrabold text-slate-950">${ride.fare.toFixed(2)}</span>
                        </div>

                        <div className="space-y-3 relative pl-3 border-l border-dashed border-slate-200">
                          <div>
                            <p className="text-[9px] uppercase font-bold text-slate-400">Pickup</p>
                            <p className="font-sans font-medium text-xs text-slate-700 mt-0.5">{ride.start}</p>
                          </div>
                          <div>
                            <p className="text-[9px] uppercase font-bold text-slate-400">Drop-off</p>
                            <p className="font-sans font-medium text-xs text-slate-700 mt-0.5">{ride.end}</p>
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-3 border-t border-slate-50 text-[10px] font-sans">
                          <span className="text-slate-400">Driver: <span className="font-bold text-slate-700">{ride.driver}</span></span>
                          <span className={cn(
                            "px-1.5 py-0.5 rounded-[4px] font-extrabold uppercase tracking-widest text-[8px]",
                            ride.status === 'completed' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                          )}>{ride.status}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-slate-400 text-sm py-12">No rides recorded for this user.</div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

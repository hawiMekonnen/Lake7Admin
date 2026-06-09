import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, MoreVertical, Star, ShieldAlert } from 'lucide-react';
import { apiFetch, cn } from '../lib/utils';
import { Driver } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export function DriverList() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDrivers = () => {
    setLoading(true);
    apiFetch<Driver[]>('/drivers')
      .then(setDrivers)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleApprove = async (id: string) => {
    await apiFetch('/drivers/approve', { method: 'POST', body: JSON.stringify({ id }) });
    fetchDrivers();
  };

  const handleDelete = async (id: string) => {
    await apiFetch(`/drivers/delete/${id}`, { method: 'DELETE' });
    fetchDrivers();
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900">Driver Application Queue</h1>
          <p className="text-slate-500 mt-1 font-sans text-sm">Managing 3 of 42 pending verifications</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-bold hover:bg-slate-100 transition-colors">Filter Status</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm">Export List</button>
        </div>
      </header>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-slate-500">Driver Details</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-slate-500">Status</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-slate-500">Fleet Stats</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-slate-500 text-right">Admin Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <AnimatePresence mode="popLayout">
              {drivers.map((driver) => (
                <motion.tr 
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key={driver.id} 
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-xs">
                        {driver.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-sans font-bold text-slate-800 text-sm">{driver.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono tracking-tight">{driver.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={driver.status} />
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-slate-600">{driver.totalRides} <span className="text-slate-400 text-xs uppercase font-mono">rides</span></span>
                      <span className="text-slate-600 flex items-center gap-1">{driver.rating} <Star size={12} className="text-amber-400 fill-amber-400" /></span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 px-1">
                      {driver.status === 'pending' && (
                        <button 
                          onClick={() => handleApprove(driver.id)}
                          className="px-3 py-1.5 bg-emerald-500 text-white text-[10px] font-bold rounded uppercase hover:bg-emerald-600 transition-colors"
                        >
                          Approve
                        </button>
                      )}
                      {driver.status !== 'suspended' && (
                        <button 
                          onClick={() => handleSuspend(driver.id)}
                          className="px-3 py-1.5 bg-rose-100 text-rose-600 text-[10px] font-bold rounded uppercase hover:bg-rose-200 transition-colors"
                        >
                          Suspend
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(driver.id)}
                        className="px-3 py-1.5 bg-red-100 text-red-600 text-[10px] font-bold rounded uppercase hover:bg-red-200 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium text-slate-500">
          <span>Displaying current active batch</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 hover:bg-white border border-slate-200 rounded transition-colors shadow-sm">Previous</button>
            <button className="px-3 py-1 hover:bg-white border border-slate-200 rounded transition-colors shadow-sm">Next Page</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Driver['status'] }) {
  const styles = {
    approved: "bg-blue-100 text-blue-700",
    pending: "bg-amber-100 text-amber-700",
    suspended: "bg-rose-100 text-rose-700"
  };

  return (
    <span className={cn(
      "px-2 py-1 rounded text-[9px] font-extrabold uppercase tracking-widest",
      styles[status]
    )}>
      {status === 'approved' ? 'Active' : status}
    </span>
  );
}

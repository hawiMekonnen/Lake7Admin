import React, { useEffect, useState } from 'react';
import { MapPin, Calendar, Clock, XCircle, MoreVertical } from 'lucide-react';
import { apiFetch, cn } from '../lib/utils';
import { Ride } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export function RideList() {
  const [rides, setRides] = useState<Ride[]>([]);

  const fetchRides = () => {
    apiFetch<Ride[]>('/rides').then(setRides).catch(console.error);
  };

  useEffect(() => {
    fetchRides();
  }, []);

  const handleCancel = async (id: string) => {
    await apiFetch('/rides/cancel', { method: 'POST', body: JSON.stringify({ id }) });
    fetchRides();
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900">Ride Dispatch Log</h1>
        <p className="text-slate-500 mt-1 font-sans text-sm">Monitoring historical and active trip flows</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AnimatePresence>
          {rides.map((ride) => (
            <motion.div
              layout
              key={ride.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-200 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                    {ride.passenger.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-slate-900 text-sm">{ride.passenger}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono font-medium uppercase tracking-tight">
                      <Calendar size={10} /> {ride.date}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <StatusBadge status={ride.status} />
                  <span className="mt-2 font-sans font-bold text-lg text-slate-900">${ride.fare.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4 relative px-2">
                <div className="absolute left-[17px] top-[26px] bottom-[26px] w-[2px] border-l-2 border-dashed border-slate-200" />
                
                <div className="flex min-w-0 items-start gap-4">
                  <div className="mt-1 w-2.5 h-2.5 rounded-full border-2 border-blue-500 bg-white flex-shrink-0 z-10" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Pickup</p>
                    <p className="font-sans font-medium text-sm text-slate-700 truncate">{ride.start}</p>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-4">
                  <div className="mt-1 w-2.5 h-2.5 rounded-full border-2 border-rose-500 bg-white flex-shrink-0 z-10" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Drop-off</p>
                    <p className="font-sans font-medium text-sm text-slate-700 truncate">{ride.end}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-sans text-slate-500">
                  <span className="font-bold text-slate-400 uppercase text-[9px]">Operator:</span> 
                  <span className="font-semibold text-slate-700">{ride.driver}</span>
                </div>
                <div className="flex gap-2">
                  {(ride.status === 'pending' || ride.status === 'accepted' || ride.status === 'inprogress') && (
                    <button 
                      onClick={() => handleCancel(ride.id)}
                      className="px-3 py-1.5 bg-rose-50 text-rose-600 text-[10px] font-bold rounded uppercase hover:bg-rose-100 transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                  <button className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-500 text-[10px] font-bold rounded uppercase hover:bg-slate-100 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Ride['status'] }) {
  const styles = {
    pending: "bg-amber-100 text-amber-700",
    accepted: "bg-indigo-100 text-indigo-700",
    inprogress: "bg-blue-100 text-blue-700",
    completed: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-slate-100 text-slate-500"
  };

  return (
    <span className={cn(
      "px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-widest",
      styles[status]
    )}>
      {status}
    </span>
  );
}

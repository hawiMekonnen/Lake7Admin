import React, { useEffect, useState } from 'react';
import { Package, Truck, ArrowRight, User, Hash } from 'lucide-react';
import { apiFetch, cn } from '../lib/utils';
import { Delivery } from '../types';

export function DeliveryList() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);

  useEffect(() => {
    apiFetch<Delivery[]>('/deliveries').then(setDeliveries).catch(console.error);
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900">Logistics Control</h1>
        <p className="text-slate-500 mt-1 font-sans text-sm">Tracking specialized package and item flow</p>
      </header>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 font-bold text-[10px] uppercase text-slate-500 tracking-wider">Order ID</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase text-slate-500 tracking-wider">Package Item</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase text-slate-500 tracking-wider">Route Info</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase text-slate-500 tracking-wider">Status</th>
              <th className="px-6 py-4 font-bold text-[10px] uppercase text-slate-500 tracking-wider text-right">Service Fee</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {deliveries.map((delivery) => (
              <tr key={delivery.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Hash size={12} className="text-slate-300" />
                    <span className="font-mono text-xs font-bold text-slate-500 uppercase">{delivery.id}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-sans">
                  <div className="flex items-center gap-2">
                    <Package size={16} className="text-blue-500" />
                    <span className="font-bold text-slate-700">{delivery.item}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3 text-xs font-sans">
                    <span className="text-slate-500">{delivery.sender}</span>
                    <ArrowRight size={12} className="text-slate-300" />
                    <span className="text-slate-900 font-bold">{delivery.receiver}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <DeliveryStatusBadge status={delivery.status} />
                </td>
                <td className="px-6 py-4 text-right font-sans font-bold text-slate-900">
                  ${delivery.fee.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DeliveryStatusBadge({ status }: { status: Delivery['status'] }) {
  const styles = {
    delivered: "bg-emerald-100 text-emerald-700",
    "in-transit": "bg-blue-100 text-blue-700",
    pending: "bg-amber-100 text-amber-700",
    cancelled: "bg-rose-100 text-rose-700"
  };

  return (
    <span className={cn(
      "px-2 py-1 rounded text-[9px] font-extrabold uppercase tracking-widest",
      styles[status]
    )}>
      {status}
    </span>
  );
}

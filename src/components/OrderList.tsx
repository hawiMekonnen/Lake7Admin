import React, { useEffect, useState } from 'react';
import { Calendar, Search, ClipboardList, MapPin } from 'lucide-react';
import { apiFetch, cn } from '../lib/utils';
import { Order } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [groupBy, setGroupBy] = useState<'none' | 'date' | 'user'>('none');
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => {
    setLoading(true);
    apiFetch<Order[]>('/orders')
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(order =>
    order.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.cyclist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.pickup.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.dropoff.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderOrderCard = (order: Order) => (
    <motion.div
      layout
      key={order.id}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-amber-200 transition-all group"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
            {order.user.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="font-sans font-bold text-slate-900 text-sm">{order.user}</h3>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono font-medium uppercase tracking-tight">
              <Calendar size={10} /> {order.createdAt}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <StatusBadge status={order.status} />
          <span className="mt-2 font-sans font-bold text-lg text-slate-900">ETB {order.totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-4 relative px-2">
        <div className="absolute left-[17px] top-[26px] bottom-[26px] w-[2px] border-l-2 border-dashed border-slate-200" />
        
        <div className="flex min-w-0 items-start gap-4">
          <div className="mt-1 w-2.5 h-2.5 rounded-full border-2 border-amber-500 bg-white flex-shrink-0 z-10" />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase font-bold text-slate-400">Restaurant / Pickup</p>
            <p className="font-sans font-medium text-sm text-slate-700 truncate">{order.pickup}</p>
          </div>
        </div>

        <div className="flex min-w-0 items-start gap-4">
          <div className="mt-1 w-2.5 h-2.5 rounded-full border-2 border-rose-500 bg-white flex-shrink-0 z-10" />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase font-bold text-slate-400">Delivery Address</p>
            <p className="font-sans font-medium text-sm text-slate-700 truncate">{order.dropoff}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-sans text-slate-500">
          <span className="font-bold text-slate-400 uppercase text-[9px]">Cyclist:</span> 
          <span className="font-semibold text-slate-700">{order.cyclist}</span>
        </div>
        <button className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-500 text-[10px] font-bold rounded uppercase hover:bg-slate-100 transition-colors">
          Details
        </button>
      </div>
    </motion.div>
  );

  const renderGroup = (groupTitle: string, groupOrders: Order[]) => {
    return (
      <div key={groupTitle} className="space-y-4">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-2 mt-6">
          <h2 className="text-base font-extrabold text-slate-900 font-sans tracking-tight">{groupTitle}</h2>
          <span className="px-2 py-0.5 text-[10px] bg-slate-100 text-slate-600 rounded-full font-bold">{groupOrders.length} {groupOrders.length === 1 ? 'order' : 'orders'}</span>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {groupOrders.map(order => renderOrderCard(order))}
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900 font-sans">Restaurant Orders</h1>
        <p className="text-slate-500 mt-1 font-sans text-sm">Monitoring restaurant order placement and cyclist dispatch</p>
      </header>

      {/* Control Panel */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={16} />
          </span>
          <input 
            type="text" 
            placeholder="Search orders..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50"
          />
        </div>

        {/* Group By Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Group By:</span>
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
            {(['none', 'date', 'user'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setGroupBy(mode)}
                className={cn(
                  "px-3 py-1 text-xs font-bold rounded-md transition-all uppercase tracking-wider",
                  groupBy === mode 
                    ? "bg-white text-blue-600 shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                )}
              >
                {mode === 'none' ? 'None' : mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {groupBy === 'none' ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredOrders.map(order => renderOrderCard(order))}
            </div>
          ) : (
            (() => {
              const grouped: Record<string, Order[]> = {};
              filteredOrders.forEach(order => {
                // date formatting key (yyyy-mm-dd)
                const dateKey = order.createdAt.split(' ')[0];
                const key = groupBy === 'date' ? dateKey : order.user;
                if (!grouped[key]) grouped[key] = [];
                grouped[key].push(order);
              });
              return Object.entries(grouped).map(([key, groupOrders]) => 
                renderGroup(key, groupOrders)
              );
            })()
          )}
        </AnimatePresence>
        {filteredOrders.length === 0 && !loading && (
          <div className="p-12 text-center text-slate-400 font-medium bg-white rounded-xl border border-slate-200">
            No orders found matching filters.
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const styles: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    confirmed: "bg-indigo-100 text-indigo-700",
    received: "bg-purple-100 text-purple-700",
    prepared: "bg-blue-100 text-blue-700",
    outfordelivery: "bg-cyan-100 text-cyan-700",
    delivered: "bg-emerald-100 text-emerald-700",
    completed: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-slate-100 text-slate-500"
  };

  return (
    <span className={cn(
      "px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-widest",
      styles[normalized] || "bg-slate-100 text-slate-700"
    )}>
      {status}
    </span>
  );
}

import React, { useEffect, useState } from 'react';
import { Store, Mail, Phone, MapPin, Tag, Search, ToggleLeft, ToggleRight } from 'lucide-react';
import { apiFetch, cn } from '../lib/utils';
import { Restaurant } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export function RestaurantList() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchRestaurants = () => {
    setLoading(true);
    apiFetch<Restaurant[]>('/restaurants')
      .then(setRestaurants)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const filteredRestaurants = restaurants.filter(r =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900 font-sans">Restaurant Partners</h1>
          <p className="text-slate-500 mt-1 font-sans text-sm">Managing registered food outlets and menus</p>
        </div>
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
            placeholder="Search by restaurant name, category, or address..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50"
          />
        </div>
      </div>

      {/* Restaurants List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredRestaurants.map((rest) => (
            <motion.div
              layout
              key={rest.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:border-amber-200 transition-all"
            >
              {rest.imageUrl && (
                <div className="h-40 w-full overflow-hidden bg-slate-100 relative">
                  <img src={rest.imageUrl} alt={rest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-3 right-3 px-2 py-1 rounded text-[9px] font-extrabold uppercase bg-slate-900/80 backdrop-blur-sm text-white">
                    {rest.category}
                  </span>
                </div>
              )}
              
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                        <Store size={20} />
                      </div>
                      <div>
                        <h3 className="font-sans font-bold text-slate-900 text-base">{rest.name}</h3>
                        <p className="text-slate-400 text-xs mt-0.5 truncate max-w-[180px]">{rest.description}</p>
                      </div>
                    </div>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-widest",
                      rest.isActive ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                    )}>
                      {rest.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-slate-50 pt-4">
                    <div className="flex items-center gap-2 text-slate-600 text-xs">
                      <Mail size={14} className="text-slate-400" />
                      {rest.email}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 text-xs">
                      <Phone size={14} className="text-slate-400" />
                      {rest.phoneNumber}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 text-xs">
                      <MapPin size={14} className="text-slate-400 flex-shrink-0" />
                      <span className="truncate">{rest.address}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredRestaurants.length === 0 && !loading && (
        <div className="p-12 text-center text-slate-400 font-medium bg-white rounded-xl border border-slate-200">
          No restaurants found.
        </div>
      )}
    </div>
  );
}

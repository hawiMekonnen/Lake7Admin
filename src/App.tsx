import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DriverList } from './components/DriverList';
import { UserList } from './components/UserList';
import { RideList } from './components/RideList';
import { DeliveryList } from './components/DeliveryList';
import { PaymentList } from './components/PaymentList';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex bg-slate-100 min-h-screen text-slate-800 font-sans">
        <Sidebar />
        <main className="flex-1 min-w-0 h-screen overflow-y-auto flex flex-col">
          <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
            <div className="relative w-96 group">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                <Search size={16} />
              </span>
              <input 
                type="text" 
                placeholder="Search riders, drivers, or transaction ID..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-sm font-bold text-slate-900">Sarah Jenkins</span>
                <span className="text-[11px] text-slate-500 font-medium uppercase tracking-tight">Super Administrator</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Avatar" />
              </div>
            </div>
          </header>

          <div className="flex-1 p-0">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
                <Route path="/drivers" element={<PageWrapper><DriverList /></PageWrapper>} />
                <Route path="/users" element={<PageWrapper><UserList /></PageWrapper>} />
                <Route path="/rides" element={<PageWrapper><RideList /></PageWrapper>} />
                <Route path="/deliveries" element={<PageWrapper><DeliveryList /></PageWrapper>} />
                <Route path="/payments" element={<PageWrapper><PaymentList /></PageWrapper>} />
              </Routes>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

import { Search } from 'lucide-react';

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

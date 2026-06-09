import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DriverList } from './components/DriverList';
import { UserList } from './components/UserList';
import { RideList } from './components/RideList';
import { DeliveryList } from './components/DeliveryList';
import { PaymentList } from './components/PaymentList';
import { AdminManagement } from './components/AdminManagement';
import { RestaurantList } from './components/RestaurantList';
import { OrderList } from './components/OrderList';
import { Login } from './components/Login';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, User as UserIcon, LogOut } from 'lucide-react';
import { apiFetch } from './lib/utils';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('admin_token'));
  const [admin, setAdmin] = useState<any>(JSON.parse(localStorage.getItem('admin_user') || 'null'));

  if (!isAuthenticated) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div className="flex bg-slate-100 min-h-screen text-slate-800 font-sans">
        <Sidebar />
        <main className="flex-1 min-w-0 h-screen overflow-y-auto flex flex-col">
          <TopHeader admin={admin} onLogout={() => {
            localStorage.removeItem('admin_token');
            localStorage.removeItem('admin_user');
            window.location.href = '/login';
          }} />

          <div className="flex-1 p-0">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
                <Route path="/drivers" element={<PageWrapper><DriverList /></PageWrapper>} />
                <Route path="/users" element={<PageWrapper><UserList /></PageWrapper>} />
                <Route path="/rides" element={<PageWrapper><RideList /></PageWrapper>} />
                <Route path="/deliveries" element={<PageWrapper><DeliveryList /></PageWrapper>} />
                <Route path="/payments" element={<PageWrapper><PaymentList /></PageWrapper>} />
                <Route path="/admins" element={<PageWrapper><AdminManagement /></PageWrapper>} />
                <Route path="/restaurants" element={<PageWrapper><RestaurantList /></PageWrapper>} />
                <Route path="/orders" element={<PageWrapper><OrderList /></PageWrapper>} />
                <Route path="/login" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

function TopHeader({ admin, onLogout }: { admin: any; onLogout: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchQuery.length > 2) {
        setIsSearching(true);
        try {
          const results = await apiFetch<any>(`/search?q=${searchQuery}`);
          setSearchResults(results);
          setShowResults(true);
        } catch (error) {
          console.error(error);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults(null);
        setShowResults(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      <div className="relative w-96 group" ref={searchRef}>
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
          {isSearching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
        </span>
        <input 
          type="text" 
          placeholder="Search riders, drivers, or trips..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => searchQuery.length > 2 && setShowResults(true)}
          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
        />

        {showResults && searchResults && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden max-h-[400px] overflow-y-auto">
            {['drivers', 'users', 'rides'].map(type => (
              searchResults[type]?.length > 0 && (
                <div key={type} className="border-b border-slate-50 last:border-0">
                  <div className="px-4 py-2 bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400">{type}</div>
                  {searchResults[type].map((item: any) => (
                    <div key={item.id} className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors border-l-2 border-transparent hover:border-blue-500">
                      <div className="text-sm font-bold text-slate-800">{item.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{item.detail}</div>
                    </div>
                  ))}
                </div>
              )
            ))}
            {Object.values(searchResults).every((arr: any) => arr.length === 0) && (
              <div className="p-8 text-center text-slate-400 text-sm">No results found for "{searchQuery}"</div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 pr-6 border-r border-slate-200">
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-slate-900">{admin?.name || 'Admin'}</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">{admin?.role || 'Staff'}</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center">
            <UserIcon size={18} className="text-slate-400" />
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="text-slate-400 hover:text-rose-500 transition-colors p-2 rounded-lg hover:bg-rose-50"
          title="Sign Out"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}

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

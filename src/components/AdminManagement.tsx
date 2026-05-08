import React, { useEffect, useState } from 'react';
import { Shield, Plus, Mail, User as UserIcon, Calendar } from 'lucide-react';
import { apiFetch } from '../lib/utils';
import { motion } from 'motion/react';

export function AdminManagement() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', role: 'Admin' });

  const fetchAdmins = async () => {
    // We'll use the existing GetAllUsers pattern but for admins
    // Note: I need to add an endpoint for this in the backend
    try {
      const data = await apiFetch<any[]>('/admins');
      setAdmins(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiFetch('/register', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      setShowCreate(false);
      setFormData({ fullName: '', email: '', password: '', role: 'Admin' });
      fetchAdmins();
    } catch (err: any) {
      alert(err.message);
    }
  };

  useEffect(() => {
    // fetchAdmins(); // Uncomment when endpoint is ready
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900">Admin Accounts</h1>
          <p className="text-slate-500 mt-1 font-sans text-sm">Managing system access and staff permissions</p>
        </div>
        <button 
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
        >
          <Plus size={18} />
          Create Admin
        </button>
      </header>

      {showCreate && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-xl border border-blue-100 shadow-xl"
        >
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Full Name</label>
              <input 
                type="text" 
                required
                value={formData.fullName}
                onChange={e => setFormData({...formData, fullName: e.target.value})}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Email</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Initial Password</label>
              <input 
                type="password" 
                required
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm" 
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="flex-1 bg-slate-900 text-white py-2 rounded-lg text-sm font-bold">Save Account</button>
              <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-bold">Cancel</button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-12 text-center text-slate-400">
          <Shield size={48} className="mx-auto mb-4 opacity-20" />
          <p className="font-medium text-sm">Account management is restricted to Super Administrators.</p>
          <p className="text-[11px] mt-1 italic">Use the "Create Admin" button above to add new staff members.</p>
        </div>
      </div>
    </div>
  );
}

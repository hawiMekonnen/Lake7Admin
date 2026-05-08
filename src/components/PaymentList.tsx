import React, { useEffect, useState } from 'react';
import { CreditCard, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import { apiFetch, cn } from '../lib/utils';
import { Payment } from '../types';

export function PaymentList() {
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    apiFetch<Payment[]>('/payments').then(setPayments).catch(console.error);
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-sans font-extrabold tracking-tight text-slate-900">Financial Ledger</h1>
        <p className="text-slate-500 mt-1 font-sans text-sm">System payouts and transaction audits</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {payments.map((payment) => (
          <div 
            key={payment.id}
            className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between hover:border-blue-200 transition-all shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-400">
                <CreditCard size={18} />
              </div>
              <div>
                <div className="font-sans font-bold text-slate-800 text-sm">{payment.method}</div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono font-bold uppercase tracking-tight">
                  <Calendar size={10} /> {payment.date} • REF: {payment.id}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-12">
              <div className="flex flex-col items-end">
                <span className="text-[9px] uppercase font-bold text-slate-400 mb-1 tracking-widest">Status</span>
                <PaymentStatusBadge status={payment.status} />
              </div>
              <div className="text-right min-w-[100px]">
                <span className="text-[9px] uppercase font-bold text-slate-400 block mb-0.5 tracking-widest">Amount</span>
                <span className="text-xl font-sans font-extrabold text-slate-900 tracking-tight">
                  ${payment.amount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PaymentStatusBadge({ status }: { status: Payment['status'] }) {
  const icons: Record<Payment['status'], typeof CheckCircle> = {
    completed: CheckCircle,
    pending: Clock,
    failed: XCircle
  };
  const colors: Record<Payment['status'], string> = {
    completed: "text-emerald-600",
    pending: "text-amber-600",
    failed: "text-rose-600"
  };
  const Icon = icons[status];

  return (
    <div className={cn("flex items-center gap-1.5 font-extrabold text-[10px] uppercase tracking-wider", colors[status])}>
      <Icon size={12} strokeWidth={3} />
      {status}
    </div>
  );
}

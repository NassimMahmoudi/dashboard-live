'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  trend: number;
  status: 'up' | 'down';
}

export function MetricCard({ label, value, trend, status }: MetricCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all hover:bg-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-white/50">{label}</span>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold tracking-tight text-white">{value}</span>
          <div className={`flex items-center gap-0.5 text-xs font-semibold ${
            status === 'up' ? 'text-emerald-400' : 'text-rose-400'
          }`}>
            {status === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(trend)}%
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className={`absolute -right-4 -top-4 h-24 w-24 rounded-full blur-3xl opacity-20 ${
        status === 'up' ? 'bg-emerald-500' : 'bg-rose-500'
      }`} />
    </div>
  );
}

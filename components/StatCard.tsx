
import React from 'react';
import { TrendingUp, TrendingDown, Info } from 'lucide-react';
import { KPI } from '../types';

const StatCard: React.FC<KPI> = ({ label, value, change, trend, description }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <div className="relative">
          <Info size={16} className="text-slate-300 cursor-help group-hover:text-slate-400 transition-colors" />
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-slate-900 text-white text-[10px] p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all pointer-events-none z-20">
            {description}
          </div>
        </div>
      </div>
      
      <div className="flex items-end justify-between">
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        {change && (
          <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
            trend === 'up' ? 'bg-green-50 text-green-700' : 
            trend === 'down' ? 'bg-red-50 text-red-700' : 'bg-slate-50 text-slate-700'
          }`}>
            {trend === 'up' ? <TrendingUp size={12} /> : trend === 'down' ? <TrendingDown size={12} /> : null}
            {change}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;

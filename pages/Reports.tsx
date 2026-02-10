
import React from 'react';
import { BarChart as BarChartIcon, TrendingUp, Users as UsersIcon, FileText } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Legend
} from 'recharts';

const SUCCESS_RATE_DATA = [
  { month: 'Jan', rate: 45 },
  { month: 'Feb', rate: 52 },
  { month: 'Mar', rate: 48 },
  { month: 'Apr', rate: 61 },
  { month: 'May', rate: 68 },
  { month: 'Jun', rate: 74 },
];

const SKILL_GAP_DATA = [
  { skill: 'Python', gap: 12 },
  { skill: 'Cloud Arch', gap: 24 },
  { skill: 'Leadership', gap: 18 },
  { skill: 'Testing', gap: 32 },
  { skill: 'System Des', gap: 28 },
];

const Reports: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Performance Reports</h2>
          <p className="text-sm text-slate-500">Aggregate metrics on resume conversion and platform utility.</p>
        </div>
        <select className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500/20">
          <option>Last 6 Months</option>
          <option>Last 12 Months</option>
          <option>Year to Date</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded">
              <TrendingUp size={18} />
            </div>
            <h3 className="font-bold text-slate-900">Resume Optimization Success Rate (%)</h3>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SUCCESS_RATE_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 4 }} activeDot={{ r: 6, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-amber-50 text-amber-600 rounded">
              <BarChartIcon size={18} />
            </div>
            <h3 className="font-bold text-slate-900">Top Missing Skills identified by AI</h3>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={SKILL_GAP_DATA}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="skill" type="category" stroke="#6366f1" fontSize={11} width={80} tickLine={false} axisLine={false} />
                <Tooltip 
                   cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                   contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="gap" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;

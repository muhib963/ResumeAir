
import React, { useMemo } from 'react';
import StatCard from '../components/StatCard';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area
} from 'recharts';
import { FileText, Database } from 'lucide-react';
// Import KPI type from types.ts to ensure type safety in StatCard props
import { KPI } from '../types';

const Dashboard: React.FC = () => {
  // Pull real data from local storage
  const history = useMemo(() => JSON.parse(localStorage.getItem('resume_history') || '[]'), []);
  const users = useMemo(() => JSON.parse(localStorage.getItem('app_users') || '[]'), []);

  // Explicitly type kpis as KPI[] to fix the trend property incompatibility.
  // This ensures 'up' is treated as a literal type compatible with KPI.trend
  const kpis: KPI[] = useMemo(() => {
    const totalProcessed = history.length;
    const avgScore = totalProcessed > 0 
      ? Math.round(history.reduce((acc: number, curr: any) => acc + curr.optimizedScore, 0) / totalProcessed) 
      : 0;
    const activeUsers = users.length;
    const conversionGain = totalProcessed > 0
      ? Math.round(history.reduce((acc: number, curr: any) => acc + (curr.optimizedScore - curr.initialScore), 0) / totalProcessed)
      : 0;

    return [
      { label: 'Total Users', value: activeUsers.toLocaleString(), change: '+100%', trend: 'up', description: 'Real registered accounts' },
      { label: 'Resumes Processed', value: totalProcessed.toLocaleString(), change: '+--', trend: 'up', description: 'Successful AI generations' },
      { label: 'Avg Match Score', value: `${avgScore}%`, change: '+--', trend: 'up', description: 'Average across all history' },
      { label: 'Score Improvement', value: `+${conversionGain}%`, change: 'Avg Gain', trend: 'up', description: 'Average gain per optimization' },
      { label: 'System Uptime', value: '99.9%', change: 'Stable', trend: 'up', description: 'AI infrastructure status' },
    ];
  }, [history, users]);

  const chartData = useMemo(() => {
    // Group history by date (last 7 entries for demo)
    return history.slice(0, 7).reverse().map((h: any) => ({
      name: h.id,
      score: h.optimizedScore,
      gain: h.optimizedScore - h.initialScore
    }));
  }, [history]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {kpis.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </section>

      {history.length > 0 ? (
        <>
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <h3 className="text-[10px] font-black text-slate-400 mb-6 uppercase tracking-[0.2em]">Match Performance (Latest Samples)</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="score" stroke="#6366f1" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <h3 className="text-[10px] font-black text-slate-400 mb-6 uppercase tracking-[0.2em]">Score Gain Distribution</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} />
                    <Bar dataKey="gain" fill="#818cf8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-sm font-bold text-slate-800">Live Resume Pipeline</h3>
              <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-1 rounded">CAPTURING REAL DATA</span>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 font-bold text-[10px] uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-3">Record ID</th>
                  <th className="px-6 py-3">User Node</th>
                  <th className="px-6 py-3">ATS Boost</th>
                  <th className="px-6 py-3">Timestamp</th>
                  <th className="px-6 py-3 text-right">Utility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.slice(0, 10).map((row: any) => (
                  <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-[10px] text-indigo-600 font-bold">{row.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{row.user}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 line-through text-xs">{row.initialScore}%</span>
                        <span className="font-black text-green-600">{row.optimizedScore}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {new Date(row.date).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-indigo-600 hover:text-indigo-900 font-bold text-xs uppercase tracking-tighter">Inspect</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      ) : (
        <div className="bg-white p-20 rounded-[3rem] border border-slate-200 flex flex-col items-center justify-center text-center shadow-2xl">
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mb-6">
            <Database size={40} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight uppercase">No Live Data Captured</h2>
          <p className="text-slate-400 text-sm max-w-sm">Use the Resume Builder to optimize profiles. All activities will automatically populate this administrative console.</p>
          <button className="mt-8 px-8 py-3 bg-slate-900 text-white font-bold rounded-2xl hover:bg-black transition-all">Go to Builder</button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

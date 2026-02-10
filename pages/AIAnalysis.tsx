
import React from 'react';
import { MOCK_AI_LOGS } from '../constants';
import { Zap, Activity, ShieldCheck, AlertCircle, Code } from 'lucide-react';

const AIAnalysis: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">AI Analysis Console</h2>
        <p className="text-sm text-slate-500">Real-time monitoring of LLM inference, token costs, and processing errors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-white col-span-1">
          <Activity size={24} className="text-indigo-400 mb-4" />
          <div className="text-2xl font-bold">99.98%</div>
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-1">Uptime Status</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 col-span-1">
          <ShieldCheck size={24} className="text-green-500 mb-4" />
          <div className="text-2xl font-bold text-slate-900">0.02%</div>
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-1">Error Rate</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 col-span-1">
          <Zap size={24} className="text-indigo-600 mb-4" />
          <div className="text-2xl font-bold text-slate-900">1.8s</div>
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-1">Avg Latency</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 col-span-1">
          <Code size={24} className="text-amber-500 mb-4" />
          <div className="text-2xl font-bold text-slate-900">2.4M</div>
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-1">Tokens Today</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Live Inference Logs</h3>
          <span className="flex items-center gap-2 text-[10px] font-bold text-green-600">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
            LIVE STREAMING
          </span>
        </div>
        
        <div className="divide-y divide-slate-100">
          {MOCK_AI_LOGS.map(log => (
            <div key={log.id} className="px-6 py-4 flex items-center gap-6 hover:bg-slate-50/50 transition-colors">
              <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center font-mono text-[10px] font-bold text-slate-500 shrink-0">
                {log.status === 'Success' ? <Zap size={14} className="text-indigo-600" /> : <AlertCircle size={14} className="text-red-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-slate-900">{log.model}</span>
                  <span className="text-xs font-mono text-slate-400">{log.id}</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Latency: <span className="text-slate-900 font-medium">{log.latency}</span> • 
                  Tokens: <span className="text-slate-900 font-medium">{log.tokenUsage}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs text-slate-400">{log.timestamp}</div>
                <button className="text-[10px] font-bold text-indigo-600 hover:underline uppercase tracking-tighter mt-1">Payload JSON</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIAnalysis;

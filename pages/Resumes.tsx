
import React from 'react';
import { MOCK_RESUMES } from '../constants';
import { FileText, Search, Download, Filter } from 'lucide-react';

const Resumes: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Resume Database</h2>
          <p className="text-sm text-slate-500">Review and manage all AI-processed candidate resumes.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter size={16} /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm font-bold text-white hover:bg-indigo-700 transition-colors shadow-sm">
            <Download size={16} /> Bulk Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by ID, candidate or keyword..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>
        
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">Document ID</th>
              <th className="px-6 py-4">Candidate Name</th>
              <th className="px-6 py-4">ATS Score</th>
              <th className="px-6 py-4">Processing Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_RESUMES.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4 font-mono text-xs text-indigo-600 font-semibold">{row.id}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-slate-400" />
                    <span className="font-medium text-slate-900">{row.user}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${row.atsScore >= 80 ? 'bg-green-500' : row.atsScore >= 50 ? 'bg-amber-500' : 'bg-slate-300'}`} 
                        style={{ width: `${row.atsScore}%` }}
                      ></div>
                    </div>
                    <span className="font-bold text-slate-700">{row.atsScore}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    row.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    row.status === 'Processing' ? 'bg-blue-100 text-blue-700 animate-pulse' :
                    row.status === 'Failed' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-indigo-600 hover:text-indigo-900 font-bold text-xs">Review Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-center">
          <button className="text-slate-500 hover:text-slate-800 text-xs font-medium">Load More Records</button>
        </div>
      </div>
    </div>
  );
};

export default Resumes;

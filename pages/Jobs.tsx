
import React from 'react';
import { Briefcase, Plus, MapPin, Clock, MoreHorizontal } from 'lucide-react';

const MOCK_JOBS = [
  { id: 'JOB-001', title: 'Senior Software Engineer', department: 'Engineering', location: 'Remote', created: '2 days ago', status: 'Active' },
  { id: 'JOB-002', title: 'Product Designer', department: 'Design', location: 'San Francisco, CA', created: '5 days ago', status: 'Active' },
  { id: 'JOB-003', title: 'Data Scientist', department: 'Analytics', location: 'New York, NY', created: '1 week ago', status: 'Draft' },
  { id: 'JOB-004', title: 'Customer Success Lead', department: 'Operations', location: 'London, UK', created: '2 weeks ago', status: 'Closed' },
];

const Jobs: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Job Descriptions</h2>
          <p className="text-sm text-slate-500">Manage the target job descriptions used for ATS scoring.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
          <Plus size={18} /> Create New Job
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_JOBS.map((job) => (
          <div key={job.id} className="bg-white border border-slate-200 rounded-xl p-6 hover:border-indigo-300 transition-all hover:shadow-md group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Briefcase size={20} />
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter ${
                job.status === 'Active' ? 'bg-green-100 text-green-700' : 
                job.status === 'Draft' ? 'bg-slate-100 text-slate-600' : 'bg-red-100 text-red-700'
              }`}>
                {job.status}
              </span>
            </div>
            
            <h3 className="font-bold text-slate-900 mb-1">{job.title}</h3>
            <p className="text-xs text-slate-500 mb-6">{job.department} • {job.id}</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <MapPin size={14} /> {job.location}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock size={14} /> Posted {job.created}
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
              <button className="text-indigo-600 text-xs font-bold hover:underline">Edit Requirements</button>
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;


import React, { useMemo } from 'react';
import { Filter, Download, MoreVertical } from 'lucide-react';

const Users: React.FC = () => {
  const users = useMemo(() => JSON.parse(localStorage.getItem('app_users') || '[]'), []);
  const history = useMemo(() => JSON.parse(localStorage.getItem('resume_history') || '[]'), []);

  const enrichedUsers = useMemo(() => {
    return users.map((u: any) => ({
      ...u,
      resumesCount: history.filter((h: any) => h.user === u.email).length
    }));
  }, [users, history]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">User Registry</h2>
          <p className="text-sm text-slate-500">Live monitoring of platform participants and account health.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50"><Filter size={16} /> Filter</button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm text-white hover:bg-indigo-700 shadow-sm"><Download size={16} /> Export CSV</button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
            <tr>
              <th className="px-6 py-4">Account Metadata</th>
              <th className="px-6 py-4">Security Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Optimizations</th>
              <th className="px-6 py-4">Registration</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {enrichedUsers.length > 0 ? enrichedUsers.map((user: any) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      {user.email.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">{user.email.split('@')[0]}</div>
                      <div className="text-[10px] font-mono text-slate-400">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${user.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-black text-slate-900">
                  {user.resumesCount}
                </td>
                <td className="px-6 py-4 text-slate-500 text-xs">
                  {new Date(user.joinedAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right text-slate-400">
                  <button className="hover:text-slate-600"><MoreVertical size={18} /></button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="py-20 text-center text-slate-300 font-bold uppercase tracking-widest text-xs">No users registered in system yet.</td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <span>{enrichedUsers.length} total entries captured</span>
        </div>
      </div>
    </div>
  );
};

export default Users;

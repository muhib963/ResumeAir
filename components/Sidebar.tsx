
import React from 'react';
import { Link } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../constants';

interface SidebarProps {
  currentPath: string;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPath }) => {
  return (
    <aside className="w-64 bg-slate-900 h-screen fixed left-0 top-0 flex flex-col text-slate-300 z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">R</div>
        <span className="text-xl font-bold text-white tracking-tight">ResumeAI <span className="text-xs font-normal text-indigo-400">Admin</span></span>
      </div>

      <nav className="flex-1 mt-4 px-4 space-y-1 overflow-y-auto">
        {NAVIGATION_ITEMS.map((item) => {
          // Normalize path for matching
          const isActive = currentPath === item.path;
          return (
            <Link
              key={item.name}
              to={`/admin${item.path === '/' ? '' : item.path}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-900/20' 
                : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 p-3 bg-slate-800 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-xs font-bold">AD</div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate">System Admin</div>
            <div className="text-[10px] text-slate-400 truncate">admin@resumeai.com</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

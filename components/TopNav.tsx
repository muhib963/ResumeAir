
import React from 'react';
import { Bell, Search, User, LogOut, Settings as SettingsIcon, ExternalLink } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface TopNavProps {
  title: string;
  onLogout: () => void;
  userEmail?: string;
}

const TopNav: React.FC<TopNavProps> = ({ title, onLogout, userEmail }) => {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
        <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-1.5 w-72">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search records, users, logs..." 
            className="bg-transparent border-none outline-none text-sm px-2 w-full text-slate-600 focus:ring-0"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors"
        >
          <ExternalLink size={14} /> View Builder
        </Link>
        
        <div className="relative cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors">
          <Bell size={20} className="text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
        </div>
        
        <div className="h-8 w-[1px] bg-slate-200"></div>

        <div className="group relative">
          <button className="flex items-center gap-2 hover:bg-slate-50 p-1 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-indigo-100 text-indigo-700 font-bold rounded flex items-center justify-center text-xs">
              {userEmail ? userEmail.substring(0, 2).toUpperCase() : 'AD'}
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-xs font-bold text-slate-900 block leading-none">System Admin</span>
              <span className="text-[10px] text-slate-400 font-medium">{userEmail}</span>
            </div>
          </button>
          
          <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-xl py-1 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all translate-y-2 group-hover:translate-y-0 z-50">
            <Link to="/admin/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">
              <User size={16} /> Profile Info
            </Link>
            <Link to="/admin/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">
              <SettingsIcon size={16} /> System Settings
            </Link>
            <div className="border-t border-slate-100 my-1"></div>
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
            >
              <LogOut size={16} /> Logout Session
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;

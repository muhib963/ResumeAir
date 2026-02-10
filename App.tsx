
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Settings from './pages/Settings';
import Resumes from './pages/Resumes';
import Jobs from './pages/Jobs';
import AIAnalysis from './pages/AIAnalysis';
import Reports from './pages/Reports';
import ResumeBuilder from './pages/ResumeBuilder';
import Login from './pages/Login';

interface AuthUser {
  email: string;
  role: 'admin' | 'user';
}

const AdminLayout: React.FC<{ children: React.ReactNode; user: AuthUser | null; onLogout: () => void }> = ({ children, user, onLogout }) => {
  const location = useLocation();
  const [currentTitle, setCurrentTitle] = useState('Dashboard');

  useEffect(() => {
    const path = location.pathname;
    if (path === '/admin/users') setCurrentTitle('Users Management');
    else if (path === '/admin/settings') setCurrentTitle('System Settings');
    else if (path === '/admin/resumes') setCurrentTitle('Resume Database');
    else if (path === '/admin/jobs') setCurrentTitle('Job Descriptions');
    else if (path === '/admin/ai') setCurrentTitle('AI Analysis Console');
    else if (path === '/admin/reports') setCurrentTitle('Performance Reports');
    else setCurrentTitle('Admin Dashboard');
  }, [location]);

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex bg-slate-50 animate-in fade-in duration-500">
      <Sidebar currentPath={location.pathname.replace('/admin', '') || '/'} />
      <div className="flex-1 ml-64 min-w-0">
        <TopNav title={currentTitle} onLogout={onLogout} userEmail={user.email} />
        <main className="p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('auth_user');
    return saved ? JSON.parse(saved) : null;
  });
  const navigate = useNavigate();

  const handleLogin = (email: string, role: 'admin' | 'user') => {
    const newUser = { email, role };
    setUser(newUser);
    localStorage.setItem('auth_user', JSON.stringify(newUser));
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
    navigate('/login');
  };

  return (
    <Routes>
      <Route 
        path="/login" 
        element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/'} /> : <Login onLogin={handleLogin} />} 
      />
      
      <Route 
        path="/" 
        element={user ? <ResumeBuilder user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
      />
      
      <Route path="/admin" element={<AdminLayout user={user} onLogout={handleLogout}><Dashboard /></AdminLayout>} />
      <Route path="/admin/users" element={<AdminLayout user={user} onLogout={handleLogout}><Users /></AdminLayout>} />
      <Route path="/admin/resumes" element={<AdminLayout user={user} onLogout={handleLogout}><Resumes /></AdminLayout>} />
      <Route path="/admin/jobs" element={<AdminLayout user={user} onLogout={handleLogout}><Jobs /></AdminLayout>} />
      <Route path="/admin/ai" element={<AdminLayout user={user} onLogout={handleLogout}><AIAnalysis /></AdminLayout>} />
      <Route path="/admin/reports" element={<AdminLayout user={user} onLogout={handleLogout}><Reports /></AdminLayout>} />
      <Route path="/admin/settings" element={<AdminLayout user={user} onLogout={handleLogout}><Settings /></AdminLayout>} />
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;

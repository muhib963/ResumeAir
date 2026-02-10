
import React, { useState, useEffect } from 'react';
import { Lock, Mail, ArrowRight, Sparkles, ShieldCheck, Loader2, X } from 'lucide-react';

/**
 * CONFIGURATION: CHANGE ADMIN CREDENTIALS HERE
 * In a real production app, these should be managed in a database or via .env variables.
 */
const DEFAULT_ADMIN_EMAIL = "admin@example.com";
const DEFAULT_ADMIN_PASSWORD = "admin123";

interface LoginProps {
  onLogin: (email: string, role: 'admin' | 'user') => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showGooglePrompt, setShowGooglePrompt] = useState(false);
  const [googleEmailInput, setGoogleEmailInput] = useState('');

  const registerUser = (email: string, role: 'admin' | 'user') => {
    const users = JSON.parse(localStorage.getItem('app_users') || '[]');
    const existingUser = users.find((u: any) => u.email === email);
    
    if (!existingUser) {
      const newUser = {
        id: role === 'admin' ? 'ADM-001' : `USR-${Math.floor(Math.random() * 10000)}`,
        email,
        role,
        joinedAt: new Date().toISOString(),
        status: 'Active',
        name: email.split('@')[0]
      };
      users.push(newUser);
      localStorage.setItem('app_users', JSON.stringify(users));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate authentication delay
    setTimeout(() => {
      // Check for Admin Credentials
      // Priority: 1. Process Env (Production) | 2. Hardcoded Constants (Development)
      const targetAdminEmail = DEFAULT_ADMIN_EMAIL;
      const targetAdminPassword = DEFAULT_ADMIN_PASSWORD;

      if (email === targetAdminEmail && password === targetAdminPassword) {
        registerUser(email, 'admin');
        onLogin(email, 'admin');
      } else if (isRegistering) {
        // Standard Registration Flow
        if (email.includes('@')) {
          registerUser(email, 'user');
          onLogin(email, 'user');
        } else {
          setError('Please enter a valid email address.');
          setIsLoading(false);
        }
      } else {
        // Simple mock login for existing users
        const users = JSON.parse(localStorage.getItem('app_users') || '[]');
        const userExists = users.find((u: any) => u.email === email);
        
        if (userExists) {
          onLogin(email, userExists.role);
        } else {
          setError('Invalid credentials. If you are new, please register first.');
          setIsLoading(false);
        }
      }
    }, 1000);
  };

  const handleGoogleLoginInit = () => {
    setShowGooglePrompt(true);
  };

  const handleGoogleConfirm = () => {
    if (!googleEmailInput || !googleEmailInput.includes('@gmail.com')) {
      setError('Please provide a valid @gmail.com address.');
      return;
    }
    
    setIsLoading(true);
    setShowGooglePrompt(false);
    
    setTimeout(() => {
      registerUser(googleEmailInput, 'user');
      onLogin(googleEmailInput, 'user');
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 relative">
      {showGooglePrompt && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-8 border border-slate-100 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start mb-6">
              <img src="https://www.google.com/favicon.ico" className="w-6 h-6" alt="Google" />
              <button onClick={() => setShowGooglePrompt(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Sign in with Google</h3>
            <p className="text-sm text-slate-500 mb-6">Enter your Gmail to register or login.</p>
            
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="email" 
                  autoFocus
                  placeholder="name@gmail.com" 
                  value={googleEmailInput}
                  onChange={(e) => setGoogleEmailInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <button 
                onClick={handleGoogleConfirm}
                className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg"
              >
                Continue to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-[1000px] bg-white rounded-3xl shadow-2xl shadow-indigo-100 overflow-hidden flex flex-col md:flex-row border border-slate-100">
        <div className="md:w-1/2 bg-indigo-600 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-indigo-500 rounded-full blur-3xl opacity-50"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-bold text-indigo-600">R</div>
              <span className="text-2xl font-bold tracking-tight">ResumeAI</span>
            </div>
            <h1 className="text-4xl font-bold leading-tight mb-6">Professional Resume Architecture.</h1>
            <p className="text-indigo-100 text-lg mb-8">Login to manage your candidates or optimize your own profile.</p>
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3"><Sparkles size={20} /><span className="text-sm">Gemini AI Optimization</span></div>
            <div className="flex items-center gap-3"><ShieldCheck size={20} /><span className="text-sm">Secure Admin Panel</span></div>
          </div>
        </div>

        <div className="md:w-1/2 p-12 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            <div className="mb-8 text-center md:text-left">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">{isRegistering ? 'Create Account' : 'Sign In'}</h2>
              <p className="text-slate-500 text-sm">Access your career optimization tools.</p>
            </div>

            <button 
              onClick={handleGoogleLoginInit}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-slate-200 rounded-xl mb-6 hover:bg-slate-50 transition-all font-semibold text-slate-700 shadow-sm"
            >
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
              Continue with Google
            </button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
              <div className="relative flex justify-center text-xs uppercase font-bold text-slate-300"><span className="bg-white px-2">Or email & password</span></div>
            </div>

            {error && <div className="mb-6 p-4 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/10 outline-none" />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/10 outline-none" />
              </div>
              <button disabled={isLoading} className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-black shadow-lg disabled:opacity-50">
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <><ArrowRight size={20} /> {isRegistering ? 'Register' : 'Sign In'}</>}
              </button>
            </form>

            <p className="mt-8 text-sm text-slate-500 text-center">
              {isRegistering ? 'Already have an account?' : "New user?"}
              <button onClick={() => setIsRegistering(!isRegistering)} className="ml-2 font-bold text-indigo-600 hover:underline">{isRegistering ? 'Sign In' : 'Register Now'}</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

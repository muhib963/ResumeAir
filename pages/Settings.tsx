
import React, { useState } from 'react';
import { Save, Shield, Cpu, Layout, Sliders, Lock, Eye, EyeOff, FileText, CheckCircle2, Loader2 } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [showApiKey, setShowApiKey] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setSaveSuccess(false);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      
      // Reset success message after 3 seconds
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1200);
  };

  const SaveButton = ({ text }: { text: string }) => (
    <div className="flex items-center gap-4">
      {saveSuccess && (
        <span className="text-xs font-bold text-green-600 flex items-center gap-1 animate-in fade-in slide-in-from-right-2">
          <CheckCircle2 size={14} /> Changes applied successfully
        </span>
      )}
      <button 
        onClick={handleSave}
        disabled={isSaving}
        className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-50"
      >
        {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
        {isSaving ? 'Saving...' : text}
      </button>
    </div>
  );

  const renderSecurity = () => (
    <div className="p-8 space-y-8">
      <div className="border-b border-slate-100 pb-6">
        <h3 className="text-lg font-bold text-slate-900 mb-2">Security & Authentication</h3>
        <p className="text-sm text-slate-500">Manage administrative access and system-wide security protocols.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Multi-Factor Authentication</label>
            <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded">
                  <Lock size={16} />
                </div>
                <span className="text-sm font-medium text-slate-700">Require MFA for all Admins</span>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-indigo-600 bg-white border-slate-300 rounded focus:ring-indigo-500" />
            </div>
          </div>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Session Timeout</span>
            <select className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500">
              <option>15 Minutes</option>
              <option>30 Minutes</option>
              <option selected>1 Hour</option>
              <option>4 Hours</option>
              <option>24 Hours</option>
            </select>
            <p className="mt-1 text-xs text-slate-400">Duration of inactivity before forced logout.</p>
          </label>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">System API Key</span>
            <div className="mt-1 relative">
              <input 
                type={showApiKey ? "text" : "password"} 
                readOnly 
                value="sk-resume-ai-prod-8k2j1m9v0x5z"
                className="block w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-mono pr-10 focus:outline-none" 
              />
              <button 
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-400">Master key for internal microservice communication.</p>
          </label>

          <button className="text-xs font-bold text-indigo-600 hover:underline">Rotate Secret Key</button>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-100 flex justify-end">
        <SaveButton text="Update Security Policy" />
      </div>
    </div>
  );

  const renderScoring = () => (
    <div className="p-8 space-y-8">
      <div className="border-b border-slate-100 pb-6">
        <h3 className="text-lg font-bold text-slate-900 mb-2">ATS Scoring Weights</h3>
        <p className="text-sm text-slate-500">Configure how the AI calculates the final compatibility percentage.</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        {[
          { label: 'Skills & Keywords Match', weight: 40, desc: 'Relevance of technical and soft skills' },
          { label: 'Experience Alignment', weight: 35, desc: 'Similarity of job titles and responsibilities' },
          { label: 'Education Requirements', weight: 15, desc: 'Degrees, certifications, and academic background' },
          { label: 'Formatting & Readability', weight: 10, desc: 'Document structure and visual hierarchy' }
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between items-end mb-2">
              <div>
                <span className="text-sm font-semibold text-slate-800">{item.label}</span>
                <p className="text-[11px] text-slate-400">{item.desc}</p>
              </div>
              <span className="text-sm font-bold text-indigo-600">{item.weight}%</span>
            </div>
            <input 
              type="range" 
              defaultValue={item.weight} 
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" 
            />
          </div>
        ))}

        <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-lg flex items-start gap-3">
          <CheckCircle2 size={18} className="text-indigo-600 mt-0.5 shrink-0" />
          <p className="text-xs text-indigo-800 leading-relaxed">
            Total weights must equal <strong>100%</strong>. Changes here will immediately affect new resume analyses but will not retroactively update existing scores.
          </p>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-100 flex justify-end">
        <SaveButton text="Save Scoring Weights" />
      </div>
    </div>
  );

  const renderLayout = () => (
    <div className="p-8 space-y-8">
      <div className="border-b border-slate-100 pb-6">
        <h3 className="text-lg font-bold text-slate-900 mb-2">Export Defaults</h3>
        <p className="text-sm text-slate-500">Standardize the output format for all generated resumes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div>
            <span className="text-sm font-semibold text-slate-700 block mb-3">Primary Output Format</span>
            <div className="grid grid-cols-2 gap-4">
              <label className="relative flex flex-col items-center p-4 bg-white border-2 border-indigo-600 rounded-xl cursor-pointer">
                <input type="radio" name="format" checked className="sr-only" />
                <FileText className="text-indigo-600 mb-2" size={24} />
                <span className="text-sm font-bold text-slate-900">PDF Document</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Recommended</span>
              </label>
              <label className="relative flex flex-col items-center p-4 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                <input type="radio" name="format" className="sr-only" />
                <FileText className="text-slate-400 mb-2" size={24} />
                <span className="text-sm font-bold text-slate-900">DOCX Word</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Legacy Support</span>
              </label>
            </div>
          </div>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Default Font Stack</span>
            <select className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500">
              <option selected>Inter & system-ui</option>
              <option>Roboto & Open Sans</option>
              <option>Arial & Helvetica</option>
              <option>Times New Roman (Classic)</option>
            </select>
          </label>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <span className="text-sm font-semibold text-slate-700 block">Metadata Configuration</span>
            {[
              { label: 'Include AI Analysis Page', id: 'ai_page' },
              { label: 'Watermark Draft Resumes', id: 'watermark' },
              { label: 'Auto-compress Large Images', id: 'compress' },
              { label: 'Enable Link Masking', id: 'masking' }
            ].map(item => (
              <div key={item.id} className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{item.label}</span>
                <div className="relative inline-flex h-5 w-10 items-center rounded-full bg-slate-200 cursor-pointer">
                  <span className="h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out translate-x-1 shadow-sm"></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-100 flex justify-end">
        <SaveButton text="Apply Layout Changes" />
      </div>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-right-2 duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">System Settings</h2>
        <p className="text-sm text-slate-500">Global configurations for AI logic, user limits, and exports.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Nav */}
        <div className="w-full lg:w-64 space-y-1">
          <button 
            onClick={() => setActiveTab('general')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'general' ? 'bg-white shadow-sm text-indigo-600 border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Shield size={18} /> Security & Auth
          </button>
          <button 
            onClick={() => setActiveTab('ai')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'ai' ? 'bg-white shadow-sm text-indigo-600 border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Cpu size={18} /> AI Model Configuration
          </button>
          <button 
            onClick={() => setActiveTab('scoring')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'scoring' ? 'bg-white shadow-sm text-indigo-600 border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Sliders size={18} /> ATS Scoring Weights
          </button>
          <button 
            onClick={() => setActiveTab('layout')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'layout' ? 'bg-white shadow-sm text-indigo-600 border border-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Layout size={18} /> Export Defaults
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm min-h-[600px]">
          {activeTab === 'general' && renderSecurity()}
          
          {activeTab === 'ai' && (
            <div className="p-8 space-y-8">
              <div className="border-b border-slate-100 pb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-2">AI Model Parameters</h3>
                <p className="text-sm text-slate-500">Fine-tune how the LLM interacts with resume data.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="block">
                    <span className="text-sm font-semibold text-slate-700">Primary Model</span>
                    <select className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500">
                      <option>gemini-3-flash-preview</option>
                      <option>gemini-3-pro-preview</option>
                    </select>
                  </label>
                  
                  <label className="block">
                    <span className="text-sm font-semibold text-slate-700">Thinking Budget (tokens)</span>
                    <input type="number" defaultValue={20000} className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500" />
                    <p className="mt-1 text-xs text-slate-400">Controls depth of resume analysis reasoning.</p>
                  </label>
                </div>

                <div className="space-y-4">
                  <label className="block">
                    <span className="text-sm font-semibold text-slate-700">Temperature</span>
                    <input type="range" min="0" max="1" step="0.1" className="mt-2 block w-full" />
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>Precise</span>
                      <span>Creative</span>
                    </div>
                  </label>
                  
                  <div className="flex items-center gap-3 mt-4">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 bg-slate-100 border-slate-200 rounded focus:ring-indigo-500" />
                    <span className="text-sm font-medium text-slate-700">Enable Fallback Model</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end">
                <SaveButton text="Save AI Configuration" />
              </div>
            </div>
          )}

          {activeTab === 'scoring' && renderScoring()}
          {activeTab === 'layout' && renderLayout()}
        </div>
      </div>
    </div>
  );
};

export default Settings;

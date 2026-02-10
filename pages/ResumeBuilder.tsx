
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Sparkles, FileText, AlertCircle, Loader2, LogOut, Upload, Download, ArrowUpRight, CheckCircle2, Cpu, FileUp } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface ResumeBuilderProps {
  user: { email: string; role: 'admin' | 'user' } | null;
  onLogout: () => void;
}

type InputMode = 'paste' | 'upload';
type PreviewTab = 'optimized' | 'scores';

interface AnalysisResult {
  fullName: string;
  contactInfo: string;
  initialScore: number;
  optimizedScore: number;
  foundKeywords: string[];
  missingKeywords: string[];
  optimizedResume: string;
  improvementReason: string;
}

const LOADING_STEPS = [
  "Initializing AI Neural Network...",
  "Parsing Document Structure...",
  "Analyzing Job Requirements...",
  "Cross-referencing ATS Keywords...",
  "Architecting Professional Summary...",
  "Optimizing Work History Syntax...",
  "Finalizing Document Typography...",
  "Generating PDF Preview..."
];

const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ user, onLogout }) => {
  const [inputMode, setInputMode] = useState<InputMode>('paste');
  const [previewTab, setPreviewTab] = useState<PreviewTab>('optimized');
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let interval: any;
    if (isAnalyzing) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep(prev => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
      }, 2500);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isAnalyzing]);

  const saveToHistory = (res: AnalysisResult) => {
    const history = JSON.parse(localStorage.getItem('resume_history') || '[]');
    history.unshift({
      id: `RS-${Date.now().toString().slice(-4)}`,
      user: user?.email || 'Guest',
      initialScore: res.initialScore,
      optimizedScore: res.optimizedScore,
      status: 'Completed',
      date: new Date().toISOString(),
      reason: res.improvementReason
    });
    localStorage.setItem('resume_history', JSON.stringify(history.slice(0, 50)));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setError(null);
      setInputMode('upload');
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
      reader.onerror = (error) => reject(error);
    });
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const handleDownloadPDF = async () => {
    if (!analysis) return;
    setIsDownloading(true);
    try {
      const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
      const margin = 15;
      const pageWidth = doc.internal.pageSize.width;
      const contentWidth = pageWidth - (margin * 2);
      let y = 15;

      // 1. Name
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      const name = analysis.fullName.replace(/\*/g, '').trim();
      const nameWidth = doc.getTextWidth(name);
      doc.text(name, (pageWidth - nameWidth) / 2, y);
      y += 6;

      // 2. Contact
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const contact = analysis.contactInfo.replace(/\*/g, '').trim();
      const contactWidth = doc.getTextWidth(contact);
      doc.text(contact, (pageWidth - contactWidth) / 2, y);
      y += 4;

      // Header Line
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.5);
      doc.line(margin, y, pageWidth - margin, y);
      y += 8;

      const lines = analysis.optimizedResume.split('\n');

      for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        if (!line) { y += 2; continue; }
        if (y > 280) { doc.addPage(); y = 15; }
        
        if (line.startsWith('###')) {
          y += 2;
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(11);
          const headerText = line.replace(/###/g, '').replace(/\*/g, '').trim().toUpperCase();
          doc.text(headerText, margin, y);
          y += 1.5;
          doc.setLineWidth(0.2);
          doc.line(margin, y, pageWidth - margin, y);
          y += 6;
        } else if (line.startsWith('-')) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(10);
          doc.text('•', margin + 1, y);
          const rawText = line.replace(/^-/, '').replace(/\*\*/g, '').trim();
          const splitText = doc.splitTextToSize(rawText, contentWidth - 6);
          doc.text(splitText, margin + 6, y);
          y += (splitText.length * 4.5) + 0.5;
        } else {
          const isSubHeader = line.includes('|') || (line.startsWith('**') && line.endsWith('**'));
          doc.setFont('helvetica', isSubHeader ? 'bold' : 'normal');
          doc.setFontSize(isSubHeader ? 10.5 : 10);
          
          const wrappedText = doc.splitTextToSize(line.replace(/\*\*/g, '').trim(), contentWidth);
          doc.text(wrappedText, margin, y);
          y += (wrappedText.length * 4.5) + 1;
        }
      }
      doc.save(`${name.replace(/\s+/g, '_')}_Resume.pdf`);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleOptimize = async () => {
    if (inputMode === 'paste' && !resumeText) return;
    if (inputMode === 'upload' && !uploadedFile) return;
    if (!jobDescription) { setError("Job description required."); return; }

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        Act as an elite executive resume architect. Rebuild the candidate's profile to perfectly align with the target role.
        
        CRITICAL CONTENT RESTRICTIONS:
        - DO NOT suggest, include, or generate any "PORTFOLIO WEBSITE SOURCE CODE", HTML, CSS, or Javascript.
        - DO NOT include any signatures, footer notes, or technical commentary at the end of the response.
        - YOUR OUTPUT MUST ONLY CONTAIN RESUME SECTIONS.
        
        FORMATTING INSTRUCTIONS:
        1. EXTRACT FULL NAME: Accurate full name only.
        2. EXTRACT CONTACT INFO: Piped string (Location | Phone | Email | LinkedIn).
        3. RESUME BODY (optimizedResume): Start strictly with "### PROFESSIONAL SUMMARY".
        4. SECTION HEADERS: Use "### SECTION NAME".
        5. EXPERIENCE ENTRIES: Format as **Job Title | Company Name**.
        6. BULLET POINTS: Use single dashes (-).
        7. TYPOGRAPHY: Use double asterisks (**) for bolding keywords/metrics.
        
        Target Job Description: ${jobDescription}
        Source Data: ${inputMode === 'upload' ? 'Provided as attachment' : resumeText}
      `;

      let contents: any;
      if (inputMode === 'upload' && uploadedFile) {
        const base64Data = await fileToBase64(uploadedFile);
        contents = { parts: [{ inlineData: { data: base64Data, mimeType: uploadedFile.type } }, { text: prompt }] };
      } else {
        contents = { parts: [{ text: prompt }] };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              fullName: { type: Type.STRING },
              contactInfo: { type: Type.STRING },
              initialScore: { type: Type.NUMBER },
              optimizedScore: { type: Type.NUMBER },
              foundKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              optimizedResume: { type: Type.STRING, description: "Pure resume text. NO code, NO websites, NO commentary." },
              improvementReason: { type: Type.STRING }
            },
            required: ["fullName", "contactInfo", "initialScore", "optimizedScore", "foundKeywords", "missingKeywords", "optimizedResume", "improvementReason"]
          }
        },
      });

      let parsed = JSON.parse(response.text) as AnalysisResult;
      
      // Sanitization Layer: Strip any accidentally generated code blocks or promotional links
      const cleanResume = parsed.optimizedResume
        .split(/PORTFOLIO WEBSITE|SOURCE CODE|index\.html|style\.css|script\.js|```html|```css|```javascript/i)[0]
        .trim();
        
      parsed.optimizedResume = cleanResume;

      setAnalysis(parsed);
      saveToHistory(parsed);
      setPreviewTab('optimized');
    } catch (err: any) {
      console.error(err);
      setError('Neural processing failed. Please try providing the resume as plain text.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <nav className="h-16 border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-xl z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center font-bold text-white shadow-lg">R</div>
          <span className="font-bold text-slate-900 tracking-tight">ResumeAI <span className="text-indigo-600 font-black">EXECUTIVE</span></span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-100 px-2 py-1 rounded">{user?.email}</span>
          <button onClick={onLogout} className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-2 transition-colors">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Input Panel */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <header>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2 uppercase italic">Architectural Engine</h1>
              <p className="text-slate-500 text-sm font-medium">Re-engineering career documents for 99th percentile ATS compatibility.</p>
            </header>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Target Job Schema</label>
                <textarea 
                  value={jobDescription} 
                  onChange={(e) => setJobDescription(e.target.value)} 
                  placeholder="Paste the full job posting here..." 
                  className="w-full h-40 p-5 bg-white border border-slate-200 rounded-3xl text-sm focus:ring-8 focus:ring-indigo-500/5 outline-none transition-all shadow-sm resize-none" 
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit">
                  <button onClick={() => setInputMode('paste')} className={`text-[11px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 ${inputMode === 'paste' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>
                    <FileText size={14} /> Text Buffer
                  </button>
                  <button onClick={() => setInputMode('upload')} className={`text-[11px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 ${inputMode === 'upload' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>
                    <FileUp size={14} /> Upload Resume
                  </button>
                </div>
                
                {inputMode === 'paste' ? (
                  <textarea 
                    value={resumeText} 
                    onChange={(e) => setResumeText(e.target.value)} 
                    placeholder="Paste your existing resume content..." 
                    className="w-full h-80 p-5 bg-white border border-slate-200 rounded-3xl text-sm outline-none shadow-sm focus:ring-8 focus:ring-indigo-500/5 resize-none" 
                  />
                ) : (
                  <div onClick={() => fileInputRef.current?.click()} className={`w-full h-80 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all ${uploadedFile ? 'border-indigo-400 bg-indigo-50/20' : 'border-slate-200 bg-white hover:border-slate-400 shadow-inner'}`}>
                    <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                    {uploadedFile ? (
                      <div className="text-center animate-in zoom-in-95 duration-300">
                        <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-indigo-200">
                          <FileText size={40} className="text-white" />
                        </div>
                        <p className="text-sm font-black text-slate-900">{uploadedFile.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-2">Click to replace document</p>
                      </div>
                    ) : (
                      <div className="text-center group">
                        <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform group-hover:bg-indigo-50 group-hover:border-indigo-100">
                          <Upload size={32} className="text-slate-300 group-hover:text-indigo-400" />
                        </div>
                        <p className="text-sm font-black text-slate-900">Transmit Resume Data</p>
                        <p className="text-xs text-slate-400 mt-2">PDF, DOCX formats supported</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button 
                onClick={handleOptimize} 
                disabled={isAnalyzing} 
                className="w-full py-5 bg-slate-900 text-white font-black rounded-3xl flex items-center justify-center gap-3 hover:bg-black transition-all shadow-2xl shadow-indigo-100 disabled:opacity-50 group active:scale-[0.98]"
              >
                {isAnalyzing ? <Loader2 size={24} className="animate-spin text-indigo-400" /> : <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />}
                {isAnalyzing ? 'SYNTHESIZING EXPERTISE...' : 'PRODUCE EXECUTIVE DOCUMENT'}
              </button>
              {error && <div className="p-5 bg-red-50 text-red-700 rounded-2xl flex items-center gap-3 text-xs border border-red-100 font-bold animate-in slide-in-from-top-2"><AlertCircle size={20} /> {error}</div>}
            </div>
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-7 bg-slate-200/40 rounded-[4rem] p-6 lg:p-12 min-h-[1000px] flex flex-col relative">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur p-2 rounded-2xl border border-white/50 w-fit mb-12 sticky top-4 z-10 self-center shadow-xl shadow-slate-200/50">
              <button onClick={() => setPreviewTab('optimized')} className={`text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl transition-all ${previewTab === 'optimized' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}>The Document</button>
              <button onClick={() => setPreviewTab('scores')} className={`text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl transition-all ${previewTab === 'scores' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}>Logic Audit</button>
            </div>

            {isAnalyzing && (
              <div className="flex-1 flex flex-col items-center justify-center px-10">
                <div className="relative mb-12">
                   <div className="w-32 h-32 border-[6px] border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <Cpu size={48} className="text-indigo-600 animate-pulse" />
                   </div>
                </div>
                
                <div className="w-full max-w-sm bg-slate-100 h-2 rounded-full overflow-hidden mb-8 border border-white">
                  <div 
                    className="bg-indigo-600 h-full transition-all duration-1000 ease-in-out shadow-[0_0_15px_rgba(79,70,229,0.5)]" 
                    style={{ width: `${((loadingStep + 1) / LOADING_STEPS.length) * 100}%` }}
                  ></div>
                </div>

                <div className="text-center space-y-3">
                  <p className="text-sm font-black text-slate-900 uppercase tracking-[0.3em]">{LOADING_STEPS[loadingStep]}</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest animate-pulse">Large models require extended inference cycles</p>
                </div>
              </div>
            )}

            {!analysis && !isAnalyzing && (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 opacity-20">
                <FileText size={120} strokeWidth={1} />
                <p className="text-xs font-black uppercase tracking-[0.5em] mt-8">Schema Buffer Empty</p>
              </div>
            )}

            {analysis && !isAnalyzing && (
              <div className="flex-1">
                {previewTab === 'optimized' ? (
                  <div className="max-w-[800px] mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
                    {/* PAPER RENDERER */}
                    <div className="bg-white rounded-sm shadow-2xl p-12 lg:p-20 border border-slate-100 min-h-[1100px] relative overflow-hidden font-serif">
                      <div className="absolute top-0 left-0 w-full h-1 bg-slate-900"></div>
                      
                      <div className="space-y-1">
                        <h1 className="text-2xl font-black text-center text-slate-900 uppercase tracking-tight mb-1 font-sans">{analysis.fullName.replace(/\*/g, '')}</h1>
                        <p className="text-[11px] text-center text-slate-600 mb-6 font-sans tracking-wide">{analysis.contactInfo.replace(/\*/g, '')}</p>
                        <div className="h-[1px] bg-slate-900 w-full mb-8"></div>
                        
                        {analysis.optimizedResume.split('\n').map((line, i) => {
                          const cleanLine = line.trim();
                          if (!cleanLine) return <div key={i} className="h-4" />;
                          
                          if (cleanLine.startsWith('###')) {
                            return (
                              <div key={i} className="mt-8 mb-4">
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.15em] font-sans">
                                  {cleanLine.replace(/###/g, '').replace(/\*/g, '').trim()}
                                </h3>
                                <div className="h-[0.5px] bg-slate-300 w-full mt-1"></div>
                              </div>
                            );
                          }
                          
                          if (cleanLine.startsWith('-')) {
                            return (
                              <div key={i} className="flex gap-4 mb-1.5 ml-4">
                                <span className="text-slate-900 font-bold">•</span>
                                <p className="text-[13px] leading-snug text-slate-800 m-0">
                                  {renderFormattedText(cleanLine.substring(1).trim())}
                                </p>
                              </div>
                            );
                          }
                          
                          const isSubHeader = cleanLine.includes('|') || (cleanLine.startsWith('**') && cleanLine.endsWith('**'));
                          return (
                            <p key={i} className={`text-[13px] leading-relaxed mb-1 ${isSubHeader ? 'font-bold text-slate-900 mt-4' : 'text-slate-700'}`}>
                              {renderFormattedText(cleanLine)}
                            </p>
                          );
                        })}
                      </div>
                      
                      <div className="mt-20 pt-8 border-t border-slate-100 flex justify-between items-center no-print">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Validated for ATS Parsing</span>
                        </div>
                        <button 
                          onClick={handleDownloadPDF} 
                          disabled={isDownloading} 
                          className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl active:scale-95"
                        >
                          {isDownloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                          Export Master PDF
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="max-w-md mx-auto space-y-6 animate-in slide-in-from-right-8 duration-700">
                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 text-center relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                        <CheckCircle2 className="text-indigo-600" size={40} />
                      </div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Inference Match Probability</p>
                      <div className="text-8xl font-black text-slate-900 tracking-tighter">
                        {analysis.optimizedScore}<span className="text-3xl text-indigo-600">%</span>
                      </div>
                      <div className="mt-8 flex justify-center gap-4">
                        <div className="px-4 py-2 bg-green-50 text-green-700 rounded-xl text-[10px] font-black uppercase">Gain: +{analysis.optimizedScore - analysis.initialScore}%</div>
                      </div>
                    </div>
                    
                    <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-2xl">
                       <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">Strategic Transformation</p>
                       <p className="text-sm leading-relaxed font-medium italic opacity-90">"{analysis.improvementReason}"</p>
                    </div>
                    
                    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 text-center">ATS Key-Value Injections</p>
                       <div className="flex flex-wrap gap-2 justify-center">
                         {analysis.foundKeywords.map((k, idx) => (
                           <span key={idx} className="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-[10px] font-black uppercase tracking-tighter border border-white shadow-sm hover:bg-indigo-600 hover:text-white transition-colors cursor-default">{k}</span>
                         ))}
                       </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResumeBuilder;

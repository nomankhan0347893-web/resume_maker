"use client";

import React, { useState, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { 
  ResumeData, 
  CoverLetterData, 
  TemplateType, 
  ColorPalette, 
  INITIAL_DATA, 
  INITIAL_COVER_LETTER_DATA,
  PALETTES 
} from '@/lib/types';
import { Editor } from '@/components/Editor';
import CoverLetterEditor from '@/components/CoverLetterEditor';
import { AiAssistant } from '@/components/AiAssistant';
import { ArrowLeft, FileText, LayoutTemplate, Palette, CheckCircle2 } from 'lucide-react';

// Dynamically import LivePdfViewer with SSR disabled to prevent react-pdf hydration issues
const LivePdfViewer = dynamic(() => import('@/components/LivePdfViewer'), { ssr: false });

const TEMPLATE_OPTIONS: TemplateType[] = [
  'ClassicSidebar',
  'ModernHeader',
  'CleanSplit',
  'LightBlueHeader',
  'DarkProfessional',
  'CorporateNavy',
  'Minimal',
  'BoldSidebar',
  'ElegantGold',
  'DarkTimeline',
  'ElegantBoxed',
  'NavyBorder',
  'TealBanner',
  'BlockySidebar',
  'SlantedTeal',
  'MinimalistGold',
  'NavyHeader',
  'BlueCircle',
  'DarkSlate',
  'BlueRibbon',
  'CoralDashes',
  'SlateGeometric',
  'TealRounded',
  'DarkActor',
  'KhakiSplit',
  'AtsOptimized'
];

function DashboardContent() {
  const searchParams = useSearchParams();
  const urlTemplate = searchParams.get('template') as TemplateType;
  
  // State
  const [data, setData] = useState<ResumeData>(INITIAL_DATA);
  const [coverLetterData, setCoverLetterData] = useState<CoverLetterData>(INITIAL_COVER_LETTER_DATA);
  const [template, setTemplate] = useState<TemplateType>(urlTemplate || 'CorporateNavy');
  const [color, setColor] = useState<ColorPalette>(PALETTES[1]); // Deep Navy
  const [mode, setMode] = useState<'resume' | 'cover_letter'>('resume');
  
  // Debounced Data for PDF Viewer to prevent iframe focus stealing
  const [debouncedData, setDebouncedData] = useState<ResumeData>(data);
  const [debouncedCoverLetterData, setDebouncedCoverLetterData] = useState<CoverLetterData>(coverLetterData);

  // AI Settings State
  const [aiProvider, setAiProvider] = useState('gemini');
  const [aiModelName, setAiModelName] = useState('gemini-1.5-flash');
  const [aiTemperature, setAiTemperature] = useState(0.4);
  const [aiTone, setAiTone] = useState('formal');

  const handleProviderChange = (newProvider: string) => {
    setAiProvider(newProvider);
    if (newProvider === 'gemini') setAiModelName('gemini-1.5-flash');
    else if (newProvider === 'mistral') setAiModelName('mistral-large-latest');
    else if (newProvider === 'ollama') setAiModelName('phi3:mini');
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedData(data);
      setDebouncedCoverLetterData(coverLetterData);
    }, 600);
    return () => clearTimeout(timer);
  }, [data, coverLetterData]);
  
  // Custom Color Loader
  useEffect(() => {
    if (searchParams.get('custom') === 'true') {
      try {
        const stored = localStorage.getItem('customColors');
        if (stored) {
          const parsed = JSON.parse(stored);
          setColor({
            name: 'Custom AI Match',
            primary: parsed.primary,
            secondary: parsed.secondary,
            background: parsed.background,
            text: parsed.text,
            primaryText: parsed.primaryText,
          });
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [searchParams]);

  // ATS State
  const [jobAd, setJobAd] = useState('');
  const [atsScore, setAtsScore] = useState<number | null>(null);
  const [missingKeywords, setMissingKeywords] = useState<string[]>([]);
  const [isAtsLoading, setIsAtsLoading] = useState(false);

  // Debounced ATS Check
  useEffect(() => {
    if (!jobAd.trim() || mode !== 'resume') {
      setAtsScore(null);
      setMissingKeywords([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsAtsLoading(true);
      try {
        const resumeText = [
          data.name,
          data.summary,
          data.skills.join(' '),
          data.experience.map(e => `${e.title} ${e.company} ${e.points.join(' ')}`).join(' '),
          data.education.map(e => `${e.degree} ${e.school}`).join(' ')
        ].join('\n');

        const resp = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ats-score`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resume_text: resumeText, job_ad: jobAd }),
        });
        
        if (resp.ok) {
          const result = await resp.json();
          setAtsScore(result.match_percentage);
          setMissingKeywords(result.missing_keywords);
        }
      } catch (e) {
        console.error("ATS Check failed", e);
      } finally {
        setIsAtsLoading(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [data, jobAd, mode]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 selection:bg-[#05A2FF] selection:text-white font-sans">
      
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-slate-400 hover:text-slate-700 transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#05A2FF] flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <FileText size={16} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight">BetterCV</span>
          </div>
        </div>
        
        {/* Mode Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200 shadow-inner">
          <button
            onClick={() => setMode('resume')}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              mode === 'resume' 
                ? 'bg-white text-[#05A2FF] shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Resume
          </button>
          <button
            onClick={() => setMode('cover_letter')}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              mode === 'cover_letter' 
                ? 'bg-white text-[#05A2FF] shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Cover Letter
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500 hidden md:block">Active Template:</span>
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-blue-50 text-[#05A2FF] rounded-full border border-blue-100 hidden md:block">
            {template.replace(/([A-Z])/g, ' $1').trim()}
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col xl:flex-row max-w-[1600px] mx-auto w-full gap-8 p-6 xl:p-8">
        
        {/* LEFT PANEL: The Editor */}
        <div className="w-full xl:w-[45%] flex flex-col gap-6">
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
                {mode === 'resume' ? 'Build your Resume' : 'Write your Cover Letter'}
              </h1>
              <p className="text-slate-500 text-sm">
                Fill in the details below. Our builder will automatically format it perfectly for ATS systems.
              </p>
            </div>
            
            {mode === 'resume' ? (
              <Editor data={data} onChange={setData} />
            ) : (
              <CoverLetterEditor data={coverLetterData} onChange={setCoverLetterData} />
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Design & Preview */}
        <div className="w-full xl:w-[55%] flex flex-col gap-6">
          
          {/* Design System Picker */}
          <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-8 items-start">
            {/* Templates */}
            <div className="flex-1 w-full">
              <div className="flex items-center gap-2 mb-4">
                <LayoutTemplate size={18} className="text-[#05A2FF]" />
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Templates</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {TEMPLATE_OPTIONS.map(t => (
                  <button
                    key={t}
                    onClick={() => setTemplate(t)}
                    className={`text-left px-3 py-3 text-[11px] font-bold rounded-xl border transition-all duration-200 flex flex-col justify-between h-16 relative overflow-hidden group ${
                      template === t 
                      ? 'border-[#05A2FF] bg-blue-50 text-[#05A2FF] shadow-sm ring-1 ring-[#05A2FF]' 
                      : 'border-slate-200 bg-white text-slate-600 hover:border-[#05A2FF]/50 hover:bg-slate-50'
                    }`}
                  >
                    <span className="leading-tight relative z-10">{t.replace(/([A-Z])/g, ' $1').trim()}</span>
                    {template === t && <CheckCircle2 size={14} className="self-end relative z-10" />}
                    
                    {/* Abstract Visual Representation Background */}
                    <div className={`absolute bottom-0 right-0 w-12 h-10 opacity-10 flex ${
                      t.includes('Sidebar') || t === 'CorporateNavy' || t === 'NavyBorder' || t === 'TealBanner' || t === 'DarkTimeline' 
                        ? 'flex-row' 
                        : 'flex-col'
                    }`}>
                      <div className={`bg-current ${
                        t.includes('Sidebar') || t === 'CorporateNavy' || t === 'NavyBorder' || t === 'TealBanner' || t === 'DarkTimeline' 
                          ? 'w-1/3 h-full' 
                          : 'w-full h-1/3'
                      }`} />
                      <div className="flex-1 bg-current opacity-50 m-0.5 rounded-sm" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div className="flex-1 w-full">
              <div className="flex items-center gap-2 mb-4">
                <Palette size={18} className="text-[#05A2FF]" />
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Colors</h2>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-4 gap-3">
                {PALETTES.map(p => (
                  <button
                    key={p.name}
                    onClick={() => setColor(p)}
                    title={p.name}
                    className={`w-10 h-10 rounded-full border-2 overflow-hidden flex transition-all duration-200 shadow-sm mx-auto ${
                      color.name === p.name 
                      ? 'border-[#05A2FF] scale-110 shadow-md ring-4 ring-blue-50' 
                      : 'border-white hover:scale-105'
                    }`}
                  >
                    <div className="w-1/2 h-full" style={{ backgroundColor: p.primary }} />
                    <div className="w-1/2 h-full" style={{ backgroundColor: p.secondary }} />
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ATS Matcher (Only in Resume mode) */}
          {mode === 'resume' && (
            <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-orange-100 text-orange-500 flex items-center justify-center font-bold text-xs">AI</div>
                  <h2 className="text-sm font-bold text-slate-900">ATS Resume Scanner</h2>
                </div>
                
                {atsScore !== null && (
                  <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-100 bg-slate-50">
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Match Score</span>
                    <span className={`text-sm font-extrabold ${atsScore > 75 ? 'text-green-500' : atsScore > 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                      {atsScore}%
                    </span>
                  </div>
                )}
                {isAtsLoading && <span className="text-xs font-semibold text-[#05A2FF] animate-pulse">Analyzing description...</span>}
              </div>
              
              <textarea
                className="w-full h-20 px-4 py-3 bg-slate-50 border border-slate-200 text-sm text-slate-800 rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-4 focus:ring-[#05A2FF]/10 transition-all resize-none placeholder:text-slate-400"
                placeholder="Paste the job description here to analyze your resume's alignment..."
                value={jobAd}
                onChange={(e) => setJobAd(e.target.value)}
              />

              <div className="flex justify-end mt-2">
                <button
                  onClick={async () => {
                    if (!jobAd.trim() || !data.name.trim()) {
                      alert("Please fill in at least your name and the job advertisement.");
                      return;
                    }
                    const btn = document.getElementById("ai-gen-btn");
                    if (btn) btn.innerHTML = "✨ Generating... please wait...";
                    try {
                      const res = await fetch('/api/generate', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          resumeData: data,
                          jobAd,
                          settings: { provider: aiProvider, model: aiModelName, temperature: aiTemperature, tone: aiTone }
                        })
                      });
                      if (!res.ok) throw new Error("Failed to generate");
                      const generated = await res.json();
                      if (generated.resume) setData(generated.resume);
                      if (generated.coverLetter) setCoverLetterData(generated.coverLetter);
                    } catch (e) {
                      console.error(e);
                      alert("Failed to generate with AI. Please check your settings.");
                    } finally {
                      if (btn) btn.innerHTML = "✨ Auto-Fill Resume & Cover Letter with AI";
                    }
                  }}
                  id="ai-gen-btn"
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5"
                >
                  ✨ Auto-Fill Resume & Cover Letter with AI
                </button>
              </div>

              {missingKeywords.length > 0 && (
                <div className="mt-2 p-4 bg-red-50 rounded-xl border border-red-100">
                  <span className="text-xs font-bold text-red-600 uppercase tracking-widest block mb-2">Missing Keywords:</span>
                  <div className="flex flex-wrap gap-2">
                    {missingKeywords.slice(0, 10).map((k, i) => (
                      <span key={i} className="px-2.5 py-1 bg-white border border-red-200 text-red-600 rounded-lg text-xs font-semibold shadow-sm">{k}</span>
                    ))}
                    {missingKeywords.length > 10 && <span className="px-2.5 py-1 text-xs font-semibold text-slate-500 bg-white border border-slate-200 rounded-lg shadow-sm">+{missingKeywords.length - 10} more</span>}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* AI Settings Configuration */}
          <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">AI</div>
              <h2 className="text-sm font-bold text-slate-900">AI Assistant Settings</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">LLM Provider</label>
                <select 
                  value={aiProvider} 
                  onChange={(e) => handleProviderChange(e.target.value)}
                  className="px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-2 focus:ring-[#05A2FF]/20 transition-all shadow-sm"
                >
                  <option value="gemini">Google Gemini</option>
                  <option value="mistral">Mistral AI</option>
                  <option value="ollama">Ollama (Local)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Model Name</label>
                <input 
                  type="text" 
                  value={aiModelName} 
                  onChange={(e) => setAiModelName(e.target.value)}
                  className="px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-2 focus:ring-[#05A2FF]/20 transition-all shadow-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-slate-700">Temperature (creativity)</label>
                  <span className="text-xs font-bold text-[#05A2FF] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">{aiTemperature}</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="1" step="0.1" 
                  value={aiTemperature} 
                  onChange={(e) => setAiTemperature(parseFloat(e.target.value))}
                  className="w-full mt-2"
                />
                <p className="text-[10px] text-slate-400 mt-1">Low = safe/factual. High = varied/risky.</p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Tone</label>
                <select 
                  value={aiTone} 
                  onChange={(e) => setAiTone(e.target.value)}
                  className="px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-2 focus:ring-[#05A2FF]/20 transition-all shadow-sm"
                >
                  <option value="formal">Formal</option>
                  <option value="friendly">Friendly</option>
                </select>
              </div>
            </div>
          </section>

          {/* Live PDF Viewer */}
          <div className="w-full h-[800px] relative">
            <LivePdfViewer 
              template={template} 
              data={debouncedData} 
              coverLetterData={debouncedCoverLetterData}
              color={color} 
              mode={mode} 
            />
          </div>

        </div>
      </main>
      
      <AiAssistant 
        resumeData={data} 
        aiSettings={{
          provider: aiProvider,
          model: aiModelName,
          temperature: aiTemperature,
          tone: aiTone
        }}
      />

      {/* Scrollbar styling */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94A3B8; }
      `}} />
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500 font-bold">Loading Editor...</div>}>
      <DashboardContent />
    </Suspense>
  );
}

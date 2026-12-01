"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, FileText, CheckCircle2, UploadCloud, Search, Loader2, X } from 'lucide-react';
import { TemplateType, INITIAL_DATA, INITIAL_COVER_LETTER_DATA, PALETTES } from '@/lib/types';
import dynamic from 'next/dynamic';

const LivePdfViewer = dynamic(() => import('@/components/LivePdfViewer'), { ssr: false });

interface TemplateCardProps {
  id: TemplateType;
  name: string;
  description: string;
  badge?: string;
  colors: { primary: string; background: string; text: string };
}

const TEMPLATES: TemplateCardProps[] = [
  {
    id: 'CorporateNavy',
    name: 'Corporate Navy',
    description: 'A classic, authoritative layout with a dark navy sidebar perfect for experienced professionals.',
    badge: 'Popular',
    colors: { primary: '#0F172A', background: '#FFFFFF', text: '#334155' }
  },
  {
    id: 'BoldSidebar',
    name: 'Vibrant Split',
    description: 'Modern and striking. Uses a bold, colorful sidebar to help your application stand out.',
    colors: { primary: '#FACC15', background: '#FFFFFF', text: '#111827' }
  },
  {
    id: 'DarkProfessional',
    name: 'Midnight Mode',
    description: 'Sleek, edge-to-edge dark mode design optimized for creative and tech industries.',
    colors: { primary: '#3B82F6', background: '#1A1A1A', text: '#FFFFFF' }
  },
  {
    id: 'Minimal',
    name: 'Clean Minimalist',
    description: 'No distractions. A pure, content-focused layout that highlights your achievements.',
    colors: { primary: '#111111', background: '#FFFFFF', text: '#333333' }
  },
  {
    id: 'ModernHeader',
    name: 'Modern Header',
    description: 'A striking top header with a circular profile photo and a two-column timeline layout.',
    badge: 'New',
    colors: { primary: '#334155', background: '#F1F5F9', text: '#0F172A' }
  },
  {
    id: 'ClassicSidebar',
    name: 'Classic Sidebar',
    description: 'A traditional edge-to-edge sidebar with a strong vertical timeline and clean typography.',
    badge: 'New',
    colors: { primary: '#1E3A8A', background: '#FFFFFF', text: '#1E40AF' }
  },
  {
    id: 'ElegantGold',
    name: 'Elegant Gold',
    description: 'A premium design featuring dark backgrounds, gold accents, and a distinctive ribbon separator.',
    badge: 'Premium',
    colors: { primary: '#064E3B', background: '#FFFFFF', text: '#111827' }
  },
  {
    id: 'CleanSplit',
    name: 'Clean Split',
    description: 'A bright, airy layout with a subtle vertical separator and strong typographic hierarchy.',
    colors: { primary: '#111827', background: '#FFFFFF', text: '#4B5563' }
  },
  {
    id: 'LightBlueHeader',
    name: 'Light Blue Header',
    description: 'A friendly, approachable design with a light blue header and centered title.',
    colors: { primary: '#E0F2FE', background: '#FFFFFF', text: '#1E293B' }
  },
  {
    id: 'DarkTimeline',
    name: 'Dark Timeline',
    description: 'A sleek dark mode layout featuring a vertical timeline sidebar for experience.',
    badge: 'New',
    colors: { primary: '#1E293B', background: '#0F172A', text: '#F8FAFC' }
  },
  {
    id: 'ElegantBoxed',
    name: 'Elegant Boxed',
    description: 'A structured, high-end boxed header layout perfect for executives.',
    badge: 'Premium',
    colors: { primary: '#475569', background: '#F8FAFC', text: '#0F172A' }
  },
  {
    id: 'NavyBorder',
    name: 'Navy Border',
    description: 'A striking design wrapped in a thick navy border to command attention.',
    colors: { primary: '#0F172A', background: '#FFFFFF', text: '#1E293B' }
  },
  {
    id: 'TealBanner',
    name: 'Teal Banner',
    description: 'A bold teal top banner combined with a modern two-column split.',
    badge: 'Popular',
    colors: { primary: '#0D9488', background: '#FFFFFF', text: '#134E4A' }
  },
  {
    id: 'BlockySidebar',
    name: 'Blocky Sidebar',
    description: 'High contrast design with a sharp, dark sidebar and clean typography.',
    badge: 'New',
    colors: { primary: '#111827', background: '#FFFFFF', text: '#374151' }
  },
  {
    id: 'SlantedTeal',
    name: 'Slanted Teal',
    description: 'Modern diagonal layout with a distinct dark teal sidebar.',
    colors: { primary: '#134E4A', background: '#FFFFFF', text: '#1E293B' }
  },
  {
    id: 'MinimalistGold',
    name: 'Minimalist Gold',
    description: 'A clean, bright white layout accented with luxurious gold tones.',
    badge: 'Premium',
    colors: { primary: '#B45309', background: '#FFFFFF', text: '#1E293B' }
  },
  {
    id: 'NavyHeader',
    name: 'Navy Header',
    description: 'Authoritative design with a full-width dark navy header block.',
    colors: { primary: '#1E3A8A', background: '#FFFFFF', text: '#1E293B' }
  },
  {
    id: 'BlueCircle',
    name: 'Blue Circle',
    description: 'Striking blue accent in the top left framing your profile photo.',
    badge: 'New',
    colors: { primary: '#0284C7', background: '#FFFFFF', text: '#334155' }
  },
  {
    id: 'DarkSlate',
    name: 'Dark Slate',
    description: 'A stunning dark mode layout for creative and tech roles.',
    colors: { primary: '#0F172A', background: '#1E293B', text: '#F1F5F9' }
  },
  {
    id: 'BlueRibbon',
    name: 'Blue Ribbon',
    description: 'Elegant light gray design bordered by a sleek blue ribbon shape.',
    badge: 'Popular',
    colors: { primary: '#475569', background: '#F8FAFC', text: '#334155' }
  },
  {
    id: 'CoralDashes',
    name: 'Coral Dashes',
    description: 'Warm coral accents featuring dashed section dividers.',
    colors: { primary: '#F43F5E', background: '#FFFFFF', text: '#111827' }
  },
  {
    id: 'SlateGeometric',
    name: 'Slate Geometric',
    description: 'Geometric slate backgrounds with crisp white section boxes.',
    colors: { primary: '#334155', background: '#E2E8F0', text: '#0F172A' }
  },
  {
    id: 'TealRounded',
    name: 'Teal Rounded',
    description: 'Vibrant teal side column utilizing modern rounded section headers.',
    badge: 'New',
    colors: { primary: '#0D9488', background: '#FFFFFF', text: '#134E4A' }
  },
  {
    id: 'DarkActor',
    name: 'Dark Contrast',
    description: 'High contrast black and white block layout perfect for creative portfolios.',
    colors: { primary: '#000000', background: '#F3F4F6', text: '#111827' }
  },
  {
    id: 'KhakiSplit',
    name: 'Khaki Split',
    description: 'Professional cream and khaki split layout with structured timelines.',
    colors: { primary: '#D4D4D8', background: '#FAFAF9', text: '#27272A' }
  },
  {
    id: 'AtsOptimized',
    name: 'ATS Optimized',
    description: 'Simple, single-column layout guaranteed to parse correctly in Applicant Tracking Systems. No graphics, standard fonts.',
    badge: 'Essential',
    colors: { primary: '#000000', background: '#FFFFFF', text: '#000000' }
  }
];

export default function TemplatesGallery() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateCardProps | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      await processImage(file);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await processImage(file);
    }
  };

  const processImage = async (file: File) => {
    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch('/api/analyze-template', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Failed to analyze image');
      
      const data = await res.json();
      
      if (data.templateType) {
        // Save the extracted custom colors to local storage
        if (data.colors) {
          localStorage.setItem('customColors', JSON.stringify(data.colors));
        }
        router.push(`/dashboard?template=${data.templateType}&custom=true`);
      }
    } catch (error) {
      console.error(error);
      alert('Failed to analyze the template image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#05A2FF] selection:text-white pb-24">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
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
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Choose your <span className="text-[#05A2FF]">perfect template</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-8">
            Select a design to get started. You can easily change templates and color palettes later in the editor.
          </p>

          {/* AI Image to Template Dropzone */}
          <div 
            className={`max-w-2xl mx-auto p-8 border-2 border-dashed rounded-3xl transition-all duration-300 relative overflow-hidden ${
              isDragging 
                ? 'border-[#05A2FF] bg-blue-50 scale-105' 
                : 'border-slate-300 bg-white hover:border-[#05A2FF]/50 hover:bg-slate-50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center py-6 text-blue-600">
                <Loader2 size={48} className="animate-spin mb-4" />
                <h3 className="text-lg font-bold">AI is analyzing your template...</h3>
                <p className="text-sm opacity-80">Extracting colors and matching layout</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-600">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-4">
                  <UploadCloud size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Have a design you like?</h3>
                <p className="text-sm mb-6">Drag and drop an image of a resume template here, and our AI will build a custom template matching its layout and colors!</p>
                
                <div className="flex gap-4">
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors text-sm"
                  >
                    Upload Image
                  </button>
                  <a 
                    href="https://www.google.com/search?q=professional+resume+templates&tbm=isch" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-colors flex items-center gap-2 text-sm"
                  >
                    <Search size={16} />
                    Find on Google Images
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEMPLATES.map((t) => (
            <button 
              key={t.id} 
              onClick={() => setSelectedTemplate(t)}
              className="text-left group flex flex-col bg-white rounded-3xl border border-slate-200 overflow-hidden hover:border-[#05A2FF]/30 hover:shadow-2xl hover:shadow-[#05A2FF]/10 transition-all duration-300 transform hover:-translate-y-1 relative"
            >
              {t.badge && (
                <div className="absolute top-4 left-4 z-10 bg-[#05A2FF] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  {t.badge}
                </div>
              )}
              
              {/* Thumbnail Representation */}
              <div className="aspect-[1/1.4] bg-slate-100 flex flex-col relative overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-[800px] h-[1120px] origin-top-left" style={{ transform: 'scale(0.35)' }}>
                  <LivePdfViewer 
                    data={INITIAL_DATA}
                    coverLetterData={INITIAL_COVER_LETTER_DATA}
                    template={t.id}
                    color={{
                      name: 'Template Default',
                      primary: t.colors.primary,
                      secondary: t.colors.background || '#FFFFFF',
                      background: t.colors.background || '#FFFFFF',
                      text: t.colors.text || '#000000',
                      primaryText: '#FFFFFF'
                    }}
                    mode="resume"
                    isThumbnail={true}
                  />
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm z-20 pointer-events-auto">
                  <span className="bg-[#05A2FF] text-white font-bold px-6 py-2.5 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg shadow-blue-500/30">
                    Preview Template
                  </span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-900">{t.name}</h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {t.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </main>

      {selectedTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{selectedTemplate.name}</h3>
                <p className="text-sm text-slate-500">Live Preview</p>
              </div>
              <div className="flex items-center gap-3">
                <Link 
                  href={`/dashboard?template=${selectedTemplate.id}`}
                  className="px-6 py-2 bg-[#05A2FF] text-white rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-md shadow-blue-500/20"
                >
                  Use Template
                </Link>
                <button 
                  onClick={() => setSelectedTemplate(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden bg-slate-100/50 p-4 relative">
              <div className="absolute inset-4 rounded-xl overflow-hidden shadow-inner border border-slate-200 bg-white">
                <LivePdfViewer 
                  data={INITIAL_DATA}
                  coverLetterData={INITIAL_COVER_LETTER_DATA}
                  template={selectedTemplate.id}
                  color={{
                    name: 'Template Default',
                    primary: selectedTemplate.colors.primary,
                    secondary: selectedTemplate.colors.background || '#FFFFFF',
                    background: selectedTemplate.colors.background || '#FFFFFF',
                    text: selectedTemplate.colors.text || '#000000',
                    primaryText: '#FFFFFF'
                  }}
                  mode="resume"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

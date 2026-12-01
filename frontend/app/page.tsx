"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FileText, CheckCircle2, FileEdit, LayoutTemplate, Sparkles, FileOutput, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border-b border-gray-200 py-5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full justify-between items-center text-left focus:outline-none"
      >
        <h3 className="text-lg font-semibold text-slate-900">{question}</h3>
        {isOpen ? <ChevronUp className="text-slate-500" /> : <ChevronDown className="text-slate-500" />}
      </button>
      {isOpen && (
        <div className="mt-4 text-slate-600 leading-relaxed pr-8 animate-in fade-in slide-in-from-top-2 duration-200">
          {answer}
        </div>
      )}
    </div>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#05A2FF] selection:text-white">
      
      {/* Navigation Header */}
      <header className="flex justify-between items-center max-w-7xl mx-auto px-6 py-6 w-full relative z-20">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-[#05A2FF] flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <FileText size={20} strokeWidth={2.5} />
          </div>
          <span className="text-2xl font-bold text-slate-900 tracking-tight">BetterCV</span>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="#contact" className="hidden sm:block text-slate-600 hover:text-slate-900 font-medium transition-colors">Contact us</a>
          <Link href="/dashboard" className="px-6 py-2.5 bg-[#05A2FF] hover:bg-[#0486D3] text-white font-semibold rounded-full transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5">
            Create Resume
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 lg:pt-24 lg:pb-32 flex flex-col lg:flex-row items-center gap-16 overflow-hidden">
        
        {/* Background Decorative Blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-70 -z-10 translate-x-1/3 -translate-y-1/4 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-50 rounded-full blur-3xl opacity-60 -z-10 translate-y-1/3 pointer-events-none" />

        {/* Left: Copy & CTAs */}
        <div className="flex-1 text-center lg:text-left z-10">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
            Create your <span className="text-[#05A2FF] relative whitespace-nowrap">
              job-winning resume
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-cyan-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="transparent" strokeLinecap="round"/></svg>
            </span> in minutes
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            The first step to a better job? A better resume. Get yours in just a few clicks. Completely ATS-friendly and designed by experts.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-[#05A2FF] hover:bg-[#0486D3] text-white text-lg font-bold rounded-full transition-all shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 flex items-center justify-center gap-2">
              Create New Resume
            </Link>
            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 text-lg font-bold rounded-full transition-all flex items-center justify-center gap-2">
              Improve My Resume
            </Link>
          </div>
        </div>

        {/* Right: Visual Showcase */}
        <div className="flex-1 relative w-full max-w-lg lg:max-w-none mx-auto mt-10 lg:mt-0 z-10">
          {/* Main Document Graphic */}
          <div className="relative bg-white rounded-2xl shadow-2xl shadow-slate-200/80 border border-slate-100 p-8 aspect-[1/1.4] w-[80%] mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-500 ease-out flex flex-col">
            {/* Mock Header */}
            <div className="w-full h-24 bg-slate-50 mb-6 flex items-center gap-4 p-4 rounded-lg">
               <div className="w-16 h-16 bg-slate-200 rounded-full shrink-0" />
               <div className="flex-1">
                 <div className="h-4 w-3/4 bg-slate-300 rounded mb-2" />
                 <div className="h-3 w-1/2 bg-slate-200 rounded" />
               </div>
            </div>
            {/* Mock Body */}
            <div className="flex-1 flex gap-4">
               <div className="w-1/3 flex flex-col gap-3">
                 <div className="h-3 w-full bg-slate-200 rounded" />
                 <div className="h-2 w-5/6 bg-slate-100 rounded" />
                 <div className="h-2 w-4/6 bg-slate-100 rounded" />
                 <div className="h-3 w-full bg-slate-200 rounded mt-4" />
                 <div className="h-2 w-full bg-slate-100 rounded" />
                 <div className="h-2 w-full bg-slate-100 rounded" />
               </div>
               <div className="w-2/3 flex flex-col gap-3">
                 <div className="h-3 w-1/2 bg-slate-300 rounded" />
                 <div className="h-2 w-full bg-slate-100 rounded" />
                 <div className="h-2 w-full bg-slate-100 rounded" />
                 <div className="h-2 w-5/6 bg-slate-100 rounded" />
                 <div className="h-3 w-1/2 bg-slate-300 rounded mt-4" />
                 <div className="h-2 w-full bg-slate-100 rounded" />
                 <div className="h-2 w-full bg-slate-100 rounded" />
                 <div className="h-2 w-4/6 bg-slate-100 rounded" />
               </div>
            </div>
          </div>

          {/* Floating Badges */}
          <div className="absolute top-10 -left-8 bg-white py-3 px-5 rounded-2xl shadow-xl shadow-slate-200 border border-slate-50 flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
             <div className="bg-orange-100 text-orange-500 p-2 rounded-xl">
               <Sparkles size={20} className="fill-orange-500" />
             </div>
             <div>
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">AI-powered ideas:</p>
               <p className="text-sm font-semibold text-slate-800">Analyzed market trends...</p>
             </div>
          </div>

          <div className="absolute bottom-20 -right-8 bg-white py-3 px-5 rounded-2xl shadow-xl shadow-slate-200 border border-slate-50 flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
             <div className="bg-[#05A2FF]/10 text-[#05A2FF] p-2 rounded-xl">
               <CheckCircle2 size={24} strokeWidth={2.5} />
             </div>
             <span className="text-lg font-extrabold text-slate-800">ATS Perfect</span>
          </div>
          
          {/* Floating PDF/Word icons */}
          <div className="absolute top-1/2 -right-4 w-14 h-14 bg-red-50 rounded-2xl shadow-lg border border-red-100 flex items-center justify-center transform rotate-12">
            <span className="text-red-500 font-bold text-xs uppercase tracking-widest">PDF</span>
          </div>
          <div className="absolute bottom-0 left-4 w-14 h-14 bg-blue-50 rounded-2xl shadow-lg border border-blue-100 flex items-center justify-center transform -rotate-12">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">DOCX</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-slate-900 mb-16">
            Why use BetterCV's Resume Builder?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-white rounded-3xl shadow-lg border border-slate-100 flex items-center justify-center text-slate-800 mb-6 group hover:-translate-y-2 transition-transform duration-300">
                <LayoutTemplate size={36} strokeWidth={1.5} className="group-hover:text-[#05A2FF] transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Modern templates</h3>
              <p className="text-slate-600 leading-relaxed">
                Choose from 40+ professional templates for all jobs and experience levels.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-white rounded-3xl shadow-lg border border-slate-100 flex items-center justify-center text-slate-800 mb-6 group hover:-translate-y-2 transition-transform duration-300">
                <FileOutput size={36} strokeWidth={1.5} className="group-hover:text-[#05A2FF] transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">ATS-friendly resumes</h3>
              <p className="text-slate-600 leading-relaxed">
                Your resume will pass the software many companies use to screen applicants.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-white rounded-3xl shadow-lg border border-slate-100 flex items-center justify-center text-slate-800 mb-6 group hover:-translate-y-2 transition-transform duration-300">
                <FileEdit size={36} strokeWidth={1.5} className="group-hover:text-[#05A2FF] transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Pre-written content</h3>
              <p className="text-slate-600 leading-relaxed">
                Use ready-made content to save time and avoid the stress of writing from scratch.
              </p>
            </div>

          </div>

          <div className="mt-16 text-center">
            <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 bg-[#05A2FF] hover:bg-[#0486D3] text-white text-lg font-bold rounded-full transition-all shadow-xl shadow-blue-500/30 hover:-translate-y-1">
              Create My Resume
            </Link>
          </div>
        </div>
      </section>

      {/* Templates CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 -z-20" />
        {/* Subtle glowing ellipse */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-[#05A2FF] rounded-[100%] blur-[120px] opacity-20 -z-10 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Choose your <span className="text-[#05A2FF]">resume template</span>
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Explore 40+ modern templates designed to land you the interview.
          </p>
          <Link href="/templates" className="inline-flex items-center gap-2 px-8 py-4 bg-[#05A2FF] hover:bg-[#0486D3] text-white text-lg font-bold rounded-full transition-all shadow-lg shadow-blue-500/20 hover:-translate-y-1">
            View All Templates <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center text-slate-900 mb-12">
          Frequently Asked Questions
        </h2>
        
        <div className="flex flex-col">
          <FAQItem 
            question="What is BetterCV?" 
            answer="BetterCV is an online resume builder that helps you create a professional, ATS-friendly resume in just minutes. You’ll get structured templates, AI writing support, and tools that help your resume get noticed by employers." 
          />
          <FAQItem 
            question="Do I need any design or writing experience?" 
            answer="Not at all! Our intuitive builder handles all the formatting, and our AI suggestions provide ready-made phrasing for your work experience and skills. All you need to do is fill in the blanks." 
          />
          <FAQItem 
            question="What does ATS-friendly mean?" 
            answer="ATS stands for Applicant Tracking System. It's the software companies use to scan and filter resumes. Our templates are specifically coded to be easily read by these systems, ensuring your resume reaches human eyes." 
          />
          <FAQItem 
            question="Can I download my resume in PDF or Word?" 
            answer="Yes! Once you've completed your resume, you can download a pixel-perfect PDF document or a Word-compatible file ready to be emailed or uploaded to job boards." 
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50 grayscale">
            <FileText size={20} />
            <span className="text-xl font-bold tracking-tight">BetterCV</span>
          </div>
          <p className="text-slate-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} BetterCV. Crafted with precision.
          </p>
          <div className="flex gap-6 text-sm text-slate-500 font-medium">
            <Link href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-900 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

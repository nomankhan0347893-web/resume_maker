import React from 'react';
import { CoverLetterData } from '@/lib/types';
import { FileText, Building2, Calendar, User } from 'lucide-react';

interface CoverLetterEditorProps {
  data: CoverLetterData;
  onChange: (data: CoverLetterData) => void;
}

const Input = ({ label, value, onChange, placeholder, icon: Icon }: any) => (
  <div className="flex flex-col gap-1.5 mb-5 relative group">
    <label className="text-xs font-semibold text-slate-700">{label}</label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <Icon size={16} />
        </div>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full py-3 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-4 focus:ring-[#05A2FF]/10 transition-all placeholder:text-slate-400 shadow-sm ${Icon ? 'pl-10 pr-4' : 'px-4'}`}
      />
    </div>
  </div>
);

const TextArea = ({ label, value, onChange, placeholder, rows = 6 }: any) => (
  <div className="flex flex-col gap-1.5 mb-5 relative group">
    <label className="text-xs font-semibold text-slate-700">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-4 focus:ring-[#05A2FF]/10 transition-all placeholder:text-slate-400 resize-y shadow-sm"
    />
  </div>
);

export default function CoverLetterEditor({ data, onChange }: CoverLetterEditorProps) {
  const updateField = (field: keyof CoverLetterData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header Info */}
      <section>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-3">
           <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#05A2FF] font-bold text-sm">1</div>
           <h2 className="text-lg font-bold text-slate-900">Recipient Details</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-x-5 gap-y-2">
          <Input label="Recipient Name" value={data.recipientName} onChange={(v: string) => updateField('recipientName', v)} placeholder="John Smith" icon={User} />
          <Input label="Recipient Title" value={data.recipientTitle} onChange={(v: string) => updateField('recipientTitle', v)} placeholder="Hiring Manager" />
          <Input label="Company Name" value={data.companyName} onChange={(v: string) => updateField('companyName', v)} placeholder="Acme Corp" icon={Building2} />
          <Input label="Date" value={data.date} onChange={(v: string) => updateField('date', v)} placeholder="January 1, 2024" icon={Calendar} />
        </div>
      </section>

      {/* Body */}
      <section>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-3">
           <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#05A2FF] font-bold text-sm">2</div>
           <h2 className="text-lg font-bold text-slate-900">Letter Content</h2>
        </div>
        
        <Input label="Greeting" value={data.greeting} onChange={(v: string) => updateField('greeting', v)} placeholder="Dear Hiring Manager," />
        
        <TextArea 
          label="Body Paragraphs (Separate paragraphs with a blank line)" 
          value={data.bodyParagraphs.join('\n\n')} 
          onChange={(v: string) => updateField('bodyParagraphs', v.split('\n\n'))} 
          placeholder="I am writing to apply for..." 
          rows={12}
        />

        <Input label="Sign Off" value={data.signOff} onChange={(v: string) => updateField('signOff', v)} placeholder="Sincerely," />
      </section>
    </div>
  );
}

import React, { useRef, useState, useEffect } from 'react';
import { ResumeData, Experience, Education } from '@/lib/types';
import { ImageCropper } from './ImageCropper';
import { Plus, Trash2, Upload, X } from 'lucide-react';

interface EditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const Input = ({ label, value, onChange, placeholder }: any) => (
  <div className="flex flex-col gap-1.5 mb-5 relative group">
    <label className="text-xs font-semibold text-slate-700">{label}</label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-4 focus:ring-[#05A2FF]/10 transition-all placeholder:text-slate-400 shadow-sm"
    />
  </div>
);

const TextArea = ({ label, value, onChange, placeholder, rows = 3 }: any) => (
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

export const Editor: React.FC<EditorProps> = ({ data, onChange }) => {
  const [croppingImage, setCroppingImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [skillsInput, setSkillsInput] = useState(data.skills.join(', '));
  const [languagesInput, setLanguagesInput] = useState((data.languages || []).join(', '));
  const [hobbiesInput, setHobbiesInput] = useState((data.hobbies || []).join(', '));

  useEffect(() => {
    // Only update local input state if the parsed version differs from data.skills
    // This prevents wiping out trailing commas while the user is typing
    const parsedInput = skillsInput.split(',').map(s => s.trim()).filter(s => s);
    if (JSON.stringify(parsedInput) !== JSON.stringify(data.skills)) {
      setSkillsInput(data.skills.join(', '));
    }

    const parsedLang = languagesInput.split(',').map(s => s.trim()).filter(s => s);
    if (JSON.stringify(parsedLang) !== JSON.stringify(data.languages || [])) {
      setLanguagesInput((data.languages || []).join(', '));
    }

    const parsedHob = hobbiesInput.split(',').map(s => s.trim()).filter(s => s);
    if (JSON.stringify(parsedHob) !== JSON.stringify(data.hobbies || [])) {
      setHobbiesInput((data.hobbies || []).join(', '));
    }
  }, [data.skills, data.languages, data.hobbies]);

  const updateField = (field: keyof ResumeData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setCroppingImage(reader.result as string);
      reader.readAsDataURL(file);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const addExperience = () => {
    const newExp: Experience = { id: Date.now().toString(), title: '', company: '', location: '', startDate: '', endDate: '', points: [''] };
    updateField('experience', [...data.experience, newExp]);
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const newExp = [...data.experience];
    newExp[index] = { ...newExp[index], [field]: value };
    updateField('experience', newExp);
  };

  const removeExperience = (index: number) => {
    updateField('experience', data.experience.filter((_, i) => i !== index));
  };

  const addEducation = () => {
    const newEdu: Education = { id: Date.now().toString(), degree: '', school: '', year: '' };
    updateField('education', [...data.education, newEdu]);
  };

  const updateEducation = (index: number, field: keyof Education, value: any) => {
    const newEdu = [...data.education];
    newEdu[index] = { ...newEdu[index], [field]: value };
    updateField('education', newEdu);
  };

  const removeEducation = (index: number) => {
    updateField('education', data.education.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col gap-10">
      {croppingImage && (
        <ImageCropper
          imageSrc={croppingImage}
          onClose={() => setCroppingImage(null)}
          onCropComplete={(b64) => {
            updateField('photoBase64', b64);
            setCroppingImage(null);
          }}
        />
      )}

      {/* Basic Info */}
      <section>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-3">
           <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#05A2FF] font-bold text-sm">1</div>
           <h2 className="text-lg font-bold text-slate-900">Personal Details</h2>
        </div>
        
        <div className="mb-6">
          <label className="text-xs font-semibold text-slate-700 block mb-2">Profile Image</label>
          <div className="flex items-center gap-4">
            {data.photoBase64 ? (
              <div className="relative w-20 h-20 overflow-hidden rounded-full border-4 border-white shadow-lg group cursor-pointer">
                <img src={data.photoBase64} alt="Profile" className="w-full h-full object-cover transition-all" />
                <button onClick={() => updateField('photoBase64', undefined)} className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <X className="text-white" size={20} />
                </button>
              </div>
            ) : (
              <button onClick={() => fileInputRef.current?.click()} className="w-20 h-20 rounded-full bg-slate-50 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:text-[#05A2FF] hover:border-[#05A2FF] hover:bg-blue-50 transition-all group">
                <Upload size={18} className="mb-1 group-hover:-translate-y-0.5 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Upload</span>
              </button>
            )}
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
          </div>
        </div>

        <Input label="Full Name" value={data.name} onChange={(v: string) => updateField('name', v)} placeholder="Jane Doe" />
        <Input label="Contact Line" value={data.contact} onChange={(v: string) => updateField('contact', v)} placeholder="jane@example.com | (555) 123-4567 | New York, NY" />
        <TextArea label="Professional Summary" value={data.summary} onChange={(v: string) => updateField('summary', v)} placeholder="Brief overview of your career and goals..." />
        
        <div className="flex flex-col gap-1.5 mb-5 relative group">
          <label className="text-xs font-semibold text-slate-700">Core Competencies (Comma separated)</label>
          <input
            type="text"
            value={skillsInput}
            onChange={(e) => {
              setSkillsInput(e.target.value);
              updateField('skills', e.target.value.split(',').map(s => s.trim()).filter(s => s));
            }}
            placeholder="React, TypeScript, Node.js..."
            className="px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-4 focus:ring-[#05A2FF]/10 transition-all placeholder:text-slate-400 shadow-sm"
          />
        </div>
      </section>

      {/* Experience */}
      <section>
        <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#05A2FF] font-bold text-sm">2</div>
            <h2 className="text-lg font-bold text-slate-900">Experience</h2>
          </div>
          <button onClick={addExperience} className="text-sm flex items-center gap-1.5 font-bold text-[#05A2FF] hover:bg-blue-50 px-3 py-1.5 rounded-full transition-colors">
            <Plus size={16} /> Add Position
          </button>
        </div>
        
        <div className="flex flex-col gap-6">
          {data.experience.map((exp, index) => (
            <div key={exp.id} className="p-6 bg-white border border-slate-200 rounded-2xl relative group transition-all shadow-sm hover:shadow-md hover:border-[#05A2FF]/30">
              <button onClick={() => removeExperience(index)} className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white border border-slate-200 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 hover:border-red-200 shadow-md z-10">
                <Trash2 size={14} />
              </button>
              <div className="grid grid-cols-2 gap-x-5 gap-y-2">
                <Input label="Job Title" value={exp.title} onChange={(v: string) => updateExperience(index, 'title', v)} placeholder="Software Engineer" />
                <Input label="Company" value={exp.company} onChange={(v: string) => updateExperience(index, 'company', v)} placeholder="Acme Corp" />
                <Input label="Date Range" value={`${exp.startDate} - ${exp.endDate}`} onChange={(v: string) => {
                  const [start, ...endParts] = v.split('-');
                  const newExp = [...data.experience];
                  newExp[index] = {
                    ...newExp[index],
                    startDate: start?.trim() || '',
                    endDate: endParts.join('-')?.trim() || ''
                  };
                  updateField('experience', newExp);
                }} placeholder="Jan 2020 - Present" />
                <Input label="Location" value={exp.location} onChange={(v: string) => updateExperience(index, 'location', v)} placeholder="Remote" />
              </div>
              <div className="mt-2">
                <TextArea 
                  label="Responsibilities & Achievements" 
                  value={exp.points.join('\n')} 
                  onChange={(v: string) => updateExperience(index, 'points', v.split('\n'))} 
                  placeholder="Developed key features...&#10;Led a team of..." 
                  rows={4} 
                />
              </div>
            </div>
          ))}
          {data.experience.length === 0 && <p className="text-sm font-medium text-slate-400 text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">No experience added yet.</p>}
        </div>
      </section>

      {/* Education */}
      <section>
        <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#05A2FF] font-bold text-sm">3</div>
            <h2 className="text-lg font-bold text-slate-900">Education</h2>
          </div>
          <button onClick={addEducation} className="text-sm flex items-center gap-1.5 font-bold text-[#05A2FF] hover:bg-blue-50 px-3 py-1.5 rounded-full transition-colors">
            <Plus size={16} /> Add Degree
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {data.education.map((edu, index) => (
            <div key={edu.id} className="p-6 bg-white border border-slate-200 rounded-2xl relative group transition-all shadow-sm hover:shadow-md hover:border-[#05A2FF]/30">
              <button onClick={() => removeEducation(index)} className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white border border-slate-200 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 hover:border-red-200 shadow-md z-10">
                <Trash2 size={14} />
              </button>
              <div className="grid grid-cols-2 gap-x-5 gap-y-2">
                <Input label="Degree / Program" value={edu.degree} onChange={(v: string) => updateEducation(index, 'degree', v)} placeholder="B.S. Computer Science" />
                <Input label="School / University" value={edu.school} onChange={(v: string) => updateEducation(index, 'school', v)} placeholder="State University" />
                <div className="col-span-2">
                  <Input label="Date Range" value={edu.year} onChange={(v: string) => updateEducation(index, 'year', v)} placeholder="2018 - 2022" />
                </div>
              </div>
            </div>
          ))}
          {data.education.length === 0 && <p className="text-sm font-medium text-slate-400 text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">No education added yet.</p>}
        </div>
      </section>

      {/* Optional Info */}
      <section>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-3">
           <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#05A2FF] font-bold text-sm">4</div>
           <h2 className="text-lg font-bold text-slate-900">Optional Info</h2>
        </div>
        <p className="text-xs text-slate-500 mb-4">Leave these fields blank if you don't want them to appear on your resume.</p>

        <div className="flex flex-col gap-1.5 mb-5 relative group">
          <label className="text-xs font-semibold text-slate-700">Languages (Comma separated)</label>
          <input
            type="text"
            value={languagesInput}
            onChange={(e) => {
              setLanguagesInput(e.target.value);
              updateField('languages', e.target.value.split(',').map(s => s.trim()).filter(s => s));
            }}
            placeholder="English, Spanish, French..."
            className="px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-4 focus:ring-[#05A2FF]/10 transition-all placeholder:text-slate-400 shadow-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5 mb-5 relative group">
          <label className="text-xs font-semibold text-slate-700">Hobbies & Interests (Comma separated)</label>
          <input
            type="text"
            value={hobbiesInput}
            onChange={(e) => {
              setHobbiesInput(e.target.value);
              updateField('hobbies', e.target.value.split(',').map(s => s.trim()).filter(s => s));
            }}
            placeholder="Photography, Hiking, Reading..."
            className="px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:border-[#05A2FF] focus:bg-white focus:ring-4 focus:ring-[#05A2FF]/10 transition-all placeholder:text-slate-400 shadow-sm"
          />
        </div>
      </section>
    </div>
  );
};

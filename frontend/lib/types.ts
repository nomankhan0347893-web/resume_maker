export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  points: string[];
  jobTitle?: string; // Subagent compat
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  year: string;
  endDate?: string; // Subagent compat
  graduationDate?: string; // Subagent compat
}

export interface ResumeData {
  name: string;
  contact: string;
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  languages: string[];
  hobbies: string[];
  photoBase64?: string;
  jobTitle?: string; // Subagent compat
  address?: string; // Subagent compat
}

export type TemplateType = 'DarkProfessional' | 'BoldSidebar' | 'CorporateNavy' | 'Minimal' | 'ModernHeader' | 'ClassicSidebar' | 'ElegantGold' | 'CleanSplit' | 'LightBlueHeader' | 'DarkTimeline' | 'ElegantBoxed' | 'NavyBorder' | 'TealBanner' | 'BlockySidebar' | 'SlantedTeal' | 'MinimalistGold' | 'NavyHeader' | 'BlueCircle' | 'DarkSlate' | 'BlueRibbon' | 'CoralDashes' | 'SlateGeometric' | 'TealRounded' | 'DarkActor' | 'ChefElegance' | 'KhakiSplit' | 'AtsOptimized';

export interface ColorPalette {
  name: string;
  primary: string;
  secondary: string;
  text: string;
  background: string;
  primaryText: string;
}

export const PALETTES: ColorPalette[] = [
  { name: 'Vibrant Yellow', primary: '#FACC15', secondary: '#111827', text: '#111827', background: '#FFFFFF', primaryText: '#111827' },
  { name: 'Deep Navy', primary: '#1E3A8A', secondary: '#3B82F6', text: '#1E40AF', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Midnight Charcoal', primary: '#1A1A1A', secondary: '#3B82F6', text: '#F3F4F6', background: '#111827', primaryText: '#FFFFFF' },
  { name: 'Crimson Slate', primary: '#991B1B', secondary: '#B91C1C', text: '#1F2937', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Emerald White', primary: '#064E3B', secondary: '#047857', text: '#1F2937', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Slate & Gold', primary: '#334155', secondary: '#D97706', text: '#1E293B', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Charcoal & Rose', primary: '#27272A', secondary: '#E11D48', text: '#18181B', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Teal & Mint', primary: '#0F766E', secondary: '#14B8A6', text: '#134E4A', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Violet & Lavender', primary: '#6D28D9', secondary: '#8B5CF6', text: '#4C1D95', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Forest & Sand', primary: '#14532D', secondary: '#D4D4D8', text: '#166534', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Ocean Blue', primary: '#0369A1', secondary: '#0EA5E9', text: '#0C4A6E', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Sunset Orange', primary: '#C2410C', secondary: '#F97316', text: '#7C2D12', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Dark Slate', primary: '#0F172A', secondary: '#475569', text: '#020617', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Royal Purple', primary: '#4338CA', secondary: '#6366F1', text: '#312E81', background: '#FFFFFF', primaryText: '#FFFFFF' },
  { name: 'Mocha Brown', primary: '#713F12', secondary: '#A16207', text: '#451A03', background: '#FFFFFF', primaryText: '#FFFFFF' }
];

export interface CoverLetterData {
  recipientName: string;
  recipientTitle: string;
  companyName: string;
  date: string;
  greeting: string;
  bodyParagraphs: string[];
  signOff: string;
  fullName?: string; // Subagent compat
  jobTitle?: string; // Subagent compat
  contact?: string; // Subagent compat
  recipientCompany?: string; // Subagent compat
  recipientAddress?: string; // Subagent compat
  closing?: string; // Subagent compat
  name?: string; // Subagent compat
  address?: string; // Subagent compat
}

export const INITIAL_COVER_LETTER_DATA: CoverLetterData = {
  recipientName: 'Hiring Manager',
  recipientTitle: '',
  companyName: 'Acme Corp',
  date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
  greeting: 'Dear Hiring Manager,',
  bodyParagraphs: [
    'I am writing to express my strong interest in the open position at your company. With my background and skills, I am confident I would be a great fit for your team.',
    'In my previous roles, I have consistently delivered high-quality results and contributed to the success of my department. I am eager to bring my expertise to your organization and help achieve your goals.',
    'Thank you for considering my application. I look forward to the opportunity to discuss how I can contribute to your team.'
  ],
  signOff: 'Sincerely,'
};

export const INITIAL_DATA: ResumeData = {
  name: 'John Doe',
  contact: 'john.doe@example.com | (555) 123-4567 | San Francisco, CA',
  summary: 'Passionate software engineer with over 5 years of experience developing scalable web applications. Proven ability to lead teams and deliver complex projects on time.',
  skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL'],
  languages: ['English', 'Spanish'],
  hobbies: ['Photography', 'Hiking', 'Open Source Contributing'],
  experience: [
    {
      id: '1',
      title: 'Senior Frontend Engineer',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      startDate: 'Jan 2021',
      endDate: 'Present',
      points: [
        'Led the frontend development of a high-traffic SaaS platform using Next.js and Tailwind CSS.',
        'Improved rendering performance by 40% through code splitting and memoization.',
        'Mentored 3 junior developers and established best practices for code reviews.',
      ],
    },
    {
      id: '2',
      title: 'Software Developer',
      company: 'Web Solutions LLC',
      location: 'New York, NY',
      startDate: 'Jun 2018',
      endDate: 'Dec 2020',
      points: [
        'Developed and maintained RESTful APIs using Node.js and Express.',
        'Integrated third-party payment gateways like Stripe.',
        'Migrated legacy jQuery codebase to React components.',
      ],
    },
  ],
  education: [
    {
      id: '1',
      degree: 'B.S. in Computer Science',
      school: 'University of California, Berkeley',
      year: '2014 - 2018',
    },
  ],
};

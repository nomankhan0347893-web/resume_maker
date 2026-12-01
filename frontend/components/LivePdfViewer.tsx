"use client";

import React, { useState, useEffect } from 'react';
import { PDFViewer, pdf } from '@react-pdf/renderer';
import { ResumeData, CoverLetterData, ColorPalette, TemplateType } from '@/lib/types';
import { 
  DarkProfessionalTemplate, BoldSidebarTemplate, CorporateNavyTemplate, MinimalTemplate,
  ModernHeaderTemplate, ClassicSidebarTemplate, ElegantGoldTemplate, CleanSplitTemplate, LightBlueHeaderTemplate,
  DarkTimelineTemplate, ElegantBoxedTemplate, NavyBorderTemplate, TealBannerTemplate, BlockySidebarTemplate,
  DarkProfessionalCoverLetter, BoldSidebarCoverLetter, CorporateNavyCoverLetter, MinimalCoverLetter,
  ModernHeaderCoverLetter, ClassicSidebarCoverLetter, ElegantGoldCoverLetter, CleanSplitCoverLetter, LightBlueHeaderCoverLetter,
  DarkTimelineCoverLetter, ElegantBoxedCoverLetter, NavyBorderCoverLetter, TealBannerCoverLetter, BlockySidebarCoverLetter
} from './PdfTemplates';
import { 
  SlantedTealResume, MinimalistGoldResume, NavyHeaderResume, BlueCircleResume, DarkSlateResume,
  SlantedTealCoverLetter, MinimalistGoldCoverLetter, NavyHeaderCoverLetter, BlueCircleCoverLetter, DarkSlateCoverLetter
} from './PdfTemplatesBatch3';
import {
  BlueRibbonResume, CoralDashesResume, SlateGeometricResume, TealRoundedResume, DarkActorResume,
  BlueRibbonCoverLetter, CoralDashesCoverLetter, SlateGeometricCoverLetter, TealRoundedCoverLetter, DarkActorCoverLetter
} from './PdfTemplatesBatch4';
import {
  KhakiSplitResume,
  KhakiSplitCoverLetter
} from './PdfTemplatesBatch5';
import { AtsOptimizedResume, AtsOptimizedCoverLetter } from './PdfTemplatesBatch6';
import { Download } from 'lucide-react';

interface LivePdfViewerProps {
  template: TemplateType;
  data: ResumeData;
  coverLetterData: CoverLetterData;
  color: ColorPalette;
  mode: 'resume' | 'cover_letter';
  isThumbnail?: boolean;
}

function LivePdfViewer({ template, data, coverLetterData, color, mode, isThumbnail = false }: LivePdfViewerProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="w-full h-full flex items-center justify-center bg-white text-slate-400 text-sm font-semibold uppercase tracking-wider">Initializing Preview...</div>;
  }

  const getTemplate = () => {
    if (mode === 'resume') {
      switch (template) {
        case 'DarkProfessional': return <DarkProfessionalTemplate data={data} colors={color} />;
        case 'BoldSidebar': return <BoldSidebarTemplate data={data} colors={color} />;
        case 'CorporateNavy': return <CorporateNavyTemplate data={data} colors={color} />;
        case 'Minimal': return <MinimalTemplate data={data} colors={color} />;
        case 'ModernHeader': return <ModernHeaderTemplate data={data} colors={color} />;
        case 'ClassicSidebar': return <ClassicSidebarTemplate data={data} colors={color} />;
        case 'ElegantGold': return <ElegantGoldTemplate data={data} colors={color} />;
        case 'CleanSplit': return <CleanSplitTemplate data={data} colors={color} />;
        case 'LightBlueHeader': return <LightBlueHeaderTemplate data={data} colors={color} />;
        case 'DarkTimeline': return <DarkTimelineTemplate data={data} colors={color} />;
        case 'ElegantBoxed': return <ElegantBoxedTemplate data={data} colors={color} />;
        case 'NavyBorder': return <NavyBorderTemplate data={data} colors={color} />;
        case 'TealBanner': return <TealBannerTemplate data={data} colors={color} />;
        case 'BlockySidebar': return <BlockySidebarTemplate data={data} colors={color} />;
        case 'SlantedTeal': return <SlantedTealResume data={data} color={color} />;
        case 'MinimalistGold': return <MinimalistGoldResume data={data} color={color} />;
        case 'NavyHeader': return <NavyHeaderResume data={data} color={color} />;
        case 'BlueCircle': return <BlueCircleResume data={data} color={color} />;
        case 'DarkSlate': return <DarkSlateResume data={data} color={color} />;
        case 'BlueRibbon': return <BlueRibbonResume data={data} color={color} />;
        case 'CoralDashes': return <CoralDashesResume data={data} color={color} />;
        case 'SlateGeometric': return <SlateGeometricResume data={data} color={color} />;
        case 'TealRounded': return <TealRoundedResume data={data} color={color} />;
        case 'DarkActor': return <DarkActorResume data={data} color={color} />;
        case 'KhakiSplit': return <KhakiSplitResume data={data} color={color} />;
        case 'AtsOptimized': return <AtsOptimizedResume data={data} color={color} />;
        default: return <CorporateNavyTemplate data={data} colors={color} />;
      }
    } else {
      switch (template) {
        case 'DarkProfessional': return <DarkProfessionalCoverLetter data={coverLetterData} colors={color} />;
        case 'BoldSidebar': return <BoldSidebarCoverLetter data={coverLetterData} colors={color} />;
        case 'CorporateNavy': return <CorporateNavyCoverLetter data={coverLetterData} colors={color} />;
        case 'Minimal': return <MinimalCoverLetter data={coverLetterData} colors={color} />;
        case 'ModernHeader': return <ModernHeaderCoverLetter data={coverLetterData} colors={color} />;
        case 'ClassicSidebar': return <ClassicSidebarCoverLetter data={coverLetterData} colors={color} />;
        case 'ElegantGold': return <ElegantGoldCoverLetter data={coverLetterData} colors={color} />;
        case 'CleanSplit': return <CleanSplitCoverLetter data={coverLetterData} colors={color} />;
        case 'LightBlueHeader': return <LightBlueHeaderCoverLetter data={coverLetterData} colors={color} />;
        case 'DarkTimeline': return <DarkTimelineCoverLetter data={coverLetterData} colors={color} />;
        case 'ElegantBoxed': return <ElegantBoxedCoverLetter data={coverLetterData} colors={color} />;
        case 'NavyBorder': return <NavyBorderCoverLetter data={coverLetterData} colors={color} />;
        case 'TealBanner': return <TealBannerCoverLetter data={coverLetterData} colors={color} />;
        case 'BlockySidebar': return <BlockySidebarCoverLetter data={coverLetterData} colors={color} />;
        case 'SlantedTeal': return <SlantedTealCoverLetter data={coverLetterData} color={color} />;
        case 'MinimalistGold': return <MinimalistGoldCoverLetter data={coverLetterData} color={color} />;
        case 'NavyHeader': return <NavyHeaderCoverLetter data={coverLetterData} color={color} />;
        case 'BlueCircle': return <BlueCircleCoverLetter data={coverLetterData} color={color} />;
        case 'DarkSlate': return <DarkSlateCoverLetter data={coverLetterData} color={color} />;
        case 'BlueRibbon': return <BlueRibbonCoverLetter data={coverLetterData} color={color} />;
        case 'CoralDashes': return <CoralDashesCoverLetter data={coverLetterData} color={color} />;
        case 'SlateGeometric': return <SlateGeometricCoverLetter data={coverLetterData} color={color} />;
        case 'TealRounded': return <TealRoundedCoverLetter data={coverLetterData} color={color} />;
        case 'DarkActor': return <DarkActorCoverLetter data={coverLetterData} color={color} />;
        case 'KhakiSplit': return <KhakiSplitCoverLetter data={coverLetterData} color={color} />;
        case 'AtsOptimized': return <AtsOptimizedCoverLetter data={coverLetterData} color={color} />;
        default: return <CorporateNavyCoverLetter data={coverLetterData} colors={color} />;
      }
    }
  };

  const handleDownload = async () => {
    const doc = getTemplate();
    const asPdf = pdf(doc);
    const blob = await asPdf.toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    
    if (mode === 'resume') {
      a.download = `resume_${data.name.replace(/\s+/g, '_').toLowerCase()}.pdf`;
    } else {
      a.download = `cover_letter_${coverLetterData.recipientName.replace(/\s+/g, '_').toLowerCase()}.pdf`;
    }
    
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`flex flex-col h-full w-full bg-slate-100 relative ${isThumbnail ? '' : 'rounded-2xl overflow-hidden shadow-xl border border-slate-200'}`}>
      {!isThumbnail && (
        <div className="bg-white border-b border-slate-200 p-4 flex justify-between items-center z-10">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#05A2FF] animate-pulse" />
            Live Preview {color ? color.primary + ' / ' + color.secondary : 'no color'}
          </h3>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-2 bg-[#05A2FF] hover:bg-[#0486D3] text-white text-sm font-bold rounded-full transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5"
          >
            <Download size={16} />
            Export PDF
          </button>
        </div>
      )}
      
      {/* Viewer Container */}
      <div className={`flex-1 w-full bg-slate-100 ${isThumbnail ? 'pointer-events-none' : ''}`}>
        <PDFViewer width="100%" height="100%" className="border-none" showToolbar={false}>
          {getTemplate()}
        </PDFViewer>
      </div>
    </div>
  );
}

export default React.memo(LivePdfViewer);

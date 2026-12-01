import React, { useState } from 'react';
import PdfViewer from '@/components/PdfViewer';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';

/**
 * Dashboard page – authenticated users can paste resume & cover‑letter markdown,
 * generate PDFs via the FastAPI `/export-pdf` endpoint, and preview them client‑side.
 */
export default function Dashboard() {
  const [resumeText, setResumeText] = useState('# John Doe\n\n## Experience\n- Software Engineer at Acme Corp\n- 3 years');
  const [coverText, setCoverText] = useState('Dear Hiring Manager,\n\nI am excited to apply...');
  const [loading, setLoading] = useState(false);
  const [resumePdf, setResumePdf] = useState('');
  const [coverPdf, setCoverPdf] = useState('');

  const generatePdfs = async () => {
    setLoading(true);
    try {
      const resp = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/export-pdf`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resume_text: resumeText,
          cover_letter_text: coverText,
          candidate_name: 'John Doe',
        }),
      });
      if (!resp.ok) throw new Error('Failed to generate PDFs');
      const data = await resp.json();
      setResumePdf(`data:application/pdf;base64,${data.resume_pdf_base64}`);
      setCoverPdf(`data:application/pdf;base64,${data.cover_letter_pdf_base64}`);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SignedIn>
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#0a0f2c] to-[#1a2745] text-gray-100 p-4">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <UserButton />
        </header>
        <main className="flex-1 flex flex-col gap-6">
          {/* Markdown Input Section */}
          <section className="bg-[#0f1a2a] p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-2">Resume Markdown</h2>
            <textarea
              className="w-full h-32 p-2 mb-4 bg-[#1a2735] text-gray-100 rounded"
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
            />
            <h2 className="text-xl font-semibold mb-2">Cover Letter Markdown</h2>
            <textarea
              className="w-full h-24 p-2 mb-4 bg-[#1a2735] text-gray-100 rounded"
              value={coverText}
              onChange={e => setCoverText(e.target.value)}
            />
            <button
              onClick={generatePdfs}
              disabled={loading}
              className="px-5 py-2 bg-[#ffb400] text-black font-semibold rounded hover:opacity-90 transition"
            >
              {loading ? 'Generating…' : 'Generate PDFs'}
            </button>
          </section>

          {/* PDF Preview Sections */}
          {resumePdf && (
            <section>
              <h3 className="text-lg font-medium mb-2">Resume Preview</h3>
              <PdfViewer base64Pdf={resumePdf} />
            </section>
          )}
          {coverPdf && (
            <section>
              <h3 className="text-lg font-medium mb-2">Cover Letter Preview</h3>
              <PdfViewer base64Pdf={coverPdf} />
            </section>
          )}
        </main>
      </div>
    </SignedIn>
  );
}

/**
 * Unauthenticated view – prompt the user to sign in.
 */
export function Page() {
  return (
    <SignedOut>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-gray-100">
        <h2 className="text-2xl mb-4">Please sign in to access your dashboard</h2>
        <SignInButton mode="modal" />
      </div>
    </SignedOut>
  );
}

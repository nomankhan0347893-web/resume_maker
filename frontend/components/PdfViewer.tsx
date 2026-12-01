"use client";

import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Ensure PDF worker is loaded from unpkg (which reliably hosts the latest versions and .mjs extensions)
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

/**
 * PdfViewer renders a base64‑encoded PDF string.
 * It displays the first page by default and provides simple navigation.
 */
interface PdfViewerProps {
  /** Base64‑encoded PDF data (data:application/pdf;base64,...) */
  base64Pdf: string;
}

const PdfViewer: React.FC<PdfViewerProps> = ({ base64Pdf }) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };

  const goPrev = () => setPageNumber(prev => Math.max(prev - 1, 1));
  const goNext = () => setPageNumber(prev => Math.min(prev + 1, numPages));

  // Strip possible data URL prefix
  const base64 = base64Pdf.replace(/^data:application\/pdf;base64,/, "");

  return (
    <div className="flex flex-col items-center space-y-4">
      <Document
        file={{ data: atob(base64) }}
        onLoadSuccess={onDocumentLoadSuccess}
        loading={<p className="text-gray-400">Loading PDF…</p>}
        error={<p className="text-red-500">Failed to load PDF.</p>}
      >
        <Page pageNumber={pageNumber} className="shadow-lg" />
      </Document>
      {numPages > 1 && (
        <div className="flex gap-4 mt-2">
          <button
            onClick={goPrev}
            disabled={pageNumber <= 1}
            className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-gray-200">
            Page {pageNumber} of {numPages}
          </span>
          <button
            onClick={goNext}
            disabled={pageNumber >= numPages}
            className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PdfViewer;

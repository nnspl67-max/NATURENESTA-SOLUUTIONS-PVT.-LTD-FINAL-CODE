import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Logo } from './Logo';
import navbarLogoImage from '../assets/optimized/navbar_logo.webp';
import { X, Download, ExternalLink, FileText, Loader2 } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

const BROCHURE_PDF_PATH = '/assets/aistudio/Naturenesta_Brochure_Edited__1__4a263af1.pdf';

interface PdfPageCanvasProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  totalPages: number;
}

const PdfPageCanvas: React.FC<PdfPageCanvasProps> = ({ pdfDoc, pageNumber, totalPages }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
  const [isRendered, setIsRendered] = useState(false);

  useEffect(() => {
    if (shouldRender) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldRender]);

  useEffect(() => {
    if (!shouldRender) return;

    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
        const baseScale = isMobile ? 1.25 : 1.5;
        const viewport = page.getViewport({ scale: baseScale });
        const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
        const outputScale = Math.min(dpr, isMobile ? 1.5 : 2);

        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);

        const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined;

        renderTask = page.render({
          canvas,
          viewport,
          transform,
        });

        await renderTask.promise;
        if (!cancelled) {
          setIsRendered(true);
        }
      } catch (err) {
        if (!cancelled && err instanceof Error && err.name !== 'RenderingCancelledException') {
          console.error(`Failed to render brochure page ${pageNumber}:`, err);
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, shouldRender]);

  return (
    <div ref={containerRef} className="space-y-1.5">
      <div
        className={`rounded-xl overflow-hidden shadow-md bg-white ${
          !isRendered ? 'min-h-[320px] sm:min-h-[460px] flex items-center justify-center' : ''
        }`}
      >
        {!isRendered && (
          <span className="text-xs font-semibold text-[#6B7280]">
            Loading page {pageNumber}...
          </span>
        )}
        <canvas
          ref={canvasRef}
          className={`w-full h-auto ${isRendered ? 'block' : 'hidden'}`}
          aria-label={`Brochure page ${pageNumber} of ${totalPages}`}
        />
      </div>
      <div className="text-center text-xs font-semibold text-[#55606E]">
        Page {pageNumber} of {totalPages}
      </div>
    </div>
  );
};

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ isOpen, onClose }) => {
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    setIsLoading(true);
    setLoadError(false);

    const loadingTask = pdfjsLib.getDocument({ url: BROCHURE_PDF_PATH });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setIsLoading(false);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error('Failed to load brochure PDF:', err);
          setLoadError(true);
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
      loadingTask.destroy();
      setPdfDoc(null);
      setNumPages(0);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="brochure-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C3848]/65 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="neu-extruded bg-[#E0E5EC] rounded-[32px] p-6 sm:p-8 max-w-4xl w-full max-h-[92vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close brochure modal"
          className="absolute top-6 right-6 w-11 h-11 rounded-2xl neu-btn-secondary flex items-center justify-center text-[#3D4852] hover:text-[#FF434F] transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Corporate Brochure Viewer */}
        <div className="space-y-5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#C4CBD6]/50">
            <Logo size="md" imgClassName="w-[45px]" logoSrc={navbarLogoImage} useReferenceTextStyle isLink={false} />
            <div className="text-left sm:text-right">
              <div className="ml-0 mr-[48px] text-xs font-bold uppercase tracking-widest text-[#FF434F] flex items-center gap-1.5 sm:justify-end">
                <FileText className="w-3.5 h-3.5" />
                <span>Company Profile Brochure</span>
              </div>
              <div className="mr-[51px] text-xs text-[#6B7280]">
                Official PDF • {numPages > 0 ? `${numPages} Pages` : '11 Pages'}
              </div>
            </div>
          </div>

          {/* Embedded PDF Page Viewer */}
          <div className="neu-inset p-3 sm:p-4 rounded-2xl bg-[#D7DDE6] h-[60vh] sm:h-[68vh] overflow-y-auto space-y-5">
            {isLoading && (
              <div className="h-full flex flex-col items-center justify-center gap-3 text-[#3D4852]">
                <Loader2 className="w-8 h-8 text-[#FF434F] animate-spin" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Loading Company Brochure...
                </span>
              </div>
            )}

            {loadError && !isLoading && (
              <div className="h-full flex flex-col items-center justify-center gap-3 text-center px-4">
                <FileText className="w-10 h-10 text-[#FF434F]" />
                <p className="text-sm font-semibold text-[#2C3848]">
                  Unable to preview brochure inline.
                </p>
                <a
                  href={BROCHURE_PDF_PATH}
                  download="Naturenesta_Soluutions_Brochure.pdf"
                  className="neu-btn-primary px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Brochure PDF</span>
                </a>
              </div>
            )}

            {!isLoading && !loadError && pdfDoc && (
              Array.from({ length: numPages }, (_, idx) => (
                <PdfPageCanvas
                  key={idx + 1}
                  pdfDoc={pdfDoc}
                  pageNumber={idx + 1}
                  totalPages={numPages}
                />
              ))
            )}
          </div>

          {/* Download / View Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#C4CBD6]/50">
            <div className="text-xs text-[#6B7280]">
              Official Inquiries: <strong className="text-[#3D4852]">info@naturenesta.com</strong>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={BROCHURE_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial neu-btn-secondary px-5 py-3 rounded-2xl text-xs font-bold uppercase flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4 text-[#FF434F]" />
                <span>Open PDF</span>
              </a>

              <a
                href={BROCHURE_PDF_PATH}
                download="Naturenesta_Soluutions_Brochure.pdf"
                className="flex-1 sm:flex-initial neu-btn-primary px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

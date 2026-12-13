'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { PDFDocumentLoadingTask } from 'pdfjs-dist';
import 'pdfjs-dist/web/pdf_viewer.css';
import { Download, FileText, Loader2 } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const CV_FILE = '/Abdullah_Helmy_Shaheen_CV.pdf';
const CV_PREVIEW_URL = '/api/cv-preview';

export const CVViewer: React.FC = () => {
  const { isEn } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [containerWidth, setContainerWidth] = useState<number>(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let timer: number | null = null;
    const updateWidth = () => {
      const nextWidth = Math.max(260, el.clientWidth - 32);
      setContainerWidth((prev) => (Math.abs(prev - nextWidth) > 12 ? nextWidth : prev));
    };

    updateWidth();
    const observer = new ResizeObserver(() => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(updateWidth, 150);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer !== null) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!containerWidth || !pagesRef.current) return;

    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;

    const renderPdf = async () => {
      try {
        setStatus('loading');
        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

        const response = await fetch(CV_PREVIEW_URL);
        if (!response.ok) {
          throw new Error(`Failed to fetch CV: ${response.status}`);
        }
        const buffer = await response.arrayBuffer();
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        const pdfDoc = await loadingTask.promise;
        if (cancelled || !pagesRef.current) return;

        const pagesContainer = pagesRef.current;
        pagesContainer.innerHTML = '';

        const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2.5), 3);
        const maxPageWidth = Math.min(containerWidth, 900);

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          if (cancelled) return;
          const page = await pdfDoc.getPage(pageNum);
          const unscaledViewport = page.getViewport({ scale: 1 });
          const scale = maxPageWidth / unscaledViewport.width;
          const viewport = page.getViewport({ scale });

          const pageWrapper = document.createElement('div');
          pageWrapper.className =
            'relative mx-auto rounded-lg bg-white shadow-sm border border-[#E5EAEE] overflow-hidden';
          pageWrapper.style.width = `${Math.floor(viewport.width)}px`;
          pageWrapper.style.height = `${Math.floor(viewport.height)}px`;
          pageWrapper.style.setProperty('--scale-factor', String(scale));

          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          if (!context) continue;

          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          canvas.className = 'block';

          const renderContext = {
            canvasContext: context,
            canvas,
            viewport,
            transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
          };

          await page.render(renderContext).promise;
          if (cancelled) return;
          pageWrapper.appendChild(canvas);

          const textLayerDiv = document.createElement('div');
          textLayerDiv.className = 'textLayer';
          pageWrapper.appendChild(textLayerDiv);

          const textContent = await page.getTextContent();
          if (cancelled) return;
          const textLayer = new pdfjsLib.TextLayer({
            textContentSource: textContent,
            container: textLayerDiv,
            viewport,
          });
          await textLayer.render();
          if (cancelled) return;

          const annotations = await page.getAnnotations();
          if (cancelled) return;

          for (const annot of annotations) {
            if (annot.subtype !== 'Link') continue;
            const href = annot.url || annot.unsafeUrl;
            if (!href) continue;

            const [x1, y1] = viewport.convertToViewportPoint(annot.rect[0], annot.rect[1]);
            const [x2, y2] = viewport.convertToViewportPoint(annot.rect[2], annot.rect[3]);
            const left = Math.min(x1, x2);
            const top = Math.min(y1, y2);
            const width = Math.abs(x2 - x1);
            const height = Math.abs(y2 - y1);

            const link = document.createElement('a');
            link.href = href;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.ariaLabel = href;
            link.title = href;
            link.className =
              'absolute z-[3] rounded-xs hover:bg-[#35B5DC]/15 transition-colors cursor-pointer';
            link.style.left = `${left}px`;
            link.style.top = `${top}px`;
            link.style.width = `${width}px`;
            link.style.height = `${height}px`;
            pageWrapper.appendChild(link);
          }

          pagesContainer.appendChild(pageWrapper);
        }

        if (!cancelled) {
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, [containerWidth]);

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-xl bg-[#35B5DC]/10 text-[#249EC4] flex items-center justify-center">
            <FileText size={22} />
          </span>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#173B5D]">
              {isEn ? 'Curriculum Vitae' : 'السيرة الذاتية'}
            </h1>
            <p className="text-sm text-[#687785]">
              {isEn ? 'Preview the CV or download a copy.' : 'استعرض السيرة الذاتية أو نزّل نسخة منها.'}
            </p>
          </div>
        </div>

        <a
          href={CV_FILE}
          download="Abdullah_Helmy_Shaheen_CV.pdf"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#173B5D] text-white font-bold text-sm hover:bg-[#23527F] transition-colors"
        >
          <Download size={17} aria-hidden="true" />
          <span>{isEn ? 'Download CV' : 'تنزيل الـ CV'}</span>
        </a>
      </div>

      <div
        ref={containerRef}
        className="relative h-[75dvh] min-h-[480px] overflow-y-auto rounded-2xl border border-[#D8E0E3] bg-[#F1F4F6] shadow-sm p-4"
      >
        {status === 'loading' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#687785] bg-[#F1F4F6]/85 z-10">
            <Loader2 size={28} className="animate-spin text-[#249EC4]" aria-hidden="true" />
            <span className="text-sm font-medium">
              {isEn ? 'Loading CV...' : 'جاري تحميل السيرة الذاتية...'}
            </span>
          </div>
        )}

        {status === 'error' && (
          <div className="h-full flex flex-col items-center justify-center gap-3 text-center px-4">
            <p className="text-sm text-[#687785]">
              {isEn
                ? 'Unable to preview the CV here. You can download it directly.'
                : 'تعذّر عرض السيرة الذاتية هنا. يمكنك تنزيلها مباشرة.'}
            </p>
            <a
              href={CV_FILE}
              download="Abdullah_Helmy_Shaheen_CV.pdf"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#173B5D] text-white font-bold text-sm hover:bg-[#23527F] transition-colors"
            >
              <Download size={17} aria-hidden="true" />
              <span>{isEn ? 'Download CV' : 'تنزيل الـ CV'}</span>
            </a>
          </div>
        )}

        <div ref={pagesRef} className="space-y-4" />
      </div>
    </section>
  );
};

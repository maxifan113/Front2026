import { useCallback } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { createRoot } from 'react-dom/client';
import { SlidePreview } from '../../components/slidePreview/SlidePreview.js';
import type { Presentation } from '../../types/presentations.js';

export function usePdfExport() {
  const exportToPdf = useCallback(async (presentation: Presentation) => {
    const hiddenContainer = document.createElement('div');
    hiddenContainer.style.position = 'absolute';
    hiddenContainer.style.left = '-9999px';
    hiddenContainer.style.top = '0';
    hiddenContainer.style.width = '1000px';
    hiddenContainer.style.height = '562.5px';
    document.body.appendChild(hiddenContainer);

    const root = createRoot(hiddenContainer);

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [1000, 562.5],
    });

    try {
      for (let i = 0; i < presentation.slides.length; i++) {
        const slide = presentation.slides[i];

        await new Promise<void>((resolve) => {
          root.render(
            <div
              style={{
                width: '1000px',
                height: '562.5px',
                position: 'relative',
                overflow: 'hidden',
                background: '#fff',
              }}
            >
              <SlidePreview slide={slide} />
            </div>
          );
          setTimeout(resolve, 500);
        });

        const slideElement = hiddenContainer.querySelector('div');
        if (!slideElement) continue;

        const canvas = await html2canvas(slideElement as HTMLElement, {
          scale: 2,
          useCORS: true,
        });
        const imgData = canvas.toDataURL('image/jpeg', 0.9);

        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, 0, 1000, 562.5);
      }

      pdf.save(`${presentation.name}.pdf`);
    } catch (error) {
      console.error('Ошибка при экспорте PDF:', error);
    } finally {
      root.unmount();
      document.body.removeChild(hiddenContainer);
    }
  }, []);

  return { exportToPdf };
}
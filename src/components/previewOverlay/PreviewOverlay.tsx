import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js';
import { SlidePreview } from '../slidePreview/SlidePreview.js';
import { Button } from '../button/Button.js';
import styles from './PreviewOverlay.module.css';

function PreviewOverlay({ onClose }: { onClose: () => void }) {
  const presentation = useAppSelector((state) => state.presentation.presentation);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slidesCount = presentation?.slides.length ?? 0;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(prev + 1, slidesCount - 1));
      }
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, slidesCount]);

  if (!presentation) return null;

  const currentSlide = presentation.slides[currentIndex];
  if (!currentSlide) return null;

  return (
    <div className={styles.overlay}>
      <button className={styles.closeBtn} onClick={onClose}>Закрыть</button>

      <div className={styles.slideContainer}>
        <SlidePreview slide={currentSlide} />
      </div>

      <div className={styles.navigation}>
        <Button 
          text="Назад" 
          onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))} 
        />
        
        <span className={styles.counter}>
          {currentIndex + 1} / {presentation.slides.length}
        </span>

        <Button 
          text="Далее" 
          onClick={() => setCurrentIndex((prev) => Math.min(prev + 1, presentation.slides.length - 1))} 
        />
      </div>
    </div>
  );
}

export { PreviewOverlay };
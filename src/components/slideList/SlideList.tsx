import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js';
import { setActiveSlide } from '../../store/slices/presentationSlice.js';
import { SlidePreview } from '../slidePreview/SlidePreview.js';
import styles from './SlideList.module.css';

function SlideList() {
  const dispatch = useAppDispatch();
  const slides = useAppSelector((state) => state.presentation.presentation?.slides ?? []);
  const activeSlideId = useAppSelector((state) => state.presentation.presentation?.activeSlideId);

  const handleSlideClick = useCallback((slideId: string) => {
    dispatch(setActiveSlide(slideId));
  }, [dispatch]);

  if (slides.length === 0) return null;

  return (
    <div className={styles.slideList}>
      {slides.map((slide, index) => {
        const isActive = slide.id === activeSlideId;

        return (
          <div
            key={slide.id}
            className={`${styles.slideItem} ${isActive ? styles.active : ''}`}
            onClick={() => handleSlideClick(slide.id)}
          >
            <span className={styles.slideNumber}>{index + 1}</span>
            <div className={styles.slideMini}>
              <div style={{
                transform: 'scale(0.25)',
                transformOrigin: 'top left',
                width: '400%',
                height: '400%',
              }}>
                <SlidePreview slide={slide} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { SlideList };
import { dispatch } from '../../index.js';
import { setActiveSlide } from '../../functions/slides.js';
import { SlidePreview } from '../slidePreview/SlidePreview.js';
import type { Presentation } from '../../types/presentations.js';
import styles from './SlideList.module.css';

type SlideListProp = {
  presentation: Presentation
};

function SlideList({presentation}: SlideListProp) {
  function handleSlideClick(slideId: string) {
    dispatch<string>(setActiveSlide, slideId)
  };

  return (
    <div className={styles.slideList}>
      {presentation.slides.map((slide, index) => {
        const isActive = slide.id === presentation.activeSlideId;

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
                height: '400%'
              }}>
                <SlidePreview slide={slide} />  
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export { SlideList }
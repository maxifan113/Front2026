import { useAppDispatch } from '../../store/hooks.js'
import { setActiveSlide} from '../../store/slices/presentationSlice.js';
import { SlidePreview } from '../slidePreview/SlidePreview.js';
import type { Presentation } from '../../types/presentations.js';
import styles from './SlideList.module.css';

type SlideListProp = {
  presentation: Presentation
};

function SlideList({presentation}: SlideListProp) {
  const dispatch = useAppDispatch();
  function handleSlideClick(slideId: string) {
    dispatch(setActiveSlide(slideId))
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
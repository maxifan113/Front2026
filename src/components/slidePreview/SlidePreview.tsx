import type { Slide } from '../../types/slide.js';
import { SlideObject } from '../slideObject/SlideObject.js';
import styles from './SlidePreview.module.css';

type SlidePreviewProps = {
  slide: Slide;
  selectСontentIds?: string[];
  onSelect?: (ids: string[]) => void;
  onDragStart?: (e: React.MouseEvent, objectId: string) => void;
  onResizeStart?: (e: React.MouseEvent, objectId: string) => void;
  draftPositions?: { id: string; x: number; y: number }[]; 
};

function SlidePreview({ slide, selectСontentIds = [], onSelect, onDragStart, onResizeStart, draftPositions = [] }: SlidePreviewProps) {
  const backgroundStyle: React.CSSProperties = {};

  if (slide.background.type === 'color') {
    backgroundStyle.backgroundColor = slide.background.value;
  } else if (slide.background.type === 'img') {
    backgroundStyle.backgroundImage = `url(${slide.background.src})`;
    backgroundStyle.backgroundSize = 'cover';
    backgroundStyle.backgroundPosition = 'center';
  } else if (slide.background.type === 'gradient') {
    const angle = slide.background.angle ?? 180;
    backgroundStyle.backgroundImage = `linear-gradient(${angle}deg, ${slide.background.colors.join(', ')})`;
  }

  function handleContainerClick(event: React.MouseEvent) {
    if (event.target === event.currentTarget && onSelect) {
      onSelect([]);
    }
  }

  function handleObjectClick(e: React.MouseEvent, objectId: string) {
    e.stopPropagation();
    if (!onSelect) return;

    if (e.ctrlKey) {
      if (selectСontentIds.includes(objectId)) {
        onSelect(selectСontentIds.filter(id => id !== objectId));
      } else {
        onSelect([...selectСontentIds, objectId]);
      }
    } else {
      if (selectСontentIds.length < 2) onSelect([objectId]);
    }
  }

  return (
    <div className={styles.preview} style={backgroundStyle} onClick={handleContainerClick} id="active-slide-preview">
      {slide.objects.map((obj) => {
        const draft = draftPositions.find(p => p.id === obj.id);
        
        const displayObject = draft ? { ...obj, x: draft.x, y: draft.y } : obj;
        
        return (
          <SlideObject 
            key={obj.id} 
            object={displayObject}  // 👈 рендерим с черновиком!
            isSelected={selectСontentIds.includes(obj.id)}
            onClick={(e) => handleObjectClick(e, obj.id)}
            onMouseDown={(e) => { if (onDragStart) onDragStart(e, obj.id) }}
            onResizeStart={onResizeStart}
          />
        );
      })}
    </div>
  );
}

export { SlidePreview };
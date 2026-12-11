import { useState, useEffect, useRef } from 'react';
import styles from './Workspace.module.css';
import { SlidePreview } from '../slidePreview/SlidePreview.js';
import { SlideProperties } from '../slideProperties/SlideProperties.js';
import { ObjectProperties } from '../objectProperties/ObjectProperties.js';
import type { Presentation} from '../../index.js';
import { useDrag, useResize, useDeleteObject } from '../../index.js';


type WorkspaceProps = {
  presentation: Presentation;
};

function WorkSpace({ presentation }: WorkspaceProps) {
  const activeSlide = presentation.slides.find((s) => s.id === presentation.activeSlideId) ?? null;
  const [selectСontentIds, setSelectContentIds] = useState<string[]>([]);

  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectContentIds([]);
  }, [activeSlide?.id]);

  const { handleDragStart } = useDrag(activeSlide, selectСontentIds);
  const { handleResizeStart } = useResize(activeSlide);
  useDeleteObject(activeSlide, selectСontentIds, setSelectContentIds);

  if (!activeSlide) {
    return (
      <div className={styles.emptyWorkspace}>
        <p>Нет активного слайда</p>
      </div>
    )
  }

 return (
    <div className={styles.workspaceContainer}>
      <div className={styles.mainEditor}>
        <div className={styles.previewArea} ref={previewRef}>
          <SlidePreview 
            slide={activeSlide} 
            selectСontentIds={selectСontentIds}
            onSelect={setSelectContentIds}
            onDragStart={handleDragStart}
            onResizeStart={handleResizeStart}
          />
        </div>
        <SlideProperties slide={activeSlide} />
      </div>
      <div className={styles.sidebar}>
        <ObjectProperties slide={activeSlide} selectedIds={selectСontentIds} />
      </div>
    </div>
  )
}

export { WorkSpace };
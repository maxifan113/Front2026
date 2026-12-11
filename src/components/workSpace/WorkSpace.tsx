import { useEffect, useRef } from 'react';
import styles from './Workspace.module.css';
import { SlidePreview } from '../slidePreview/SlidePreview.js';
import { SlideProperties } from '../slideProperties/SlideProperties.js';
import { ObjectProperties } from '../objectProperties/ObjectProperties.js';
import type { Presentation } from '../../types/presentations.js';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js';
import { setSelectedObjects } from '../../store/slices/presentationSlice.js';
import { useDrag, useResize, useDeleteObject } from '../../index.js';


type WorkspaceProps = {
  presentation: Presentation;
};

function WorkSpace({ presentation }: WorkspaceProps) {
  const dispatch = useAppDispatch();
  const selectСontentIds = useAppSelector((state) => state.presentation.selectedObjectIds);
  const activeSlide = presentation.slides.find((s) => s.id === presentation.activeSlideId) ?? null;
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dispatch(setSelectedObjects([]));
  }, [activeSlide?.id, dispatch]);

  const { handleDragStart } = useDrag(activeSlide, selectСontentIds);
  const { handleResizeStart } = useResize(activeSlide);
  useDeleteObject(activeSlide, selectСontentIds, (ids) => dispatch(setSelectedObjects(ids)));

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
            onSelect={(ids) => dispatch(setSelectedObjects(ids))}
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
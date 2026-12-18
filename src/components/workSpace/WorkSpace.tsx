import { useEffect, useRef } from 'react';
import styles from './Workspace.module.css';
import { SlidePreview } from '../slidePreview/SlidePreview.js';
import { SlideProperties } from '../slideProperties/SlideProperties.js';
import { ObjectProperties } from '../objectProperties/ObjectProperties.js';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js';
import { setSelectedObjects } from '../../store/slices/presentationSlice.js';
import { useDrag, useResize, useDeleteObject } from '../../index.js';

function WorkSpace() {
  const dispatch = useAppDispatch();
  const activeSlide = useAppSelector((state) => {
    const p = state.presentation.presentation;
    return p?.slides.find((s) => s.id === p.activeSlideId) ?? null;
  });
  const selectСontentIds = useAppSelector((state) => state.presentation.selectedObjectIds);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dispatch(setSelectedObjects([]));
  }, [activeSlide?.id, dispatch]);

const { handleDragStart, draftPositions } = useDrag(activeSlide, selectСontentIds);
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
            draftPositions={draftPositions}
          />
        </div>
        <SlideProperties/>
      </div>
      <div className={styles.sidebar}>
        <ObjectProperties/>
      </div>
    </div>
  )
}

export { WorkSpace };
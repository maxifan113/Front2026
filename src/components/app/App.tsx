import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js';
import { setPreviewMode } from '../../store/slices/presentationSlice.js';
import { useHistoryUI } from '../../store/hooks/useHistoryUI.js';
import { WorkSpace } from '../workSpace/WorkSpace.js';
import { SlideList } from '../slideList/SlideList.js';
import { ToolBar } from '../toolBar/ToolBar.js';
import { PreviewOverlay } from '../previewOverlay/PreviewOverlay.js';
import styles from './App.module.css';

function App() {
  const dispatch = useAppDispatch();
  
  const presentation = useAppSelector((state) => state.presentation.presentation);
  const isPreview = useAppSelector((state) => state.presentation.isPreviewMode);
  
  const { canUndo, canRedo, onUndo, onRedo } = useHistoryUI();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        onUndo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        onRedo();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onUndo, onRedo]);

  if (!presentation) {
    return <div className={styles.loading}>Загрузка...</div>;
  }

  if (isPreview) {
    return (
      <PreviewOverlay 
        presentation={presentation} 
        onClose={() => dispatch(setPreviewMode(false))}
      />
    );
  }

  return (
    <div className={styles.app}>
      <ToolBar 
        presentation={presentation} 
        canUndo={canUndo} 
        canRedo={canRedo} 
        onUndo={onUndo} 
        onRedo={onRedo} 
      />
      <div className={styles.mainArea}>
        <SlideList presentation={presentation} />
        <WorkSpace presentation={presentation} />
      </div>
    </div>
  );
}

export { App };
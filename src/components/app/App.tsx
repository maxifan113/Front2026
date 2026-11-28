import { useEffect, useState } from 'react';
import { useHistoryUI } from '../../hooks/useHistory.js';
import { getCurrentPresentationState, addEditorChangeHandler, getPrevievMode, setPreviewMode } from '../../editor.js';
import type { Presentation } from '../../index.js';
import { WorkSpace } from '../workSpace/WorkSpace.js';
import { SlideList } from '../slideList/SlideList.js';
import { ToolBar } from '../toolBar/ToolBar.js';
import { PreviewOverlay } from '../previewOverlay/PreviewOverlay.js';
import styles from './App.module.css';

function App() {
  const [presentation, setPresentation] = useState<Presentation | null>(getCurrentPresentationState());
  const [isPreview, setIsPreviev] = useState<boolean>(getPrevievMode())
  const { canUndo, canRedo, onUndo, onRedo } = useHistoryUI();

  useEffect( () => {
    const unSubscribe = addEditorChangeHandler(() => {
      setPresentation(getCurrentPresentationState());
      setIsPreviev(getPrevievMode())
    });

    return unSubscribe
  }, []);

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

  if (!presentation) return <div className = {styles.loading}>Loading...</div>;
  
  if (isPreview) {
    return (
      <PreviewOverlay 
        presentation={presentation} 
        onClose={() => setPreviewMode(false)} 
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

export { App }
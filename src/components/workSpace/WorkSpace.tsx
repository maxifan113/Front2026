import { useState, useEffect, useRef } from 'react';
import styles from './Workspace.module.css';
import { SlidePreview } from '../slidePreview/SlidePreview.js';
import { SlideProperties } from '../slideProperties/SlideProperties.js';
import { ObjectProperties } from '../objectProperties/ObjectProperties.js';
import type { Presentation, DeleteObjectParams, MoveObjectParams, ResizeObjectParams } from '../../index.js';
import { removeObjectFromSlide, dispatch, moveObjectInSlide, resizeObjectInSlide } from '../../index.js';


type WorkspaceProps = {
  presentation: Presentation;
};

function WorkSpace({ presentation }: WorkspaceProps) {
  const activeSlide = presentation.slides.find((s) => s.id === presentation.activeSlideId) ?? null;
  const [selectСontentIds, setSelectContentIds] = useState<string[]>([]);

  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    mouseX: number;
    mouseY: number;
    objects: { id: string; x: number; y: number }[];
  } | null>(null);

const [isResizing, setIsResizing] = useState(false);
const resizeStartRef = useRef<{
  mouseX: number;
  mouseY: number;
  objectId: string;
  startWidth: number;
  startHeight: number;
} | null>(null);

  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectContentIds([]);
  }, [activeSlide?.id]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectСontentIds.length > 0 && activeSlide) {
        selectСontentIds.forEach(id => {
          dispatch<DeleteObjectParams>(removeObjectFromSlide, { slideId: activeSlide.id, objectId: id })
        });
        setSelectContentIds([])
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectСontentIds, activeSlide?.id]);

  useEffect(() => {
    if (!isDragging || !activeSlide) return;

    function handleMouseMove(e: MouseEvent) {
      if (!dragStartRef.current) return;
      
      const dx = e.clientX - dragStartRef.current.mouseX;
      const dy = e.clientY - dragStartRef.current.mouseY;

      dragStartRef.current.objects.forEach((obj) => {
        dispatch<MoveObjectParams>(moveObjectInSlide, {
          slideId: activeSlide!.id,
          objectId: obj.id,
          newX: obj.x + dx,
          newY: obj.y + dy,
        })
      })
    }

    function handleMouseUp() {
      setIsDragging(false);
      dragStartRef.current = null
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp)
    };
  }, [isDragging, activeSlide?.id]);

  useEffect(() => {
  if (!isResizing || !activeSlide) return;

  function handleMouseMove(e: MouseEvent) {
    if (!resizeStartRef.current) return;

    const dx = e.clientX - resizeStartRef.current.mouseX;
    const dy = e.clientY - resizeStartRef.current.mouseY;

    const newWidth = Math.max(30, resizeStartRef.current.startWidth + dx);
    const newHeight = Math.max(30, resizeStartRef.current.startHeight + dy);

    dispatch<ResizeObjectParams>(resizeObjectInSlide, {
      slideId: activeSlide!.id,
      objectId: resizeStartRef.current.objectId,
      newWidth,
      newHeight
    })
  }

  function handleMouseUp() {
    setIsResizing(false);
    resizeStartRef.current = null
  }

  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', handleMouseUp);

  return () => {
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp)
  }
}, [isResizing, activeSlide?.id]);

  function handleDragStart(e: React.MouseEvent) {
    const objectsData = activeSlide!.objects
      .filter((obj) => selectСontentIds.includes(obj.id))
      .map((obj) => ({ id: obj.id, x: obj.x, y: obj.y }));

    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      objects: objectsData,
    };

    setIsDragging(true)
  }

function handleResizeStart(e: React.MouseEvent, objectId: string) {
  if (!activeSlide) return;

  const obj = activeSlide.objects.find(o => o.id === objectId);
  if (!obj) return;

  resizeStartRef.current = {
    mouseX: e.clientX,
    mouseY: e.clientY,
    objectId,
    startWidth: obj.width,
    startHeight: obj.height,
  };
  setIsResizing(true)
}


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
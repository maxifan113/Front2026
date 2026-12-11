import { useState, useEffect, useRef } from 'react';
import { dispatch, resizeObjectInSlide } from '../index.js';
import type { Slide, ResizeObjectParams } from '../index.js';

export function useResize(slide: Slide | null) {
  const [isResizing, setIsResizing] = useState(false);
  const resizeStartRef = useRef<{
    mouseX: number;
    mouseY: number;
    objectId: string;
    startWidth: number;
    startHeight: number
  } | null>(null);

  useEffect(() => {
  if (!isResizing || !slide) return;

  function handleMouseMove(e: MouseEvent) {
    if (!resizeStartRef.current || !slide) return;

    const dx = e.clientX - resizeStartRef.current.mouseX;
    const dy = e.clientY - resizeStartRef.current.mouseY;

    const newWidth = Math.max(30, resizeStartRef.current.startWidth + dx);
    const newHeight = Math.max(30, resizeStartRef.current.startHeight + dy);

    dispatch<ResizeObjectParams>(resizeObjectInSlide, {
      slideId: slide!.id,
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
}, [isResizing, slide?.id]);

function handleResizeStart(e: React.MouseEvent, objectId: string) {
  if (!slide) return;

  const obj = slide.objects.find(o => o.id === objectId);
  if (!obj) return;

  resizeStartRef.current = {
    mouseX: e.clientX,
    mouseY: e.clientY,
    objectId,
    startWidth: obj.width,
    startHeight: obj.height
  };
  setIsResizing(true)
};

  return { handleResizeStart }

}
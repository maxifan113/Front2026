import { useState, useEffect, useRef } from 'react';
import { useAppDispatch } from '../hooks.js'; 
import { moveObjectInSlide } from '../slices/presentationSlice.js'; 
import type { Slide } from '../../types/slide.js';

export function useDrag(slide: Slide | null, selectСontentIds: string[]) {
  const dispatch = useAppDispatch(); 
  
  const [isDragging, setIsDragging] = useState(false);
  
  const dragStartRef = useRef<{
    mouseX: number;
    mouseY: number;
    objects: { id: string; x: number; y: number }[]
  } | null>(null);

  useEffect(() => {
    if (!isDragging || !slide) return;

    function handleMouseMove(e: MouseEvent) {
      if (!dragStartRef.current || !slide) return;
      
      const dx = e.clientX - dragStartRef.current.mouseX;
      const dy = e.clientY - dragStartRef.current.mouseY;

      dragStartRef.current.objects.forEach((obj) => {
        dispatch(moveObjectInSlide({
          slideId: slide.id,
          objectId: obj.id,
          newX: obj.x + dx,
          newY: obj.y + dy
        }));
      });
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
  }, [isDragging, slide?.id, dispatch]); 

  function handleDragStart(e: React.MouseEvent) {
    if (!slide) return;
    const objectsData = slide.objects
      .filter((obj) => selectСontentIds.includes(obj.id))
      .map((obj) => ({ id: obj.id, x: obj.x, y: obj.y }));

    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      objects: objectsData,
    };

    setIsDragging(true);
  }

  return { handleDragStart };
}
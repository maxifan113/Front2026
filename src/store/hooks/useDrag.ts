import { useState, useEffect, useRef } from 'react';
import { useAppDispatch } from '../hooks.js';
import { moveObjectInSlide } from '../slices/presentationSlice.js';
import type { Slide } from '../../types/slide.js';

type DraftPosition = { id: string; x: number; y: number };

export function useDrag(slide: Slide | null, selectedIds: string[]) {
  const dispatch = useAppDispatch();
  const [isDragging, setIsDragging] = useState(false);
  
  const [draftPositions, setDraftPositions] = useState<DraftPosition[]>([]);
  
  const dragStartRef = useRef<{
    mouseX: number;
    mouseY: number;
    objects: DraftPosition[];
  } | null>(null);

  useEffect(() => {
    if (!isDragging || !slide) return;

    function handleMouseMove(e: MouseEvent) {
      if (!dragStartRef.current) return;

      const dx = e.clientX - dragStartRef.current.mouseX;
      const dy = e.clientY - dragStartRef.current.mouseY;

      const newPositions = dragStartRef.current.objects.map(obj => ({
        id: obj.id,
        x: obj.x + dx,
        y: obj.y + dy,
      }));
      setDraftPositions(newPositions);
    }

    function handleMouseUp() {
      if (dragStartRef.current && draftPositions.length > 0) {
        draftPositions.forEach(pos => {
          dispatch(moveObjectInSlide({
            slideId: slide!.id,
            objectId: pos.id,
            newX: pos.x,
            newY: pos.y,
          }));
        });
      }
      
      setIsDragging(false);
      setDraftPositions([]);
      dragStartRef.current = null;
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, slide, draftPositions, dispatch]);

  function handleDragStart(e: React.MouseEvent) {
    if (!slide) return;

    const objectsData = slide.objects
      .filter(obj => selectedIds.includes(obj.id))
      .map(obj => ({ id: obj.id, x: obj.x, y: obj.y }));

    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      objects: objectsData,
    };
    setDraftPositions(objectsData);
    setIsDragging(true);
  }

  return { handleDragStart, draftPositions };
}
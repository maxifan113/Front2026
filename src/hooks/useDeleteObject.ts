import { useEffect } from 'react';
import { dispatch, removeObjectFromSlide } from '../index.js';
import type { Slide, DeleteObjectParams } from '../index.js';

export function useDeleteObject(slide: Slide | null, selectСontentIds: string[], setSelectContentIds: (ids: string[]) => void) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectСontentIds.length > 0 && slide) {
        selectСontentIds.forEach(id => {
          dispatch<DeleteObjectParams>(removeObjectFromSlide, { slideId: slide.id, objectId: id })
        });
        setSelectContentIds([])
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectСontentIds, slide?.id])
}
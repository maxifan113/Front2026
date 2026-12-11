import { useEffect } from 'react';
import { useAppDispatch } from '../hooks.js'; 
import { removeObjectFromSlide } from '../slices/presentationSlice.js'; 
import type { Slide } from '../../index.js';

export function useDeleteObject(slide: Slide | null, selectСontentIds: string[], setSelectContentIds: (ids: string[]) => void) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectСontentIds.length > 0 && slide) {
        selectСontentIds.forEach(id => {
          dispatch(removeObjectFromSlide({ slideId: slide.id, objectId: id }))
        });
        setSelectContentIds([])
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectСontentIds, slide?.id, dispatch])
}
import { useEffect } from 'react';
import { useAppDispatch } from '../hooks.js'; 
import { removeObjectFromSlide } from '../slices/presentationSlice.js'; 
import type { Slide } from '../../index.js';

export function useDeleteObject(slide: Slide | null, selectedIds : string[], setSelectContentIds: (ids: string[]) => void) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;

      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedIds .length > 0 && slide) {
        e.preventDefault();
        dispatch(removeObjectFromSlide({ slideId: slide.id, objectIds: selectedIds  }))
        setSelectContentIds([])
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIds , slide, dispatch, setSelectContentIds]);
}
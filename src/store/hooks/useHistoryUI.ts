import { useAppDispatch, useAppSelector } from '../hooks.js';
import { undo, redo } from '../slices/historySlice.js';
import { setPresentation } from '../slices/presentationSlice.js';

export function useHistoryUI() {
  const dispatch = useAppDispatch();
  const { past, future } = useAppSelector((state) => state.history);
  const currentPresentation = useAppSelector((state) => state.presentation.presentation);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  const handleUndo = () => {
    if (!canUndo || !currentPresentation) return;
    
    const previous = past[past.length - 1];
    
    dispatch(undo(currentPresentation));
    
    dispatch(setPresentation(previous));
  };

  const handleRedo = () => {
    if (!canRedo || !currentPresentation) return;
    
    const next = future[0];
    dispatch(redo());
    dispatch(setPresentation(next));
  };

  return { canUndo, canRedo, onUndo: handleUndo, onRedo: handleRedo };
}
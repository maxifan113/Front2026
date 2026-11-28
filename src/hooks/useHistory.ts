import { useState, useEffect, useCallback } from 'react';
import { undo, redo, getCanUndo, getCanRedo, addEditorChangeHandler } from '../editor.js';

export function useHistoryUI() {
  const [canUndo, setCanUndo] = useState(getCanUndo());
  const [canRedo, setCanRedo] = useState(getCanRedo());

  useEffect(() => {
    const unsubscribe = addEditorChangeHandler(() => {
      setCanUndo(getCanUndo());
      setCanRedo(getCanRedo());
    });
    return unsubscribe;
  }, []);

  const onUndo = useCallback(() => undo(), []);
  const onRedo = useCallback(() => redo(), []);

  return { canUndo, canRedo, onUndo, onRedo };
}
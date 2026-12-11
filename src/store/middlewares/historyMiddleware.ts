import type { Middleware } from '@reduxjs/toolkit';
import type { RootState } from '../types.js';
import { pushHistory } from '../slices/historySlice.js';

const ignoreActions = [
  'presentation/setPresentation',
  'presentation/setActiveSlide',
  'presentation/setSelectedObjects',
  'presentation/toggleSelectObject',
  'presentation/clearSelection',
  'presentation/setPreviewMode',
  'history/undo',
  'history/redo',
  'history/pushHistory'
];

export const historyMiddleware: Middleware = (store) => (next) => (action: any) => {
  if (ignoreActions.includes(action.type)) {
    return next(action);
  }

  if (action.type.startsWith('presentation/')) {
    const state = store.getState() as RootState;
    const currentPresentation = state.presentation.presentation;

    if (currentPresentation) {
      store.dispatch(pushHistory(currentPresentation));
    }
  }

  return next(action)
}
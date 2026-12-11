import type { PresentationState } from './slices/presentationSlice.js';
import type { HistoryState } from './slices/historySlice.js';

export interface RootState {
  presentation: PresentationState;
  history: HistoryState;
}

export type AppDispatch = any;
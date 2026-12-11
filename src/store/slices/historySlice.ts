import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Presentation } from '../../types/presentations.js';

export interface HistoryState {
  past: Presentation[];
  future: Presentation[];
}

const initialState: HistoryState = {
  past: [],
  future: [],
};

 const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    pushHistory: (state, action: PayloadAction<Presentation>) => {
      state.past.push(action.payload);
      state.future = []
    },
    undo: (state, action: PayloadAction<Presentation>) => {
      if (state.past.length === 0) return;
      const previous = state.past.pop()!;
      state.future.unshift(action.payload)
    },
    redo: (state) => {
      if (state.future.length === 0) return;
      const next = state.future.shift()!;
      state.past.push(next)
    }
  }
});

export const { pushHistory, undo, redo } = historySlice.actions;
export default historySlice.reducer
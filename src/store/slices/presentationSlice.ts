import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { 
  Presentation, 
  MoveSlideParams, 
  DeleteObjectParams, 
  MoveObjectParams, 
  AddImageParams, 
  AddTextParams, 
  ClearBgParams, 
  ResizeObjectParams, 
  SetBgColorParams, 
  SetBgGradientParams, 
  SetBgImageParams, 
  UpdateTextStyleParams 
} from '../../index.js';

import { 
  addSlide as addSlideFn,
  removeSlides as removeSlidesFn,
  moveSlide as moveSlideFn,
  duplicateSlide as duplicateSlideFn,
  removeObjectFromSlide as removeObjFromSlideFn,
  moveObjectInSlide as moveObjInSlideFn,
  resizeObjectInSlide as resizeObjInSlideFn,
  addTextToCurrentSlide as addTextToSlideFn,
  addImageToCurrentSlide as addImageToSlideFn,
  updateTextStyleInSlide as updateTextStyleFn,
  updateSlideBackgroundColor as updateBgColorFn,
  updateSlideBackgroundImage as updateBgImageFn,
  updateSlideBackgroundGradient as updateBgGradientFn,
  washSlideBackground as washBgFn,
  setActiveSlide as setActiveSlideFn,
  updatePresentationName as updateNameFn
} from '../../index.js';

export interface PresentationState {
  presentation: Presentation | null;
  selectedObjectIds: string[];
  isPreviewMode: boolean;
}

const initialState: PresentationState = {
  presentation: null,
  selectedObjectIds: [],
  isPreviewMode: false,
};

export const presentationSlice = createSlice({
  name: 'presentation',
  initialState,
  reducers: {
    setPresentation: (state, action: PayloadAction<Presentation>) => {
      state.presentation = action.payload;
      state.selectedObjectIds = [];
    },
    updatePresentationName: (state, action: PayloadAction<string>) => {
      if (state.presentation) { state.presentation = updateNameFn(state.presentation, action.payload) }
    },
    addSlide: (state, action: PayloadAction<string | undefined>) => {
      if (state.presentation) { state.presentation = addSlideFn(state.presentation, action.payload) }
    },
    removeSlide: (state, action: PayloadAction<string>) => {
      if (state.presentation) { state.presentation = removeSlidesFn(state.presentation, action.payload) }
    },
    moveSlide: (state, action: PayloadAction<MoveSlideParams>) => {
      if (state.presentation) { state.presentation = moveSlideFn(state.presentation, action.payload) }
    },
    setActiveSlide: (state, action: PayloadAction<string>) => {
      if (state.presentation) {
        state.presentation = setActiveSlideFn(state.presentation, action.payload);
        state.selectedObjectIds = [];
      }
    },
    duplicateSlide: (state, action: PayloadAction<string>) => {
      if (state.presentation) { state.presentation = duplicateSlideFn(state.presentation, action.payload) }
    },

    removeObjectFromSlide: (state, action: PayloadAction<DeleteObjectParams>) => {
      if (!state.presentation) return;
      state.presentation = removeObjFromSlideFn(state.presentation, action.payload);
      const removed = new Set(action.payload.objectIds);
      state.selectedObjectIds = state.selectedObjectIds.filter(id => !removed.has(id));
    },
    moveObjectInSlide: (state, action: PayloadAction<MoveObjectParams>) => {
      if (state.presentation) { state.presentation = moveObjInSlideFn(state.presentation, action.payload) }
    },
    resizeObjectInSlide: (state, action: PayloadAction<ResizeObjectParams>) => {
      if (state.presentation) { state.presentation = resizeObjInSlideFn(state.presentation, action.payload) }
    },
    addTextToCurrentSlide: (state, action: PayloadAction<AddTextParams>) => {
      if (state.presentation) { state.presentation = addTextToSlideFn(state.presentation, action.payload) }
    },
    addImageToCurrentSlide: (state, action: PayloadAction<AddImageParams>) => {
      if (state.presentation) { state.presentation = addImageToSlideFn(state.presentation, action.payload) }
    },
    updateTextStyleInSlide: (state, action: PayloadAction<UpdateTextStyleParams>) => {
      if (state.presentation) { state.presentation = updateTextStyleFn(state.presentation, action.payload) }
    },

    setSlideBackgroundColor: (state, action: PayloadAction<SetBgColorParams>) => {
      if (state.presentation) { state.presentation = updateBgColorFn(state.presentation, action.payload) }
    },
    setSlideBackgroundImage: (state, action: PayloadAction<SetBgImageParams>) => {
      if (state.presentation) { state.presentation = updateBgImageFn(state.presentation, action.payload) }
    },
    setSlideBackgroundGradient: (state, action: PayloadAction<SetBgGradientParams>) => {
      if (state.presentation) { state.presentation = updateBgGradientFn(state.presentation, action.payload) }
    },
    clearSlideBackground: (state, action: PayloadAction<ClearBgParams>) => {
      if (state.presentation) { state.presentation = washBgFn(state.presentation, action.payload) }
    },

    setSelectedObjects: (state, action: PayloadAction<string[]>) => {
      state.selectedObjectIds = action.payload
    },
    toggleSelectObject: (state, action: PayloadAction<string>) => {
      const index = state.selectedObjectIds.indexOf(action.payload);
      if (index === -1) { state.selectedObjectIds.push(action.payload) }
      else { state.selectedObjectIds.splice(index, 1) }
    },
    clearSelection: (state) => {
      state.selectedObjectIds = [];
    },
    setPreviewMode: (state, action: PayloadAction<boolean>) => {
      state.isPreviewMode = action.payload
    }
  }
});

export const {
  setPresentation,
  updatePresentationName,
  addSlide,
  removeSlide,
  moveSlide,
  setActiveSlide,
  duplicateSlide,
  setSelectedObjects,
  toggleSelectObject,
  clearSelection,
  setPreviewMode,
  addTextToCurrentSlide,
  addImageToCurrentSlide,
  removeObjectFromSlide,
  moveObjectInSlide,
  resizeObjectInSlide,
  updateTextStyleInSlide,
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground
} = presentationSlice.actions;

export default presentationSlice.reducer;
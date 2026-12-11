import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  Presentation,
  Slide,
  TextObject,
  ImageObject,
  MoveObjectParams, 
  ResizeObjectParams, 
  AddTextParams, 
  AddImageParams,
  DeleteObjectParams,
  UpdateTextStyleParams,
  SetBgColorParams,
  SetBgImageParams,
  SetBgGradientParams,
  ClearBgParams,
  MoveSlideParams
} from '../../index.js';

import {
  createPresentation,
  updatePresentationName as updateNameFn,
  addSlide as addSlideFn,
  removeSlides as removeSlidesFn,
  moveSlide as moveSlideFn,
  setActiveSlide as setActiveSlideFn,
  duplicateSlide as duplicateSlideFn,
  addTextObject as addTextObjFn,
  addImageObject as addImageObjFn,
  removeObject as removeObjFn,
  moveObject as moveObjFn,
  resizeObject as resizeObjFn,
  updateTextObjectStyle as updateTextStyleFn,
  setSlideBackgroundColor as setBgColorFn,
  setSlideBackgroundImage as setBgImageFn,
  setSlideBackgroundGradient as setBgGradientFn,
  clearSlideBackground as clearBgFn,
} from '../../index.js';

export interface PresentationState {
  presentation: Presentation | null;
  activeSlideId: string | null;
  selectedObjectIds: string[];
  isPreviewMode: boolean;
}

const initialState: PresentationState = {
  presentation: null,
  activeSlideId: null,
  selectedObjectIds: [],
  isPreviewMode: false,
};

export const presentationSlice = createSlice({
  name: 'presentation',
  initialState,
  reducers: {
    setPresentation: (state, action: PayloadAction<Presentation>) => {
      state.presentation = action.payload;
      state.activeSlideId = action.payload.slides[0]?.id || null;
      state.selectedObjectIds = []
    },
    updatePresentationName: (state, action: PayloadAction<string>) => {
      if (state.presentation) {state.presentation = updateNameFn(state.presentation, action.payload)}
    },

    addSlide: (state, action: PayloadAction<string | undefined>) => {
      if (state.presentation) {state.presentation = addSlideFn(state.presentation, action.payload)}
    },
    removeSlides: (state, action: PayloadAction<string[]>) => {
      if (state.presentation) {state.presentation = removeSlidesFn(state.presentation, action.payload)}
    },
    moveSlide: (state, action: PayloadAction<MoveSlideParams>) => {
      if (state.presentation) {state.presentation = moveSlideFn(state.presentation, action.payload)}
    },
    setActiveSlide: (state, action: PayloadAction<string>) => {
      if (state.presentation) {
        state.presentation = setActiveSlideFn(state.presentation, action.payload)
        state.selectedObjectIds = []
      }
    },
    duplicateSlide: (state, action: PayloadAction<string>) => {
      if (state.presentation) {state.presentation = duplicateSlideFn(state.presentation, action.payload)}
    },

    setSelectedObjects: (state, action: PayloadAction<string[]>) => {state.selectedObjectIds = action.payload},
    toggleSelectObject: (state, action: PayloadAction<string>) => {
      const index = state.selectedObjectIds.indexOf(action.payload);
      if (index === -1) {state.selectedObjectIds.push(action.payload)}
      else {state.selectedObjectIds.splice(index, 1)}
    },
    clearSelection: (state) => {state.selectedObjectIds = []},

    setPreviewMode: (state, action: PayloadAction<boolean>) => {state.isPreviewMode = action.payload},

    addTextObject: (state, action: PayloadAction<AddTextParams>) => {
      if (!state.presentation) return;
      state.presentation.slides = state.presentation.slides.map(s =>
        s.id === action.payload.slideId
          ? addTextObjFn(
              s,
              action.payload.text,
              action.payload.x,
              action.payload.y,
              action.payload.width,
              action.payload.height,
              action.payload.fontFamily,
              action.payload.fontSize,
              action.payload.color
            )
          : s
      )
    },
    addImageObject: (state, action: PayloadAction<AddImageParams>) => {
      if (!state.presentation) return;
      state.presentation.slides = state.presentation.slides.map(s =>
        s.id === action.payload.slideId
          ? addImageObjFn(
              s,
              action.payload.imageUrl,
              action.payload.x,
              action.payload.y,
              action.payload.width,
              action.payload.height
            )
          : s
      )
    },
    removeObject: (state, action: PayloadAction<DeleteObjectParams>) => {
      if (state.presentation) {
        state.presentation.slides = state.presentation.slides.map(s =>
          s.id === action.payload.slideId ? removeObjFn(s, action.payload.objectId) : s
        )
      }
    },
    moveObject: (state, action: PayloadAction<MoveObjectParams>) => {
      if (state.presentation) {
        state.presentation.slides = state.presentation.slides.map(s =>
          s.id === action.payload.slideId
            ? moveObjFn(s, action.payload.objectId, action.payload.newX, action.payload.newY)
            : s
        )
      }
    },
    resizeObject: (state, action: PayloadAction<ResizeObjectParams>) => {
      if (state.presentation) {
        state.presentation.slides = state.presentation.slides.map(s =>
          s.id === action.payload.slideId
            ? resizeObjFn(s, action.payload.objectId, action.payload.newWidth, action.payload.newHeight)
            : s
        )
      }
    },
    updateTextObjectStyle: (state, action: PayloadAction<UpdateTextStyleParams>) => {
      if (state.presentation) {
        state.presentation.slides = state.presentation.slides.map(s =>
          s.id === action.payload.slideId
            ? updateTextStyleFn(s, action.payload.objectId, action.payload.fontFamily, action.payload.fontSize, action.payload.color)
            : s
        )
      }
    },

    setSlideBackgroundColor: (state, action: PayloadAction<SetBgColorParams>) => {
      if (state.presentation) {
        state.presentation.slides = state.presentation.slides.map(s =>
          s.id === action.payload.slideId ? setBgColorFn(s, action.payload.color) : s
        )
      }
    },
    setSlideBackgroundImage: (state, action: PayloadAction<SetBgImageParams>) => {
      if (state.presentation) {
        state.presentation.slides = state.presentation.slides.map(s =>
          s.id === action.payload.slideId ? setBgImageFn(s, action.payload.imageUrl) : s
        )
      }
    },
    setSlideBackgroundGradient: (state, action: PayloadAction<SetBgGradientParams>) => {
      if (state.presentation) {
        state.presentation.slides = state.presentation.slides.map(s =>
          s.id === action.payload.slideId ? setBgGradientFn(s, action.payload.colors, action.payload.angle) : s
        )
      }
    },
    clearSlideBackground: (state, action: PayloadAction<ClearBgParams>) => {
      if (state.presentation) {
        state.presentation.slides = state.presentation.slides.map(s =>
          s.id === action.payload.slideId ? clearBgFn(s) : s
        )
      }
    }
  }
});

export const {
  setPresentation,
  updatePresentationName,
  addSlide,
  removeSlides,
  moveSlide,
  setActiveSlide,
  duplicateSlide,
  setSelectedObjects,
  toggleSelectObject,
  clearSelection,
  setPreviewMode,
  addTextObject,
  addImageObject,
  removeObject,
  moveObject,
  resizeObject,
  updateTextObjectStyle,
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground
} = presentationSlice.actions;

export default presentationSlice.reducer
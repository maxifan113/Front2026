import type { Presentation } from './types/presentations.js';

type Modifier<P> = (model: Presentation, params: P) => Presentation;

let currentPresentation: Presentation | null = null;
let past: Presentation[] = [];
let future: Presentation[] = [];
let isPreviewMode = false;

const editorChangeHandlers: Array<() => void> = [];

function notifyChange() {
  editorChangeHandlers.forEach(handler => handler());
}

function setInitialState(presentation: Presentation): void {
  currentPresentation = presentation;
  past = [];
  future = [];
}

function getCurrentPresentationState(): Presentation | null {
  return currentPresentation;
}

function dispatch<P>(modifier: Modifier<P>, params: P): void {
  if (!currentPresentation) return;

  past.push(currentPresentation);
  future = [];
  currentPresentation = modifier(currentPresentation, params);
  
  notifyChange();
}

function undo(): void {
  if (past.length === 0 || !currentPresentation) return;
  
  future.unshift(currentPresentation);
  currentPresentation = past.pop()!;
  
  notifyChange();
}

function redo(): void {
  if (future.length === 0 || !currentPresentation) return;
  
  past.push(currentPresentation);
  currentPresentation = future.shift()!;
  
  notifyChange();
}

function getCanUndo(): boolean { return past.length > 0; }
function getCanRedo(): boolean { return future.length > 0; }

function setPreviewMode(mode: boolean): void {
  isPreviewMode = mode;
  notifyChange();
}

function getPrevievMode(): boolean { return isPreviewMode; }

function addEditorChangeHandler(handler: () => void): () => void {
  editorChangeHandlers.push(handler);
  return () => {
    const index = editorChangeHandlers.indexOf(handler);
    if (index !== -1) editorChangeHandlers.splice(index, 1);
  };
}

export {
  setInitialState, getCurrentPresentationState, dispatch, addEditorChangeHandler,
  undo, redo, getCanUndo, getCanRedo,
  setPreviewMode, getPrevievMode
};
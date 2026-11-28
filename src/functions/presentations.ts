import type { Presentation, } from './../index.js';
import {createDefaultSlide, generateId } from './../index.js';

function createPresentation(name: string): Presentation {
  const defaultSlide = createDefaultSlide('Слайд 1');

 return {
    id: generateId(),
    name,
    slides: [defaultSlide],
    activeSlideId: defaultSlide.id
 };
};

function updatePresentationName(presentation: Presentation, name: string): Presentation {
  return {
    ...presentation,
    name,
  };
};

function savePresentation(presentation: Presentation): string {
  return JSON.stringify(presentation, null, 2);
}

function loadPresentation(json: string): Presentation {
  return JSON.parse(json) as Presentation;
}

export { 
  createPresentation,
  updatePresentationName,
  savePresentation,
  loadPresentation
};
import type { TextObject, ImageObject, Slide } from './../index.js';
import { generateId } from './../index.js';

function setSlideBackgroundColor(slide: Slide, color: string): Slide {
  return {
    ...slide,
    background: {type: 'color', value: color}
  }
};

function setSlideBackgroundImage(slide: Slide, imageUrl: string): Slide {
  return {
    ...slide,
    background: {type: 'img', src: imageUrl}
  }
};

function setSlideBackgroundGradient(slide: Slide, colors: string[], angle?: number): Slide {
  return {
    ...slide,
    background: {type: 'gradient', colors: colors, angle: angle}
  }
};

function clearSlideBackground(slide: Slide): Slide {
  return {
    ...slide,
    background: {type: 'none'}
  }
};

function addTextObject(slide: Slide, content: string, x: number, y: number, width: number, height: number, fontFamily: string, fontSize: number, fontColor: string): Slide {
  const newObj: TextObject = {
    text: content,
    x, y, width, height, fontFamily, fontSize,
    type: 'text',
    id: generateId(),
    color: fontColor
  }

  return {
    ...slide,
    objects: [...slide.objects, newObj]
  }
};

function addImageObject(slide: Slide, imageUrl: string, x: number, y: number, width: number, height: number): Slide {
  const newObj: ImageObject = {
    type: "image",
    src: imageUrl,
    x, y, width, height,
    id: generateId(),
  }

  return {
    ...slide,
    objects: [...slide.objects, newObj]
  }
};

function removeObject(slide: Slide, objectId: string): Slide {
  return {
    ...slide,
    objects: slide.objects.filter(obj => obj.id !== objectId)
  }
};

function moveObject(slide: Slide, objectId: string, newX: number, newY: number): Slide {
  return {
    ...slide,
    objects: slide.objects.map(obj => obj.id === objectId ? {...obj, x: newX, y: newY} : obj)
  }
};

function resizeObject(slide: Slide, objectId: string, newWidth: number, newHeight: number): Slide {
  return {
    ...slide,
    objects: slide.objects.map(obj => obj.id === objectId ? {...obj, height: newHeight, width: newWidth} : obj)
  }
};

function updateTextObjectStyle(slide: Slide, objectId: string, fontFamily: string, fontSize: number, fontColor: string): Slide  {
  return {
    ...slide,
    objects: slide.objects.map(obj => obj.id === objectId
      ? {...obj, fontFamily, fontSize, color: fontColor}
       : obj)
  }
};

export {
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground,
  addTextObject,
  addImageObject,
  removeObject,
  moveObject,
  resizeObject,
  updateTextObjectStyle
};
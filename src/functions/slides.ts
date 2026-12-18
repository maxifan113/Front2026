import type {
  Slide, Presentation,
  MoveSlideParams,DeleteObjectParams, MoveObjectParams, ResizeObjectParams,
  AddTextParams, AddImageParams, 
  UpdateTextStyleParams,
  SetBgColorParams, SetBgGradientParams, SetBgImageParams, ClearBgParams
} from './../index.js';
import { 
  generateId,
  removeObject, moveObject, resizeObject,
  addTextObject, addImageObject,
  updateTextObjectStyle,
  setSlideBackgroundColor, setSlideBackgroundGradient, setSlideBackgroundImage, clearSlideBackground
} from './../index.js';

function createDefaultSlide(name: string): Slide {
  return {
    id: generateId(),
    name,
    background: {type: 'none'},
    objects:[]
  }
};

function addSlide(presentation: Presentation, slideName?: string): Presentation {
  const newSlide = createDefaultSlide(slideName || `${presentation.slides.length + 1}`)

  return {
    ...presentation,
    slides: [...presentation.slides, newSlide]
  }
};

function removeSlides(presentation: Presentation, slideId: string): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.filter(slide => !slideId.includes(slide.id))
  }
}

function moveSlide(presentation: Presentation, params: MoveSlideParams): Presentation { // use splice
  const { slideId, newIndex} = params;

  if (newIndex > presentation.slides.length || newIndex < 1) return presentation;
  
  const ourSlide = presentation.slides.findIndex(slide => slide.id === slideId);

  if (ourSlide === -1) return presentation;
  
  const withOutOurSlide: Slide[] = [...presentation.slides.slice(0, ourSlide), ...presentation.slides.slice(ourSlide + 1)];
  const toIndex = newIndex - 1;
  const newSlides = [
    ...withOutOurSlide.slice(0, toIndex),
    presentation.slides[ourSlide],
    ...withOutOurSlide.slice(toIndex),
  ];
  return {...presentation, slides: newSlides}
}

function setActiveSlide(presentation: Presentation, slideId: string): Presentation {
  return {
    ...presentation,
    activeSlideId: slideId
  }
}

function duplicateSlide(presentation: Presentation, slideId: string): Presentation {
  let newOrder: Slide[] = [];

  for (const slide of presentation.slides) {
    newOrder.push(slide)
    if (slide.id === slideId) {
      const dupSlide: Slide = {
        ...slide,
        id: generateId(),
        name: `Копия ${slide.name}`,
        objects: slide.objects.map(object => ({...object, id: generateId()}))
      }
      newOrder.push(dupSlide);
    }
  }

  return {
    ...presentation,
    slides: newOrder
  }
}
function removeObjectFromSlide(presentation: Presentation,  params: DeleteObjectParams): Presentation {
  const { slideId, objectIds } = params;
  const idSet = new Set(objectIds);
  return {
    ...presentation,
    slides: presentation.slides.map(slide =>
      slide.id === slideId
        ? { ...slide, objects: slide.objects.filter(o => !idSet.has(o.id)) }
        : slide
    ),
  };
}

function moveObjectInSlide(presentation: Presentation, params: MoveObjectParams): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map((s) =>
      s.id === params.slideId
        ? moveObject(s, params.objectId, params.newX, params.newY)
        : s
    )
  }
}

function resizeObjectInSlide(presentation: Presentation, params: ResizeObjectParams): Presentation {
    return {
    ...presentation,
    slides: presentation.slides.map((s) =>
      s.id === params.slideId
        ? resizeObject(s, params.objectId, params.newWidth, params.newHeight)
        : s
    )
  }
}

function addTextToCurrentSlide(presentation: Presentation, params: AddTextParams): Presentation {
  return{
    ...presentation,
    slides: presentation.slides.map(s => 
      s.id === params.slideId
        ? addTextObject(s, params.text, params.x, params.y, params.width, params.height, params.fontFamily, params.fontSize, params.color)
        : s
    )
  }
}

function addImageToCurrentSlide(presentation: Presentation, params: AddImageParams): Presentation {
  return{
    ...presentation,
    slides: presentation.slides.map(s => 
      s.id === params.slideId
        ? addImageObject(s, params.imageUrl, params.x, params.y, params.width, params.height)
        : s
    )
  }
}

function updateTextStyleInSlide(presentation: Presentation, params: UpdateTextStyleParams): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map((s) =>
      s.id === params.slideId
        ? updateTextObjectStyle(s, params.objectId, params.fontFamily, params.fontSize, params.color)
        : s
    )
  }
}

function updateSlideBackgroundColor (presentation: Presentation, params: SetBgColorParams): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(s => 
      s.id === params.slideId
        ? setSlideBackgroundColor(s, params.color)
        : s
    )
  }
}

function updateSlideBackgroundImage (presentation: Presentation, params: SetBgImageParams): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(s => 
      s.id === params.slideId
        ? setSlideBackgroundImage(s, params.imageUrl)
        : s
    )
  }
}

function updateSlideBackgroundGradient (presentation: Presentation, params: SetBgGradientParams): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(s => 
      s.id === params.slideId
        ? setSlideBackgroundGradient(s, params.colors, params.angle)
        : s
    )
  }
}

function washSlideBackground (presentation: Presentation, params: ClearBgParams): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map(s => 
      s.id === params.slideId
        ? clearSlideBackground(s)
        : s
    )
  }
}

export {
  createDefaultSlide,
  addSlide,
  removeSlides,
  moveSlide,
  setActiveSlide,
  duplicateSlide,
  removeObjectFromSlide,
  moveObjectInSlide,
  resizeObjectInSlide,
  addTextToCurrentSlide,
  addImageToCurrentSlide,
  updateTextStyleInSlide,
  updateSlideBackgroundColor,
  updateSlideBackgroundImage,
  updateSlideBackgroundGradient,
  washSlideBackground
}
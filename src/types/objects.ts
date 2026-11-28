type BaseObject = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

type TextObject = BaseObject & {
  type: 'text';
  text: string;
  fontFamily: string;
  fontSize: number;
  color: string;
};

type ImageObject = BaseObject & {
  type: 'image';
  src: string;
};

type SlideObject = TextObject | ImageObject;

export type { BaseObject, TextObject, ImageObject, SlideObject }
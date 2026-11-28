import type { SlideObject } from './objects.js';

type ColorBackGround = {type: 'color', value: string};
type ImageBackGround = {type: 'img', src: string};
type GradientBackGround = { type: 'gradient'; colors: string[]; angle?: number };
type UndefindBackGround = { type: 'none'};

type BackGround =
  | ColorBackGround
  | ImageBackGround
  | GradientBackGround
  | UndefindBackGround;

type Slide = {
  id: string;
  name: string;
  background: BackGround;
  objects: SlideObject[];
};

export type { Slide, BackGround}
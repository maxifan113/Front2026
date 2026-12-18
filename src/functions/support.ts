function generateId(): string {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 8);
  return `${timestamp}-${randomPart}`;
};
// Work with slide
type MoveSlideParams = {slideId: string, newIndex: number};
// Work with object on slide
type CommonObjectParams = {slideId: string, objectId: string};
type DeleteObjectParams = {slideId: string, objectIds: string[]};
type MoveObjectParams = CommonObjectParams & {newX: number, newY: number};
type ResizeObjectParams = CommonObjectParams & {newWidth: number, newHeight: number};
// Add object on slide
type AddCommonParams = { x: number,  y: number, width: number,  height: number, slideId: string};
type AddTextParams = AddCommonParams & {text: string, fontFamily: string, fontSize: number, color: string};
type AddImageParams = AddCommonParams & {imageUrl: string};
// Update object on slide
type UpdateTextStyleParams = CommonObjectParams & {fontFamily: string, fontSize: number, color: string};
type ClearBgParams = {slideId: string};
type SetBgColorParams = ClearBgParams & {color: string};
type SetBgImageParams = ClearBgParams &  {imageUrl: string};
type SetBgGradientParams = ClearBgParams &  {colors: string[],  angle?: number};

export { generateId };
export type {
  MoveSlideParams,
  DeleteObjectParams,
  MoveObjectParams,
  ResizeObjectParams,
  AddTextParams,
  AddImageParams,
  UpdateTextStyleParams,
  ClearBgParams,
  SetBgColorParams,
  SetBgGradientParams,
  SetBgImageParams
}
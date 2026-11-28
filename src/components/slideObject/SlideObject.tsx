import type { SlideObject } from '../../index.js';
import styles from './SlideObject.module.css';

type SlideObjectProps = {
  object: SlideObject;
  isSelected?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  onMouseDown?: (e: React.MouseEvent) => void;
  onResizeStart?: (e: React.MouseEvent, objectId: string) => void
}

function SlideObject({ object, isSelected = false, onClick, onMouseDown, onResizeStart}: SlideObjectProps) {
  const selectionStyle = isSelected 
    ? { outline: '2px solid #4a90e2', outlineOffset: '2px', zIndex: 10 } 
    : {};

    const resizeHandle = isSelected && onResizeStart ? (
    <div
      className={styles.resizeHandle}
      onMouseDown={(e) => {
        e.stopPropagation();
        onResizeStart(e, object.id)
      }}
    />
  ) : null;

  if (object.type === 'text') {
    return (
      <div
        className={styles.textObject}
        onClick={onClick}
        onMouseDown={onMouseDown}
        style={{
          position: 'absolute',
          left: object.x,
          top: object.y,
          width: object.width,
          height: object.height,
          fontSize: object.fontSize,
          color: object.color,
          fontFamily: object.fontFamily,
          ...selectionStyle
        }}
      >
        {object.text}
        {resizeHandle}
      </div>
    )
  };

  if (object.type === 'image') {
    return (
      <div 
        style={{
          position: 'absolute',
          left: object.x,
          top: object.y,
          width: object.width,
          height: object.height,
          ...selectionStyle,
        }}
        onClick={onClick}
        onMouseDown={onMouseDown}
      >
        <img
          className={styles.imageObject}
          src={object.src}
          alt=""
          style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
        />
        {resizeHandle}
      </div>
    );
  };

  return null
}

export { SlideObject }
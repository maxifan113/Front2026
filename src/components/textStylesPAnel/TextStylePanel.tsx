import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js';
import { updateTextStyleInSlide } from '../../store/slices/presentationSlice.js';
import styles from './TextStylePanel.module.css';

const FONTS = ['Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana'];

function TextStylePanel() {
  const dispatch = useAppDispatch();

  const selectedIds = useAppSelector((state) => state.presentation.selectedObjectIds);
  const slideId = useAppSelector((state) => {
    const p = state.presentation.presentation;
    return p?.slides.find((s) => s.id === p.activeSlideId)?.id ?? null;
  });
  const object = useAppSelector((state) => {
    const p = state.presentation.presentation;
    const slide = p?.slides.find((s) => s.id === p.activeSlideId);
    return slide?.objects.find((o) => o.id === selectedIds[0]) ?? null;
  });

  const [fontFamily, setFontFamily] = useState('Arial');
  const [fontSize, setFontSize] = useState(24);
  
  const [draftColor, setDraftColor] = useState('#000000');

  useEffect(() => {
    if (!object || object.type !== 'text') return;
    setFontFamily(object.fontFamily);
    setFontSize(object.fontSize);
    setDraftColor(object.color);
  }, [object]);

  if (!object || object.type !== 'text') return null;

  const currentColor = object.color;

  function applyChanges(newFamily: string, newSize: number, newColor: string) {
    if (!slideId) return;
    dispatch(updateTextStyleInSlide({
      slideId,
      objectId: object!.id,
      fontFamily: newFamily,
      fontSize: newSize,
      color: newColor,
    }));
  }

  function handleColorInput(color: string) {
    setDraftColor(color);
  }

  function handleColorCommit() {
    if (draftColor !== currentColor) {
      applyChanges(fontFamily, fontSize, draftColor);
    }
  }

  return (
    <div className={styles.panel}>
      <h4 className={styles.title}>Стиль текста</h4>

      <div className={styles.row}>
        <label>Шрифт:</label>
        <select
          value={fontFamily}
          onChange={(e) => {
            setFontFamily(e.target.value);
            applyChanges(e.target.value, fontSize, currentColor);
          }}
          className={styles.select}
        >
          {FONTS.map((f) => <option key={f} value={f} style={{ fontFamily: f }}>
            {f}
          </option>)}
        </select>
      </div>

      <div className={styles.row}>
        <label>Размер:</label>
        <div className={styles.sizeControls}>
          <button onClick={() => {
            const val = Math.max(8, fontSize - 1);
            setFontSize(val);
            applyChanges(fontFamily, val, currentColor);
          }}>-</button>
          <input
            type="number"
            value={fontSize}
            min={8} max={200}
            onChange={(e) => {
              const val = Number(e.target.value);
              setFontSize(val);
              applyChanges(fontFamily, val, currentColor);
            }}
            className={styles.numberInput}
          />
          <button onClick={() => {
            const val = Math.min(200, fontSize + 1);
            setFontSize(val);
            applyChanges(fontFamily, val, currentColor);
          }}>+</button>
        </div>
      </div>

      <div className={styles.row}>
        <label>Цвет:</label>
        <input
          type="color"
          value={draftColor}
          onChange={(e) => handleColorInput(e.target.value)}
          onMouseUp={handleColorCommit}
          onBlur={handleColorCommit}
        />
      </div>
    </div>
  );
}

export { TextStylePanel };
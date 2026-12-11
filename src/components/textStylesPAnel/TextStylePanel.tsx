import { useState, useEffect } from 'react';
import { useAppDispatch } from '../../store/hooks.js'
import { updateTextStyleInSlide } from '../../store/slices/presentationSlice.js';
import type { TextObject } from '../../index.js';
import styles from './TextStylePanel.module.css';

type TextStylePanelProps = {
  slideId: string;
  object: TextObject;
};

const FONTS = ['Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana'];

function TextStylePanel({ slideId, object }: TextStylePanelProps) {
  const dispatch = useAppDispatch();
  const [fontFamily, setFontFamily] = useState(object.fontFamily);
  const [fontSize, setFontSize] = useState(object.fontSize);
  const [fontColor, setFontColor] = useState(object.color);

  useEffect(() => {
    setFontFamily(object.fontFamily);
    setFontSize(object.fontSize);
    setFontColor(object.color)
  }, [object.id, object.fontFamily, object.fontSize, object.color]);

  function applyChanges(newFamily: string, newSize: number, newColor: string) {
    dispatch(updateTextStyleInSlide({
      slideId,
      objectId: object.id,
      fontFamily: newFamily,
      fontSize: newSize,
      color: newColor
    }))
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
            applyChanges(e.target.value, fontSize, fontColor);
          }}
          className={styles.select}
        >
          {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
      </div>

      <div className={styles.row}>
        <label>Размер:</label>
        <div className={styles.sizeControls}>
          <button onClick={() => {
            const val = Math.max(8, fontSize - 1);
            setFontSize(val);
            applyChanges(fontFamily, val, fontColor)
          }}>-</button>
          <input 
            type="number" 
            value={fontSize} 
            min={8} max={200}
            onChange={(e) => {
              const val = Number(e.target.value);
              setFontSize(val);
              applyChanges(fontFamily, val, fontColor)
            }}
            className={styles.numberInput}
          />
          <button onClick={() => {
            const val = Math.min(200, fontSize + 1);
            setFontSize(val);
            applyChanges(fontFamily, val, fontColor);
          }}>+</button>
        </div>
      </div>

      <div className={styles.row}>
        <label>Цвет:</label>
        <input 
          type="color" 
          value={fontColor} 
          onChange={(e) => {
            setFontColor(e.target.value);
            applyChanges(fontFamily, fontSize, e.target.value)
          }}
        />
      </div>
    </div>
  )
}

export { TextStylePanel }
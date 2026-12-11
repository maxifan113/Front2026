import { useState, useRef } from 'react';
import { useAppDispatch } from '../../store/hooks.js';
import { 
  setSlideBackgroundColor, 
  setSlideBackgroundImage, 
  setSlideBackgroundGradient, 
  clearSlideBackground 
} from '../../store/slices/presentationSlice.js';
import { Button } from '../button/Button.js';
import type { Slide } from '../../index.js';
import styles from './BackgroundPanel.module.css';

type BackgroundPanelProps = {
  slide: Slide;
};

function BackgroundPanel({ slide }: BackgroundPanelProps) {
  const dispatch = useAppDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [gradColor1, setGradColor1] = useState('#000000');
  const [gradColor2, setGradColor2] = useState('#ffffff');
  const [gradAngle, setGradAngle] = useState(90);

  const currentColor = slide.background.type === 'color' ? slide.background.value : '#ffffff';

  function handleColorChange(color: string) {
    dispatch(setSlideBackgroundColor({ slideId: slide.id, color }));
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        dispatch(setSlideBackgroundImage({ slideId: slide.id, imageUrl: result }));
      }
    };
    reader.readAsDataURL(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function handleGradientApply() {
    dispatch(setSlideBackgroundGradient({ 
      slideId: slide.id, 
      colors: [gradColor1, gradColor2], 
      angle: gradAngle 
    }));
  }

  function handleClear() {
    dispatch(clearSlideBackground({ slideId: slide.id }));
  }

  return (
    <div className={styles.panel}>
      <h4 className={styles.title}>Фон слайда</h4>
      <div className={styles.row}>
        <label>Сплошной цвет:</label>
        <input 
          type="color" 
          value={currentColor} 
          onChange={(e) => handleColorChange(e.target.value)} 
        />
        <Button text="Убрать фон" onClick={handleClear} />
      </div>
      <div className={styles.row}>
        <label>Фоновое изображение:</label>
        <input 
          type="file" 
          accept="image/*" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          style={{ display: 'none' }} 
        />
        <Button text="Загрузить файл" onClick={() => fileInputRef.current?.click()} />
      </div>
      <div className={styles.gradientBlock}>
        <label>Градиент:</label>
        <div className={styles.row}>
          <input type="color" value={gradColor1} onChange={(e) => setGradColor1(e.target.value)} />
          <input type="color" value={gradColor2} onChange={(e) => setGradColor2(e.target.value)} />
          <input 
            type="number" 
            value={gradAngle} 
            onChange={(e) => setGradAngle(Number(e.target.value))} 
            min={0} max={360}
            className={styles.angleInput}
          />
          <Button text="Применить" onClick={handleGradientApply} />
        </div>
      </div>
    </div>
  );
}

export { BackgroundPanel };
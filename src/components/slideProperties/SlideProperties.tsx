import { useState, useRef } from 'react';
import { Button } from '../button/Button.js';
import { TextInput } from '../textInput/TextInput.js';
import { BackgroundPanel } from '../backgroundPanel/BackgroundPanel.js';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js'
import { addTextToCurrentSlide, addImageToCurrentSlide } from '../../store/slices/presentationSlice.js';
import styles from './SlideProperties.module.css';

function SlideProperties() {
  const dispatch = useAppDispatch();

  const [textContent, setTextContent] = useState('Новый текст');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const slide = useAppSelector((state) => {
    const p = state.presentation.presentation;
    return p?.slides.find((s) => s.id === p.activeSlideId) ?? null;
  });  

  function handleAddText() {
    if (!textContent.trim() || !slide) return;
    dispatch(addTextToCurrentSlide({
      slideId: slide.id,
      text: textContent,
      x: 50, y: 50, width: 300, height: 60,
      fontFamily: 'Arial', fontSize: 24, color: '#000000'
    }));
    setTextContent('Новый текст')
  };

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') setImageUrl(result)
    };
    reader.readAsDataURL(file)
  }

  function handleAddImage() {
    if (!imageUrl || !slide) return;
    
    dispatch(addImageToCurrentSlide({
      slideId: slide.id,
      imageUrl: imageUrl,
      x: 200, y: 150, width: 300, height: 200
    }));

    setImageUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  if (!slide) return null;

  return (
    <div className={styles.bottomPanel}>
      <div className={styles.addSection}>
        <h3 className={styles.title}>Добавление на слайд</h3>
        <div className={styles.row}>
          <label>Текст:</label>
          <TextInput value={textContent} onChange={setTextContent} placeholder="Введите текст..." />
          <Button text="Добавить" onClick={handleAddText} />
        </div>
        <div className={styles.row}>
          <label>Картинка:</label>
          <input type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} style={{ display: 'none' }} />
          <Button text="Выбрать файл" onClick={() => fileInputRef.current?.click()} />
          {imageUrl && <Button text="Вставить" onClick={handleAddImage} />}
        </div>
      </div>

      <div className={styles.backgroundSection}>
        <BackgroundPanel/>
      </div>
    </div>
  )
}

export { SlideProperties };
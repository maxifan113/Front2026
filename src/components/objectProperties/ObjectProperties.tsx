import { TextStylePanel } from '../textStylesPAnel/TextStylePanel.js';
import { Button } from '../button/Button.js';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js';
import { removeObjectFromSlide} from '../../store/slices/presentationSlice.js';
import styles from './ObjectProperties.module.css';

function ObjectProperties() {
  const dispatch = useAppDispatch();
  const slide = useAppSelector((state) => {
    const p = state.presentation.presentation; 
    return p?.slides.find((s) => s.id === p.activeSlideId) ?? null
  });
  const selectedIds = useAppSelector((state) => state.presentation.selectedObjectIds);

  if (slide === null) return null;

  if (selectedIds.length === 0) {
    return (
      <div className={styles.emptyPanel}>
        <p>Выберите объект на слайде, чтобы изменить его свойства</p>
      </div>
    );
  }

  if (selectedIds.length > 1) {
    return (
      <div className={styles.panel}>
        <h3 className={styles.title}>Выделено объектов: {selectedIds.length}</h3>
        <Button 
          text="Удалить выделенные" 
          onClick={() => {dispatch(removeObjectFromSlide({ slideId: slide.id, objectIds: selectedIds }))}}
        />
      </div>
    );
  }

  const selectedObj = slide.objects.find(o => o.id === selectedIds[0]);
  if (!selectedObj) return null;

  return (
    <div className={styles.panel}>
      <h3 className={styles.title}>
        {selectedObj.type === 'text' ? 'Свойства текста' : 'Свойства изображения'}
      </h3>

      {selectedObj.type === 'text' && (
        <TextStylePanel/>
      )}

      {selectedObj.type === 'image' && (
        <p className={styles.info}>Размер: {selectedObj.width}x{selectedObj.height}</p>
      )}

      <Button 
        text="Удалить объект" 
          onClick={() => {dispatch(removeObjectFromSlide({ slideId: slide.id, objectIds: [selectedObj.id] }))}}
      />
    </div>
  );
}

export { ObjectProperties };
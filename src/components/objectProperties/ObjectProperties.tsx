import { TextStylePanel } from '../textStylesPAnel/TextStylePanel.js';
import { Button } from '../button/Button.js';
import { useAppDispatch } from '../../store/hooks.js';
import { removeObjectFromSlide} from '../../store/slices/presentationSlice.js';
import type { Slide } from '../../types/slide.js';
import styles from './ObjectProperties.module.css';

type ObjectPropertiesProps = {
  slide: Slide;
  selectedIds: string[];
};

function ObjectProperties({ slide, selectedIds }: ObjectPropertiesProps) {
  const dispatch = useAppDispatch();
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
          onClick={() => {
            selectedIds.forEach(id => {
              dispatch(removeObjectFromSlide({ slideId: slide.id, objectId: id }));
            });
          }} 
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
        <TextStylePanel slideId={slide.id} object={selectedObj} />
      )}

      {selectedObj.type === 'image' && (
        <p className={styles.info}>Размер: {selectedObj.width}x{selectedObj.height}</p>
      )}

      <Button 
        text="Удалить объект" 
        onClick={() => dispatch(removeObjectFromSlide({ slideId: slide.id, objectId: selectedObj.id }))}
      />
    </div>
  );
}

export { ObjectProperties };
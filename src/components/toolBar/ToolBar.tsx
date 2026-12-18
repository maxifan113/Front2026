import { TextInput } from '../textInput/TextInput.js';
import { Button } from '../button/Button.js';
import { usePdfExport } from '../../store/hooks/usePdfExport.js';
import { useAppDispatch, useAppSelector } from '../../store/hooks.js'
import { updatePresentationName, addSlide, setPreviewMode, removeSlide } from '../../store/slices/presentationSlice.js';
import styles from './Toolbar.module.css';

type ToolbarProps = {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

function ToolBar({canUndo, canRedo, onUndo, onRedo }: ToolbarProps) {
  const dispatch = useAppDispatch();
  const currentSlideId = useAppSelector((state) => state.presentation.presentation?.activeSlideId ?? null);
  const name = useAppSelector((state) => state.presentation.presentation?.name ?? '');
  const presentation = useAppSelector((state) => state.presentation.presentation);
  const { exportToPdf } = usePdfExport();

  if (!presentation) return null;

  function handleNameChange(newName: string) {
    dispatch(updatePresentationName(newName))
  };

  function handleAddSlide() {
    dispatch(addSlide(undefined))
  };

  function handleDeleteSlide() {
    if (!currentSlideId) return;
    dispatch(removeSlide(currentSlideId))
  }

  function handlePreview() {
    dispatch(setPreviewMode(true))
  };

  return (
    <div className={styles.toolbar}>
      <TextInput
        value={name}
        placeholder="Название презентации"
        onChange={handleNameChange}
        className={styles.nameInput}
      />
      <div className={styles.buttons}>
        <Button text="↩ Отменить" onClick={onUndo} disabled={!canUndo} />
        <Button text="↪ Повторить" onClick={onRedo} disabled={!canRedo} />
        <Button text="+ Слайд" onClick={handleAddSlide} />
        <Button text="- Удалить слайд" onClick={handleDeleteSlide} />
        <Button text="Экспорт PDF" onClick={() => exportToPdf(presentation)} /> 
        <Button text="Предпросмотр" onClick={handlePreview} />
      </div>
    </div>
  )
}

export { ToolBar }
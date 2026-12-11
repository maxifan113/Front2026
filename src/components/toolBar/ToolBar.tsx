import { TextInput } from '../textInput/TextInput.js';
import { Button } from '../button/Button.js';
import { usePdfExport } from '../../store/hooks/usePdfExport.js';
import { useAppDispatch } from '../../store/hooks.js'
import { updatePresentationName, addSlide, setPreviewMode } from '../../store/slices/presentationSlice.js';
import type { Presentation } from '../../types/presentations.js';
import styles from './Toolbar.module.css';

type ToolbarProps = {
  presentation: Presentation,
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

function ToolBar({ presentation, canUndo, canRedo, onUndo, onRedo }: ToolbarProps) {
  const dispatch = useAppDispatch();
  const { exportToPdf } = usePdfExport();

  function handleNameChange(newName: string) {
    dispatch(updatePresentationName(newName))
  };

  function handleAddSlide() {
    dispatch(addSlide(undefined))
  };

  function handlePreview() {
    dispatch(setPreviewMode(true))
  };

  return (
    <div className={styles.toolbar}>
      <TextInput
        value={presentation.name}
        placeholder="Название презентации"
        onChange={handleNameChange}
        className={styles.nameInput}
      />
      <div className={styles.buttons}>
        <Button text="↩ Отменить" onClick={onUndo} disabled={!canUndo} />
        <Button text="↪ Повторить" onClick={onRedo} disabled={!canRedo} />
        <Button text="+ Слайд" onClick={handleAddSlide} />
        <Button text="Экспорт PDF" onClick={() => exportToPdf(presentation)} /> 
        <Button text="Предпросмотр" onClick={handlePreview} />
      </div>
    </div>
  )
}

export { ToolBar }
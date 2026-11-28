import { usePdfExport } from '../../hooks/usePdfExport.js';
import { TextInput } from '../textInput/TextInput.js';
import { Button } from '../button/Button.js';
import { dispatch, getCurrentPresentationState, setPreviewMode, updatePresentationName, savePresentation, addSlide } from '../../index.js';
import type { Presentation } from '../../index.js';
import styles from './Toolbar.module.css';

type ToolbarProps = {
  presentation: Presentation,
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

function ToolBar({ presentation, canUndo, canRedo, onUndo, onRedo }: ToolbarProps) {
  const { exportToPdf } = usePdfExport();

  function handleNameChange(newName: string) {
    dispatch<string>(updatePresentationName, newName)
  }

  function handleAddSlide() {
    dispatch(addSlide, undefined);
  }

  // function handleSave() {
  //   const state = getCurrentPresentationState();
  //   if (!state) return;
  //   const json = savePresentation(state);
  //   console.log('Сохранённая презентация:', json)
  // }

  function handlePreview() {
    setPreviewMode(true)
  }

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
        {/* <Button text="Сохранить" onClick={handleSave} /> */}
        <Button text="Экспорт PDF" onClick={() => exportToPdf(presentation)} /> 
        <Button text="Предпросмотр" onClick={handlePreview} />
      </div>
    </div>
  )
}

export { ToolBar }
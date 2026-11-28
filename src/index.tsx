import { createRoot } from 'react-dom/client';
import { App } from './components/app/App.js';
import { createTestPresentation } from './data.js';
import { setInitialState } from './editor.js';

const initialData = createTestPresentation();
setInitialState(initialData);

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
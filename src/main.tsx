import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App, {preloadRoute} from './App.tsx';
import {mapPathToRoute} from './utils/routes';
import './index.css';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

preloadRoute(mapPathToRoute(window.location.pathname).route)
  .catch(() => {})
  .finally(() => {
    // Prerendered pages are hydrated in place; the empty dev template is rendered fresh.
    if (container.hasChildNodes()) {
      hydrateRoot(container, app);
    } else {
      createRoot(container).render(app);
    }
  });

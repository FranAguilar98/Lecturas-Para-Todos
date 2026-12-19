import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './tailwind.css';
import './index.css';
import App from './App';

async function iniciarMocks() {
  const { worker } = await import('./mocks/browser');
  return worker.start({
    onUnhandledRequest: 'bypass',
    // BASE_URL hace que funcione también bajo la ruta del repositorio en GitHub Pages
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` }
  });
}

iniciarMocks().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
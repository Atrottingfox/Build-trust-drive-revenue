import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';
import { captureAttribution } from './lib/attribution';
import { nudgeAutoplay } from './lib/autoplayNudge';

/* First and last touch for every lead (Sean, 12 Dec). */
captureAttribution();
nudgeAutoplay();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);

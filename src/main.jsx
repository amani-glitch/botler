import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'
import { loadStylesheetOnce } from './utils/externalAssets.js'
import { initTarteaucitron } from './utils/tarteaucitronConfig.js'

if (typeof window !== 'undefined') {
  const { pathname, search, hash } = window.location

  if (pathname.endsWith('/index.html')) {
    const normalizedPath = pathname.replace(/\/index\.html$/, '') || '/'
    const targetUrl = `${normalizedPath}${search}${hash}`

    if (targetUrl !== `${pathname}${search}${hash}`) {
      window.history.replaceState({}, '', targetUrl)
    }
  }

  const loadFonts = () => {
    loadStylesheetOnce('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap').catch(
      (error) => {
        if (process.env.NODE_ENV !== 'production') {
          console.warn('[Fonts] impossible à charger', error);
        }
      },
    );
    
    // Charger les styles personnalisés pour Tarteaucitron
    loadStylesheetOnce('/tarteaucitron-custom.css').catch(
      (error) => {
        if (process.env.NODE_ENV !== 'production') {
          console.warn('[Tarteaucitron CSS] impossible à charger', error);
        }
      },
    );
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(loadFonts, { timeout: 4000 });
  } else {
    window.setTimeout(loadFonts, 250);
  }
}

const rootElement = document.getElementById('root')

createRoot(rootElement).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)

if (typeof window !== 'undefined') {
  // Attendre que Tarteaucitron soit chargé avant de l'initialiser
  const waitForTarteaucitron = () => {
    if (window.tarteaucitron) {
      console.log('[Main] Tarteaucitron détecté, initialisation...');
      initTarteaucitron();
    } else {
      console.log('[Main] En attente de Tarteaucitron...');
      setTimeout(waitForTarteaucitron, 100);
    }
  };
  
  // Démarrer la vérification
  waitForTarteaucitron();
  
  window.requestAnimationFrame(() => {
    window.dispatchEvent(new Event('prerender-ready'))
    if (typeof document !== 'undefined') {
      document.dispatchEvent(new Event('prerender-ready'))
    }
  })
}

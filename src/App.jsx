import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';

// Components - Using new modern versions
import ErrorBoundary from './components/ErrorBoundary';
import HeaderNew from './components/HeaderNew';
import FooterNew from './components/FooterNew';
import ScrollToTop from './components/ScrollToTop';
import Analytics from './components/Analytics';
import CookieConsentBlocker from './components/CookieConsentBlocker';

// Pages - Using new modern Home
import HomeNew from './pages/HomeNew';
// import Home from './pages/Home';

const Chatbots = lazy(() => import('./pages/Chatbots.jsx'));
const Tourisme = lazy(() => import('./pages/Tourisme.jsx'));
const Viticulture = lazy(() => import('./pages/Viticulture.jsx'));
const Restaurants = lazy(() => import('./pages/Restaurants.jsx'));
const Boulangerie = lazy(() => import('./pages/Boulangerie.jsx'));
const Immobilier = lazy(() => import('./pages/Immobilier.jsx'));
const Hebergements = lazy(() => import('./pages/Hebergements.jsx'));
const Boutique = lazy(() => import('./pages/Boutique.jsx'));
const Demo = lazy(() => import('./pages/Demo.jsx'));
const DemoChatbots = lazy(() => import('./pages/DemoChatbots.jsx'));
const DemoWebsites = lazy(() => import('./pages/DemoWebsites.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Solutions = lazy(() => import('./pages/Solutions.jsx'));
const ApplicationsMobiles = lazy(() => import('./pages/ApplicationsMobiles.jsx'));
const MentionsLegales = lazy(() => import('./pages/MentionsLegales.jsx'));
const PolitiqueCookies = lazy(() => import('./pages/PolitiqueCookies.jsx'));
const PolitiqueConfidentialite = lazy(() => import('./pages/PolitiqueConfidentialite.jsx'));
const AuditSiteWeb = lazy(() => import('./pages/AuditSiteWeb.jsx'));
const ResponsiveDemo = lazy(() => import('./pages/ResponsiveDemo.jsx'));
const DevPage = lazy(() => import('./pages/DevPage.jsx'));
const FaqChatbots = lazy(() => import('./pages/FaqChatbots.jsx'));
const FaqSitesWeb = lazy(() => import('./pages/FaqSitesWeb.jsx'));

// Styles
import './App.css';
import './styles/responsive.css';
import './styles/tarteaucitron-mobile.css';
import './styles/design-system.css';

const primaryRoutes = [
  { path: '/', component: HomeNew, includeIndexHtml: true, wrapWithLayout: false },
  { path: '/chatbots', component: Chatbots },
  { path: '/tourisme', component: Tourisme },
  { path: '/viticulture', component: Viticulture },
  { path: '/restaurants', component: Restaurants },
  { path: '/boulangerie', component: Boulangerie },
  { path: '/immobilier', component: Immobilier },
  { path: '/hebergements', component: Hebergements },
  { path: '/boutique', component: Boutique },
  { path: '/websites', component: Solutions },
  { path: '/applications-mobiles', component: ApplicationsMobiles },
  { path: '/audit-site-web', component: AuditSiteWeb },
  { path: '/demo', component: Demo },
  { path: '/demo-chatbots', component: DemoChatbots },
  { path: '/demo-websites', component: DemoWebsites },
  { path: '/contact', component: Contact },
  { path: '/faq-chatbots', component: FaqChatbots },
  { path: '/faq-sites-web', component: FaqSitesWeb },
  { path: '/mentions-legales', component: MentionsLegales },
  { path: '/politique-cookies', component: PolitiqueCookies },
  { path: '/politique-confidentialite', component: PolitiqueConfidentialite },
  { path: '/privacy', component: PolitiqueConfidentialite },
];

// Modern loading spinner
const LoadingSpinner = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="relative">
      <div className="w-16 h-16 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg animate-pulse"></div>
      </div>
    </div>
  </div>
);

const renderWithLayout = (Component, wrapWithLayout = true) => (
  <Suspense fallback={<LoadingSpinner />}>
    {wrapWithLayout ? (
      <div className="page-layout-new">
        <Component />
      </div>
    ) : (
      <Component />
    )}
  </Suspense>
);

function IndexHtmlRedirect() {
  const location = useLocation();

  if (!location.pathname.includes('/index.html')) {
    return <Navigate to="/" replace />;
  }

  const normalizedPath = location.pathname.replace(/\/index\.html$/, '') || '/';
  const target = `${normalizedPath}${location.search}${location.hash}` || '/';
  return <Navigate to={target} replace />;
}

function App() {
  const [cookieConsentGiven, setCookieConsentGiven] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const tarteaucitronCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('tarteaucitron='));

    if (tarteaucitronCookie) {
      setCookieConsentGiven(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const listeners = [];
    let observer;

    const closeCookiePanels = () => {
      const ui = window.tarteaucitron?.userInterface;
      if (!ui) return;
      if (typeof ui.closePanel === 'function') ui.closePanel();
      if (typeof ui.closeAlert === 'function') ui.closeAlert();
    };

    const handleAllowAll = () => {
      const ui = window.tarteaucitron?.userInterface;
      if (!ui || typeof ui.respondAll !== 'function') return;
      ui.respondAll(true);
      closeCookiePanels();
    };

    const handleDenyAll = () => {
      const ui = window.tarteaucitron?.userInterface;
      if (!ui || typeof ui.respondAll !== 'function') return;
      ui.respondAll(false);
      closeCookiePanels();
    };

    const handleSave = () => {
      closeCookiePanels();
    };

    const addListener = (selector, handler) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        if (element.dataset.botlerCookieBound === 'true') {
          return;
        }

        const listener = (event) => {
          if (element.tagName !== 'A') {
            event.preventDefault();
          }
          event.stopPropagation();
          
          if (typeof handler === 'function') {
            window.setTimeout(handler, 0);
          }
        };

        element.dataset.botlerCookieBound = 'true';
        
        element.addEventListener('click', listener, { passive: false });
        element.addEventListener('touchend', listener, { passive: false });
        
        element.style.pointerEvents = 'auto';
        element.style.cursor = 'pointer';
        
        listeners.push({ element, listener });
      });
    };

    const bindCookieActions = () => {
      if (!window.tarteaucitron?.userInterface) {
        return;
      }
      addListener('.tarteaucitronAllow', handleAllowAll);
      addListener('.tarteaucitronAllowAll', handleAllowAll);
      addListener('.tarteaucitronDeny', handleDenyAll);
      addListener('.tarteaucitronDenyAll', handleDenyAll);
      
      addListener('.tarteaucitronPersonalize', () => {
        const ui = window.tarteaucitron?.userInterface;
        if (ui && typeof ui.openPanel === 'function') {
          ui.openPanel();
        }
      });
      addListener('.tarteaucitronPersonalize2', () => {
        const ui = window.tarteaucitron?.userInterface;
        if (ui && typeof ui.openPanel === 'function') {
          ui.openPanel();
        }
      });
      
      addListener('.tarteaucitronSave', handleSave);
      addListener('.tarteaucitronClose', handleSave);
      addListener('.tarteaucitronClosePanel', handleSave);
      addListener('#tarteaucitronClosePanel', handleSave);
      
      addListener('button[onclick*="tarteaucitron"]', () => {});
      addListener('a[onclick*="tarteaucitron"]', () => {});
    };

    const ensureObserver = () => {
      if (observer || typeof MutationObserver === 'undefined') {
        return;
      }
      const root = document.getElementById('tarteaucitronRoot');
      if (!root) {
        return;
      }
      observer = new MutationObserver(bindCookieActions);
      observer.observe(root, { childList: true, subtree: true });
    };

    const intervalId = window.setInterval(() => {
      ensureObserver();
      bindCookieActions();
    }, 500);

    ensureObserver();
    bindCookieActions();

    return () => {
      window.clearInterval(intervalId);
      if (observer) {
        observer.disconnect();
      }
      listeners.forEach(({ element, listener }) => {
        element.removeEventListener('click', listener);
        element.removeEventListener('touchend', listener);
      });
    };
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <Analytics />
        <ScrollToTop />
        <ErrorBoundary>
          <div className="min-h-screen flex flex-col bg-white">
            <HeaderNew />
            <main className="flex-grow pt-20">
              <Routes>
                {primaryRoutes.map(({ path, component: Component, wrapWithLayout = true }) => (
                  <Route key={path} path={path} element={renderWithLayout(Component, wrapWithLayout)} />
                ))}

                {primaryRoutes
                  .filter(({ includeIndexHtml = true }) => includeIndexHtml)
                  .map(({ path, component: Component, wrapWithLayout = true }) => {
                    const indexPath = path === '/' ? '/index.html' : `${path}/index.html`;
                    return (
                      <Route
                        key={`${path}-index`}
                        path={indexPath}
                        element={renderWithLayout(Component, wrapWithLayout)}
                      />
                    );
                  })}

                <Route path="/responsive-demo" element={renderWithLayout(ResponsiveDemo)} />
                <Route path="/responsive-demo/index.html" element={renderWithLayout(ResponsiveDemo)} />

                {process.env.NODE_ENV === 'development' && (
                  <Route
                    path="/dev"
                    element={renderWithLayout(DevPage, true)}
                  />
                )}

                <Route path="*" element={<IndexHtmlRedirect />} />
              </Routes>
            </main>
            <FooterNew />
          </div>
        </ErrorBoundary>
      </Router>
    </LanguageProvider>
  );
}

export default App;

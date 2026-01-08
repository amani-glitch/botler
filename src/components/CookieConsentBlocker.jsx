import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import '../styles/cookie-blocker.css';

/**
 * Composant qui bloque l'accès au site tant que l'utilisateur n'a pas
 * fait un choix concernant les cookies (RGPD)
 */
const CookieConsentBlocker = ({ onConsentGiven }) => {
  const [isVisible, setIsVisible] = useState(true);
  const { language } = useLanguage();

  useEffect(() => {
    // BLOQUER COMPLÈTEMENT LE BODY
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
      document.documentElement.style.overflow = 'hidden';
    }

    // Vérifier si l'utilisateur a déjà fait un choix
    const checkConsent = () => {
      if (typeof window === 'undefined' || !window.tarteaucitron) {
        return;
      }

      // Vérifier si tarteaucitron a déjà un état sauvegardé
      const tarteaucitronCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('tarteaucitron='));

      if (tarteaucitronCookie) {
        // L'utilisateur a déjà fait un choix - DÉBLOQUER LE BODY
        if (typeof document !== 'undefined') {
          document.body.style.overflow = '';
          document.body.style.position = '';
          document.body.style.width = '';
          document.body.style.height = '';
          document.documentElement.style.overflow = '';
        }
        setIsVisible(false);
        if (onConsentGiven) {
          onConsentGiven();
        }
      }
    };

    // Vérifier immédiatement
    checkConsent();

    // Surveiller les changements de cookies
    const intervalId = setInterval(() => {
      const tarteaucitronCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('tarteaucitron='));

      if (tarteaucitronCookie) {
        // DÉBLOQUER LE BODY
        if (typeof document !== 'undefined') {
          document.body.style.overflow = '';
          document.body.style.position = '';
          document.body.style.width = '';
          document.body.style.height = '';
          document.documentElement.style.overflow = '';
        }
        setIsVisible(false);
        if (onConsentGiven) {
          onConsentGiven();
        }
        clearInterval(intervalId);
      }
    }, 500);

    // Observer les clics sur les boutons Tarteaucitron
    const handleTarteaucitronAction = () => {
      setTimeout(() => {
        checkConsent();
      }, 500);
    };

    // Écouter les clics sur tous les boutons Tarteaucitron
    const buttonsSelectors = [
      '.tarteaucitronAllow',
      '.tarteaucitronDeny',
      '.tarteaucitronAllowAll',
      '.tarteaucitronDenyAll',
      '.tarteaucitronSave',
      '.tarteaucitronCloseAlert',
      '#tarteaucitronCloseAlert'
    ];

    const addButtonListeners = () => {
      buttonsSelectors.forEach(selector => {
        const buttons = document.querySelectorAll(selector);
        buttons.forEach(button => {
          button.addEventListener('click', handleTarteaucitronAction);
        });
      });
    };

    // Ajouter les listeners immédiatement et périodiquement
    addButtonListeners();
    const listenerInterval = setInterval(addButtonListeners, 1000);

    // Forcer l'affichage de la popup Tarteaucitron EN HAUT
    const showTarteaucitron = () => {
      if (window.tarteaucitron && typeof window.tarteaucitron.userInterface?.openAlert === 'function') {
        window.tarteaucitron.userInterface.openAlert();
        
        // Forcer le positionnement en haut après l'ouverture
        setTimeout(() => {
          const alertBig = document.getElementById('tarteaucitronAlertBig');
          const alertSmall = document.getElementById('tarteaucitronAlertSmall');
          const root = document.getElementById('tarteaucitronRoot');
          
          if (alertBig) {
            alertBig.style.position = 'fixed';
            alertBig.style.top = '0';
            alertBig.style.left = '0';
            alertBig.style.right = '0';
            alertBig.style.width = '100%';
            alertBig.style.bottom = 'auto';
            alertBig.style.transform = 'none';
            alertBig.style.margin = '0';
          }
          
          if (alertSmall) {
            alertSmall.style.position = 'fixed';
            alertSmall.style.top = '0';
            alertSmall.style.left = '0';
            alertSmall.style.right = '0';
            alertSmall.style.width = '100%';
            alertSmall.style.bottom = 'auto';
            alertSmall.style.transform = 'none';
            alertSmall.style.margin = '0';
          }
          
          if (root) {
            root.style.position = 'fixed';
            root.style.top = '0';
            root.style.left = '0';
            root.style.right = '0';
            root.style.width = '100%';
          }
        }, 100);
      }
    };

    setTimeout(showTarteaucitron, 500);
    const showInterval = setInterval(showTarteaucitron, 2000);

    return () => {
      clearInterval(intervalId);
      clearInterval(listenerInterval);
      clearInterval(showInterval);
      // DÉBLOQUER LE BODY au démontage du composant
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
        document.body.style.height = '';
        document.documentElement.style.overflow = '';
      }
    };
  }, [onConsentGiven]);

  if (!isVisible) {
    return null;
  }

  const translations = {
    fr: {
      title: '🔒 Accès Bloqué',
      message: 'Le site est temporairement bloqué.',
      instruction: 'Utilisez la bannière de cookies EN HAUT pour continuer',
      note: 'Acceptez ou refusez les cookies pour accéder au site (RGPD)',
      waiting: 'En attente de votre choix...'
    },
    en: {
      title: '🔒 Access Blocked',
      message: 'The site is temporarily blocked.',
      instruction: 'Use the cookie banner AT THE TOP to continue',
      note: 'Accept or decline cookies to access the site (GDPR)',
      waiting: 'Waiting for your choice...'
    }
  };

  const t = translations[language] || translations.fr;

  // Empêcher tous les clics sur l'overlay
  const handleOverlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    return false;
  };

  return (
    <div 
      className="cookie-consent-blocker" 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="cookie-blocker-title"
      onClick={handleOverlayClick}
      onTouchStart={handleOverlayClick}
      onTouchEnd={handleOverlayClick}
    >
      <div 
        className="cookie-consent-blocker__overlay" 
        aria-hidden="true"
        onClick={handleOverlayClick}
      ></div>
      <div className="cookie-consent-blocker__content">
        <div className="cookie-consent-blocker__card">
          <h2 id="cookie-blocker-title" className="cookie-consent-blocker__title">
            {t.title}
          </h2>
          <p className="cookie-consent-blocker__message">
            {t.message}
          </p>
          <p className="cookie-consent-blocker__instruction">
            ☝️ {t.instruction}
          </p>
          <div className="cookie-consent-blocker__note">
            <svg 
              className="cookie-consent-blocker__icon" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              aria-hidden="true"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
              />
            </svg>
            <span>{t.note}</span>
          </div>
          <div className="cookie-consent-blocker__waiting">
            <div className="cookie-consent-blocker__spinner" aria-hidden="true"></div>
            <span>{t.waiting}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentBlocker;

/**
 * Configuration personnalisée pour Tarteaucitron
 * - Ouvre automatiquement le popup au premier chargement
 * - Cache le citron après avoir fait un choix
 * - Assure que le citron est cliquable en plein écran
 */

export function initTarteaucitron() {
  if (typeof window === 'undefined' || !window.tarteaucitron) {
    console.warn('[Tarteaucitron] Non disponible');
    return;
  }

  // Ajouter une classe au body pour indiquer que Tarteaucitron est actif
  document.body.classList.add('tarteaucitron-active');

  // Vérifier si l'utilisateur a déjà fait un choix
  const hasConsent = document.cookie
    .split('; ')
    .find(row => row.startsWith('tarteaucitron='));

  // Si pas de choix précédent, ouvrir automatiquement le popup
  if (!hasConsent) {
    console.log('[Tarteaucitron] Premier chargement - ouverture automatique');
    
    // Attendre que tarteaucitron soit prêt
    const openPopup = () => {
      if (window.tarteaucitron?.userInterface?.openAlert) {
        window.tarteaucitron.userInterface.openAlert();
        console.log('[Tarteaucitron] Popup ouvert automatiquement');
      } else {
        console.warn('[Tarteaucitron] userInterface non disponible');
      }
    };

    // Essayer d'ouvrir immédiatement
    setTimeout(openPopup, 500);
    
    // Réessayer après 1 seconde si nécessaire
    setTimeout(openPopup, 1000);
  }

  // Surveiller les changements de consentement pour cacher le citron
  const checkAndHideIcon = () => {
    const consent = document.cookie
      .split('; ')
      .find(row => row.startsWith('tarteaucitron='));

    if (consent) {
      // L'utilisateur a fait un choix - cacher le citron
      document.body.classList.add('tarteaucitron-consent-given');
      
      const icon = document.getElementById('tarteaucitronIcon');
      if (icon) {
        icon.style.display = 'none';
        console.log('[Tarteaucitron] Citron caché après consentement');
      }

      // Fermer tous les popups
      if (window.tarteaucitron?.userInterface) {
        if (window.tarteaucitron.userInterface.closeAlert) {
          window.tarteaucitron.userInterface.closeAlert();
        }
        if (window.tarteaucitron.userInterface.closePanel) {
          window.tarteaucitron.userInterface.closePanel();
        }
      }
    } else {
      // Pas encore de consentement - s'assurer que le citron est visible
      document.body.classList.remove('tarteaucitron-consent-given');
    }
  };

  // Vérifier immédiatement
  checkAndHideIcon();

  // Surveiller les changements de cookies
  const observer = setInterval(checkAndHideIcon, 500);

  // Nettoyer après 30 secondes
  setTimeout(() => clearInterval(observer), 30000);

  // S'assurer que le citron est cliquable
  const makeIconClickable = () => {
    const icon = document.getElementById('tarteaucitronIcon');
    if (icon) {
      icon.style.pointerEvents = 'auto';
      icon.style.cursor = 'pointer';
      icon.style.zIndex = '99999999';
      icon.style.touchAction = 'manipulation';
      console.log('[Tarteaucitron] Citron rendu cliquable');
    }
  };

  // Appliquer immédiatement et surveiller les changements DOM
  setTimeout(makeIconClickable, 500);
  setTimeout(makeIconClickable, 1000);
  setTimeout(makeIconClickable, 2000);

  // Observer les changements DOM pour s'assurer que le citron reste cliquable
  if (typeof MutationObserver !== 'undefined') {
    const domObserver = new MutationObserver(makeIconClickable);
    const tarteaucitronRoot = document.getElementById('tarteaucitronRoot');
    if (tarteaucitronRoot) {
      domObserver.observe(tarteaucitronRoot, { childList: true, subtree: true });
      
      // Arrêter l'observation après 10 secondes
      setTimeout(() => domObserver.disconnect(), 10000);
    }
  }
}

// Auto-initialisation quand le script est chargé
if (typeof window !== 'undefined') {
  // Attendre que tarteaucitron soit chargé
  const waitForTarteaucitron = () => {
    if (window.tarteaucitron) {
      initTarteaucitron();
    } else {
      setTimeout(waitForTarteaucitron, 100);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', waitForTarteaucitron);
  } else {
    waitForTarteaucitron();
  }
}

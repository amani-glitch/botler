// Cette fonction surveille la taille d'écran et charge des images adaptées
document.addEventListener('DOMContentLoaded', function() {
  // Fonction pour déterminer si l'appareil est mobile
  function isMobile() {
    return window.innerWidth <= 768;
  }
  
  // Fonction pour charger des images adaptées à la taille de l'écran
  function loadResponsiveImages() {
    const isOnMobile = isMobile();
    
    // Sélectionner toutes les images avec un attribut data-src-mobile
    document.querySelectorAll('img[data-src-mobile]').forEach(img => {
      if (isOnMobile && img.getAttribute('data-src-mobile')) {
        // Si on est sur mobile et qu'il y a une version mobile de l'image
        if (img.src !== img.getAttribute('data-src-mobile')) {
          img.src = img.getAttribute('data-src-mobile');
        }
      } else if (!isOnMobile && img.getAttribute('data-src-desktop')) {
        // Si on est sur desktop et qu'il y a une version desktop de l'image
        if (img.src !== img.getAttribute('data-src-desktop')) {
          img.src = img.getAttribute('data-src-desktop');
        }
      }
    });
    
    // Ajuster la taille des conteneurs selon l'appareil
    document.querySelectorAll('.responsive-container').forEach(container => {
      if (isOnMobile) {
        container.classList.add('mobile-view');
      } else {
        container.classList.remove('mobile-view');
      }
    });
  }
  
  // Exécuter au chargement
  loadResponsiveImages();
  
  // Exécuter à chaque redimensionnement
  let resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(loadResponsiveImages, 200);
  });
});

// Fonction pour optimiser le chatbot sur mobile
function optimizeChatbotForMobile() {
  const chatbotContainer = document.getElementById('digitalhawk-chatbot-container');
  if (!chatbotContainer) return;
  
  if (window.innerWidth <= 768) {
    // Réduire la taille du chatbot sur mobile
    const chatbotElement = chatbotContainer.querySelector('.digitalhawk-chatbot-launcher');
    if (chatbotElement) {
      chatbotElement.style.width = '50px';
      chatbotElement.style.height = '50px';
      chatbotElement.style.bottom = '10px';
      chatbotElement.style.right = '10px';
    }
    
    // Ajuster la fenêtre de chat une fois ouverte
    const chatWindow = chatbotContainer.querySelector('.digitalhawk-chatbot-container');
    if (chatWindow) {
      chatWindow.style.maxWidth = '95%';
      chatWindow.style.maxHeight = '80vh';
      chatWindow.style.bottom = '10px';
      chatWindow.style.right = '10px';
    }
  }
}

// Observer les changements dans le DOM pour détecter l'ajout du chatbot
const observer = new MutationObserver(function(mutations) {
  for (let mutation of mutations) {
    if (mutation.addedNodes.length) {
      optimizeChatbotForMobile();
    }
  }
});

// Démarrer l'observation du body
observer.observe(document.body, { childList: true, subtree: true });

// Appliquer également lors du chargement complet
window.addEventListener('load', optimizeChatbotForMobile);
window.addEventListener('resize', optimizeChatbotForMobile);
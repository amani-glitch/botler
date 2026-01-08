import { useEffect } from 'react';
import { loadScriptOnce, loadStylesheetOnce } from '../utils/externalAssets';

/**
 * Hook personnalisé pour initialiser le chatbot sur n'importe quelle page
 * @param {string} chatbotId - L'ID du chatbot à charger
 * @param {string} pageName - Le nom de la page (pour les logs)
 */
export const useChatbot = (chatbotId, pageName = 'Page') => {
  useEffect(() => {
    console.log(`[Chatbot ${pageName}] 🚀 Initialisation...`);
    let isCancelled = false;
    let timeoutId = null;

    const initializeChatbot = async () => {
      try {
        // Déterminer l'URL de base selon l'environnement
        const isDev = window.location.hostname === 'localhost';
        const chatbotBaseUrl = isDev 
          ? '/chatbot-api/' 
          : 'https://chatbot-bestoftours.fly.dev/';
        
        console.log(`[Chatbot ${pageName}] 🌐 Environnement: ${isDev ? 'Développement' : 'Production'}`);
        console.log(`[Chatbot ${pageName}] 🔗 URL de base: ${chatbotBaseUrl}`);
        
        // Charger les styles
        await Promise.all([
          loadStylesheetOnce(`${chatbotBaseUrl}chatbot.css`),
          loadStylesheetOnce('/chatbot-mobile.css?v=20241202')
        ]);
        console.log(`[Chatbot ${pageName}] ✅ Styles chargés`);

        // Charger le script
        await loadScriptOnce(`${chatbotBaseUrl}chatbot.js`, { async: true });
        console.log(`[Chatbot ${pageName}] ✅ Script chargé`);

        if (isCancelled) {
          console.log(`[Chatbot ${pageName}] ⚠️ Annulé (composant démonté)`);
          return;
        }

        // Attendre que le script s'initialise
        await new Promise(resolve => {
          timeoutId = setTimeout(resolve, 500);
        });

        if (isCancelled) {
          console.log(`[Chatbot ${pageName}] ⚠️ Annulé après délai`);
          return;
        }

        // Vérifier que la fonction est disponible
        if (typeof window.DigitalHawkChatbot !== 'function') {
          console.error(`[Chatbot ${pageName}] ❌ window.DigitalHawkChatbot non disponible`);
          return;
        }

        console.log(`[Chatbot ${pageName}] ⚙️ Configuration avec ID: ${chatbotId}`);
        window.DigitalHawkChatbot_id = chatbotId;
        window.DigitalHawkChatbot_baseUrl = chatbotBaseUrl;

        // Créer ou réutiliser le conteneur
        let container = document.getElementById('digitalhawk-chatbot-container');
        if (!container) {
          console.log(`[Chatbot ${pageName}] 📦 Création du conteneur`);
          container = document.createElement('div');
          container.id = 'digitalhawk-chatbot-container';
          document.body.appendChild(container);
        } else {
          console.log(`[Chatbot ${pageName}] 📦 Réutilisation du conteneur existant`);
          // Vider le conteneur pour le réinitialiser
          container.innerHTML = '';
        }

        console.log(`[Chatbot ${pageName}] 🎯 Initialisation du chatbot...`);
        window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
        console.log(`[Chatbot ${pageName}] ✅ Chatbot initialisé avec succès !`);
        
      } catch (error) {
        console.error(`[Chatbot ${pageName}] ❌ Erreur:`, error);
      }
    };

    // Initialiser immédiatement
    initializeChatbot();

    return () => {
      console.log(`[Chatbot ${pageName}] 🧹 Cleanup complet`);
      isCancelled = true;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      // Nettoyer complètement le chatbot
      const container = document.getElementById('digitalhawk-chatbot-container');
      if (container) {
        container.remove();
      }
      
      // Supprimer les éléments du chatbot
      const chatbotWidget = document.querySelector('.digitalhawk-chatbot-widget');
      if (chatbotWidget) {
        chatbotWidget.remove();
      }
      
      const chatbotButton = document.querySelector('.digitalhawk-chatbot-button');
      if (chatbotButton) {
        chatbotButton.remove();
      }
      
      // Nettoyer les variables globales
      delete window.DigitalHawkChatbot_id;
      delete window.DigitalHawkChatbot_baseUrl;
    };
  }, [chatbotId, pageName]);
};

// IDs des chatbots par page
export const CHATBOT_IDS = {
  HOME: 'gzMc2KBEHv8xPj9Kq12Z',
  TOURISME: 'JEpBBaGAJt2LUW17AO58',
  VITICULTURE: 'bGDDPDRuJW67tCGDjcZF',
  RESTAURANTS: 'n6rW1GDMcZVeZiTeFtty',
  BOULANGERIE: 'SrQcP5maCBJoLRCw4Vdj',
  IMMOBILIER: 'y56Zm43e3cZgNUmM1SPl',
  HEBERGEMENTS: 'y3mBcRDY1Fz0fHV6dVQ5',
  BOUTIQUE: 'password123', // Chatbot pour les boutiques/commerces
};

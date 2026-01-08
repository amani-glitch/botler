import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';

export const useTranslation = () => {
  const { language } = useLanguage();
  
  const t = (key, defaultValue = '') => {
    try {
      // On divise la clé en segments
      const segments = key.split('.');
      
      // On commence par essayer avec la langue actuelle
      if (segments[0] !== 'fr' && segments[0] !== 'en') {
        // Cas 1: Vérifier d'abord si la clé existe avec la structure "langue.section.reste..."
        let currentLangValue = translations[language];
        
        // On commence à partir du premier segment (pas la langue)
        for (let i = 0; i < segments.length; i++) {
          if (!currentLangValue || typeof currentLangValue !== 'object') {
            break;
          }
          currentLangValue = currentLangValue[segments[i]];
        }
        
        // Si on a trouvé une valeur, on la retourne
        if (currentLangValue !== undefined && currentLangValue !== null) {
          return currentLangValue;
        }
        
        // Cas 2: Vérifier si la clé existe avec la structure "section.langue.reste..."
        // C'est pour gérer le cas de "contact.fr.title" ou "contact.en.title"
        if (segments[0] && translations[segments[0]]) {
          let sectionLangValue = translations[segments[0]][language];
          if (sectionLangValue) {
            // Si la section contient la langue actuelle, on navigue dans les sous-segments restants
            for (let i = 1; i < segments.length; i++) {
              if (!sectionLangValue || typeof sectionLangValue !== 'object') {
                break;
              }
              sectionLangValue = sectionLangValue[segments[i]];
            }
            
            // Si on a trouvé une valeur, on la retourne
            if (sectionLangValue !== undefined && sectionLangValue !== null) {
              return sectionLangValue;
            }
          }
        }
        
        // Fallback au français si aucune traduction n'est trouvée dans la langue courante
        // et que la langue courante n'est pas le français
        if (language !== 'fr') {
          let frValue = translations.fr;
          for (let i = 0; i < segments.length; i++) {
            if (!frValue || typeof frValue !== 'object') {
              return defaultValue || key;
            }
            frValue = frValue[segments[i]];
          }
          
          if (frValue !== undefined && frValue !== null) {
            return frValue;
          }
        }
      }
      
      // Si la clé commence déjà par une langue ou si on n'a pas trouvé de traduction
      // on utilise la clé telle quelle
      return defaultValue || key;
    } catch (error) {
      console.error('Translation error for key:', key, error);
      return defaultValue || key;
    }
  };
  
  return { t };
};


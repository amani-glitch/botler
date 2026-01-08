import React from 'react';

/**
 * Composant de test pour le JSON-LD 
 * Ce composant a été modifié pour être complètement désactivé,
 * comme demandé par le client.
 */
const DevJsonLdTester = () => {
  // Ce composant ne rend rien, peu importe l'environnement
  return null;

  const [jsonLdData, setJsonLdData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fonction pour extraire et analyser les données JSON-LD de la page
    const extractJsonLd = () => {
      const jsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
      if (jsonLdScripts.length === 0) {
        setJsonLdData([{ error: "Aucune donnée JSON-LD trouvée sur cette page" }]);
        return;
      }

      const extractedData = [];
      jsonLdScripts.forEach((script, index) => {
        try {
          const data = JSON.parse(script.innerText);
          extractedData.push(data);
        } catch (error) {
          extractedData.push({ 
            error: `Erreur d'analyse JSON à l'index ${index}`, 
            details: error.message 
          });
        }
      });

      setJsonLdData(extractedData);
    };

    // Extraire les données JSON-LD au chargement et lors des changements d'URL
    extractJsonLd();

    // Réexécuter lors des changements d'URL pour les SPAs
    const handleUrlChange = () => {
      setTimeout(extractJsonLd, 500);
    };

    window.addEventListener('popstate', handleUrlChange);
    
    // Cleanup
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  // Styles pour le composant
  const styles = {
    button: {
      position: 'fixed',
      bottom: '20px',
      left: '20px',
      backgroundColor: '#2563eb',
      color: 'white',
      padding: '8px 12px',
      borderRadius: '4px',
      cursor: 'pointer',
      zIndex: 9998,
      boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
      fontSize: '14px',
    },
    panel: {
      position: 'fixed',
      bottom: isVisible ? '20px' : '-1000px',
      left: '20px',
      width: '600px',
      maxHeight: '80vh',
      backgroundColor: '#1e293b',
      color: 'white',
      padding: '15px',
      borderRadius: '8px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
      zIndex: 9997,
      overflowY: 'auto',
      transition: 'bottom 0.3s ease-in-out',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '15px',
      paddingBottom: '10px',
      borderBottom: '1px solid #334155',
    },
    title: {
      margin: 0,
      fontSize: '16px',
      fontWeight: 'bold',
    },
    closeButton: {
      backgroundColor: 'transparent',
      color: '#94a3b8',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
    },
    jsonItem: {
      marginBottom: '15px',
      backgroundColor: '#0f172a',
      padding: '10px',
      borderRadius: '4px',
    },
    jsonTitle: {
      marginTop: 0,
      marginBottom: '10px',
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#e2e8f0',
    },
    pre: {
      margin: 0,
      whiteSpace: 'pre-wrap',
      fontSize: '13px',
      color: '#cbd5e1',
      overflowX: 'auto',
      maxHeight: '300px',
    },
  };

  return (
    <>
      <button 
        style={styles.button}
        onClick={() => setIsVisible(!isVisible)}
      >
        {isVisible ? "Masquer JSON-LD" : "Afficher JSON-LD"}
      </button>

      <div style={styles.panel}>
        <div style={styles.header}>
          <h3 style={styles.title}>Données JSON-LD détectées</h3>
          <button 
            style={styles.closeButton}
            onClick={() => setIsVisible(false)}
          >
            ✕
          </button>
        </div>

        {jsonLdData.length === 0 ? (
          <div>Chargement des données JSON-LD...</div>
        ) : (
          jsonLdData.map((data, index) => (
            <div key={index} style={styles.jsonItem}>
              <h4 style={styles.jsonTitle}>Bloc #{index + 1} {data.error && '(Erreur)'}</h4>
              <pre style={styles.pre}>
                {data.error 
                  ? JSON.stringify(data, null, 2) 
                  : JSON.stringify(data, null, 2)
                }
              </pre>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default DevJsonLdTester;
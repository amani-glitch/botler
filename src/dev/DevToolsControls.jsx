import React from 'react';

/**
 * Panneau de contrôle pour activer/désactiver les outils de développement
 * Ce composant a été modifié pour être complètement désactivé,
 * comme demandé par le client.
 */
const DevToolsControls = () => {
  // Retourne null pour ne rien afficher
  return null;
  const [devToolsEnabled, setDevToolsEnabledState] = useState(isDevToolsEnabled());
  const [seoTesterEnabled, setSeoTesterEnabled] = useState(isToolEnabled('seoTester'));

  // État initial au chargement
  useEffect(() => {
    setDevToolsEnabledState(isDevToolsEnabled());
    setSeoTesterEnabled(isToolEnabled('seoTester'));
  }, []);

  // Gestionnaire pour l'activation/désactivation de tous les outils
  const handleToggleDevTools = () => {
    const newState = !devToolsEnabled;
    setDevToolsEnabled(newState);
    setDevToolsEnabledState(newState);
  };

  // Gestionnaire pour l'activation/désactivation d'un outil spécifique
  const handleToggleTool = (toolName) => {
    const newState = toolName === 'seoTester' ? !seoTesterEnabled : false;
    setToolEnabled(toolName, newState);
    
    if (toolName === 'seoTester') {
      setSeoTesterEnabled(newState);
    }
  };

  const styles = {
    container: {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: '#1e293b',
      color: 'white',
      padding: '15px',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
      zIndex: 9999,
      width: '300px',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '10px',
    },
    title: {
      margin: 0,
      fontSize: '16px',
      fontWeight: 'bold',
    },
    toggleContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      margin: '8px 0',
    },
    toggle: {
      position: 'relative',
      display: 'inline-block',
      width: '50px',
      height: '24px',
    },
    toggleInput: {
      opacity: 0,
      width: 0,
      height: 0,
    },
    toggleSlider: {
      position: 'absolute',
      cursor: 'pointer',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: '#ccc',
      borderRadius: '24px',
      transition: '0.4s',
    },
    toggleSliderChecked: {
      backgroundColor: '#2563eb',
    },
    toggleSliderBefore: {
      position: 'absolute',
      content: '""',
      height: '16px',
      width: '16px',
      left: '4px',
      bottom: '4px',
      backgroundColor: 'white',
      borderRadius: '50%',
      transition: '0.4s',
    },
    toggleSliderBeforeChecked: {
      transform: 'translateX(26px)',
    },
    footer: {
      fontSize: '10px',
      color: '#94a3b8',
      marginTop: '10px',
      textAlign: 'center',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Outils de développement</h3>
      </div>
      
      <div style={styles.toggleContainer}>
        <span>Activer les outils de développement</span>
        <label style={styles.toggle}>
          <input 
            type="checkbox" 
            checked={devToolsEnabled}
            onChange={handleToggleDevTools}
            style={styles.toggleInput}
          />
          <span 
            style={{
              ...styles.toggleSlider,
              ...(devToolsEnabled ? styles.toggleSliderChecked : {})
            }}
          >
            <span 
              style={{
                ...styles.toggleSliderBefore,
                ...(devToolsEnabled ? styles.toggleSliderBeforeChecked : {})
              }}
            />
          </span>
        </label>
      </div>

      <div style={{...styles.toggleContainer, opacity: devToolsEnabled ? 1 : 0.5}}>
        <span>Testeur SEO</span>
        <label style={styles.toggle}>
          <input 
            type="checkbox" 
            checked={seoTesterEnabled}
            onChange={() => handleToggleTool('seoTester')}
            disabled={!devToolsEnabled}
            style={styles.toggleInput}
          />
          <span 
            style={{
              ...styles.toggleSlider,
              ...(seoTesterEnabled && devToolsEnabled ? styles.toggleSliderChecked : {})
            }}
          >
            <span 
              style={{
                ...styles.toggleSliderBefore,
                ...(seoTesterEnabled && devToolsEnabled ? styles.toggleSliderBeforeChecked : {})
              }}
            />
          </span>
        </label>
      </div>

      <div style={styles.footer}>
        Ces contrôles ne sont disponibles qu'en environnement de développement.
      </div>
    </div>
  );
};

export default DevToolsControls;
// ResponsiveDemo.jsx - Page de démonstration des composants responsifs
import React from 'react';
import { Helmet } from 'react-helmet-async';
import ResponsiveContainer from '../components/ResponsiveContainer';
import ResponsiveImage from '../components/ResponsiveImage';
import { useResponsive } from '../hooks/useResponsive';

const ResponsiveDemo = () => {
  const { 
    isMobile, 
    isTablet, 
    isDesktop,
    windowWidth,
    windowHeight
  } = useResponsive();

  return (
    <div className="fade-in">
      <Helmet>
        <title>Démonstration Responsive - Botler 360</title>
        <meta
          name="description"
          content="Page de démonstration des fonctionnalités responsives de Botler 360"
        />
      </Helmet>

      <section className="section-padding-responsive bg-white">
        <ResponsiveContainer maxWidth="4xl" className="space-y-12">
          <div className="text-center">
            <h1 className="fluid-text-4xl font-bold botler-text-navy mb-6">
              Démonstration Responsive
            </h1>
            <p className="fluid-text-lg text-gray-700 max-w-2xl mx-auto">
              Cette page montre comment utiliser les composants et hooks responsifs pour créer des interfaces adaptées à tous les appareils.
            </p>
          </div>

          {/* Détection de l'appareil */}
          <div className="p-6 border rounded-lg bg-gray-50">
            <h2 className="fluid-text-2xl font-bold botler-text-navy mb-4">Détection d'appareil</h2>
            <div className="space-y-2">
              <p>Largeur actuelle : <span className="font-semibold">{windowWidth}px</span></p>
              <p>Hauteur actuelle : <span className="font-semibold">{windowHeight}px</span></p>
              <p>Type d'appareil : <span className="font-semibold">
                {isMobile && "Mobile"}
                {isTablet && "Tablette"}
                {isDesktop && "Ordinateur"}
              </span></p>
            </div>
          </div>

          {/* Grille responsive */}
          <div>
            <h2 className="fluid-text-2xl font-bold botler-text-navy mb-4">Grille Responsive</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="p-4 bg-blue-100 rounded-lg text-center">
                  Élément {item}
                </div>
              ))}
            </div>
          </div>

          {/* Images responsives */}
          <div>
            <h2 className="fluid-text-2xl font-bold botler-text-navy mb-4">Images Responsives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Image Standard</h3>
                <img src="/BG.png" alt="Logo Botler" className="w-full h-auto" />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">Composant ResponsiveImage</h3>
                <ResponsiveImage 
                  src="/BG.png" 
                  alt="Logo Botler" 
                  className="rounded-lg" 
                  sizes="(max-width: 768px) 100vw, 50vw" 
                />
              </div>
            </div>
          </div>

          {/* Typographie fluide */}
          <div>
            <h2 className="fluid-text-2xl font-bold botler-text-navy mb-4">Typographie Fluide</h2>
            <div className="space-y-4">
              <p className="fluid-text-sm">Texte petit (fluid-text-sm)</p>
              <p className="fluid-text-base">Texte normal (fluid-text-base)</p>
              <p className="fluid-text-lg">Texte large (fluid-text-lg)</p>
              <p className="fluid-text-xl">Texte XL (fluid-text-xl)</p>
              <p className="fluid-text-2xl">Texte 2XL (fluid-text-2xl)</p>
              <p className="fluid-text-3xl">Texte 3XL (fluid-text-3xl)</p>
            </div>
          </div>

          {/* Conteneurs responsifs */}
          <div>
            <h2 className="fluid-text-2xl font-bold botler-text-navy mb-4">Conteneurs Responsifs</h2>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg bg-gray-50">
                <p>Conteneur actuel: maxWidth="4xl"</p>
              </div>
              <ResponsiveContainer maxWidth="sm" className="p-4 border rounded-lg bg-blue-50">
                <p>Conteneur avec maxWidth="sm"</p>
              </ResponsiveContainer>
              <ResponsiveContainer maxWidth="md" className="p-4 border rounded-lg bg-green-50">
                <p>Conteneur avec maxWidth="md"</p>
              </ResponsiveContainer>
              <ResponsiveContainer maxWidth="lg" className="p-4 border rounded-lg bg-yellow-50">
                <p>Conteneur avec maxWidth="lg"</p>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Contenu conditionnel */}
          <div>
            <h2 className="fluid-text-2xl font-bold botler-text-navy mb-4">Contenu Conditionnel</h2>
            <div className="p-6 border rounded-lg">
              {isMobile && (
                <div className="p-4 bg-blue-100 rounded-lg">
                  <p>Ce contenu n'est visible que sur mobile</p>
                </div>
              )}
              {isTablet && (
                <div className="p-4 bg-green-100 rounded-lg">
                  <p>Ce contenu n'est visible que sur tablette</p>
                </div>
              )}
              {isDesktop && (
                <div className="p-4 bg-yellow-100 rounded-lg">
                  <p>Ce contenu n'est visible que sur desktop</p>
                </div>
              )}
              <div className="hidden sm:block p-4 bg-purple-100 rounded-lg mt-4">
                <p>Ce contenu est caché sur mobile mais visible sur les écrans sm et plus</p>
              </div>
              <div className="block md:hidden p-4 bg-red-100 rounded-lg mt-4">
                <p>Ce contenu est visible sur mobile et tablette mais caché sur desktop</p>
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>
    </div>
  );
};

export default ResponsiveDemo;
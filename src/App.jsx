import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Gallery from './components/Gallery';
import Movements from './components/Movements';
import ArtStudio from './components/ArtStudio';
import ColorLab from './components/ColorLab';
import ArtQuiz from './components/ArtQuiz';
import AboutJoao from './components/AboutJoao';
import ArtworkModal from './components/ArtworkModal';
import Footer from './components/Footer';
import { toggleAmbientAudio, stopAmbientAudio } from './utils/ambientAudio';
import { Brush, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('banner');
  const [favorites, setFavorites] = useState(['noite-estrelada', 'abaporu']);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  // Load favorites from local storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('joao_art_favorites');
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('joao_art_favorites', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const handleAudioToggle = () => {
    toggleAmbientAudio((playing) => setIsAudioPlaying(playing));
  };

  const navigateTo = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans">
      {/* Global Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoriteCount={favorites.length}
        isAudioPlaying={isAudioPlaying}
        toggleAudio={handleAudioToggle}
      />

      {/* Main Content Areas */}
      <main className="flex-1">
        {/* Banner Section is always displayed on 'banner' tab, and its hero stays prominent */}
        {activeTab === 'banner' && (
          <>
            <Banner onNavigate={navigateTo} />
            
            {/* Highlights Gallery Preview */}
            <div className="mt-6">
              <Gallery
                onSelectArtwork={(art) => setSelectedArtwork(art)}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            </div>

            {/* Quick Interactive Studio Teaser */}
            <div className="bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 py-12 border-y border-amber-900/30">
              <div className="max-w-5xl mx-auto px-4 text-center">
                <span className="text-xs font-mono-code text-amber-400 uppercase tracking-widest block mb-2">
                  ✦ EXPERIÊNCIA INTERATIVA NO ATELIÊ ✦
                </span>
                <h3 className="text-3xl font-black font-cinzel text-white mb-4">
                  Crie sua Própria Obra de Arte com a Assinatura João
                </h3>
                <p className="text-stone-300 text-sm max-w-2xl mx-auto mb-6">
                  Experimente nossa tela digital com pincéis a óleo, spray urbano, borrachas e paletas dos grandes mestres da história.
                </p>
                <button
                  onClick={() => navigateTo('studio')}
                  className="px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm tracking-wide shadow-xl shadow-amber-500/20 transition cursor-pointer inline-flex items-center gap-2"
                >
                  <Brush className="w-4 h-4" />
                  <span>Entrar no Ateliê Digital Agora</span>
                </button>
              </div>
            </div>

            {/* Movements Section */}
            <Movements onSelectMovementFilter={() => navigateTo('gallery')} />

            {/* Color Lab Section */}
            <ColorLab />
          </>
        )}

        {activeTab === 'gallery' && (
          <div className="animate-fadeIn">
            <Gallery
              onSelectArtwork={(art) => setSelectedArtwork(art)}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          </div>
        )}

        {activeTab === 'movements' && (
          <div className="animate-fadeIn">
            <Movements onSelectMovementFilter={() => navigateTo('gallery')} />
          </div>
        )}

        {activeTab === 'studio' && (
          <div className="animate-fadeIn">
            <ArtStudio />
          </div>
        )}

        {activeTab === 'colors' && (
          <div className="animate-fadeIn">
            <ColorLab />
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="animate-fadeIn">
            <ArtQuiz />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="animate-fadeIn">
            <AboutJoao />
          </div>
        )}
      </main>

      {/* Floating Fast-Access Ateliê Button when not on studio tab */}
      {activeTab !== 'studio' && (
        <button
          onClick={() => navigateTo('studio')}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 p-3.5 rounded-full shadow-2xl shadow-amber-500/40 border border-amber-300 transition-transform hover:scale-110 cursor-pointer flex items-center gap-2 group"
          title="Abrir Ateliê Digital de Pintura"
        >
          <Brush className="w-5 h-5" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 font-bold text-xs">
            Pintar no Ateliê
          </span>
        </button>
      )}

      {/* Modal for detailed artwork view */}
      {selectedArtwork && (
        <ArtworkModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
          isFavorite={favorites.includes(selectedArtwork.id)}
          toggleFavorite={toggleFavorite}
        />
      )}

      {/* Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}

import React, { useState } from 'react';
import { Palette, Brush, BookOpen, Sparkles, Heart, Menu, X, Music, Volume2, VolumeX, Award } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, favoriteCount, isAudioPlaying, toggleAudio }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'banner', label: 'Início', icon: Sparkles },
    { id: 'gallery', label: 'Galeria Virtual', icon: Palette },
    { id: 'movements', label: 'História & Movimentos', icon: BookOpen },
    { id: 'studio', label: 'Ateliê Digital', icon: Brush, highlight: true },
    { id: 'colors', label: 'Laboratório de Cores', icon: Sparkles },
    { id: 'quiz', label: 'Quiz de Arte', icon: Award },
    { id: 'about', label: 'Curadoria João', icon: Palette },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-stone-950/90 backdrop-blur-md border-b border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('banner')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 shadow-md shadow-amber-500/20 group-hover:scale-105 transition">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <div className="font-cinzel font-black tracking-widest text-lg text-amber-200 group-hover:text-amber-100 transition flex items-center gap-2">
                <span>JOÃO</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono-code font-normal">ARTES</span>
              </div>
              <div className="text-[10px] text-stone-400 font-sans tracking-wide">
                Galeria & Ateliê Cultural
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                      : item.highlight
                      ? 'text-amber-300 hover:bg-stone-900 bg-amber-950/30 border border-amber-700/30'
                      : 'text-stone-300 hover:text-amber-200 hover:bg-stone-900'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-stone-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons: Audio toggle & Favorites */}
          <div className="flex items-center gap-2">
            {/* Ambient sound toggle */}
            <button
              onClick={toggleAudio}
              title={isAudioPlaying ? 'Pausar Trilha de Museu' : 'Ouvir Trilha Sonora de Museu (Web Audio)'}
              className={`p-2 rounded-full border transition cursor-pointer flex items-center gap-1 text-xs ${
                isAudioPlaying
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                  : 'bg-stone-900 text-stone-400 border-stone-800 hover:text-stone-200'
              }`}
            >
              {isAudioPlaying ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline text-[11px] font-mono-code">
                {isAudioPlaying ? 'Música: ON' : 'Música: OFF'}
              </span>
            </button>

            {/* Favorite Counter badge */}
            <button
              onClick={() => handleNavClick('gallery')}
              className="p-2 rounded-full bg-stone-900 border border-stone-800 text-stone-300 hover:text-rose-400 transition cursor-pointer relative"
              title="Obras Favoritadas"
            >
              <Heart className={`w-4 h-4 ${favoriteCount > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {favoriteCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-stone-900 border border-stone-800 text-stone-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-950 border-b border-amber-900/30 px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold'
                    : 'text-stone-300 hover:bg-stone-900'
                }`}
              >
                <Icon className="w-4 h-4 text-amber-400" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

import React, { useEffect } from 'react';
import { X, Heart, MapPin, Calendar, Layers, Maximize2, Sparkles, Palette } from 'lucide-react';

export default function ArtworkModal({ artwork, onClose, isFavorite, toggleFavorite }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!artwork) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/80 backdrop-blur-md animate-fadeIn">
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative bg-stone-900 border border-amber-900/40 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 scrollbar-thin">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-stone-950/80 border border-stone-800 text-stone-300 hover:text-white hover:bg-stone-800 transition cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Image visual */}
          <div className="md:col-span-6 bg-stone-950 flex items-center justify-center relative p-4 sm:p-6">
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border border-stone-800/80"
            />
          </div>

          {/* Details */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono-code">
                  {artwork.movement}
                </span>
                <button
                  onClick={() => toggleFavorite(artwork.id)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-950 border border-stone-800 text-xs text-stone-300 hover:text-rose-400 cursor-pointer"
                >
                  <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                  <span>{isFavorite ? 'Favoritada' : 'Favoritar'}</span>
                </button>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-serif-title text-stone-100 mb-2">
                {artwork.title}
              </h3>

              <div className="text-amber-200/90 text-sm font-semibold mb-6 flex items-center gap-2">
                <span>{artwork.artist}</span>
                <span>•</span>
                <span className="font-mono-code">{artwork.year}</span>
              </div>

              {/* Technical specs grid */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-stone-950/60 p-3.5 rounded-xl border border-stone-800/80 mb-6 font-mono-code">
                <div>
                  <span className="text-stone-500 block">Técnica:</span>
                  <span className="text-stone-300 font-sans">{artwork.technique}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">Dimensões:</span>
                  <span className="text-stone-300">{artwork.dimensions}</span>
                </div>
                <div className="col-span-2 pt-2 border-t border-stone-800/60 flex items-center gap-1.5 text-stone-400">
                  <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="font-sans text-[11px] truncate">{artwork.location}</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 font-mono-code">
                  Contexto Histórico & Estético:
                </h4>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                  {artwork.description}
                </p>
              </div>

              {/* Curator Note */}
              <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-3.5 mb-6">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono-code">
                  <Sparkles className="w-3 h-3" /> Nota da Curadoria João:
                </div>
                <p className="text-xs text-amber-100/90 italic leading-relaxed">
                  "{artwork.curatorNote}"
                </p>
              </div>

              {/* Color Palette */}
              <div>
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 block font-mono-code">
                  Paleta de Cores Extraída:
                </span>
                <div className="flex items-center gap-2">
                  {artwork.colorPalette.map((color, i) => (
                    <div key={i} className="flex items-center gap-1 bg-stone-950 px-2 py-1 rounded-lg border border-stone-800">
                      <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: color }} />
                      <span className="text-[10px] font-mono-code text-stone-400">{color}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { BookOpen, Sparkles, User, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { artMovements } from '../data/artData';

export default function Movements({ onSelectMovementFilter }) {
  const [activeMovementId, setActiveMovementId] = useState(artMovements[0].id);

  const selectedMovement = artMovements.find((m) => m.id === activeMovementId) || artMovements[0];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>História da Arte Universal</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-cinzel text-stone-100 mb-4 tracking-wide">
          Movimentos & Vanguardas
        </h2>
        <p className="text-stone-400 text-sm sm:text-base">
          Uma jornada visual e reflexiva através das épocas que moldaram o pensamento, a estética e a expressão artística da humanidade.
        </p>
      </div>

      {/* Movement Selector Tabs (Scrollable on mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin">
        {artMovements.map((movement) => {
          const isSelected = movement.id === activeMovementId;
          return (
            <button
              key={movement.id}
              onClick={() => setActiveMovementId(movement.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 border ${
                isSelected
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-stone-950 border-amber-400 shadow-lg shadow-amber-600/30 font-bold scale-105'
                  : 'bg-stone-900 text-stone-400 hover:text-stone-200 border-stone-800 hover:bg-stone-800'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-stone-950' : 'bg-amber-500/60'}`} />
              <span>{movement.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Movement Deep-Dive Spotlight Card */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl backdrop-blur">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full overflow-hidden bg-stone-950">
            <img
              src={selectedMovement.bgImage}
              alt={selectedMovement.title}
              className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-stone-950 uppercase tracking-widest mb-2 shadow">
                {selectedMovement.badge}
              </span>
              <div className="flex items-center gap-2 text-stone-300 text-xs font-mono-code mb-1">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>{selectedMovement.period}</span>
              </div>
              <h3 className="text-3xl font-black font-cinzel text-white drop-shadow">
                {selectedMovement.title}
              </h3>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="text-amber-400 text-sm font-serif-title italic mb-4">
                "{selectedMovement.subtitle}"
              </div>

              <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6">
                {selectedMovement.description}
              </p>

              {/* Characteristics checklist */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 font-mono-code flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Características Fundamentais:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedMovement.characteristics.map((char, index) => (
                    <div
                      key={index}
                      className="bg-stone-950/60 border border-stone-800/80 rounded-xl p-2.5 flex items-start gap-2 text-xs text-stone-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{char}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Artists */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 font-mono-code flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" /> Principais Mestres & Expoentes:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMovement.keyArtists.map((artist, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-stone-950 border border-amber-900/40 text-amber-200 text-xs font-medium"
                    >
                      {artist}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom curatorial action */}
            <div className="pt-6 border-t border-stone-800/80 flex items-center justify-between">
              <span className="text-xs text-stone-400">
                Gostou deste estilo? Experimente recriá-lo no Ateliê Digital!
              </span>
              <button
                onClick={() => onSelectMovementFilter(selectedMovement.title)}
                className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold flex items-center gap-2 transition cursor-pointer"
              >
                <span>Ver Obras Deste Movimento</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

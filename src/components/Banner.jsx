import React, { useState } from 'react';
import { Sparkles, Palette, Shield, Terminal, Brush, Sliders, Check, Flame, Eye } from 'lucide-react';

export default function Banner({ onNavigate }) {
  const [bannerName, setBannerName] = useState('JOÃO');
  const [subtitle, setSubtitle] = useState('Portal & Galeria Internacional de Belas Artes');
  const [bannerTheme, setBannerTheme] = useState('gold'); // 'gold' | 'cyber' | 'painter' | 'modern'
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [badgeText, setBadgeText] = useState('Curadoria & Coleção Oficial');

  return (
    <section className="relative overflow-hidden border-b border-amber-900/30 bg-stone-950">
      {/* Top micro-banner */}
      <div className="bg-gradient-to-r from-amber-950/80 via-amber-900/40 to-stone-950 py-1.5 px-4 border-b border-amber-500/20 text-xs text-amber-200/90 flex items-center justify-between font-mono-code">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-semibold text-amber-400">GALERIA ONLINE:</span>
          <span>Acervo João em Exposição Permanente • Belas Artes, Pintura, História e Ateliê Digital</span>
        </div>
        <button
          onClick={() => setShowCustomizer(!showCustomizer)}
          className="flex items-center gap-1.5 text-amber-300 hover:text-amber-100 bg-amber-900/40 hover:bg-amber-800/60 px-2.5 py-0.5 rounded-full text-[11px] transition border border-amber-600/30 cursor-pointer"
        >
          <Sliders className="w-3 h-3" />
          <span>{showCustomizer ? 'Fechar Personalizador' : 'Customizar Banner'}</span>
        </button>
      </div>

      {/* Interactive Banner Customizer Panel (if opened) */}
      {showCustomizer && (
        <div className="bg-stone-900/95 border-b border-amber-500/30 px-6 py-4 backdrop-blur-md transition-all animate-fadeIn">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 font-mono-code">
                <Sliders className="w-3.5 h-3.5" /> Painel de Personalização do Banner de João
              </h4>
              <span className="text-[11px] text-stone-400">Altere o texto, estilo estético e insígnia em tempo real</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-stone-300 block mb-1">Nome no Banner:</label>
                <input
                  type="text"
                  value={bannerName}
                  onChange={(e) => setBannerName(e.target.value)}
                  className="w-full bg-stone-950 border border-amber-700/50 rounded px-3 py-1.5 text-sm text-amber-200 focus:outline-none focus:border-amber-400 font-bold"
                  placeholder="Ex: JOÃO"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-300 block mb-1">Subtítulo / Descrição:</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded px-3 py-1.5 text-sm text-stone-200 focus:outline-none focus:border-amber-400"
                  placeholder="Subtítulo do Portal"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-300 block mb-1">Estilo Visual do Banner:</label>
                <div className="grid grid-cols-4 gap-1">
                  <button
                    onClick={() => setBannerTheme('gold')}
                    className={`px-2 py-1.5 rounded text-xs text-center border font-medium transition cursor-pointer ${
                      bannerTheme === 'gold'
                        ? 'bg-amber-600 text-stone-950 border-amber-300 font-bold'
                        : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                    }`}
                  >
                    Museu Ouro
                  </button>
                  <button
                    onClick={() => setBannerTheme('cyber')}
                    className={`px-2 py-1.5 rounded text-xs text-center border font-medium transition cursor-pointer ${
                      bannerTheme === 'cyber'
                        ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                        : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                    }`}
                  >
                    Cyber / Glitch
                  </button>
                  <button
                    onClick={() => setBannerTheme('painter')}
                    className={`px-2 py-1.5 rounded text-xs text-center border font-medium transition cursor-pointer ${
                      bannerTheme === 'painter'
                        ? 'bg-rose-600 text-white border-rose-300 font-bold'
                        : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                    }`}
                  >
                    Aquarela
                  </button>
                  <button
                    onClick={() => setBannerTheme('modern')}
                    className={`px-2 py-1.5 rounded text-xs text-center border font-medium transition cursor-pointer ${
                      bannerTheme === 'modern'
                        ? 'bg-stone-100 text-stone-950 border-white font-bold'
                        : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
                    }`}
                  >
                    Minimal
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Banner Visual Container */}
      <div className={`relative px-6 py-16 md:py-24 transition-colors duration-500 ${
        bannerTheme === 'gold'
          ? 'bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950'
          : bannerTheme === 'cyber'
          ? 'bg-gradient-to-b from-cyan-950/40 via-stone-950 to-stone-950 font-mono-code'
          : bannerTheme === 'painter'
          ? 'bg-gradient-to-b from-rose-950/30 via-stone-950 to-stone-950'
          : 'bg-gradient-to-b from-stone-900/50 via-stone-950 to-stone-950'
      }`}>
        {/* Background art textures */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen bg-cover bg-center filter saturate-150"
          style={{ backgroundImage: `url('/images/banner-art.jpg')` }}
        />

        {/* Ambient atmospheric lighting */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-6 border transition shadow-lg backdrop-blur-sm ${
            bannerTheme === 'cyber'
              ? 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300'
              : 'bg-amber-950/60 border-amber-500/30 text-amber-300'
          }">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
            <span className="text-xs uppercase tracking-widest font-semibold font-cinzel">
              {badgeText}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
          </div>

          {/* Core Banner Headline: "JOÃO" */}
          <div className="relative py-2">
            {bannerTheme === 'cyber' ? (
              <h1 className="text-6xl sm:text-7xl md:text-9xl font-black uppercase tracking-wider text-cyan-400 glitch-text drop-shadow-[0_0_35px_rgba(6,182,212,0.6)]">
                {bannerName || 'JOÃO'}
              </h1>
            ) : bannerTheme === 'painter' ? (
              <h1 className="text-6xl sm:text-7xl md:text-9xl font-black font-serif-title tracking-tight bg-gradient-to-r from-rose-400 via-amber-200 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_4px_25px_rgba(244,63,94,0.3)]">
                {bannerName || 'JOÃO'}
              </h1>
            ) : bannerTheme === 'modern' ? (
              <h1 className="text-6xl sm:text-7xl md:text-9xl font-black tracking-tighter text-white drop-shadow-md">
                {bannerName || 'JOÃO'}
              </h1>
            ) : (
              /* Classical Gold / Museum Style */
              <h1 className="text-6xl sm:text-7xl md:text-9xl font-black font-cinzel tracking-widest uppercase animate-shimmer drop-shadow-[0_10px_35px_rgba(217,119,6,0.35)]">
                {bannerName || 'JOÃO'}
              </h1>
            )}

            {/* Sub-label banner strip */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="h-[1px] w-12 sm:w-24 bg-gradient-to-r from-transparent to-amber-500/60"></span>
              <p className="text-base sm:text-xl md:text-2xl text-amber-100/90 font-serif-title italic tracking-wide max-w-2xl">
                {subtitle}
              </p>
              <span className="h-[1px] w-12 sm:w-24 bg-gradient-to-l from-transparent to-amber-500/60"></span>
            </div>
          </div>

          {/* Description */}
          <p className="mt-5 text-stone-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Mergulhe no universo da história da arte universal, explore movimentos marcantes do Renascimento à Arte Contemporânea, aprecie obras em alta definição e crie suas próprias pinturas no Ateliê Interativo.
          </p>

          {/* Call-to-action buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('gallery')}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm tracking-wide shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              <span>Explorar Obras da Galeria</span>
            </button>
            <button
              onClick={() => onNavigate('studio')}
              className="px-6 py-3 rounded-full bg-stone-900/90 hover:bg-stone-800 text-amber-200 border border-amber-600/40 hover:border-amber-400 font-semibold text-sm transition transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 shadow"
            >
              <Brush className="w-4 h-4 text-amber-400" />
              <span>Ateliê Digital (Pintar Agora)</span>
            </button>
            <button
              onClick={() => onNavigate('movements')}
              className="px-5 py-3 rounded-full bg-stone-950/70 hover:bg-stone-900 text-stone-300 border border-stone-800 hover:border-stone-700 text-sm transition cursor-pointer flex items-center gap-2"
            >
              <Palette className="w-4 h-4 text-stone-400" />
              <span>Movimentos Artísticos</span>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="mt-12 pt-8 border-t border-amber-900/20 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-center">
            <div className="p-2">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-cinzel">8+</div>
              <div className="text-xs text-stone-400 uppercase tracking-wider mt-1">Movimentos Históricos</div>
            </div>
            <div className="p-2">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-cinzel">100%</div>
              <div className="text-xs text-stone-400 uppercase tracking-wider mt-1">Curadoria João</div>
            </div>
            <div className="p-2">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-cinzel">HD</div>
              <div className="text-xs text-stone-400 uppercase tracking-wider mt-1">Obras & Análises</div>
            </div>
            <div className="p-2">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-cinzel">Ateliê</div>
              <div className="text-xs text-stone-400 uppercase tracking-wider mt-1">Pintura Interativa</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

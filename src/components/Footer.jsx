import React from 'react';
import { Palette, ArrowUp, Sparkles, Heart } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 border-t border-amber-900/40 text-stone-400 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 shadow-md">
                <Palette className="w-5 h-5" />
              </div>
              <span className="font-cinzel font-black tracking-widest text-xl text-amber-200">
                JOÃO • ARTES
              </span>
            </div>
            <p className="text-xs text-stone-400 max-w-sm leading-relaxed mb-4">
              Portal cultural dedicado à difusão do patrimônio artístico mundial, contemplação de obras-primas, teoria das cores e experimentação criativa em ateliê digital.
            </p>
            <div className="text-[11px] text-amber-400/80 font-serif-title italic">
              "A beleza salvará o mundo." — Fiódor Dostoiévski
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-3 font-mono-code">
              Navegação do Museu
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('banner')} className="hover:text-amber-200 cursor-pointer">
                  Início / Banner João
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-amber-200 cursor-pointer">
                  Galeria Virtual de Obras
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('movements')} className="hover:text-amber-200 cursor-pointer">
                  História & Movimentos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('studio')} className="hover:text-amber-200 cursor-pointer">
                  Ateliê de Pintura Digital
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-3 font-mono-code">
              Laboratórios & Interações
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('colors')} className="hover:text-amber-200 cursor-pointer">
                  Harmonias & Pigmentos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quiz')} className="hover:text-amber-200 cursor-pointer">
                  Quiz de Conhecimento Artístico
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-200 cursor-pointer">
                  Sobre a Curadoria de João
                </button>
              </li>
              <li>
                <button onClick={scrollToTop} className="hover:text-amber-200 cursor-pointer flex items-center gap-1 text-amber-400">
                  <ArrowUp className="w-3.5 h-3.5" /> Voltar ao Topo
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <div className="flex items-center gap-1 font-mono-code">
            <span>© 2026 Portal de Artes João. Todos os direitos reservados.</span>
          </div>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Criado com dedicação artística</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>para João</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

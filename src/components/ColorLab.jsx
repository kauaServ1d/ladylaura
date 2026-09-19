import React, { useState } from 'react';
import { Sparkles, Copy, Check, RefreshCw, Palette, Info } from 'lucide-react';
import { colorTheory } from '../data/artData';

export default function ColorLab() {
  const [copiedHex, setCopiedHex] = useState(null);
  const [activeHarmonizer, setActiveHarmonizer] = useState('complementary');
  const [baseHue, setBaseHue] = useState(38); // golden amber

  const handleCopy = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  // Generate harmonic colors based on baseHue
  const getHarmonizedColors = () => {
    const toHsl = (h, s, l) => `hsl(${h % 360}, ${s}%, ${l}%)`;
    const toHexFromHsl = (h, s, l) => {
      l /= 100;
      const a = (s * Math.min(l, 1 - l)) / 100;
      const f = (n) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
      };
      return `#${f(0)}${f(8)}${f(4)}`;
    };

    if (activeHarmonizer === 'complementary') {
      return [
        { name: 'Cor Dominante', hex: toHexFromHsl(baseHue, 85, 50), role: 'Foco principal' },
        { name: 'Tom Suave', hex: toHexFromHsl(baseHue, 60, 75), role: 'Luz e atmosfera' },
        { name: 'Complementar Direta', hex: toHexFromHsl(baseHue + 180, 80, 50), role: 'Contraste máximo' },
        { name: 'Complementar Escura', hex: toHexFromHsl(baseHue + 180, 70, 25), role: 'Sombreamento e drama' },
      ];
    } else if (activeHarmonizer === 'triadic') {
      return [
        { name: 'Vértice Primário', hex: toHexFromHsl(baseHue, 80, 50), role: 'Tom base' },
        { name: 'Vértice Secundário', hex: toHexFromHsl(baseHue + 120, 80, 50), role: 'Harmonia vibrante' },
        { name: 'Vértice Terciário', hex: toHexFromHsl(baseHue + 240, 80, 50), role: 'Equilíbrio visual' },
        { name: 'Neutro de Apoio', hex: toHexFromHsl(baseHue, 20, 15), role: 'Base estrutural' },
      ];
    } else {
      // Analogous
      return [
        { name: 'Tom Análogo 1', hex: toHexFromHsl(baseHue - 30, 80, 50), role: 'Transição suave' },
        { name: 'Tom Central', hex: toHexFromHsl(baseHue, 85, 52), role: 'Matriz visual' },
        { name: 'Tom Análogo 2', hex: toHexFromHsl(baseHue + 30, 80, 50), role: 'Profundidade' },
        { name: 'Tom Iluminado', hex: toHexFromHsl(baseHue + 15, 90, 75), role: 'Brilho' },
      ];
    }
  };

  const currentHarmonized = getHarmonizedColors();

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider mb-3">
          <Palette className="w-3.5 h-3.5" />
          <span>Alquimia & Teoria das Cores</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-cinzel text-stone-100 mb-4 tracking-wide">
          Laboratório de Pigmentos & Harmonias
        </h2>
        <p className="text-stone-400 text-sm sm:text-base">
          Dos segredos dos minerais moídos do Renascimento às regras matemáticas de harmonização de cores que fascinaram Newton e Goethe.
        </p>
      </div>

      {/* Part 1: Interactive Palette Harmonizer */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 mb-12 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-stone-800">
          <div>
            <h3 className="text-xl font-bold font-cinzel text-amber-300 mb-1 flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> Gerador de Harmonias Cromáticas
            </h3>
            <p className="text-xs text-stone-400">
              Deslize o matiz para calcular relações áureas de contraste para suas próprias obras de arte.
            </p>
          </div>

          {/* Harmony Type Selector */}
          <div className="flex items-center gap-1.5 bg-stone-950 p-1 rounded-xl border border-stone-800">
            <button
              onClick={() => setActiveHarmonizer('complementary')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeHarmonizer === 'complementary'
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              Complementar
            </button>
            <button
              onClick={() => setActiveHarmonizer('triadic')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeHarmonizer === 'triadic'
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              Tríade Áurea
            </button>
            <button
              onClick={() => setActiveHarmonizer('analogous')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeHarmonizer === 'analogous'
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              Análoga
            </button>
          </div>
        </div>

        {/* Hue Slider */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-stone-400 mb-2 font-mono-code">
            <span>Matiz Base (Ângulo Cromático):</span>
            <span className="text-amber-400 font-bold">{baseHue}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            value={baseHue}
            onChange={(e) => setBaseHue(Number(e.target.value))}
            className="w-full h-3 rounded-lg appearance-none cursor-pointer"
            style={{
              background: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)'
            }}
          />
        </div>

        {/* Color Palette Display Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentHarmonized.map((item, idx) => (
            <div
              key={idx}
              className="bg-stone-950 border border-stone-800 rounded-2xl overflow-hidden p-3 group transition hover:border-amber-500/40"
            >
              <div
                className="w-full h-28 rounded-xl mb-3 shadow-inner relative flex items-end justify-end p-2"
                style={{ backgroundColor: item.hex }}
              >
                <button
                  onClick={() => handleCopy(item.hex)}
                  className="bg-stone-950/80 hover:bg-stone-950 text-white p-2 rounded-lg backdrop-blur text-xs font-mono-code opacity-90 group-hover:opacity-100 transition shadow cursor-pointer flex items-center gap-1"
                >
                  {copiedHex === item.hex ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedHex === item.hex ? 'Copiado!' : item.hex}</span>
                </button>
              </div>
              <div className="text-sm font-bold text-stone-200">{item.name}</div>
              <div className="text-xs text-stone-500">{item.role}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Historical Pigment Alchemy & Stories */}
      <div>
        <h3 className="text-2xl font-black font-cinzel text-stone-100 mb-6 flex items-center gap-2">
          <Palette className="w-6 h-6 text-amber-400" /> Pigmentos Históricos & A Alquimia da Arte
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colorTheory.map((pigment, idx) => (
            <div
              key={idx}
              className="bg-stone-900 border border-stone-800 rounded-2xl p-5 hover:border-amber-600/40 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl shadow-md border border-stone-700 shrink-0"
                    style={{ backgroundColor: pigment.hex }}
                  />
                  <div>
                    <h4 className="text-base font-bold text-stone-100">{pigment.name}</h4>
                    <span className="text-xs font-mono-code text-amber-400">{pigment.hex}</span>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div>
                    <span className="text-stone-400 font-semibold block">Origem & Obtenção:</span>
                    <span className="text-stone-300">{pigment.origin}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 font-semibold block">Significado Simbólico:</span>
                    <span className="text-stone-300">{pigment.meaning}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 font-semibold block">Uso Célebre na História:</span>
                    <span className="text-amber-200/90 italic">{pigment.famousUse}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-800/80 flex justify-end">
                <button
                  onClick={() => handleCopy(pigment.hex)}
                  className="text-xs text-stone-400 hover:text-amber-300 flex items-center gap-1 font-mono-code cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copiar HEX</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

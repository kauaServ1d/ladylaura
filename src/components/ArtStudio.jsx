import React, { useRef, useState, useEffect } from 'react';
import { Brush, Eraser, RotateCcw, Download, Sparkles, Palette, Share2, PaintBucket, Eye, Layers } from 'lucide-react';

export default function ArtStudio() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState('#f59e0b');
  const [brushSize, setBrushSize] = useState(8);
  const [brushType, setBrushType] = useState('round'); // 'round' | 'oil' | 'spray' | 'calligraphy' | 'eraser'
  const [brushOpacity, setBrushOpacity] = useState(1);
  const [history, setHistory] = useState([]);
  const [bgColor, setBgColor] = useState('#12100e');
  const [savedCreations, setSavedCreations] = useState([]);
  const [showSignature, setShowSignature] = useState(true);

  // Quick preset palettes
  const palettes = [
    { name: 'Ouro João', colors: ['#f59e0b', '#d97706', '#fbbf24', '#fef3c7', '#78350f'] },
    { name: 'Van Gogh', colors: ['#1e3a8a', '#3b82f6', '#facc15', '#eab308', '#14532d'] },
    { name: 'Tarsila', colors: ['#047857', '#10b981', '#f59e0b', '#dc2626', '#3b82f6'] },
    { name: 'Street Art', colors: ['#ec4899', '#06b6d4', '#a855f7', '#84cc16', '#ffffff'] },
  ];

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set internal resolution
    canvas.width = 900;
    canvas.height = 550;

    // Fill initial background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Save initial state for undo
    saveHistoryState();

    // Load saved local creations
    try {
      const saved = localStorage.getItem('joao_art_creations');
      if (saved) {
        setSavedCreations(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const saveHistoryState = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setHistory((prev) => {
      const copy = [...prev, canvas.toDataURL()];
      if (copy.length > 20) copy.shift();
      return copy;
    });
  };

  const getCanvasCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    setIsDrawing(true);
    const coords = getCanvasCoordinates(e);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    draw(e);
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveHistoryState();
    }
  };

  const draw = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const coords = getCanvasCoordinates(e);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.save();
    ctx.globalAlpha = brushOpacity;

    if (brushType === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = brushSize * 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    } else if (brushType === 'spray') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = brushColor;
      const density = brushSize * 3;
      for (let i = 0; i < density; i++) {
        const radius = Math.random() * brushSize * 1.5;
        const angle = Math.random() * Math.PI * 2;
        const offsetX = Math.cos(angle) * radius;
        const offsetY = Math.sin(angle) * radius;
        ctx.fillRect(coords.x + offsetX, coords.y + offsetY, 1.5, 1.5);
      }
    } else if (brushType === 'calligraphy') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'square';
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    } else if (brushType === 'oil') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = brushSize * 1.5;
      ctx.lineCap = 'round';
      ctx.shadowBlur = 4;
      ctx.shadowColor = brushColor;
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    } else {
      // standard round brush
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    }

    ctx.restore();
  };

  const undo = () => {
    if (history.length <= 1) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const newHistory = [...history];
    newHistory.pop(); // remove current state
    const previousState = newHistory[newHistory.length - 1];

    const img = new Image();
    img.src = previousState;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      setHistory(newHistory);
    };
  };

  const clearCanvas = () => {
    if (window.confirm('Deseja limpar toda a tela do ateliê?')) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      saveHistoryState();
    }
  };

  const changeBg = (newBg) => {
    setBgColor(newBg);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = newBg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveHistoryState();
  };

  const downloadArt = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Create temporary canvas to add signature stamp
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tCtx = tempCanvas.getContext('2d');

    // Draw main artwork
    tCtx.drawImage(canvas, 0, 0);

    // Draw signature watermark
    if (showSignature) {
      tCtx.font = 'bold 18px "Cinzel", Georgia, serif';
      tCtx.fillStyle = '#f59e0b';
      tCtx.shadowColor = '#000000';
      tCtx.shadowBlur = 6;
      tCtx.fillText('✧ ATELIÊ DE ARTE JOÃO • 2026', 30, tempCanvas.height - 30);
    }

    const link = document.createElement('a');
    link.download = `joao-arte-${Date.now()}.png`;
    link.href = tempCanvas.toDataURL('image/png');
    link.click();
  };

  const saveToMural = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const newArt = {
      id: Date.now(),
      image: dataUrl,
      title: `Criação Ateliê João #${savedCreations.length + 1}`,
      date: new Date().toLocaleDateString('pt-BR'),
    };
    const updated = [newArt, ...savedCreations.slice(0, 5)];
    setSavedCreations(updated);
    try {
      localStorage.setItem('joao_art_creations', JSON.stringify(updated));
      alert('Sua obra foi exposta no Mural do Ateliê com sucesso!');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider mb-3">
          <Brush className="w-3.5 h-3.5" />
          <span>Ateliê Criativo & Canvas Interativo</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-cinzel text-stone-100 mb-4 tracking-wide">
          Ateliê de Pintura Digital
        </h2>
        <p className="text-stone-400 text-sm sm:text-base">
          Dê asas à sua criatividade: escolha pincéis a óleo, spray urbano, aquarela ou caligrafia e pinte sua própria obra no ateliê de João.
        </p>
      </div>

      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-2xl">
        {/* Studio Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-stone-800">
          {/* Tool selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setBrushType('round')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${
                brushType === 'round'
                  ? 'bg-amber-500 text-stone-950 border-amber-400'
                  : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              <Brush className="w-3.5 h-3.5" /> Pincel Suave
            </button>
            <button
              onClick={() => setBrushType('oil')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${
                brushType === 'oil'
                  ? 'bg-amber-500 text-stone-950 border-amber-400'
                  : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Pincel Óleo
            </button>
            <button
              onClick={() => setBrushType('spray')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${
                brushType === 'spray'
                  ? 'bg-amber-500 text-stone-950 border-amber-400'
                  : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              <Palette className="w-3.5 h-3.5" /> Spray Street Art
            </button>
            <button
              onClick={() => setBrushType('calligraphy')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${
                brushType === 'calligraphy'
                  ? 'bg-amber-500 text-stone-950 border-amber-400'
                  : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Caligrafia
            </button>
            <button
              onClick={() => setBrushType('eraser')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${
                brushType === 'eraser'
                  ? 'bg-rose-600 text-white border-rose-400'
                  : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              <Eraser className="w-3.5 h-3.5" /> Borracha
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={undo}
              disabled={history.length <= 1}
              className="p-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-300 hover:text-white disabled:opacity-40 transition cursor-pointer"
              title="Desfazer traço"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={clearCanvas}
              className="px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-800 text-rose-400 hover:bg-rose-950/40 text-xs font-semibold transition cursor-pointer"
            >
              Limpar Tela
            </button>
            <button
              onClick={saveToMural}
              className="px-3 py-1.5 rounded-xl bg-amber-600/30 border border-amber-500/50 text-amber-300 hover:bg-amber-600/50 text-xs font-semibold transition cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> Expor no Mural
            </button>
            <button
              onClick={downloadArt}
              className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition cursor-pointer flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              <Download className="w-3.5 h-3.5" /> Baixar Obra PNG
            </button>
          </div>
        </div>

        {/* Sliders & Color Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 bg-stone-950/80 p-3.5 rounded-2xl border border-stone-800/80">
          {/* Size slider */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-400 shrink-0 font-mono-code">Espessura: {brushSize}px</span>
            <input
              type="range"
              min="2"
              max="60"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Opacity slider */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-400 shrink-0 font-mono-code">Opacidade: {Math.round(brushOpacity * 100)}%</span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={brushOpacity}
              onChange={(e) => setBrushOpacity(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Color Picker & presets */}
          <div className="flex items-center gap-3 justify-end">
            <span className="text-xs text-stone-400 font-mono-code">Cor Atual:</span>
            <input
              type="color"
              value={brushColor}
              onChange={(e) => setBrushColor(e.target.value)}
              className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
            />
            {/* Quick palette pills */}
            <div className="flex items-center gap-1">
              {['#f59e0b', '#3b82f6', '#10b981', '#ef4444', '#ffffff', '#000000'].map((c) => (
                <button
                  key={c}
                  onClick={() => setBrushColor(c)}
                  className="w-5 h-5 rounded-full border border-stone-700 transition hover:scale-125"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Canvas Frame */}
        <div className="relative w-full rounded-2xl overflow-hidden border-2 border-amber-900/40 bg-stone-950 shadow-inner flex items-center justify-center">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onMouseMove={draw}
            onTouchStart={startDrawing}
            onTouchEnd={stopDrawing}
            onTouchMove={draw}
            className="w-full max-h-[550px] object-contain cursor-crosshair touch-none select-none"
          />

          {/* Canvas corner watermark */}
          <div className="absolute bottom-3 left-4 pointer-events-none text-[11px] text-amber-400/80 font-cinzel font-bold tracking-widest bg-stone-950/70 px-2 py-0.5 rounded border border-amber-500/20">
            ✧ ATELIÊ DE ARTE JOÃO
          </div>
        </div>

        {/* Master Preset Palettes */}
        <div className="mt-4 pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-stone-400 font-mono-code">Paletas Históricas dos Mestres:</span>
            {palettes.map((p) => (
              <div key={p.name} className="flex items-center gap-1.5 bg-stone-950 px-2.5 py-1 rounded-xl border border-stone-800">
                <span className="text-stone-300 font-medium">{p.name}:</span>
                <div className="flex items-center gap-1">
                  {p.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setBrushColor(c)}
                      className="w-4 h-4 rounded-full border border-stone-800 hover:scale-125 transition"
                      style={{ backgroundColor: c }}
                      title={c}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-stone-400 font-mono-code">Fundo da Tela:</span>
            <button
              onClick={() => changeBg('#12100e')}
              className="px-2 py-1 rounded text-[11px] bg-stone-950 border border-stone-800 text-stone-300"
            >
              Ébano
            </button>
            <button
              onClick={() => changeBg('#fcfbf7')}
              className="px-2 py-1 rounded text-[11px] bg-stone-100 border border-stone-300 text-stone-900 font-semibold"
            >
              Linho Claro
            </button>
            <button
              onClick={() => changeBg('#291e13')}
              className="px-2 py-1 rounded text-[11px] bg-amber-950 border border-amber-900 text-amber-200"
            >
              Ocre Antigo
            </button>
          </div>
        </div>
      </div>

      {/* Community Mural of João */}
      {savedCreations.length > 0 && (
        <div className="mt-12">
          <h3 className="text-xl font-bold font-cinzel text-amber-300 mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> Mural de Obras Criadas no Ateliê de João
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {savedCreations.map((art) => (
              <div key={art.id} className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden p-2 group">
                <img src={art.image} alt={art.title} className="w-full aspect-video object-cover rounded-lg mb-2" />
                <div className="text-[11px] font-bold text-stone-200 truncate">{art.title}</div>
                <div className="text-[9px] text-stone-500">{art.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

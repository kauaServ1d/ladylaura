import React, { useState } from 'react';
import { Search, Heart, Sparkles, Filter, Info, Eye, Palette, Check } from 'lucide-react';
import { artworksData } from '../data/artData';

export default function Gallery({ onSelectArtwork, favorites, toggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedMovement, setSelectedMovement] = useState('Todos');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [artworks, setArtworks] = useState(artworksData);
  const [likedMap, setLikedMap] = useState({});

  const categories = ['Todos', 'Pintura', 'Mural & Grafite', 'Pintura Digital & Óleo'];
  const movements = [
    'Todos',
    'Modernismo Brasileiro',
    'Pós-Impressionismo',
    'Surrealismo Contemporâneo',
    'Renascimento Clássico',
    'Arte Urbana & Street Art',
    'Barroco / Contemporâneo'
  ];

  const handleLike = (e, artworkId) => {
    e.stopPropagation();
    toggleFavorite(artworkId);
    setLikedMap((prev) => ({
      ...prev,
      [artworkId]: !prev[artworkId]
    }));
  };

  const filteredArtworks = artworks.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.movement.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'Todos' || item.category === selectedCategory;
    const matchesMovement = selectedMovement === 'Todos' || item.movement === selectedMovement;
    const matchesFavorites = !onlyFavorites || favorites.includes(item.id);

    return matchesSearch && matchesCategory && matchesMovement && matchesFavorites;
  });

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider mb-3">
          <Palette className="w-3.5 h-3.5" />
          <span>Coleção & Exposição João</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-cinzel text-stone-100 mb-4 tracking-wide">
          Galeria Virtual de Obras
        </h2>
        <p className="text-stone-400 text-sm sm:text-base">
          Aprecie o acervo selecionado com pinturas emblemáticas, técnicas consagradas e releituras exclusivas sob a ótica curatorial de João.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-4 mb-8 backdrop-blur shadow-xl">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Pesquisar por obra, artista ou estilo (ex: Van Gogh, Tarsila, Barroco)..."
              className="w-full pl-10 pr-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-200 text-sm focus:outline-none focus:border-amber-500/60 placeholder-stone-500"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedMovement}
              onChange={(e) => setSelectedMovement(e.target.value)}
              className="bg-stone-950 border border-stone-800 text-stone-300 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              {movements.map((mov) => (
                <option key={mov} value={mov}>
                  {mov === 'Todos' ? 'Todos os Movimentos' : mov}
                </option>
              ))}
            </select>

            <button
              onClick={() => setOnlyFavorites(!onlyFavorites)}
              className={`px-3 py-2.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition cursor-pointer ${
                onlyFavorites
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                  : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-rose-400 text-rose-400' : ''}`} />
              <span>Favoritas ({favorites.length})</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-stone-800/80 overflow-x-auto pb-1">
          <span className="text-xs text-stone-400 flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3 h-3" /> Categorias:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs transition cursor-pointer shrink-0 ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Artworks Grid */}
      {filteredArtworks.length === 0 ? (
        <div className="text-center py-16 bg-stone-900/30 rounded-2xl border border-stone-800/60 p-8">
          <Palette className="w-12 h-12 text-stone-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-stone-300 mb-1">Nenhuma obra encontrada</h3>
          <p className="text-sm text-stone-500 mb-4">
            Tente buscar com outro termo ou redefinir os filtros de movimento e favoritos.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('Todos');
              setSelectedMovement('Todos');
              setOnlyFavorites(false);
            }}
            className="px-4 py-2 rounded-lg bg-amber-600 text-stone-950 text-xs font-bold cursor-pointer"
          >
            Limpar Filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((art) => {
            const isFav = favorites.includes(art.id);
            const totalLikes = art.likes + (isFav ? 1 : 0);

            return (
              <div
                key={art.id}
                onClick={() => onSelectArtwork(art)}
                className="group bg-stone-900 border border-stone-800/90 hover:border-amber-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-950/30 cursor-pointer flex flex-col"
              >
                {/* Image frame */}
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-950">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Movement Tag */}
                  <span className="absolute top-3 left-3 bg-stone-950/80 backdrop-blur-md border border-stone-700/60 text-amber-300 text-[11px] font-medium px-2.5 py-1 rounded-full shadow">
                    {art.movement}
                  </span>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => handleLike(e, art.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-700/60 text-stone-300 hover:text-rose-400 transition hover:scale-110"
                    title={isFav ? 'Remover dos favoritos' : 'Favoritar obra'}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  {/* Hover Inspect badge */}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-amber-500 text-stone-950 text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Detalhes</span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-stone-400 mb-1.5">
                      <span>{art.artist}</span>
                      <span className="font-mono-code text-amber-400/90 font-bold">{art.year}</span>
                    </div>

                    <h3 className="text-xl font-bold font-serif-title text-stone-100 group-hover:text-amber-300 transition-colors line-clamp-1 mb-2">
                      {art.title}
                    </h3>

                    <p className="text-stone-400 text-xs line-clamp-2 leading-relaxed mb-4">
                      {art.description}
                    </p>
                  </div>

                  {/* Card Footer: Color Swatches & Likes */}
                  <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider font-mono-code">Paleta:</span>
                      <div className="flex items-center -space-x-1">
                        {art.colorPalette.map((c, i) => (
                          <div
                            key={i}
                            className="w-4 h-4 rounded-full border border-stone-800 shadow-sm"
                            style={{ backgroundColor: c }}
                            title={c}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs text-stone-400 font-mono-code">
                      <Heart className="w-3.5 h-3.5 text-rose-400/80" />
                      <span>{totalLikes}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

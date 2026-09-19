import React, { useState } from 'react';
import { Palette, Sparkles, Send, Mail, MapPin, Award, CheckCircle } from 'lucide-react';

export default function AboutJoao() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', artworkTitle: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', artworkTitle: '', message: '' });
    }, 1000);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider mb-3">
          <Palette className="w-3.5 h-3.5" />
          <span>Manifesto & Curadoria</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-cinzel text-stone-100 mb-4 tracking-wide">
          Sobre o Curador João
        </h2>
        <p className="text-stone-400 text-sm sm:text-base">
          Conheça a visão estética por trás do portal e participe da comunidade artística enviando suas produções para análise da curadoria.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Curatorial Manifesto */}
        <div className="lg:col-span-7 bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 font-cinzel font-black text-2xl shadow-xl shadow-amber-500/20">
              J
            </div>
            <div>
              <h3 className="text-2xl font-bold font-serif-title text-stone-100">
                João • Ateliê & Curadoria
              </h3>
              <p className="text-xs text-amber-400 font-mono-code">
                Curador Cultural, Artista Visual e Idealizador do Projeto
              </p>
            </div>
          </div>

          <div className="space-y-4 text-stone-300 text-sm leading-relaxed border-t border-stone-800/80 pt-6">
            <p>
              <strong className="text-amber-200">"A arte não é um espelho para refletir o mundo, mas um martelo para forjá-lo."</strong> Sob esta premissa, este espaço virtual foi concebido por João com o propósito de aproximar a erudição da história da arte do dinamismo contemporâneo e da criação direta.
            </p>
            <p>
              Das têmperas e proporções áureas de Leonardo da Vinci e Botticelli até o calor antropofágico de Tarsila do Amaral e o grafite monumental contemporâneo, a curadoria de João reúne séculos de inquietação humana sob uma plataforma viva, interativa e aberta.
            </p>
            <p>
              Aqui você não apenas contempla obras imortais: você experimenta as harmonias cromáticas, testa seus conhecimentos históricos e empunha pincéis digitais no nosso próprio ateliê para imortalizar suas próprias visões.
            </p>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-stone-800/80">
            <div className="bg-stone-950/60 p-3 rounded-xl border border-stone-800 text-center">
              <Sparkles className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <div className="text-xs font-bold text-stone-200">Educação Visual</div>
              <div className="text-[11px] text-stone-500">História acessível a todos</div>
            </div>
            <div className="bg-stone-950/60 p-3 rounded-xl border border-stone-800 text-center">
              <Palette className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <div className="text-xs font-bold text-stone-200">Prática Criativa</div>
              <div className="text-[11px] text-stone-500">Ateliê aberto para criar</div>
            </div>
            <div className="bg-stone-950/60 p-3 rounded-xl border border-stone-800 text-center">
              <Award className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <div className="text-xs font-bold text-stone-200">Acervo Permanente</div>
              <div className="text-[11px] text-stone-500">Obras comentadas em HD</div>
            </div>
          </div>
        </div>

        {/* Artist Submission / Contact Form */}
        <div className="lg:col-span-5 bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <h3 className="text-xl font-bold font-cinzel text-amber-300 mb-2 flex items-center gap-2">
            <Mail className="w-5 h-5" /> Envie Sua Obra ou Mensagem
          </h3>
          <p className="text-xs text-stone-400 mb-6">
            Deseja submeter uma pintura para a curadoria de João ou deixar um recado no livro de visitas do museu?
          </p>

          {formSubmitted ? (
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-2xl p-6 text-center animate-fadeIn">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
              <h4 className="text-lg font-bold text-emerald-200 mb-1">Mensagem Enviada!</h4>
              <p className="text-xs text-stone-300 mb-4">
                Obrigado pelo contato! A curadoria de João analisará sua mensagem com apreço artístico.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="text-xs text-emerald-400 underline cursor-pointer"
              >
                Enviar nova mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-stone-300 block mb-1 font-mono-code">Seu Nome / Artista:</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Clara Silva"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs text-stone-300 block mb-1 font-mono-code">Seu E-mail:</label>
                <input
                  type="email"
                  required
                  placeholder="seuemail@exemplo.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs text-stone-300 block mb-1 font-mono-code">Título da Obra ou Assunto:</label>
                <input
                  type="text"
                  placeholder="Ex: Série Paisagens em Aquarela"
                  value={formData.artworkTitle}
                  onChange={(e) => setFormData({ ...formData, artworkTitle: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs text-stone-300 block mb-1 font-mono-code">Mensagem / Proposta Curatorial:</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Compartilhe detalhes da sua produção, links para seu portfólio ou comentário sobre o portal..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enviar para a Curadoria de João</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

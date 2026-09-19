import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw, Sparkles, ArrowRight, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { quizQuestions } from '../data/artData';

export default function ArtQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [certificateName, setCertificateName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);

  const currentQ = quizQuestions[currentIdx];

  const handleSelectOption = (index) => {
    if (hasAnswered) return;
    setSelectedOption(index);
    setHasAnswered(true);

    if (index === currentQ.correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      setQuizFinished(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setShowCertificate(false);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider mb-3">
          <Award className="w-3.5 h-3.5" />
          <span>Desafio Cultural</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-cinzel text-stone-100 mb-4 tracking-wide">
          Quiz de História da Arte
        </h2>
        <p className="text-stone-400 text-sm">
          Teste seus conhecimentos sobre grandes mestres, técnicas pictóricas e movimentos vanguardistas.
        </p>
      </div>

      {!quizFinished ? (
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center text-xs font-mono-code text-stone-400 mb-2">
              <span>Questão {currentIdx + 1} de {quizQuestions.length}</span>
              <span className="text-amber-400 font-bold">Pontuação: {score}</span>
            </div>
            <div className="w-full bg-stone-950 h-2 rounded-full overflow-hidden border border-stone-800">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-400 h-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question text */}
          <h3 className="text-xl sm:text-2xl font-bold font-serif-title text-stone-100 mb-6 leading-snug">
            {currentQ.question}
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {currentQ.options.map((option, idx) => {
              let btnClass = 'bg-stone-950/80 border-stone-800 text-stone-200 hover:border-amber-500/60 hover:bg-stone-950';

              if (hasAnswered) {
                if (idx === currentQ.correct) {
                  btnClass = 'bg-emerald-950/70 border-emerald-500 text-emerald-200 font-bold';
                } else if (idx === selectedOption) {
                  btnClass = 'bg-rose-950/70 border-rose-500 text-rose-200 font-bold';
                } else {
                  btnClass = 'bg-stone-950/40 border-stone-900 text-stone-600 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasAnswered}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between cursor-pointer ${btnClass}`}
                >
                  <span className="text-sm">{option}</span>
                  {hasAnswered && idx === currentQ.correct && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 ml-2" />
                  )}
                  {hasAnswered && idx === selectedOption && idx !== currentQ.correct && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation */}
          {hasAnswered && (
            <div className="bg-stone-950/90 border border-stone-800 rounded-2xl p-4 mb-6 animate-fadeIn">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1 font-mono-code flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Curadoria Explica:
              </div>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Next Button */}
          {hasAnswered && (
            <div className="flex justify-end">
              <button
                onClick={handleNext}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-bold text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>{currentIdx + 1 === quizQuestions.length ? 'Ver Resultado Final' : 'Próxima Questão'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Final Results & Certificate View */
        <div className="bg-stone-900 border border-amber-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl text-center">
          <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-500/40 text-amber-400">
            <Trophy className="w-10 h-10 animate-bounce" />
          </div>

          <h3 className="text-2xl sm:text-4xl font-black font-cinzel text-white mb-2">
            Quiz Concluído!
          </h3>
          <p className="text-stone-300 text-base mb-6">
            Você acertou <span className="font-bold text-amber-400 text-xl">{score}</span> de{' '}
            <span className="font-bold text-stone-100">{quizQuestions.length}</span> questões!
          </p>

          <div className="max-w-md mx-auto mb-8 bg-stone-950 p-4 rounded-2xl border border-stone-800">
            <label className="text-xs text-stone-400 block mb-2 font-mono-code">
              Digite seu nome para emitir o Certificado de Apreciador de Arte:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ex: Seu Nome ou Apelido"
                value={certificateName}
                onChange={(e) => setCertificateName(e.target.value)}
                className="flex-1 bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
              />
              <button
                onClick={() => setShowCertificate(true)}
                disabled={!certificateName.trim()}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-stone-950 font-bold text-xs rounded-xl cursor-pointer"
              >
                Gerar Certificado
              </button>
            </div>
          </div>

          {/* Certificate View */}
          {showCertificate && (
            <div className="border-4 border-double border-amber-500/70 bg-gradient-to-b from-stone-950 via-amber-950/20 to-stone-950 p-8 rounded-2xl max-w-xl mx-auto shadow-2xl mb-8 text-center animate-fadeIn relative">
              <div className="text-xs font-mono-code text-amber-500/80 tracking-widest uppercase mb-2">
                ✧ ATELIÊ E GALERIA JOÃO ✧
              </div>
              <h4 className="text-2xl sm:text-3xl font-black font-cinzel text-amber-300 mb-4">
                CERTIFICADO DE CONHECIMENTO ARTÍSTICO
              </h4>
              <p className="text-xs text-stone-400 mb-4 italic">
                Certificamos solenemente que
              </p>
              <div className="text-2xl font-bold font-serif-title text-white mb-4 underline decoration-amber-500 decoration-2 underline-offset-8">
                {certificateName}
              </div>
              <p className="text-xs text-stone-300 max-w-sm mx-auto leading-relaxed mb-6">
                demonstrou profundo apreço e domínio sobre a história das artes visuais, cor e vanguardas mundiais, obtendo a pontuação de {score}/{quizQuestions.length} no exame da curadoria.
              </p>
              <div className="flex justify-between items-end pt-4 border-t border-amber-500/30 text-[10px] font-mono-code text-stone-400">
                <div>DATA: {new Date().toLocaleDateString('pt-BR')}</div>
                <div className="text-right">
                  <div className="text-amber-400 font-cinzel font-bold text-xs">JOÃO</div>
                  <div>Curador-Chefe & Fundador</div>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={resetQuiz}
            className="px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tentar Novamente</span>
          </button>
        </div>
      )}
    </section>
  );
}

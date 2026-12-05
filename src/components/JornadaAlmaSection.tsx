import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  JOURNEY_QUESTIONS,
  buildWhatsAppUrl,
  recommendTherapyFromAnswers,
} from '../data/almaData';
import { JourneyStage, TherapyService } from '../types/alma';
import { useFirebase } from '../contexts/FirebaseContext';
import { BLUEPRINT_LIMITS, saveJourneyRecord } from '../lib/almaFirestore';
import { ButterflyMotif, ResilientImage, StarMotif } from './CelestialMotifs';

interface JornadaAlmaSectionProps {
  stage: JourneyStage;
  questionIndex: number;
  answers: Record<string, string>;
  onBeginQuestions: () => void;
  onSelectAnswer: (questionId: string, optionId: string) => void;
  onPreviousStep: () => void;
  onRestart: () => void;
  onViewRecommendedTherapy: (therapy: TherapyService) => void;
}

function ConstellationProgress({
  litCount,
  isComplete,
}: {
  litCount: number;
  isComplete: boolean;
}) {
  const stars = [
    { cx: 36, cy: 26, label: 'Portal' },
    { cx: 112, cy: 14, label: 'Desejo' },
    { cx: 188, cy: 28, label: 'Curiosidade' },
    { cx: 264, cy: 16, label: 'Vivência' },
  ];

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center">
      <svg
        viewBox="0 0 300 44"
        className="h-11 w-full"
        role="img"
        aria-label={`Progresso da jornada: ${litCount} de 4 estrelas iluminadas`}
      >
        {stars.slice(0, -1).map((star, idx) => {
          const next = stars[idx + 1];
          const active = isComplete || litCount > idx + 1;
          return (
            <line
              key={star.label}
              x1={star.cx}
              y1={star.cy}
              x2={next.cx}
              y2={next.cy}
              stroke={active ? '#6633A6' : '#BCA2D8'}
              strokeWidth={active ? '1.8' : '1'}
              strokeDasharray={active ? 'none' : '3 4'}
              strokeOpacity={active ? 0.9 : 0.5}
            />
          );
        })}
        {isComplete && (
          <line
            x1={stars[0].cx}
            y1={stars[0].cy}
            x2={stars[2].cx}
            y2={stars[2].cy}
            stroke="#00483F"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
        )}

        {stars.map((star, idx) => {
          const lit = idx < litCount;
          return (
            <g key={star.label} transform={`translate(${star.cx}, ${star.cy})`}>
              {lit && <circle r="10" fill="#BCA2D8" fillOpacity="0.35" />}
              <path
                d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z"
                fill={lit ? '#6633A6' : '#F8F5FA'}
                stroke={lit ? '#351047' : '#BCA2D8'}
                strokeWidth="1.2"
              />
            </g>
          );
        })}
      </svg>

      <div className="mt-1 flex w-full justify-between px-2 text-[11px] font-medium text-[#351047]/70">
        {stars.map((star, idx) => (
          <span
            key={star.label}
            className={idx < litCount ? 'font-semibold text-[#351047]' : ''}
          >
            {star.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function JornadaAlmaSection({
  stage,
  questionIndex,
  answers,
  onBeginQuestions,
  onSelectAnswer,
  onPreviousStep,
  onRestart,
  onViewRecommendedTherapy,
}: JornadaAlmaSectionProps) {
  const { user, signInWithGoogle } = useFirebase();
  const [reflection, setReflection] = useState('');
  const [savingJourney, setSavingJourney] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  const currentQuestion = JOURNEY_QUESTIONS[questionIndex];
  const litStars =
    stage === 'portal'
      ? 1
      : stage === 'questions'
        ? Math.min(4, questionIndex + 2)
        : 4;

  const recommendation =
    stage === 'result' ? recommendTherapyFromAnswers(answers) : null;

  const handleSaveJourney = async () => {
    if (!recommendation) return;
    setSaveError('');
    setSavingJourney(true);
    try {
      const activeUser = user ?? (await signInWithGoogle());
      if (!activeUser) {
        setSavingJourney(false);
        return;
      }
      await saveJourneyRecord(activeUser, {
        recommendedTherapyId: recommendation.therapy.id,
        recommendedTherapyTitle: recommendation.therapy.title,
        desejo: answers['desejo'] || 'geral',
        curiosidade: answers['curiosidade'] || 'geral',
        vivencia: answers['vivencia'] || 'geral',
        personalReflection: reflection,
      });
      setSavedSuccess(true);
    } catch (err) {
      setSaveError(
        err instanceof Error
          ? err.message
          : 'Não foi possível salvar sua jornada no momento.'
      );
    } finally {
      setSavingJourney(false);
    }
  };

  const handleRestartWithReset = () => {
    setReflection('');
    setSavedSuccess(false);
    setSaveError('');
    onRestart();
  };

  return (
    <section
      id="jornada"
      className="relative overflow-hidden bg-gradient-to-b from-[#E5D4F4] via-[#E5D4F4]/75 to-[#F8F5FA] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <StarMotif className="animate-twinkle-soft absolute top-14 left-[12%] h-4 w-4 text-[#6633A6]/45" />
        <StarMotif className="animate-twinkle-soft absolute top-24 right-[14%] h-5 w-5 text-[#00483F]/35" />
        <StarMotif className="animate-twinkle-soft absolute bottom-20 left-[18%] h-3.5 w-3.5 text-[#351047]/35" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#00483F]">
            Experiência interativa de autoconhecimento
          </p>
          <h2
            className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
            style={{
              fontSize: 'clamp(2rem, 3.2vw, 3rem)',
              lineHeight: 1.12,
              textWrap: 'balance',
            }}
          >
            Jornada Alma — Descubra seu caminho de reconexão.
          </h2>
        </div>

        <div className="mt-8">
          <ConstellationProgress
            litCount={litStars}
            isComplete={stage === 'result'}
          />
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-[#BCA2D8]/70 bg-[#F8F5FA]/95 p-6 shadow-md backdrop-blur-sm sm:p-10">
          <AnimatePresence mode="wait">
            {stage === 'portal' && (
              <motion.div
                key="portal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center py-6 text-center"
              >
                <div className="animate-float-gentle flex h-20 w-20 items-center justify-center rounded-full border border-[#BCA2D8]/60 bg-[#E5D4F4]/55 text-[#6633A6]">
                  <ButterflyMotif className="h-10 w-10" />
                </div>

                <h3 className="mt-6 font-serif text-3xl font-semibold text-[#351047] sm:text-4xl">
                  Respire. Este é um momento para você.
                </h3>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-[#351047]/80">
                  Em três perguntas breves e intuitivas, vamos observar o que chama seu
                  coração hoje para sugerir uma prática de exploração acolhedora.
                </p>

                <button
                  type="button"
                  onClick={onBeginQuestions}
                  className="mt-8 inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#6633A6] px-8 py-3.5 text-sm font-semibold text-[#F8F5FA] shadow-sm transition-colors duration-200 hover:bg-[#351047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6633A6]"
                >
                  <span>Começar minha jornada</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <p className="mt-5 text-xs text-[#351047]/65">
                  Nenhuma resposta é armazenada sem sua autorização explícita ao final.
                </p>
              </motion.div>
            )}

            {stage === 'questions' && currentQuestion && (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#E5D4F4] pb-4">
                  <span className="text-xs font-semibold tracking-wide text-[#00483F] tabular-nums">
                    Etapa {currentQuestion.stepNumber} de {JOURNEY_QUESTIONS.length}
                  </span>
                  <button
                    type="button"
                    onClick={onPreviousStep}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#351047]/75 transition-colors hover:bg-[#E5D4F4]/60 hover:text-[#351047] focus-visible:outline-2 focus-visible:outline-[#6633A6]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Voltar</span>
                  </button>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-[#351047] sm:text-3xl">
                  {currentQuestion.question}
                </h3>
                <p className="mt-2 text-sm text-[#351047]/75">
                  {currentQuestion.helperText}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {currentQuestion.options.map((option) => {
                    const isSelected = answers[currentQuestion.id] === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          onSelectAnswer(currentQuestion.id, option.id)
                        }
                        className={`flex min-h-[88px] flex-col items-start justify-center rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6633A6] ${
                          isSelected
                            ? 'border-[#6633A6] bg-[#E5D4F4]/60 shadow-sm'
                            : 'border-[#BCA2D8]/50 bg-white hover:border-[#6633A6] hover:bg-[#E5D4F4]/30'
                        }`}
                      >
                        <span className="text-base font-semibold text-[#351047]">
                          {option.label}
                        </span>
                        <span className="mt-1.5 text-xs leading-relaxed text-[#351047]/75">
                          {option.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {stage === 'result' && recommendation && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-12">
                  <div className="overflow-hidden rounded-2xl border border-[#BCA2D8]/50 bg-[#00483F] md:col-span-5">
                    <ResilientImage
                      src={recommendation.therapy.image}
                      alt={recommendation.therapy.imageAlt}
                      fallbackTitle={recommendation.therapy.title}
                      className="aspect-[4/3] w-full object-cover md:h-full"
                    />
                  </div>

                  <div className="flex flex-col justify-between md:col-span-7">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#00483F]">
                        O caminho escolhido · {recommendation.summaryLabel}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl font-semibold text-[#351047]">
                        {recommendation.therapy.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#351047]/85">
                        {recommendation.therapy.fullDescription}
                      </p>

                      <p className="mt-4 rounded-xl border border-[#BCA2D8]/45 bg-[#E5D4F4]/35 p-3.5 text-xs leading-relaxed text-[#351047]/80">
                        Sugestão de exploração simbólica e autoconhecimento — não
                        constitui diagnóstico nem previsão garantida.
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <button
                        type="button"
                        onClick={() =>
                          onViewRecommendedTherapy(recommendation.therapy)
                        }
                        className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-xl bg-[#00483F] px-5 py-3 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#00352E] focus-visible:outline-2 focus-visible:outline-[#00483F]"
                      >
                        Conhecer o atendimento
                      </button>

                      <a
                        href={buildWhatsAppUrl(
                          `Olá, Aline! Fiz a Jornada Alma no site Alma Reconectar e me identifiquei com a sugestão de ${recommendation.therapy.title}. Gostaria de saber mais.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#6633A6] px-5 py-3 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#351047] focus-visible:outline-2 focus-visible:outline-[#6633A6]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Conversar com Aline pelo WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Optional Consent-Based Save to Firestore */}
                <div className="mt-8 rounded-2xl border border-[#BCA2D8]/50 bg-white p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex-1">
                      <label
                        htmlFor="journey-reflection"
                        className="block text-xs font-semibold text-[#00483F]"
                      >
                        Deseja guardar esta recomendação no seu histórico? (Opcional)
                      </label>
                      <input
                        id="journey-reflection"
                        type="text"
                        maxLength={BLUEPRINT_LIMITS.maxReflectionLength}
                        value={reflection}
                        disabled={savedSuccess}
                        onChange={(e) => setReflection(e.target.value)}
                        placeholder="Escreva uma breve reflexão pessoal se quiser registrar junto..."
                        className="mt-2 w-full rounded-xl border border-[#BCA2D8]/60 bg-[#F8F5FA] px-4 py-2.5 text-sm text-[#351047] placeholder:text-[#351047]/45 focus:border-[#6633A6] focus:outline-none"
                      />
                    </div>

                    <button
                      type="button"
                      disabled={savingJourney || savedSuccess}
                      onClick={() => void handleSaveJourney()}
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#6633A6] bg-[#E5D4F4]/40 px-4 py-2.5 text-xs font-semibold text-[#351047] transition-colors hover:bg-[#6633A6] hover:text-[#F8F5FA] disabled:opacity-65"
                    >
                      <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {savedSuccess
                          ? 'Salva no seu histórico'
                          : savingJourney
                            ? 'Salvando...'
                            : user
                              ? 'Salvar no meu histórico'
                              : 'Entrar e salvar jornada'}
                      </span>
                    </button>
                  </div>

                  {saveError && (
                    <p role="alert" className="mt-2 text-xs text-[#6633A6]">
                      {saveError}
                    </p>
                  )}

                  {savedSuccess && (
                    <p className="mt-2 text-xs font-medium text-[#00483F]">
                      Registrada com seu consentimento. Você pode vê-la em{' '}
                      <a href="#espaco-alma" className="underline">
                        Seu espaço pessoal
                      </a>
                      .
                    </p>
                  )}
                </div>

                <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#E5D4F4] pt-6 sm:flex-row">
                  <p className="font-serif text-lg italic text-[#351047]">
                    “Cada jornada começa com um pequeno passo. Permita-se reconectar.”
                  </p>

                  <button
                    type="button"
                    onClick={handleRestartWithReset}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-[#6633A6] transition-colors hover:bg-[#E5D4F4]/60 focus-visible:outline-2 focus-visible:outline-[#6633A6]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Refazer jornada</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

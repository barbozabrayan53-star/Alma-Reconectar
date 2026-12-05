import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { TherapyService } from '../types/alma';
import { buildWhatsAppUrl } from '../data/almaData';
import { ResilientImage, StarMotif } from './CelestialMotifs';

interface TherapyDetailModalProps {
  therapy: TherapyService | null;
  onClose: () => void;
  onGoToFormats: () => void;
}

export function TherapyDetailModal({
  therapy,
  onClose,
  onGoToFormats,
}: TherapyDetailModalProps) {
  useEffect(() => {
    if (!therapy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [therapy, onClose]);

  return (
    <AnimatePresence>
      {therapy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="therapy-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#351047]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#BCA2D8]/50 bg-[#F8F5FA] shadow-2xl"
          >
            <div className="relative h-56 w-full overflow-hidden bg-[#00483F] sm:h-64">
              <ResilientImage
                src={therapy.image}
                alt={therapy.imageAlt}
                fallbackTitle={therapy.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#351047]/75 via-[#351047]/20 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes da terapia"
                className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F5FA]/90 text-[#351047] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#E5D4F4]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute right-6 bottom-5 left-6 text-[#F8F5FA]">
                <p className="text-xs font-semibold tracking-wider text-[#E5D4F4]">
                  {therapy.number} · {therapy.subtitle}
                </p>
                <h3
                  id="therapy-modal-title"
                  className="mt-1 font-serif text-3xl font-semibold leading-tight"
                >
                  {therapy.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[#351047]/90">
                {therapy.fullDescription}
              </p>

              <div className="mt-5 rounded-2xl border border-[#BCA2D8]/50 bg-white p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-semibold tracking-wider text-[#00483F]">
                    Investimento
                  </span>
                  <span className="font-serif text-xl font-semibold text-[#351047] tabular-nums">
                    {therapy.investmentSummary}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 border-t border-[#E5D4F4] pt-3 text-sm text-[#351047]/85">
                  {therapy.priceOptions.map((opt) => (
                    <li
                      key={opt.label}
                      className="flex items-baseline justify-between gap-3"
                    >
                      <span>{opt.label}</span>
                      <span className="shrink-0 font-semibold text-[#6633A6] tabular-nums">
                        {opt.priceFormatted}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-serif text-xl font-semibold text-[#00483F]">
                  O que este encontro convida a observar
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#351047]/85">
                  {therapy.reflectionPrompts.map((prompt) => (
                    <li key={prompt} className="flex items-start gap-2.5">
                      <StarMotif className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6633A6]" filled />
                      <span>{prompt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 rounded-xl border border-[#BCA2D8]/45 bg-[#E5D4F4]/35 p-4 text-xs leading-relaxed text-[#351047]/80">
                {therapy.ethicalNote}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={buildWhatsAppUrl(therapy.whatsappTopic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#6633A6] px-5 py-3 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#351047] focus-visible:outline-2 focus-visible:outline-[#6633A6]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Conversar pelo WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToFormats();
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-xl border border-[#00483F]/30 px-5 py-3 text-sm font-semibold text-[#00483F] transition-colors hover:bg-[#00483F] hover:text-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-[#00483F]"
                >
                  Ver formas de atendimento
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

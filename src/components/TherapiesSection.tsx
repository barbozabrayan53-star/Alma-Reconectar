import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { THERAPIES, buildWhatsAppUrl } from '../data/almaData';
import { TherapyService } from '../types/alma';
import { ResilientImage } from './CelestialMotifs';

interface TherapiesSectionProps {
  onSelectTherapy: (therapy: TherapyService) => void;
}

export function TherapiesSection({ onSelectTherapy }: TherapiesSectionProps) {
  return (
    <section id="terapias" className="bg-[#F8F5FA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#6633A6]">
              Caminhos de autoconhecimento
            </p>
            <h2
              className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
              style={{
                fontSize: 'clamp(2rem, 3vw, 2.75rem)',
                lineHeight: 1.15,
                textWrap: 'balance',
              }}
            >
              Terapias holísticas
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#351047]/75">
            Práticas simbólicas e integrativas para apoiar sua reflexão interior — com
            ética, acolhimento e respeito aos cuidados médicos e psicológicos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {THERAPIES.map((therapy, idx) => (
            <motion.article
              key={therapy.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#BCA2D8]/45 bg-white transition-all duration-300 hover:border-[#6633A6]/60 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#00483F]">
                <ResilientImage
                  src={therapy.image}
                  alt={therapy.imageAlt}
                  fallbackTitle={therapy.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#00483F]">
                    {therapy.number} · {therapy.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#351047] sm:text-[1.75rem]">
                    {therapy.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#351047]/80 sm:text-base">
                    {therapy.shortDescription}
                  </p>

                  <div className="mt-5 border-t border-[#E5D4F4] pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs font-semibold tracking-wide text-[#00483F]">
                        Investimento
                      </span>
                      <span className="font-serif text-xl font-semibold text-[#351047] tabular-nums">
                        {therapy.investmentSummary}
                      </span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#351047]/80 sm:text-sm">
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
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5D4F4] pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectTherapy(therapy)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-xl bg-[#6633A6] px-5 py-2.5 text-sm font-semibold text-[#F8F5FA] transition-colors duration-200 hover:bg-[#351047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6633A6]"
                  >
                    {therapy.ctaLabel}
                  </button>

                  <a
                    href={buildWhatsAppUrl(therapy.whatsappTopic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#BCA2D8] px-4 py-2.5 text-sm font-semibold text-[#351047] transition-colors duration-200 hover:border-[#00483F] hover:bg-[#00483F] hover:text-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-[#00483F]"
                  >
                    <span>Contato</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

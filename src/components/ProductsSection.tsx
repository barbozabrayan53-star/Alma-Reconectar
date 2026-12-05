import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_FORMATS, buildWhatsAppUrl } from '../data/almaData';
import { StarMotif } from './CelestialMotifs';

export function ProductsSection() {
  return (
    <section id="atendimentos" className="bg-[#F8F5FA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#6633A6]">
            Produtos e formas de atendimento
          </p>
          <h2
            className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
            style={{
              fontSize: 'clamp(2rem, 3vw, 2.75rem)',
              lineHeight: 1.15,
              textWrap: 'balance',
            }}
          >
            Encontre a experiência ideal para você.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#351047]/80">
            Escolha entre materiais digitais para consulta no seu tempo, atendimentos ao
            vivo por videochamada ou acompanhamento contínuo. Consulte disponibilidade e
            valores diretamente com Aline.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_FORMATS.map((format, idx) => (
            <motion.article
              key={format.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col justify-between rounded-2xl border border-[#BCA2D8]/50 bg-white p-7 ${
                idx === 3 ? 'lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-semibold text-[#6633A6] tabular-nums">
                    {format.number}
                  </span>
                  <span className="text-xs font-medium text-[#00483F]">
                    {format.availabilityNote}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#351047]">
                  {format.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#351047]/80">
                  {format.summary}
                </p>

                {format.options && (
                  <ul className="mt-4 space-y-1.5 border-t border-[#E5D4F4] pt-4 text-sm font-medium text-[#351047]">
                    {format.options.map((opt) => (
                      <li key={opt} className="flex items-center gap-2">
                        <StarMotif className="h-3 w-3 shrink-0 text-[#6633A6]" filled />
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-7 pt-2">
                <a
                  href={buildWhatsAppUrl(format.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#6633A6]/35 bg-[#E5D4F4]/35 px-4 py-2.5 text-sm font-semibold text-[#351047] transition-colors duration-200 hover:bg-[#6633A6] hover:text-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-[#6633A6]"
                >
                  <span>Consultar disponibilidade</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

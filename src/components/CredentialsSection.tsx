import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Compass } from 'lucide-react';
import { CREDENTIALS } from '../data/almaData';
import { StarMotif } from './CelestialMotifs';

export function CredentialsSection() {
  return (
    <section id="formacao" className="bg-[#F8F5FA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#6633A6]">
            Trajetória e estudo contínuo
          </p>
          <h2
            className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
            style={{
              fontSize: 'clamp(2rem, 3vw, 2.75rem)',
              lineHeight: 1.15,
              textWrap: 'balance',
            }}
          >
            Formação e experiência
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#351047]/80">
            Uma caminhada construída entre a formação acadêmica em Ciências Biológicas e
            décadas de vivência dedicada às tradições holísticas e simbólicas.
          </p>
        </div>

        {/* Timeline / Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CREDENTIALS.map((item, idx) => {
            const isAcademic = item.category === 'academica';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-[#BCA2D8]/45 bg-white p-6 transition-colors duration-200 hover:border-[#6633A6]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#00483F]">
                      {item.periodLabel}
                    </span>
                    <span className="text-[#6633A6]" aria-hidden="true">
                      {isAcademic ? (
                        <BookOpen className="h-4 w-4" />
                      ) : (
                        <Compass className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#351047]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#6633A6]">
                    {item.institution}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#E5D4F4] pt-4 text-sm text-[#351047]/80">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <StarMotif className="mt-1 h-3 w-3 shrink-0 text-[#BCA2D8]" filled />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

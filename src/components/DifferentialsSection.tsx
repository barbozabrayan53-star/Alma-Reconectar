import React from 'react';
import { motion } from 'motion/react';
import { DIFFERENTIALS } from '../data/almaData';
import { ButterflyMotif, SunMoonMotif } from './CelestialMotifs';

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="scroll-mt-28 relative bg-[#E5D4F4]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#00483F]">
              <SunMoonMotif className="h-5 w-5 text-[#6633A6]" />
              <span>Diferenciais Alma Reconectar</span>
            </div>
            <h2
              className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
              style={{
                fontSize: 'clamp(2rem, 3vw, 2.75rem)',
                lineHeight: 1.15,
                textWrap: 'balance',
              }}
            >
              Um espaço para você
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#351047]/85">
              Cada atendimento é pensado como uma pausa gentil no seu dia — uma oportunidade
              real de dedicar tempo ao seu próprio autoconhecimento.
            </p>
            <a
              href="#servicos"
              className="mt-3 inline-flex text-sm font-semibold text-[#6633A6] underline-offset-4 hover:underline"
            >
              Conferir todos os serviços disponíveis abaixo
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DIFFERENTIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-[#BCA2D8]/50 bg-[#F8F5FA] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-semibold text-[#6633A6]/75 tabular-nums">
                    {item.number}
                  </span>
                  <ButterflyMotif className="h-5 w-5 text-[#00483F]/65" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#351047]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#351047]/80">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

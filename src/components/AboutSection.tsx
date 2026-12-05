import React from 'react';
import { motion } from 'motion/react';
import { ALINE_MEDIA, BRAND_CONTACT } from '../data/almaData';
import { ResilientImage, StarMotif, SunMoonMotif } from './CelestialMotifs';

export function AboutSection() {
  return (
    <section
      id="aline"
      className="relative overflow-hidden bg-[#00483F] py-20 text-[#F8F5FA] sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <StarMotif className="animate-twinkle-soft absolute top-16 right-[12%] h-5 w-5 text-[#BCA2D8]/40" />
        <SunMoonMotif className="absolute bottom-12 right-[6%] h-16 w-16 text-[#BCA2D8]/15" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full overflow-hidden rounded-3xl border border-[#BCA2D8]/35 bg-[#00352E]">
              <ResilientImage
                src={ALINE_MEDIA.image}
                alt={ALINE_MEDIA.imageAlt}
                fallbackTitle="Aline Mirelle"
                className="aspect-[3/4] w-full object-cover lg:h-full"
              />
            </div>
          </motion.div>

          {/* Story Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-wider text-[#BCA2D8]">
              Quem guia esta jornada
            </p>
            <h2
              className="mt-3 font-serif font-semibold tracking-tight text-[#E5D4F4]"
              style={{
                fontSize: 'clamp(2rem, 3.2vw, 3rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Quem é Aline Mirelle?
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#F8F5FA]/95 sm:text-lg">
              <p>
                “Sou filha da Lindalva e do Gerson, esposa do Gabriel, mãe da Mariana,
                formada em Biologia pela Universidade Federal de Uberlândia e terapeuta
                holística.
              </p>
              <p>
                Estudo sobre espiritualidade, religiões, filosofia, mitos da criação e
                assuntos esotéricos há 30 anos.”
              </p>
            </div>

            <div className="mt-8 border-t border-[#BCA2D8]/25 pt-7">
              <p className="font-serif text-xl italic leading-relaxed text-[#E5D4F4]">
                “{BRAND_CONTACT.complementaryPhrase}”
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F5FA]/80">
                Cada encontro nasce do equilíbrio entre a escuta humana, o olhar científico e
                três décadas de dedicação sensível ao simbolismo espiritual.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

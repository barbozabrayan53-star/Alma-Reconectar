import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONTACT, HERO_MEDIA, buildWhatsAppUrl } from '../data/almaData';
import { ButterflyMotif, ResilientImage, StarMotif, SunMoonMotif } from './CelestialMotifs';

interface HeroSectionProps {
  onStartJourney: () => void;
}

export function HeroSection({ onStartJourney }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#E5D4F4]/75 via-[#F8F5FA] to-[#F8F5FA] pt-32 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle cosmic background ornaments */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#BCA2D8]/25 blur-3xl" />
        <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-[#00483F]/8 blur-3xl" />
        <StarMotif className="animate-twinkle-soft absolute top-28 left-[10%] h-4 w-4 text-[#6633A6]/45" />
        <StarMotif className="animate-twinkle-soft absolute top-44 left-[44%] h-3 w-3 text-[#00483F]/40" />
        <SunMoonMotif className="absolute bottom-14 left-[6%] hidden h-12 w-12 text-[#6633A6]/20 lg:block" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Editorial Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider text-[#00483F]">
              <span className="animate-float-gentle inline-flex text-[#6633A6]">
                <ButterflyMotif className="h-5 w-5" />
              </span>
              <span>{BRAND_CONTACT.brandName}</span>
              <span aria-hidden="true" className="text-[#BCA2D8]">·</span>
              <span className="text-[#351047]/80">
                {BRAND_CONTACT.therapistName} — {BRAND_CONTACT.therapistRole}
              </span>
            </div>

            <h1
              className="mt-5 font-serif font-semibold tracking-tight text-[#351047]"
              style={{
                fontSize: 'clamp(2.5rem, 4.4vw, 4rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              Reconecte-se com sua essência.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#351047]/85 sm:text-lg">
              Um espaço de acolhimento, autoconhecimento e orientação espiritual para você
              cuidar do corpo, da mente e do espírito.
            </p>

            <p className="mt-3 max-w-xl font-serif text-lg italic text-[#00483F] sm:text-xl">
              “{BRAND_CONTACT.mainPhrase}”
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onStartJourney}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#6633A6] px-6 py-3 text-sm font-semibold text-[#F8F5FA] shadow-sm transition-all duration-200 hover:bg-[#351047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6633A6]"
              >
                <span>Iniciar minha jornada</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#terapias"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-[#00483F]/30 bg-white/70 px-5 py-3 text-sm font-semibold text-[#00483F] transition-colors duration-200 hover:border-[#00483F] hover:bg-[#00483F] hover:text-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00483F]"
              >
                Conhecer as terapias
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap px-4 py-3 text-sm font-semibold text-[#351047] underline decoration-[#BCA2D8] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#6633A6] hover:decoration-[#6633A6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6633A6]"
              >
                Falar com Aline
              </a>
            </div>

            {/* Subtle unboxed orientation note */}
            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#BCA2D8]/40 pt-5 text-xs text-[#351047]/75">
              <span>Atendimento acolhedor e individual</span>
              <span aria-hidden="true">·</span>
              <span>Uberlândia/MG e online por videochamada</span>
              <span aria-hidden="true">·</span>
              <span>30 anos de estudo em espiritualidade</span>
            </div>
          </motion.div>

          {/* Right Column: Bespoke Woman in Profile Spiritual Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="relative flex items-stretch lg:col-span-5"
          >
            <div className="relative w-full overflow-hidden rounded-3xl border border-[#BCA2D8]/50 bg-[#00483F] shadow-lg">
              <ResilientImage
                src={HERO_MEDIA.image}
                alt={HERO_MEDIA.imageAlt}
                fallbackTitle="Alma Reconectar"
                className="aspect-[3/4] w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#351047]/35 via-transparent to-transparent"
              />
              <div className="animate-float-gentle pointer-events-none absolute top-4 right-4 rounded-full bg-[#F8F5FA]/85 p-2.5 text-[#6633A6] shadow-sm backdrop-blur-sm">
                <ButterflyMotif className="h-6 w-6" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

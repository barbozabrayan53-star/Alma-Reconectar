import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Instagram, MessageCircle, X } from 'lucide-react';
import {
  BRAND_CONTACT,
  ESOTERIC_PRODUCTS,
  ESOTERIC_PRODUCTS_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from '../data/almaData';
import { EsotericProductItem } from '../types/alma';
import { ButterflyMotif, StarMotif } from './CelestialMotifs';
import {
  EsotericProductIllustration,
  SkyAndSeaHorizonArt,
} from './EsotericProductArtwork';

export function EsotericProductsSection() {
  const [selectedProduct, setSelectedProduct] =
    useState<EsotericProductItem | null>(null);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  return (
    <section
      id="produtos-esotericos"
      className="relative overflow-hidden border-t border-[#BCA2D8]/45 bg-gradient-to-b from-[#E5D4F4]/70 via-[#E5D4F4]/55 to-[#F8F5FA] py-20 sm:py-24"
    >
      {/* Subtle celestial elements */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <StarMotif className="animate-twinkle-soft absolute top-14 left-[8%] h-4 w-4 text-[#6633A6]/45" />
        <StarMotif className="animate-twinkle-soft absolute top-28 right-[10%] h-5 w-5 text-[#00483F]/35" />
        <ButterflyMotif className="animate-float-gentle absolute top-16 right-[18%] hidden h-8 w-8 text-[#6633A6]/25 lg:block" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Intro Split: Brand + Presentation Copy + Sky & Sea Visual */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#00483F]">
              <ButterflyMotif className="h-5 w-5 text-[#6633A6]" />
              <span>{BRAND_CONTACT.brandName}</span>
            </div>

            <h2
              className="mt-3 font-serif font-semibold tracking-tight text-[#6633A6]"
              style={{
                fontSize: 'clamp(2rem, 3.3vw, 3rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              ALMA RECONECTAR — PRODUTOS ESOTÉRICOS
            </h2>

            <div className="mt-5 space-y-2 text-base leading-relaxed text-[#351047] sm:text-lg">
              <p>
                “Você precisa de orientação em assuntos espirituais ou ajuda no seu
                processo de autoconhecimento?
              </p>
              <p className="font-semibold text-[#351047]">
                ME PROCURE! CUIDE DO CORPO, MENTE E ESPÍRITO!”
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SkyAndSeaHorizonArt className="aspect-[16/9] w-full shadow-sm" />
          </div>
        </div>

        {/* Product Categories Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {ESOTERIC_PRODUCTS.map((product, idx) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#BCA2D8]/60 bg-white transition-all duration-200 hover:border-[#6633A6] hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(product)}
                aria-label={`Ver detalhes sobre ${product.name}`}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#6633A6]"
              >
                <EsotericProductIllustration productId={product.id} />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#6633A6]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#351047]/85">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#6633A6] px-4 py-2.5 text-sm font-semibold text-[#F8F5FA] transition-colors duration-200 hover:bg-[#351047] focus-visible:outline-2 focus-visible:outline-[#6633A6]"
                  >
                    <span>Consultar disponibilidade</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Highlighted Contact & Sales Area */}
        <div className="mt-14 grid grid-cols-1 gap-6 rounded-3xl border border-[#BCA2D8]/60 bg-[#00483F] p-7 text-[#F8F5FA] shadow-md sm:p-10 lg:grid-cols-12 lg:items-center">
          {/* Instagram Block */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#BCA2D8]/25 pb-6 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#BCA2D8]">
                Acompanhe nossas novidades
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#E5D4F4] sm:text-3xl">
                ENTRE NO NOSSO INSTAGRAM
              </h3>
              <p className="mt-2 text-sm text-[#F8F5FA]/85">
                Instagram: <span className="font-semibold">{BRAND_CONTACT.instagramHandle}</span>
              </p>
            </div>

            <div>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#E5D4F4]/60 bg-[#00352E] px-5 py-2.5 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#E5D4F4] hover:text-[#351047] focus-visible:outline-2 focus-visible:outline-[#E5D4F4]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Acessar Instagram</span>
              </a>
            </div>
          </div>

          {/* WhatsApp Sales Block */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7 lg:pl-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#BCA2D8]">
                Atendimento direto para produtos esotéricos
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#E5D4F4] sm:text-3xl">
                CONVERSE PELO WHATSAPP COM UM DE NOSSOS VENDEDORES
              </h3>
              <p className="mt-2 text-sm text-[#F8F5FA]/90 tabular-nums">
                WhatsApp: <span className="font-semibold">{BRAND_CONTACT.whatsappDisplay}</span>
              </p>
            </div>

            <div>
              <a
                href={buildWhatsAppUrl(ESOTERIC_PRODUCTS_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#E5D4F4] px-7 py-3 text-sm font-semibold text-[#351047] shadow-sm transition-colors hover:bg-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5D4F4]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>FALAR COM UM VENDEDOR</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Product Detail & Availability Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="esoteric-product-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-[#351047]/65 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#BCA2D8]/60 bg-[#F8F5FA] shadow-2xl"
            >
              <div className="relative">
                <EsotericProductIllustration productId={selectedProduct.id} />
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Fechar detalhes do produto"
                  className="absolute top-3.5 right-3.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#351047] shadow-sm hover:bg-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-wider text-[#00483F]">
                  {BRAND_CONTACT.brandName} · Produtos Esotéricos
                </p>
                <h3
                  id="esoteric-product-modal-title"
                  className="mt-1.5 font-serif text-3xl font-semibold text-[#6633A6]"
                >
                  {selectedProduct.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#351047]/85">
                  {selectedProduct.modalDescription}
                </p>

                <p className="mt-5 rounded-xl border border-[#BCA2D8]/50 bg-[#E5D4F4]/35 p-3.5 text-xs leading-relaxed text-[#351047]/80">
                  Consulte diretamente nossos vendedores para informações atualizadas de
                  disponibilidade e valores.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(selectedProduct.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#6633A6] px-5 py-3 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#351047]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Falar com um vendedor</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-xl border border-[#BCA2D8] bg-white px-5 py-3 text-sm font-semibold text-[#351047] hover:bg-[#E5D4F4]/40"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

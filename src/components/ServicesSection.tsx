import React, { useState } from 'react';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import {
  ESOTERIC_PRODUCTS,
  PRODUCT_FORMATS,
  THERAPIES,
  buildWhatsAppUrl,
} from '../data/almaData';
import { AppointmentFormatId, AppointmentTherapyId } from '../lib/almaFirestore';
import { PriceCatalogEntry, TherapyService } from '../types/alma';
import { ButterflyMotif, ResilientImage, StarMotif } from './CelestialMotifs';

type ServiceFilterId =
  | 'todos'
  | 'terapias'
  | 'catalogo'
  | 'formatos'
  | 'esotericos';

const SERVICE_TABS: { id: ServiceFilterId; label: string }[] = [
  { id: 'todos', label: 'Todos os serviços' },
  { id: 'terapias', label: 'Terapias holísticas' },
  { id: 'catalogo', label: 'Consultas e valores' },
  { id: 'formatos', label: 'Formatos de atendimento' },
  { id: 'esotericos', label: 'Produtos esotéricos' },
];

interface ServicesSectionProps {
  catalogItems: PriceCatalogEntry[];
  onSelectTherapy: (therapy: TherapyService) => void;
  onSelectCatalogItem: (selection: {
    therapyId: AppointmentTherapyId;
    formatId: AppointmentFormatId;
  }) => void;
}

export function ServicesSection({
  catalogItems,
  onSelectTherapy,
  onSelectCatalogItem,
}: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<ServiceFilterId>('todos');

  const showTherapies = activeTab === 'todos' || activeTab === 'terapias';
  const showCatalog = activeTab === 'todos' || activeTab === 'catalogo';
  const showFormats = activeTab === 'todos' || activeTab === 'formatos';
  const showEsoteric = activeTab === 'todos' || activeTab === 'esotericos';

  return (
    <section
      id="servicos"
      className="scroll-mt-28 border-t border-[#BCA2D8]/40 bg-[#F8F5FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#00483F]">
              <ButterflyMotif className="h-4 w-4 text-[#6633A6]" />
              <span>Alma Reconectar · Guia completo</span>
            </div>
            <h2
              className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
              style={{
                fontSize: 'clamp(2rem, 3.2vw, 2.85rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Todos os serviços em um só lugar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#351047]/80">
              Reunimos aqui todas as terapias holísticas, consultas com valores
              definidos, formatos de atendimento e categorias de produtos esotéricos
              disponíveis para você escolher com clareza.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#351047]/75 tabular-nums">
            <span>{THERAPIES.length} terapias</span>
            <span aria-hidden="true">·</span>
            <span>{catalogItems.length} opções de consulta</span>
            <span aria-hidden="true">·</span>
            <span>{PRODUCT_FORMATS.length} formatos</span>
            <span aria-hidden="true">·</span>
            <span>{ESOTERIC_PRODUCTS.length} linhas esotéricas</span>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar serviços disponíveis"
          className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#BCA2D8]/45 pb-5"
        >
          {SERVICE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-[#00483F] text-[#F8F5FA]'
                    : 'bg-white text-[#351047] border border-[#BCA2D8]/50 hover:border-[#6633A6] hover:bg-[#E5D4F4]/40'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Unified Services Content */}
        <div className="mt-10 space-y-14">
          {/* 1. Terapias Holísticas */}
          {showTherapies && (
            <div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#351047] sm:text-3xl">
                    01. Terapias holísticas
                  </h3>
                  <p className="mt-1 text-sm text-[#351047]/75">
                    Práticas simbólicas e integrativas conduzidas por Aline Mirelle.
                  </p>
                </div>
                <a
                  href="#terapias"
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#6633A6] underline-offset-4 hover:underline"
                >
                  Ver apresentação completa
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {THERAPIES.map((therapy) => (
                  <article
                    key={therapy.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#BCA2D8]/55 bg-white sm:flex-row"
                  >
                    <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#00483F] sm:aspect-auto sm:w-44">
                      <ResilientImage
                        src={therapy.image}
                        alt={therapy.imageAlt}
                        fallbackTitle={therapy.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-semibold text-[#00483F]">
                          {therapy.number} · {therapy.subtitle}
                        </p>
                        <h4 className="mt-1.5 font-serif text-xl font-semibold text-[#351047]">
                          {therapy.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#351047]/80">
                          {therapy.shortDescription}
                        </p>

                        <div className="mt-3 border-t border-[#E5D4F4] pt-3">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-semibold text-[#00483F]">
                              Investimento
                            </span>
                            <span className="font-serif text-base font-semibold text-[#351047] tabular-nums">
                              {therapy.investmentSummary}
                            </span>
                          </div>
                          <ul className="mt-1.5 space-y-1 text-xs text-[#351047]/80">
                            {therapy.priceOptions.map((opt) => (
                              <li
                                key={opt.label}
                                className="flex items-baseline justify-between gap-2"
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

                      <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#E5D4F4]">
                        <button
                          type="button"
                          onClick={() => onSelectTherapy(therapy)}
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center whitespace-nowrap rounded-xl bg-[#6633A6] px-4 py-2 text-xs font-semibold text-[#F8F5FA] transition-colors hover:bg-[#351047]"
                        >
                          Ver detalhes
                        </button>
                        <a
                          href={buildWhatsAppUrl(therapy.whatsappTopic)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-[#BCA2D8] px-3.5 py-2 text-xs font-semibold text-[#351047] transition-colors hover:bg-[#00483F] hover:text-[#F8F5FA]"
                        >
                          <span>WhatsApp</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 2. Consultas, Leituras e Valores */}
          {showCatalog && (
            <div
              className={
                showTherapies ? 'border-t border-[#BCA2D8]/40 pt-12' : ''
              }
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#351047] sm:text-3xl">
                    02. Consultas, leituras e valores
                  </h3>
                  <p className="mt-1 text-sm text-[#351047]/75">
                    Opções avulsas e combo promocional com investimento transparente.
                  </p>
                </div>
                <a
                  href="#catalogo-precos"
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#6633A6] underline-offset-4 hover:underline"
                >
                  Ir para catálogo completo
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {catalogItems.map((item) => (
                  <article
                    key={item.id}
                    className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                      item.isComboPromo
                        ? 'border-[#00483F] bg-[#00483F] text-[#F8F5FA]'
                        : 'border-[#BCA2D8]/55 bg-white text-[#351047] hover:border-[#6633A6]/60'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          item.isComboPromo ? 'text-[#E5D4F4]' : 'text-[#00483F]'
                        }`}
                      >
                        {item.isComboPromo
                          ? 'Combo Promoção'
                          : item.categoryLabel}
                      </p>
                      <h4 className="mt-2 font-serif text-xl font-semibold leading-snug">
                        {item.title}
                      </h4>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          item.isComboPromo
                            ? 'text-[#E5D4F4]/90'
                            : 'text-[#351047]/80'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>

                    <div
                      className={`mt-5 border-t pt-4 ${
                        item.isComboPromo
                          ? 'border-[#BCA2D8]/25'
                          : 'border-[#E5D4F4]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`text-xs ${
                            item.isComboPromo
                              ? 'text-[#BCA2D8]'
                              : 'text-[#351047]/70'
                          }`}
                        >
                          Investimento
                        </span>
                        <span className="font-serif text-2xl font-semibold tabular-nums">
                          {item.priceFormatted}
                        </span>
                      </div>

                      <div className="mt-3.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectCatalogItem({
                              therapyId: item.therapyId,
                              formatId: item.id as AppointmentFormatId,
                            })
                          }
                          className={`inline-flex min-h-[40px] flex-1 items-center justify-center whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                            item.isComboPromo
                              ? 'bg-[#E5D4F4] text-[#351047] hover:bg-white'
                              : 'bg-[#6633A6] text-[#F8F5FA] hover:bg-[#351047]'
                          }`}
                        >
                          Solicitar
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Olá, Aline! Conheci o site Alma Reconectar e gostaria de agendar: ${item.title} (${item.priceFormatted}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Conversar no WhatsApp sobre ${item.title}`}
                          className={`inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                            item.isComboPromo
                              ? 'border-[#BCA2D8]/45 text-[#F8F5FA] hover:bg-[#00352E]'
                              : 'border-[#BCA2D8] text-[#351047] hover:bg-[#00483F] hover:text-[#F8F5FA]'
                          }`}
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 3. Formatos de Atendimento e Experiências */}
          {showFormats && (
            <div
              className={
                showTherapies || showCatalog
                  ? 'border-t border-[#BCA2D8]/40 pt-12'
                  : ''
              }
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#351047] sm:text-3xl">
                    03. Formatos de atendimento e materiais
                  </h3>
                  <p className="mt-1 text-sm text-[#351047]/75">
                    Escolha entre PDFs personalizados, áudios, videochamada ou
                    acompanhamento contínuo.
                  </p>
                </div>
                <a
                  href="#atendimentos"
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#6633A6] underline-offset-4 hover:underline"
                >
                  Ver experiências
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {PRODUCT_FORMATS.map((format) => (
                  <article
                    key={format.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#BCA2D8]/55 bg-white p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-serif text-lg font-semibold text-[#6633A6] tabular-nums">
                          {format.number}
                        </span>
                        <span className="font-medium text-[#00483F]">
                          {format.availabilityNote}
                        </span>
                      </div>

                      <h4 className="mt-3 font-serif text-xl font-semibold text-[#351047]">
                        {format.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#351047]/80">
                        {format.summary}
                      </p>

                      {format.options && (
                        <ul className="mt-3.5 space-y-1 border-t border-[#E5D4F4] pt-3 text-xs font-medium text-[#351047]">
                          {format.options.map((opt) => (
                            <li key={opt} className="flex items-center gap-2">
                              <StarMotif
                                className="h-3 w-3 shrink-0 text-[#6633A6]"
                                filled
                              />
                              <span>{opt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-5 pt-2">
                      <a
                        href={buildWhatsAppUrl(format.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#6633A6]/35 bg-[#E5D4F4]/35 px-4 py-2 text-xs font-semibold text-[#351047] transition-colors hover:bg-[#6633A6] hover:text-[#F8F5FA]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Consultar disponibilidade</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 4. Produtos Esotéricos */}
          {showEsoteric && (
            <div
              className={
                showTherapies || showCatalog || showFormats
                  ? 'border-t border-[#BCA2D8]/40 pt-12'
                  : ''
              }
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#351047] sm:text-3xl">
                    04. Produtos esotéricos Alma Reconectar
                  </h3>
                  <p className="mt-1 text-sm text-[#351047]/75">
                    Itens voltados ao cuidado do corpo, da mente e do espírito.
                  </p>
                </div>
                <a
                  href="#produtos-esotericos"
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#6633A6] underline-offset-4 hover:underline"
                >
                  Explorar vitrine completa
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {ESOTERIC_PRODUCTS.map((product) => (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#BCA2D8]/55 bg-white p-5"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#00483F]">
                        <Sparkles className="h-3.5 w-3.5 text-[#6633A6]" aria-hidden="true" />
                        <span>Produto esotérico</span>
                      </div>
                      <h4 className="mt-2 font-serif text-xl font-semibold text-[#6633A6]">
                        {product.name}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#351047]/80">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E5D4F4]">
                      <a
                        href={buildWhatsAppUrl(product.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#6633A6] px-3.5 py-2 text-xs font-semibold text-[#F8F5FA] transition-colors hover:bg-[#351047]"
                      >
                        <span>Consultar vendedor</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

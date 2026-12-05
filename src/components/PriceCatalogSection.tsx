import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Database, MessageCircle } from 'lucide-react';
import { PRICE_CATALOG_ITEMS, buildWhatsAppUrl } from '../data/almaData';
import { useFirebase } from '../contexts/FirebaseContext';
import {
  AppointmentFormatId,
  AppointmentTherapyId,
  fetchPriceCatalog,
  seedPriceCatalogAdmin,
} from '../lib/almaFirestore';
import { PriceCatalogCategory, PriceCatalogEntry } from '../types/alma';
import { ButterflyMotif, StarMotif } from './CelestialMotifs';

type CategoryFilter = 'todos' | PriceCatalogCategory;

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'tarot-cigano', label: 'Tarot e Cigano' },
  { id: 'quiromancia', label: 'Leitura de Mãos' },
  { id: 'astrologia', label: 'Mapa Astral' },
  { id: 'energia', label: 'Campo e Chakras' },
];

interface PriceCatalogSectionProps {
  catalogItems?: PriceCatalogEntry[];
  onCatalogItemsUpdated?: (items: PriceCatalogEntry[]) => void;
  onSelectCatalogItem: (selection: {
    therapyId: AppointmentTherapyId;
    formatId: AppointmentFormatId;
  }) => void;
}

export function PriceCatalogSection({
  catalogItems,
  onCatalogItemsUpdated,
  onSelectCatalogItem,
}: PriceCatalogSectionProps) {
  const { isAdmin } = useFirebase();
  const [filter, setFilter] = useState<CategoryFilter>('todos');
  const [localItems, setLocalItems] = useState<PriceCatalogEntry[]>(
    catalogItems ?? PRICE_CATALOG_ITEMS
  );
  const [syncing, setSyncing] = useState(false);
  const [syncDone, setSyncDone] = useState(false);
  const [syncError, setSyncError] = useState('');

  const items = catalogItems ?? localItems;

  useEffect(() => {
    if (catalogItems) return;
    let active = true;
    void fetchPriceCatalog()
      .then((remoteItems) => {
        if (active && remoteItems.length > 0) {
          setLocalItems(remoteItems);
        }
      })
      .catch(() => {
        // Mantém fallback local com os valores oficiais caso a coleção ainda não tenha sido populada
      });
    return () => {
      active = false;
    };
  }, [catalogItems]);

  const handleSyncCatalogToFirestore = async () => {
    setSyncError('');
    setSyncDone(false);
    setSyncing(true);
    try {
      await seedPriceCatalogAdmin(PRICE_CATALOG_ITEMS);
      setLocalItems(PRICE_CATALOG_ITEMS);
      onCatalogItemsUpdated?.(PRICE_CATALOG_ITEMS);
      setSyncDone(true);
    } catch (err) {
      setSyncError(
        err instanceof Error
          ? err.message
          : 'Não foi possível sincronizar o catálogo no Firestore.'
      );
    } finally {
      setSyncing(false);
    }
  };

  const comboItem = items.find((item) => item.isComboPromo);
  const filteredItems = items.filter((item) => {
    if (filter === 'todos') {
      return !item.isComboPromo;
    }
    return item.category === filter;
  });

  return (
    <section
      id="catalogo-precos"
      className="border-t border-[#BCA2D8]/35 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#6633A6]">
              Investimento nos atendimentos
            </p>
            <h2
              className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
              style={{
                fontSize: 'clamp(2rem, 3vw, 2.75rem)',
                lineHeight: 1.15,
                textWrap: 'balance',
              }}
            >
              Catálogo de preços
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#351047]/80">
              Valores transparentes para você escolher o atendimento ou combinação que
              melhor acolhe o seu momento atual.
            </p>
          </div>

          {isAdmin && (
            <div className="flex flex-col items-start gap-2 md:items-end">
              <button
                type="button"
                disabled={syncing}
                onClick={() => void handleSyncCatalogToFirestore()}
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#00483F] bg-[#00483F] px-4 py-2 text-xs font-semibold text-[#F8F5FA] transition-colors hover:bg-[#00352E] disabled:opacity-60"
              >
                {syncDone ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Database className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {syncing
                    ? 'Sincronizando...'
                    : syncDone
                      ? 'Catálogo salvo no Firestore'
                      : 'Sincronizar catálogo no Firestore'}
                </span>
              </button>
              {syncError && (
                <p role="alert" className="text-xs text-[#6633A6]">
                  {syncError}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar catálogo por terapia"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[40px] whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#6633A6] text-[#F8F5FA]'
                    : 'bg-[#E5D4F4]/45 text-[#351047] hover:bg-[#E5D4F4]/80'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Highlighted Combo Promo Card (shown on "Todos") */}
        {filter === 'todos' && comboItem && (
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 overflow-hidden rounded-3xl border border-[#BCA2D8]/50 bg-[#00483F] p-7 text-[#F8F5FA] sm:p-9"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#E5D4F4]">
                  <StarMotif className="h-3.5 w-3.5 text-[#BCA2D8]" filled />
                  <span>Combo Promoção · {comboItem.categoryLabel}</span>
                </div>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#F8F5FA] sm:text-[2.1rem]">
                  Tarot Completo + Cigano
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E5D4F4]/90 sm:text-base">
                  {comboItem.description}
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 border-t border-[#BCA2D8]/25 pt-5 lg:items-end lg:border-t-0 lg:pt-0">
                <div>
                  <span className="block text-xs font-medium text-[#BCA2D8]">
                    Investimento promocional
                  </span>
                  <span className="mt-1 block font-serif text-4xl font-semibold text-[#F8F5FA] tabular-nums">
                    {comboItem.priceFormatted}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCatalogItem({
                        therapyId: comboItem.therapyId,
                        formatId: comboItem.id as AppointmentFormatId,
                      })
                    }
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl bg-[#E5D4F4] px-5 py-2.5 text-sm font-semibold text-[#351047] transition-colors hover:bg-white"
                  >
                    Solicitar combo
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Olá, Aline! Conheci o site Alma Reconectar e tenho interesse no ${comboItem.title} (${comboItem.priceFormatted}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#BCA2D8]/45 px-4 py-2.5 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#00352E]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Regular Catalog Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-200 ${
                item.isComboPromo
                  ? 'border-[#00483F] bg-[#00483F] text-[#F8F5FA]'
                  : 'border-[#BCA2D8]/50 bg-[#F8F5FA] text-[#351047] hover:border-[#6633A6]/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      item.isComboPromo ? 'text-[#E5D4F4]' : 'text-[#00483F]'
                    }`}
                  >
                    {item.isComboPromo ? 'Combo Promoção' : item.categoryLabel}
                  </span>
                  <ButterflyMotif
                    className={`h-4 w-4 ${
                      item.isComboPromo ? 'text-[#BCA2D8]' : 'text-[#6633A6]/65'
                    }`}
                  />
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug">
                  {item.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    item.isComboPromo ? 'text-[#E5D4F4]/90' : 'text-[#351047]/80'
                  }`}
                >
                  {item.description}
                </p>
              </div>

              <div
                className={`mt-6 border-t pt-5 ${
                  item.isComboPromo ? 'border-[#BCA2D8]/25' : 'border-[#E5D4F4]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={`text-xs font-medium ${
                      item.isComboPromo ? 'text-[#BCA2D8]' : 'text-[#351047]/70'
                    }`}
                  >
                    Investimento
                  </span>
                  <span className="font-serif text-3xl font-semibold tabular-nums">
                    {item.priceFormatted}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCatalogItem({
                        therapyId: item.therapyId,
                        formatId: item.id as AppointmentFormatId,
                      })
                    }
                    className={`inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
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
                    className={`inline-flex min-h-[44px] items-center justify-center gap-1 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      item.isComboPromo
                        ? 'border-[#BCA2D8]/45 text-[#F8F5FA] hover:bg-[#00352E]'
                        : 'border-[#BCA2D8] bg-white text-[#351047] hover:border-[#00483F] hover:bg-[#00483F] hover:text-[#F8F5FA]'
                    }`}
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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

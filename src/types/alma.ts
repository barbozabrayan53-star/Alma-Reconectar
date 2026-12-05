export type TherapyId =
  | 'mapa-astral'
  | 'quiromancia'
  | 'tarot-cigano'
  | 'campo-energetico';

export interface TherapyPriceOption {
  label: string;
  priceFormatted: string;
}

export interface TherapyService {
  id: TherapyId;
  number: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  reflectionPrompts: string[];
  ethicalNote: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  whatsappTopic: string;
  investmentSummary: string;
  priceOptions: TherapyPriceOption[];
}

export interface CredentialItem {
  id: string;
  periodLabel: string;
  title: string;
  institution: string;
  details: string[];
  category: 'academica' | 'holistica';
}

export interface DifferentialItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ProductFormat {
  id: string;
  number: string;
  title: string;
  summary: string;
  options?: string[];
  availabilityNote: string;
  whatsappMessage: string;
}

export interface JourneyOption {
  id: string;
  label: string;
  description: string;
  weights: Partial<Record<TherapyId, number>>;
}

export interface JourneyQuestion {
  id: string;
  stepNumber: number;
  question: string;
  helperText: string;
  options: JourneyOption[];
}

export type JourneyStage = 'portal' | 'questions' | 'result';

export type PriceCatalogCategory =
  | 'tarot-cigano'
  | 'quiromancia'
  | 'astrologia'
  | 'energia';

export interface PriceCatalogEntry {
  id: string;
  title: string;
  category: PriceCatalogCategory;
  categoryLabel: string;
  description: string;
  priceFormatted: string;
  priceCents: number;
  isComboPromo: boolean;
  therapyId: TherapyId;
  sortOrder: number;
  active: boolean;
}

export type EsotericProductId =
  | 'banhos'
  | 'velas-intencionais'
  | 'incensos'
  | 'essencias-perfumes'
  | 'sabonetes'
  | 'sais-banho'
  | 'shampoos';

export interface EsotericProductItem {
  id: EsotericProductId;
  name: string;
  shortDescription: string;
  modalDescription: string;
  whatsappMessage: string;
}

// Estruturas preparadas para futura evolução do aplicativo "Alma Reconectar — Sua Jornada Interior"
export interface FutureClientProfile {
  id: string;
  displayName: string;
  email: string;
  preferredTherapies: TherapyId[];
  createdAt: string;
}

export interface FutureJourneyRecord {
  sessionId: string;
  completedAt: string;
  recommendedTherapyId: TherapyId;
  answers: Record<string, string>;
}

export interface FutureDigitalLibraryItem {
  id: string;
  title: string;
  format: 'pdf-completo' | 'pdf-resumo' | 'audio';
  therapyId: TherapyId;
  durationOrPages?: string;
}

import React, { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ClientSpaceSection } from './components/ClientSpaceSection';
import {
  ContactSection,
  PreselectedContactOption,
} from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { EsotericProductsSection } from './components/EsotericProductsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JornadaAlmaSection } from './components/JornadaAlmaSection';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { PriceCatalogSection } from './components/PriceCatalogSection';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { TherapiesSection } from './components/TherapiesSection';
import { TherapyDetailModal } from './components/TherapyDetailModal';
import { JOURNEY_QUESTIONS, PRICE_CATALOG_ITEMS } from './data/almaData';
import {
  AppointmentFormatId,
  AppointmentTherapyId,
  fetchPriceCatalog,
} from './lib/almaFirestore';
import { JourneyStage, PriceCatalogEntry, TherapyService } from './types/alma';

export default function App() {
  const [selectedTherapy, setSelectedTherapy] = useState<TherapyService | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [preselectedContact, setPreselectedContact] =
    useState<PreselectedContactOption | null>(null);
  const [catalogItems, setCatalogItems] =
    useState<PriceCatalogEntry[]>(PRICE_CATALOG_ITEMS);

  // Estado interativo efêmero da Jornada Alma (sem armazenamento de dados pessoais)
  const [journeyStage, setJourneyStage] = useState<JourneyStage>('portal');
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [journeyAnswers, setJourneyAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    void fetchPriceCatalog()
      .then((remoteItems) => {
        if (active && remoteItems.length > 0) {
          setCatalogItems(remoteItems);
        }
      })
      .catch(() => {
        // Mantém fallback local com os valores oficiais caso a coleção ainda não tenha sido populada
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCatalogItem = (selection: {
    therapyId: AppointmentTherapyId;
    formatId: AppointmentFormatId;
  }) => {
    setPreselectedContact({
      ...selection,
      key: Date.now(),
    });
    scrollToSection('contato');
  };

  const handleStartJourneyFromCTA = () => {
    setJourneyStage('portal');
    setQuestionIndex(0);
    setJourneyAnswers({});
    scrollToSection('jornada');
  };

  const handleBeginQuestions = () => {
    setJourneyStage('questions');
    setQuestionIndex(0);
  };

  const handleSelectAnswer = (questionId: string, optionId: string) => {
    const nextAnswers = { ...journeyAnswers, [questionId]: optionId };
    setJourneyAnswers(nextAnswers);

    if (questionIndex + 1 < JOURNEY_QUESTIONS.length) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setJourneyStage('result');
    }
  };

  const handlePreviousStep = () => {
    if (questionIndex > 0) {
      setQuestionIndex((prev) => prev - 1);
    } else {
      setJourneyStage('portal');
    }
  };

  const handleRestartJourney = () => {
    setJourneyStage('portal');
    setQuestionIndex(0);
    setJourneyAnswers({});
  };

  return (
    <div className="min-h-screen bg-[#F8F5FA] text-[#351047]">
      <Navbar onStartJourney={handleStartJourneyFromCTA} />

      <main>
        <HeroSection onStartJourney={handleStartJourneyFromCTA} />
        <AboutSection />
        <CredentialsSection />
        <DifferentialsSection />
        <ServicesSection
          catalogItems={catalogItems}
          onSelectTherapy={setSelectedTherapy}
          onSelectCatalogItem={handleSelectCatalogItem}
        />
        <TherapiesSection onSelectTherapy={setSelectedTherapy} />
        <PriceCatalogSection
          catalogItems={catalogItems}
          onCatalogItemsUpdated={setCatalogItems}
          onSelectCatalogItem={handleSelectCatalogItem}
        />
        <ProductsSection />
        <EsotericProductsSection />
        <JornadaAlmaSection
          stage={journeyStage}
          questionIndex={questionIndex}
          answers={journeyAnswers}
          onBeginQuestions={handleBeginQuestions}
          onSelectAnswer={handleSelectAnswer}
          onPreviousStep={handlePreviousStep}
          onRestart={handleRestartJourney}
          onViewRecommendedTherapy={(therapy) => setSelectedTherapy(therapy)}
        />
        <ClientSpaceSection />
        <ContactSection preselectedSelection={preselectedContact} />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <TherapyDetailModal
        therapy={selectedTherapy}
        onClose={() => setSelectedTherapy(null)}
        onGoToFormats={() => scrollToSection('atendimentos')}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

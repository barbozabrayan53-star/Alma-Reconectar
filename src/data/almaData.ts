import {
  CredentialItem,
  DifferentialItem,
  EsotericProductItem,
  JourneyQuestion,
  PriceCatalogEntry,
  ProductFormat,
  TherapyId,
  TherapyService,
} from '../types/alma';

export const BRAND_CONTACT = {
  brandName: 'Alma Reconectar',
  futureAppName: 'Alma Reconectar — Sua Jornada Interior',
  therapistName: 'Aline Mirelle',
  therapistRole: 'Terapeuta Holística e Criadora de Conteúdo',
  mainPhrase: 'Vamos cuidar do corpo, mente e espírito, juntos.',
  complementaryPhrase:
    'Você precisa de orientação em assuntos espirituais ou ajuda no seu processo de autoconhecimento.',
  whatsappDisplay: '+55 (34) 99147-7374',
  whatsappNumber: '5534991477374',
  whatsappDefaultMessage:
    'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber mais sobre seus atendimentos.',
  instagramHandle: '@alinemirelle',
  instagramUrl: 'https://instagram.com/alinemirelle',
  email: 'alinemirelle.gdm@gmail.com',
  address: 'Rua Santina Zanatta, 251, Casa 2 — Novo Mundo, Uberlândia/MG',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BRAND_CONTACT.whatsappDefaultMessage;
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_alma_profile_1796145411961.jpg',
  imageAlt:
    'Ilustração artística de uma mulher em perfil em serenidade com borboleta lilás, estrelas, lua crescente e sol',
};

export const ALINE_MEDIA = {
  image: '/src/assets/images/aline_mirelle_portrait_1796145418180.jpg',
  imageAlt: 'Retrato acolhedor de Aline Mirelle, terapeuta holística',
};

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'biologia-ufu',
    periodLabel: 'Base Acadêmica',
    title: 'Graduação em Ciências Biológicas',
    institution: 'Universidade Federal de Uberlândia (UFU)',
    details: [
      'Formação científica voltada à compreensão da vida e dos sistemas biológicos.',
    ],
    category: 'academica',
  },
  {
    id: 'microbiologia',
    periodLabel: 'Pós-Graduação',
    title: 'Especialização em Microbiologia e Infectologia',
    institution: 'Formação em Saúde e Ciência',
    details: [
      'Olhar atento, investigativo e responsável integrando ciência e cuidado humano.',
    ],
    category: 'academica',
  },
  {
    id: 'quiromancia',
    periodLabel: 'Tradição e Simbolismo',
    title: 'Formação em Quiromancia',
    institution: 'Escola Bernardo Cabral',
    details: ['Escola Bernardo Cabral', 'Vivência em comunidade cigana'],
    category: 'holistica',
  },
  {
    id: 'tarot-cigano',
    periodLabel: 'Vivência há 20 anos',
    title: 'Formação em Tarot e Baralho Cigano',
    institution: 'Escola Fernanda Beppler',
    details: ['Escola Fernanda Beppler', 'Vivência há 20 anos', 'Autodidata'],
    category: 'holistica',
  },
  {
    id: 'astrologia-karmica',
    periodLabel: 'Vivência há 15 anos',
    title: 'Formação em Astrologia Kármica',
    institution: 'Escola Desvendando o Mapa da Alma',
    details: ['Escola Desvendando o Mapa da Alma', 'Vivência há 15 anos'],
    category: 'holistica',
  },
  {
    id: 'terapias-holisticas',
    periodLabel: 'Vivência há 10 anos',
    title: 'Formação em Terapias Holísticas',
    institution: 'Escola ABRATH',
    details: ['Escola ABRATH', 'Vivência há 10 anos'],
    category: 'holistica',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'conversa-franca',
    number: '01',
    title: 'Conversa franca e amigável',
    description:
      'Um diálogo aberto, sem julgamentos e com escuta genuína, para que você se sinta à vontade ao compartilhar suas inquietações e reflexões.',
  },
  {
    id: 'tempo-qualidade',
    number: '02',
    title: 'Tempo de qualidade',
    description:
      'Um momento reservado exclusivamente para você desacelerar da rotina e olhar com carinho para sua própria história e seus sentimentos.',
  },
  {
    id: 'total-aproveitamento',
    number: '03',
    title: 'Total aproveitamento do atendimento',
    description:
      'Cada encontro é conduzido com atenção plena e materiais de apoio, permitindo que você aprofunde suas percepções no seu ritmo.',
  },
];

export const THERAPIES: TherapyService[] = [
  {
    id: 'mapa-astral',
    number: '01',
    title: 'Mapa Astral',
    subtitle: 'Astrologia Kármica e Autoconhecimento',
    shortDescription:
      'Uma oportunidade de explorar simbolicamente aspectos da sua personalidade, potenciais, ciclos de vida e caminhos de autoconhecimento.',
    fullDescription:
      'A leitura simbólica do Mapa Astral convida você a contemplar o céu do seu nascimento como um espelho poético de tendências, desafios e talentos. É um convite à reflexão consciente sobre quem você é e como dialoga com seus próprios ciclos.',
    reflectionPrompts: [
      'Compreensão simbólica de traços de personalidade e sensibilidades.',
      'Observação de ciclos, escolhas e momentos de transição pessoal.',
      'Integração entre autoconhecimento e propósito no cotidiano.',
    ],
    ethicalNote:
      'Prática simbólica e reflexiva de autoconhecimento. Não substitui acompanhamento médico, psiquiátrico ou psicológico.',
    ctaLabel: 'Conhecer o Mapa Astral',
    image: '/src/assets/images/therapy_mapa_astral_1796145413819.jpg',
    imageAlt: 'Astrolábio antigo, mapa astral desenhado e cristal de ametista sobre linho verde petróleo',
    whatsappTopic:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber mais sobre o atendimento de Mapa Astral.',
    investmentSummary: 'R$ 100,00',
    priceOptions: [
      { label: 'Mapa Astral ou Revolução Solar', priceFormatted: 'R$ 100,00' },
    ],
  },
  {
    id: 'quiromancia',
    number: '02',
    title: 'Quiromancia Védica — Leitura das Mãos',
    subtitle: 'Interpretação Simbólica e Espiritual',
    shortDescription:
      'Uma prática tradicional de interpretação simbólica e espiritual através das linhas e traços das mãos, voltada ao olhar interior.',
    fullDescription:
      'Na Quiromancia Védica, as mãos são contempladas como registros simbólicos da nossa caminhada. Com sensibilidade e respeito, a leitura abre espaço para perceber inclinações pessoais, escolhas e processos internos com serenidade.',
    reflectionPrompts: [
      'Leitura simbólica dos traços das mãos em diálogo com sua fase atual.',
      'Reflexão sobre talentos naturais, emoções e caminhos possíveis.',
      'Acolhimento gentil para decisões conscientes no presente.',
    ],
    ethicalNote:
      'Abordagem simbólica e espiritual de orientação pessoal. Não realiza diagnósticos nem substitui cuidados médicos ou psicológicos.',
    ctaLabel: 'Conhecer a Quiromancia',
    image: '/src/assets/images/therapy_quiromancia_1796145413575.jpg',
    imageAlt: 'Mãos abertas em repouso sobre linho natural com ramos de lavanda à luz da manhã',
    whatsappTopic:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber mais sobre a Quiromancia Védica (Leitura das Mãos).',
    investmentSummary: 'R$ 50,00 a R$ 100,00',
    priceOptions: [
      { label: 'Leitura de Mãos — Básica', priceFormatted: 'R$ 50,00' },
      { label: 'Leitura de Mãos — Completa', priceFormatted: 'R$ 100,00' },
    ],
  },
  {
    id: 'tarot-cigano',
    number: '03',
    title: 'Tarot e Baralho Cigano',
    subtitle: 'Reflexão e Orientação Espiritual',
    shortDescription:
      'Uma experiência de escuta, reflexão e orientação espiritual utilizando a linguagem arquetípica e simbólica das cartas.',
    fullDescription:
      'Com duas décadas de vivência, a leitura de Tarot e Baralho Cigano oferece um espaço acolhedor para observar situações sob novas perspectivas, clarear sentimentos e dialogar com suas próprias perguntas internas.',
    reflectionPrompts: [
      'Clarificação de dúvidas em momentos de mudança ou escolha.',
      'Diálogo simbólico sobre relacionamentos, projetos e emoções.',
      'Conversa franca voltada à autonomia e consciência.',
    ],
    ethicalNote:
      'Ferramenta de reflexão e orientação espiritual. Não oferece previsões deterministas nem substitui suporte profissional de saúde.',
    ctaLabel: 'Conhecer o Tarot',
    image: '/src/assets/images/therapy_tarot_cigano_1796145413875.jpg',
    imageAlt: 'Cartas de Tarot e Baralho Cigano dispostas sobre tecido roxo e verde petróleo com vela e lavanda',
    whatsappTopic:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber mais sobre a leitura de Tarot e Baralho Cigano.',
    investmentSummary: 'A partir de R$ 50,00',
    priceOptions: [
      { label: 'Tarot Completo (todas as áreas, 12 casas)', priceFormatted: 'R$ 100,00' },
      { label: 'Cigano Completo', priceFormatted: 'R$ 50,00' },
      { label: 'Tarot Pocket (5 perguntas)', priceFormatted: 'R$ 50,00' },
      { label: 'Combo Promoção (Tarot + Cigano)', priceFormatted: 'R$ 125,00' },
    ],
  },
  {
    id: 'campo-energetico',
    number: '04',
    title: 'Leitura do Campo Energético',
    subtitle: 'Percepção e Equilíbrio Sutil',
    shortDescription:
      'Uma prática holística dedicada à percepção e reflexão sobre a energia pessoal, favorecendo presença, calma e reconexão.',
    fullDescription:
      'A Leitura do Campo Energético convida você a perceber como anda sua vitalidade, seu estado emocional e sua sintonia interior. Um momento tranquilo para identificar sobrecargas e cultivar equilíbrio entre corpo, mente e espírito.',
    reflectionPrompts: [
      'Observação acolhedora do momento emocional e energético atual.',
      'Reflexão sobre hábitos de autocuidado e preservação da própria energia.',
      'Espaço de pausa para reequilíbrio e presença interior.',
    ],
    ethicalNote:
      'Prática holística integrativa e complementar. Não substitui avaliações ou tratamentos médicos e psicológicos.',
    ctaLabel: 'Conhecer a leitura energética',
    image: '/src/assets/images/therapy_campo_energetico_1796145414781.jpg',
    imageAlt: 'Cristal de quartzo natural e folhas de eucalipto com suaves ondas lilás sobre água verde petróleo',
    whatsappTopic:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber mais sobre a Leitura do Campo Energético.',
    investmentSummary: 'R$ 100,00',
    priceOptions: [
      { label: 'Leitura do Campo e Alinhamento dos Chakras', priceFormatted: 'R$ 100,00' },
    ],
  },
];

export const JOURNEY_QUESTIONS: JourneyQuestion[] = [
  {
    id: 'desejo',
    stepNumber: 1,
    question: 'O que você mais deseja neste momento?',
    helperText: 'Escolha a intenção que mais ressoa com o seu coração hoje.',
    options: [
      {
        id: 'conhecer-melhor',
        label: 'Conhecer melhor a mim mesmo.',
        description: 'Olhar para minha personalidade, escolhas e potencial interior.',
        weights: { 'mapa-astral': 2, quiromancia: 2 },
      },
      {
        id: 'orientacao-espiritual',
        label: 'Buscar orientação espiritual.',
        description: 'Encontrar clareza e acolhimento para uma fase importante.',
        weights: { 'tarot-cigano': 2, 'campo-energetico': 1 },
      },
      {
        id: 'compreender-sentimentos',
        label: 'Compreender melhor meus sentimentos.',
        description: 'Organizar emoções e acolher o que estou vivendo agora.',
        weights: { 'campo-energetico': 2, 'tarot-cigano': 1 },
      },
      {
        id: 'conexao-universo',
        label: 'Explorar minha conexão com o universo.',
        description: 'Sentir sintonia com ciclos maiores e minha essência.',
        weights: { 'mapa-astral': 2, 'campo-energetico': 2 },
      },
    ],
  },
  {
    id: 'curiosidade',
    stepNumber: 2,
    question: 'Qual experiência mais desperta sua curiosidade?',
    helperText: 'Permita-se seguir aquilo que naturalmente chama sua atenção.',
    options: [
      {
        id: 'astrologia',
        label: 'Astrologia e mapa astral.',
        description: 'Simbolismo dos astros, ciclos e autoconhecimento.',
        weights: { 'mapa-astral': 4 },
      },
      {
        id: 'leitura-maos',
        label: 'Leitura das mãos.',
        description: 'A sabedoria simbólica da Quiromancia Védica.',
        weights: { quiromancia: 4 },
      },
      {
        id: 'tarot-baralho',
        label: 'Tarot e Baralho Cigano.',
        description: 'Reflexão e diálogo através das cartas.',
        weights: { 'tarot-cigano': 4 },
      },
      {
        id: 'energia-espiritualidade',
        label: 'Energia e espiritualidade.',
        description: 'Percepção sutil do campo energético pessoal.',
        weights: { 'campo-energetico': 4 },
      },
    ],
  },
  {
    id: 'vivencia',
    stepNumber: 3,
    question: 'Como você gostaria de viver essa experiência?',
    helperText: 'Não há resposta certa — apenas o ritmo que faz sentido para você.',
    options: [
      {
        id: 'orientacao-individual',
        label: 'Receber uma orientação individual.',
        description: 'Um olhar atento e personalizado para o meu momento.',
        weights: { 'tarot-cigano': 1, quiromancia: 1 },
      },
      {
        id: 'conhecer-terapia',
        label: 'Conhecer melhor uma terapia.',
        description: 'Entender como funciona antes de escolher meu atendimento.',
        weights: { 'mapa-astral': 1, quiromancia: 1 },
      },
      {
        id: 'conversar-aline',
        label: 'Conversar com Aline.',
        description: 'Ter uma conversa franca, acolhedora e sem pressa.',
        weights: { 'campo-energetico': 1, 'tarot-cigano': 1 },
      },
      {
        id: 'conteudos-autoconhecimento',
        label: 'Explorar conteúdos de autoconhecimento.',
        description: 'Aprofundar com materiais digitais, PDFs ou áudios.',
        weights: { 'mapa-astral': 1, 'campo-energetico': 1 },
      },
    ],
  },
];

export function recommendTherapyFromAnswers(
  answers: Record<string, string>
): { therapy: TherapyService; summaryLabel: string } {
  const scores: Record<TherapyId, number> = {
    'mapa-astral': 0,
    quiromancia: 0,
    'tarot-cigano': 0,
    'campo-energetico': 0,
  };

  for (const question of JOURNEY_QUESTIONS) {
    const selectedOptionId = answers[question.id];
    const selectedOption = question.options.find((o) => o.id === selectedOptionId);
    if (selectedOption) {
      for (const [therapyId, weight] of Object.entries(selectedOption.weights)) {
        scores[therapyId as TherapyId] += weight ?? 0;
      }
    }
  }

  let topId: TherapyId = 'mapa-astral';
  let topScore = -1;
  (Object.keys(scores) as TherapyId[]).forEach((id) => {
    if (scores[id] > topScore) {
      topScore = scores[id];
      topId = id;
    }
  });

  const therapy = THERAPIES.find((t) => t.id === topId) ?? THERAPIES[0];

  const curiosityAnswer = JOURNEY_QUESTIONS[1].options.find(
    (o) => o.id === answers['curiosidade']
  );

  return {
    therapy,
    summaryLabel: curiosityAnswer
      ? `Sugestão inspirada na sua afinidade por ${curiosityAnswer.label.replace('.', '').toLowerCase()}`
      : 'Sugestão de exploração personalizada para o seu momento',
  };
}

export const PRICE_CATALOG_ITEMS: PriceCatalogEntry[] = [
  {
    id: 'combo-tarot-cigano',
    title: 'Combo Promoção — Tarot Completo + Cigano',
    category: 'tarot-cigano',
    categoryLabel: 'Tarot e Baralho Cigano',
    description:
      'Condição especial unindo a leitura do Tarot completo (todas as áreas, 12 casas) e Baralho Cigano completo.',
    priceFormatted: 'R$ 125,00',
    priceCents: 12500,
    isComboPromo: true,
    therapyId: 'tarot-cigano',
    sortOrder: 1,
    active: true,
  },
  {
    id: 'tarot-completo',
    title: 'Tarot Completo',
    category: 'tarot-cigano',
    categoryLabel: 'Tarot e Baralho Cigano',
    description: 'Todas as áreas da vida em uma leitura abrangente pelas 12 casas.',
    priceFormatted: 'R$ 100,00',
    priceCents: 10000,
    isComboPromo: false,
    therapyId: 'tarot-cigano',
    sortOrder: 2,
    active: true,
  },
  {
    id: 'cigano-completo',
    title: 'Cigano Completo',
    category: 'tarot-cigano',
    categoryLabel: 'Tarot e Baralho Cigano',
    description: 'Leitura completa no Baralho Cigano com quantas perguntas precisar.',
    priceFormatted: 'R$ 50,00',
    priceCents: 5000,
    isComboPromo: false,
    therapyId: 'tarot-cigano',
    sortOrder: 3,
    active: true,
  },
  {
    id: 'tarot-pocket',
    title: 'Tarot Pocket',
    category: 'tarot-cigano',
    categoryLabel: 'Tarot e Baralho Cigano',
    description: 'Atendimento objetivo com até 5 perguntas direcionadas.',
    priceFormatted: 'R$ 50,00',
    priceCents: 5000,
    isComboPromo: false,
    therapyId: 'tarot-cigano',
    sortOrder: 4,
    active: true,
  },
  {
    id: 'leitura-maos-basica',
    title: 'Leitura de Mãos — Básica',
    category: 'quiromancia',
    categoryLabel: 'Quiromancia Védica',
    description: 'Interpretação simbólica essencial das principais linhas e traços das mãos.',
    priceFormatted: 'R$ 50,00',
    priceCents: 5000,
    isComboPromo: false,
    therapyId: 'quiromancia',
    sortOrder: 5,
    active: true,
  },
  {
    id: 'leitura-maos-completa',
    title: 'Leitura de Mãos — Completa',
    category: 'quiromancia',
    categoryLabel: 'Quiromancia Védica',
    description: 'Análise aprofundada das linhas, sinais e simbolismos das duas mãos.',
    priceFormatted: 'R$ 100,00',
    priceCents: 10000,
    isComboPromo: false,
    therapyId: 'quiromancia',
    sortOrder: 6,
    active: true,
  },
  {
    id: 'mapa-astral-revolucao',
    title: 'Mapa Astral ou Revolução Solar',
    category: 'astrologia',
    categoryLabel: 'Astrologia Kármica',
    description:
      'Escolha entre o estudo simbólico do seu Mapa Astral ou a leitura da sua Revolução Solar anual.',
    priceFormatted: 'R$ 100,00',
    priceCents: 10000,
    isComboPromo: false,
    therapyId: 'mapa-astral',
    sortOrder: 7,
    active: true,
  },
  {
    id: 'campo-alinhamento-chakras',
    title: 'Leitura do Campo e Alinhamento dos Chakras',
    category: 'energia',
    categoryLabel: 'Campo Energético',
    description:
      'Percepção holística da sua energia pessoal com foco no equilíbrio e alinhamento dos chakras.',
    priceFormatted: 'R$ 100,00',
    priceCents: 10000,
    isComboPromo: false,
    therapyId: 'campo-energetico',
    sortOrder: 8,
    active: true,
  },
];

export const PRODUCT_FORMATS: ProductFormat[] = [
  {
    id: 'pdf-completo',
    number: '01',
    title: 'PDF completo e explicativo',
    summary:
      'Material digital altamente completo e explicativo, elaborado especialmente em conexão com o atendimento escolhido para você consultar sempre que desejar.',
    availabilityNote: 'Entrega digital personalizada',
    whatsappMessage:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber disponibilidade e detalhes sobre o PDF completo e explicativo.',
  },
  {
    id: 'pdf-resumo',
    number: '02',
    title: 'PDF resumo',
    summary:
      'Uma versão objetiva e clara para facilitar a compreensão e revisão das principais informações e reflexões do seu atendimento.',
    availabilityNote: 'Material objetivo para consulta',
    whatsappMessage:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber mais sobre a opção de PDF resumo.',
  },
  {
    id: 'audios-explicativos',
    number: '03',
    title: 'Áudios explicativos',
    summary:
      'Conteúdos em áudio gravados com acolhimento e clareza para acompanhar sua experiência de autoconhecimento no seu próprio tempo.',
    availabilityNote: 'Acompanha sua experiência',
    whatsappMessage:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber mais sobre os Áudios explicativos.',
  },
  {
    id: 'ligacao-video',
    number: '04',
    title: 'Ligação por vídeo',
    summary:
      'Atendimento ao vivo por videochamada para conversa franca, leitura e troca direta com Aline.',
    options: ['Duração de 30 minutos', 'Duração de 1 hora'],
    availabilityNote: 'Horários sob agendamento',
    whatsappMessage:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de consultar horários para Ligação por vídeo (30 minutos ou 1 hora).',
  },
  {
    id: 'acompanhamento',
    number: '05',
    title: 'Acompanhamento contínuo',
    summary:
      'Caminhada contínua de autoconhecimento e orientação espiritual com encontros periódicos adaptados ao seu momento.',
    options: ['Semanal', 'Quinzenal', 'Mensal'],
    availabilityNote: 'Planos periódicos sob consulta',
    whatsappMessage:
      'Olá, Aline! Conheci o site Alma Reconectar e gostaria de saber como funciona o Acompanhamento (semanal, quinzenal ou mensal).',
  },
];

export const ESOTERIC_PRODUCTS_WHATSAPP_MESSAGE =
  'Olá! Conheci os produtos esotéricos da Alma Reconectar pelo site e gostaria de saber mais sobre os produtos disponíveis.';

export const ESOTERIC_PRODUCTS: EsotericProductItem[] = [
  {
    id: 'banhos',
    name: 'Banhos',
    shortDescription:
      'Opções preparadas para momentos de pausa, cuidado espiritual e conexão interior.',
    modalDescription:
      'Categoria dedicada a banhos voltados ao cuidado do corpo, da mente e do espírito. Consulte um de nossos vendedores para conhecer as opções disponíveis no momento.',
    whatsappMessage:
      'Olá! Conheci os produtos esotéricos da Alma Reconectar pelo site e gostaria de consultar a disponibilidade de Banhos.',
  },
  {
    id: 'velas-intencionais',
    name: 'Velas intencionais',
    shortDescription:
      'Velas para acompanhar suas práticas de introspecção, oração e intenção pessoal.',
    modalDescription:
      'Velas intencionais selecionadas para iluminar momentos de recolhimento e propósito espiritual. Fale com um vendedor para saber mais detalhes sobre os modelos disponíveis.',
    whatsappMessage:
      'Olá! Conheci os produtos esotéricos da Alma Reconectar pelo site e gostaria de consultar a disponibilidade de Velas intencionais.',
  },
  {
    id: 'incensos',
    name: 'Incensos',
    shortDescription:
      'Itens para acompanhar rituais de tranquilidade, meditação e sintonia no ambiente.',
    modalDescription:
      'Incensos disponíveis para momentos de presença, serenidade e cuidado espiritual em seu espaço. Consulte nossos vendedores para conferir a disponibilidade atual.',
    whatsappMessage:
      'Olá! Conheci os produtos esotéricos da Alma Reconectar pelo site e gostaria de consultar a disponibilidade de Incensos.',
  },
  {
    id: 'essencias-perfumes',
    name: 'Essências e perfumes',
    shortDescription:
      'Fragrâncias e essências voltadas ao bem-estar pessoal e ao cuidado diário.',
    modalDescription:
      'Linha de essências e perfumes da Alma Reconectar para acompanhar sua rotina de cuidado pessoal. Entre em contato pelo WhatsApp para conhecer as opções disponíveis.',
    whatsappMessage:
      'Olá! Conheci os produtos esotéricos da Alma Reconectar pelo site e gostaria de consultar a disponibilidade de Essências e perfumes.',
  },
  {
    id: 'sabonetes',
    name: 'Sabonetes',
    shortDescription:
      'Sabonetes para tornar o cuidado diário um momento simples de acolhimento.',
    modalDescription:
      'Sabonetes pensados para integrar espiritualidade e cuidado pessoal no dia a dia. Converse com um vendedor para consultar os itens disponíveis.',
    whatsappMessage:
      'Olá! Conheci os produtos esotéricos da Alma Reconectar pelo site e gostaria de consultar a disponibilidade de Sabonetes.',
  },
  {
    id: 'sais-banho',
    name: 'Sais de banho',
    shortDescription:
      'Sais para momentos de descanso, desaceleração e cuidado consigo mesma.',
    modalDescription:
      'Sais de banho para compor seus momentos de tranquilidade e cuidado pessoal. Consulte um de nossos vendedores pelo WhatsApp para informações e disponibilidade.',
    whatsappMessage:
      'Olá! Conheci os produtos esotéricos da Alma Reconectar pelo site e gostaria de consultar a disponibilidade de Sais de banho.',
  },
  {
    id: 'shampoos',
    name: 'Shampoos',
    shortDescription:
      'Cuidado pessoal integrado à proposta de bem-estar entre corpo, mente e espírito.',
    modalDescription:
      'Categoria de shampoos comercializada pela Alma Reconectar. Fale com um de nossos vendedores para saber quais opções estão disponíveis no momento.',
    whatsappMessage:
      'Olá! Conheci os produtos esotéricos da Alma Reconectar pelo site e gostaria de consultar a disponibilidade de Shampoos.',
  },
];

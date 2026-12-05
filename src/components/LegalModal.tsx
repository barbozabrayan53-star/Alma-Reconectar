import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/almaData';

export type LegalDocType = 'privacidade' | 'termos' | null;

export function LegalModal({
  docType,
  onClose,
}: {
  docType: LegalDocType;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacidade';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#351047]/65 backdrop-blur-sm"
      />
      <div className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#BCA2D8]/50 bg-[#F8F5FA] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3
            id="legal-modal-title"
            className="font-serif text-2xl font-semibold text-[#351047]"
          >
            {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso legal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#351047] hover:bg-[#E5D4F4]/60"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#351047]/85">
          {isPrivacy ? (
            <>
              <p>
                A <strong>{BRAND_CONTACT.brandName}</strong>, conduzida por{' '}
                {BRAND_CONTACT.therapistName}, respeita profundamente sua privacidade e seu
                processo pessoal.
              </p>
              <p>
                As respostas selecionadas na experiência interativa{' '}
                <strong>Jornada Alma</strong> são processadas apenas no momento da sua
                navegação para sugerir uma prática de autoconhecimento, sem coleta de
                dados pessoais ou armazenamento sem consentimento.
              </p>
              <p>
                Quando você opta por entrar em contato via WhatsApp ou e-mail (
                {BRAND_CONTACT.email}), suas informações são utilizadas exclusivamente para
                responder às suas dúvidas e combinar eventuais atendimentos.
              </p>
            </>
          ) : (
            <>
              <p>
                Os conteúdos e atendimentos oferecidos pela{' '}
                <strong>{BRAND_CONTACT.brandName}</strong> têm caráter holístico,
                simbólico, educativo e voltado ao autoconhecimento.
              </p>
              <p>
                Nenhuma terapia holística — incluindo Mapa Astral, Quiromancia Védica,
                Tarot e Baralho Cigano ou Leitura do Campo Energético — substitui
                diagnósticos, tratamentos ou acompanhamentos médicos, psicológicos ou
                psiquiátricos.
              </p>
              <p>
                Valores, horários e formatos de materiais digitais ou videochamadas são
                combinados diretamente com {BRAND_CONTACT.therapistName} pelos canais
                oficiais de atendimento.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

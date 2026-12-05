import React from 'react';
import { BRAND_CONTACT, buildWhatsAppUrl } from '../data/almaData';
import { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-[#BCA2D8]/25 bg-[#00483F] text-[#F8F5FA]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <span className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#E5D4F4]/40 shadow-xs sm:h-36 sm:w-36">
                <img
                  src="/src/assets/images/alma_logo_emblem_1796481321282.jpg"
                  alt="Logotipo Alma Reconectar"
                  referrerPolicy="no-referrer"
                  className="h-full w-full scale-[1.18] object-cover"
                />
              </span>
              <span className="font-serif text-2xl font-semibold tracking-wide text-[#F8F5FA]">
                {BRAND_CONTACT.brandName}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#BCA2D8]">
              {BRAND_CONTACT.therapistName} — {BRAND_CONTACT.therapistRole}
            </p>
            <p className="mt-5 font-serif text-xl italic text-[#E5D4F4]">
              “Reconecte-se com sua essência.”
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#F8F5FA]/70">
              {BRAND_CONTACT.address}
            </p>
          </div>

          {/* Sections Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#BCA2D8]">
              Navegação
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#F8F5FA]/85">
              <li>
                <a href="#inicio" className="hover:text-[#E5D4F4]">
                  Início
                </a>
              </li>
              <li>
                <a href="#aline" className="hover:text-[#E5D4F4]">
                  Quem é Aline
                </a>
              </li>
              <li>
                <a href="#formacao" className="hover:text-[#E5D4F4]">
                  Formação
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-[#E5D4F4]">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#E5D4F4]">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#terapias" className="hover:text-[#E5D4F4]">
                  Terapias
                </a>
              </li>
              <li>
                <a href="#jornada" className="hover:text-[#E5D4F4]">
                  Jornada Alma
                </a>
              </li>
              <li>
                <a href="#catalogo-precos" className="hover:text-[#E5D4F4]">
                  Catálogo de Preços
                </a>
              </li>
              <li>
                <a href="#atendimentos" className="hover:text-[#E5D4F4]">
                  Atendimentos
                </a>
              </li>
              <li>
                <a href="#produtos-esotericos" className="hover:text-[#E5D4F4]">
                  Produtos Esotéricos
                </a>
              </li>
              <li>
                <a href="#espaco-alma" className="hover:text-[#E5D4F4]">
                  Espaço Pessoal
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-[#E5D4F4]">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#BCA2D8]">
              Canais oficiais
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5FA]/85">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5D4F4]"
                >
                  WhatsApp · {BRAND_CONTACT.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5D4F4]"
                >
                  Instagram · {BRAND_CONTACT.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="hover:text-[#E5D4F4]"
                >
                  {BRAND_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#BCA2D8]/20 pt-6 text-xs text-[#F8F5FA]/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND_CONTACT.brandName} ·{' '}
            {BRAND_CONTACT.therapistName}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacidade')}
              className="underline-offset-4 hover:text-[#E5D4F4] hover:underline"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('termos')}
              className="underline-offset-4 hover:text-[#E5D4F4] hover:underline"
            >
              Termos de Uso
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

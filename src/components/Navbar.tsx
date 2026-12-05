import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onStartJourney: () => void;
}

const DESKTOP_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#aline', label: 'Sobre Aline' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#jornada', label: 'Jornada Alma' },
];

const MOBILE_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#aline', label: 'Quem é Aline Mirelle' },
  { href: '#formacao', label: 'Formação e Experiência' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#servicos', label: 'Serviços Disponíveis' },
  { href: '#terapias', label: 'Terapias Holísticas' },
  { href: '#catalogo-precos', label: 'Catálogo de Preços' },
  { href: '#atendimentos', label: 'Produtos e Atendimentos' },
  { href: '#produtos-esotericos', label: 'Produtos Esotéricos' },
  { href: '#jornada', label: 'Jornada Alma' },
  { href: '#contato', label: 'Contato' },
];

export function Navbar({ onStartJourney }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNavClick = (href: string) => {
    setMobileOpen(false);
    if (href === '#jornada') {
      onStartJourney();
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#BCA2D8]/25 bg-[#00483F]/95 backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-6xl items-center justify-between gap-4 px-5 sm:h-28 sm:px-8 lg:gap-8">
        {/* Zone 1: Brand mark (single-line wordmark) */}
        <a
          href="#inicio"
          className="group flex shrink-0 items-center gap-3.5 whitespace-nowrap text-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5D4F4]"
        >
          <span className="h-[76px] w-[76px] shrink-0 overflow-hidden rounded-xl border border-[#E5D4F4]/40 shadow-xs transition-transform duration-200 group-hover:scale-105 sm:h-24 sm:w-24">
            <img
              src="/src/assets/images/alma_logo_emblem_1796481321282.jpg"
              alt="Logotipo Alma Reconectar"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.18] object-cover"
            />
          </span>
          <span className="font-serif text-xl font-semibold tracking-wide whitespace-nowrap sm:text-2xl">
            Alma Reconectar
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-4 md:flex lg:gap-6"
        >
          {DESKTOP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={
                link.href === '#jornada'
                  ? () => onStartJourney()
                  : undefined
              }
              className="relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#E5D4F4]/90 transition-colors duration-200 hover:text-[#F8F5FA] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#BCA2D8] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5D4F4]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contato"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#E5D4F4] px-4 py-2 text-xs font-semibold tracking-wide text-[#351047] transition-colors duration-200 hover:bg-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5D4F4] sm:inline-flex"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#BCA2D8]/30 text-[#E5D4F4] transition-colors hover:bg-[#00352E] focus-visible:outline-2 focus-visible:outline-[#E5D4F4] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu móvel"
          className="border-t border-[#BCA2D8]/20 bg-[#00352E] px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {MOBILE_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleMobileNavClick(link.href)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium text-[#F8F5FA] transition-colors hover:bg-[#00483F] hover:text-[#E5D4F4]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

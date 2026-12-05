import React from 'react';
import { ButterflyMotif } from './CelestialMotifs';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Ocorreu um erro inesperado.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F8F5FA] p-6 text-[#351047]">
          <div className="max-w-md rounded-3xl border border-[#BCA2D8]/60 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E5D4F4] text-[#6633A6]">
              <ButterflyMotif className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-serif text-2xl font-semibold">
              Algo precisou de uma pausa
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#351047]/80">
              Não foi possível concluir esta operação no momento. Recarregue a página para
              continuar sua experiência na Alma Reconectar.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#6633A6] px-5 py-2.5 text-sm font-semibold text-[#F8F5FA] hover:bg-[#351047]"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  Trash2,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import {
  AppointmentStatus,
  BLUEPRINT_LIMITS,
  cancelAppointmentRequest,
  deleteJourneyRecord,
  ensureUserProfile,
  updateAppointmentStatusAdmin,
} from '../lib/almaFirestore';
import { THERAPIES } from '../data/almaData';
import { ButterflyMotif, StarMotif } from './CelestialMotifs';

type ActiveTab = 'jornadas' | 'solicitacoes' | 'perfil';

const STATUS_LABELS: Record<AppointmentStatus, string> = {
  pendente: 'Pendente',
  em_contato: 'Em contato',
  agendado: 'Agendado',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
};

const FORMAT_LABELS: Record<string, string> = {
  'tarot-completo': 'Tarot Completo (12 casas · R$ 100,00)',
  'cigano-completo': 'Cigano Completo (R$ 50,00)',
  'combo-tarot-cigano': 'Combo Promoção — Tarot + Cigano (R$ 125,00)',
  'tarot-pocket': 'Tarot Pocket (5 perguntas · R$ 50,00)',
  'leitura-maos-basica': 'Leitura de Mãos — Básica (R$ 50,00)',
  'leitura-maos-completa': 'Leitura de Mãos — Completa (R$ 100,00)',
  'mapa-astral-revolucao': 'Mapa Astral ou Revolução Solar (R$ 100,00)',
  'campo-alinhamento-chakras':
    'Leitura do Campo e Alinhamento dos Chakras (R$ 100,00)',
  'pdf-completo': 'PDF completo e explicativo',
  'pdf-resumo': 'PDF resumo',
  'audios-explicativos': 'Áudios explicativos',
  'ligacao-video-30': 'Ligação por vídeo (30 minutos)',
  'ligacao-video-60': 'Ligação por vídeo (1 hora)',
  'acompanhamento-semanal': 'Acompanhamento semanal',
  'acompanhamento-quinzenal': 'Acompanhamento quinzenal',
  'acompanhamento-mensal': 'Acompanhamento mensal',
  'duvida-geral': 'Dúvida geral sobre atendimentos',
};

function formatTimestamp(ts: { toDate?: () => Date } | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Agora';
  return ts.toDate().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function StatusIndicator({ status }: { status: AppointmentStatus }) {
  const label = STATUS_LABELS[status] ?? status;
  if (status === 'concluido' || status === 'agendado') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00483F]">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (status === 'cancelado') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#351047]/60">
        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6633A6]">
      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ClientSpaceSection() {
  const {
    user,
    authReady,
    isAdmin,
    profile,
    privateContact,
    journeys,
    appointments,
    firestoreError,
    signInWithGoogle,
    signOutUser,
  } = useFirebase();

  const [activeTab, setActiveTab] = useState<ActiveTab>('jornadas');
  const [authLoading, setAuthLoading] = useState(false);
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  // Profile form state
  const [displayNameInput, setDisplayNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [preferredContact, setPreferredContact] = useState<'whatsapp' | 'email'>('whatsapp');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (profile?.displayName) {
      setDisplayNameInput(profile.displayName);
    }
    if (privateContact) {
      setPhoneInput(privateContact.phone ?? '');
      setPreferredContact(privateContact.preferredContact ?? 'whatsapp');
    }
  }, [profile, privateContact]);

  const handleSignIn = async () => {
    setActionError('');
    setActionSuccess('');
    setAuthLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : 'Não foi possível conectar sua conta Google no momento.'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const trimmedName = displayNameInput.trim();
    if (!trimmedName) {
      setActionError('Informe um nome para exibição.');
      return;
    }
    setActionError('');
    setActionSuccess('');
    setSavingProfile(true);
    try {
      await ensureUserProfile(user, {
        displayName: trimmedName,
        phone: phoneInput,
        preferredContact,
      });
      setActionSuccess('Dados do seu espaço pessoal atualizados com segurança.');
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Erro ao atualizar seus dados.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleDeleteJourney = async (journeyId: string) => {
    if (!user) return;
    setActionError('');
    try {
      await deleteJourneyRecord(user.uid, journeyId);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Não foi possível remover este registro.'
      );
    }
  };

  const handleCancelRequest = async (requestId: string, notes: string) => {
    setActionError('');
    try {
      await cancelAppointmentRequest(requestId, notes);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Não foi possível cancelar a solicitação.'
      );
    }
  };

  const handleAdminStatusChange = async (
    requestId: string,
    nextStatus: AppointmentStatus,
    notes: string
  ) => {
    setActionError('');
    try {
      await updateAppointmentStatusAdmin(requestId, nextStatus, notes);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Erro ao atualizar status da solicitação.'
      );
    }
  };

  return (
    <section
      id="espaco-alma"
      className="border-t border-[#BCA2D8]/35 bg-[#F8F5FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#00483F]">
              Alma Reconectar — Sua Jornada Interior
            </p>
            <h2
              className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
              style={{
                fontSize: 'clamp(2rem, 3vw, 2.75rem)',
                lineHeight: 1.15,
                textWrap: 'balance',
              }}
            >
              Seu espaço pessoal e histórico
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#351047]/80">
              Conecte-se opcionalmente com sua conta Google para guardar seus resultados da
              Jornada Alma, registrar solicitações de atendimento e acompanhar cada etapa.
            </p>
          </div>

          {authReady && user && (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-[#351047]">
                  {profile?.displayName || user.displayName || 'Visitante'}
                </p>
                <p className="text-xs text-[#351047]/70">
                  {isAdmin ? 'Administração · Aline Mirelle' : user.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#BCA2D8] bg-white px-4 py-2 text-xs font-semibold text-[#351047] transition-colors hover:bg-[#E5D4F4]/50"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sair</span>
              </button>
            </div>
          )}
        </div>

        {(firestoreError || actionError) && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-[#6633A6]/40 bg-[#E5D4F4]/45 p-4 text-sm text-[#351047]"
          >
            {actionError || firestoreError}
          </div>
        )}

        {actionSuccess && (
          <div
            role="status"
            className="mt-6 rounded-2xl border border-[#00483F]/30 bg-[#00483F]/10 p-4 text-sm font-medium text-[#00483F]"
          >
            {actionSuccess}
          </div>
        )}

        {!authReady ? (
          <div className="mt-10 rounded-3xl border border-[#BCA2D8]/50 bg-white p-10 text-center text-sm text-[#351047]/70">
            Preparando sua conexão segura...
          </div>
        ) : !user ? (
          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#BCA2D8]/55 bg-white p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-[#6633A6]">
                <ButterflyMotif className="h-6 w-6" />
                <span className="text-xs font-semibold tracking-wider text-[#00483F]">
                  Privacidade em primeiro lugar
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#351047] sm:text-3xl">
                Guarde suas descobertas somente quando desejar
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#351047]/80 sm:text-base">
                Nenhuma resposta da Jornada Alma é gravada sem o seu consentimento. Ao
                entrar com sua conta Google, você cria seu espaço protegido para salvar
                reflexões, consultar solicitações e manter seus dados de contato sob seu
                controle.
              </p>
            </div>
            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => void handleSignIn()}
                disabled={authLoading}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#6633A6] px-6 py-3 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#351047] disabled:opacity-60"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>
                  {authLoading ? 'Conectando...' : 'Entrar com Google'}
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-[#BCA2D8]/55 bg-white p-6 sm:p-8">
            {/* Functional Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Seções do espaço pessoal"
              className="flex flex-wrap items-center gap-2 border-b border-[#E5D4F4] pb-4"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'jornadas'}
                onClick={() => setActiveTab('jornadas')}
                className={`min-h-[42px] whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  activeTab === 'jornadas'
                    ? 'bg-[#6633A6] text-[#F8F5FA]'
                    : 'bg-[#E5D4F4]/35 text-[#351047] hover:bg-[#E5D4F4]/70'
                }`}
              >
                Histórico de Jornadas ({journeys.length})
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'solicitacoes'}
                onClick={() => setActiveTab('solicitacoes')}
                className={`min-h-[42px] whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  activeTab === 'solicitacoes'
                    ? 'bg-[#6633A6] text-[#F8F5FA]'
                    : 'bg-[#E5D4F4]/35 text-[#351047] hover:bg-[#E5D4F4]/70'
                }`}
              >
                {isAdmin ? 'Solicitações Recebidas' : 'Minhas Solicitações'} (
                {appointments.length})
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'perfil'}
                onClick={() => setActiveTab('perfil')}
                className={`min-h-[42px] whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  activeTab === 'perfil'
                    ? 'bg-[#6633A6] text-[#F8F5FA]'
                    : 'bg-[#E5D4F4]/35 text-[#351047] hover:bg-[#E5D4F4]/70'
                }`}
              >
                Meu Perfil
              </button>
            </div>

            {/* Tab 1: Jornadas Salvas */}
            {activeTab === 'jornadas' && (
              <div className="mt-6">
                {journeys.length === 0 ? (
                  <div className="rounded-2xl border border-[#E5D4F4] bg-[#F8F5FA] p-8 text-center">
                    <p className="font-serif text-xl font-semibold text-[#351047]">
                      Nenhuma jornada salva ainda
                    </p>
                    <p className="mt-2 text-sm text-[#351047]/75">
                      Ao concluir a Jornada Alma logo acima, você poderá salvar sua
                      recomendação e suas anotações pessoais aqui.
                    </p>
                    <a
                      href="#jornada"
                      className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#00483F] px-5 py-2.5 text-sm font-semibold text-[#F8F5FA] hover:bg-[#00352E]"
                    >
                      Ir para Jornada Alma
                    </a>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {journeys.map((item) => (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border border-[#BCA2D8]/45 bg-[#F8F5FA] p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#00483F]">
                            <span className="inline-flex items-center gap-1.5 font-semibold">
                              <StarMotif className="h-3 w-3 text-[#6633A6]" filled />
                              <span>{formatTimestamp(item.createdAt)}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => void handleDeleteJourney(item.id)}
                              aria-label="Excluir jornada salva"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#351047]/60 transition-colors hover:bg-[#E5D4F4] hover:text-[#351047]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <h4 className="mt-2 font-serif text-2xl font-semibold text-[#351047]">
                            {item.recommendedTherapyTitle}
                          </h4>
                          {item.personalReflection && (
                            <p className="mt-3 rounded-xl bg-white p-3 text-sm leading-relaxed text-[#351047]/85">
                              “{item.personalReflection}”
                            </p>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Solicitações de Atendimento */}
            {activeTab === 'solicitacoes' && (
              <div className="mt-6">
                {appointments.length === 0 ? (
                  <div className="rounded-2xl border border-[#E5D4F4] bg-[#F8F5FA] p-8 text-center">
                    <p className="font-serif text-xl font-semibold text-[#351047]">
                      Nenhuma solicitação registrada
                    </p>
                    <p className="mt-2 text-sm text-[#351047]/75">
                      Use o formulário na seção de Contato abaixo para registrar um pedido
                      de atendimento ou material digital diretamente na base.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((req) => {
                      const therapyTitle =
                        THERAPIES.find((t) => t.id === req.therapyId)?.title ||
                        'Orientação Geral';
                      const formatLabel =
                        FORMAT_LABELS[req.formatId] ?? req.formatId;
                      const isTerminal =
                        req.status === 'concluido' || req.status === 'cancelado';

                      return (
                        <article
                          key={req.id}
                          className="flex flex-col justify-between gap-4 rounded-2xl border border-[#BCA2D8]/45 bg-[#F8F5FA] p-5 sm:flex-row sm:items-center"
                        >
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-3 text-xs text-[#351047]/70">
                              <StatusIndicator status={req.status} />
                              <span aria-hidden="true">·</span>
                              <span>{formatTimestamp(req.createdAt)}</span>
                              {isAdmin && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-medium text-[#351047]">
                                    {req.clientName}
                                  </span>
                                </>
                              )}
                            </div>

                            <h4 className="font-serif text-xl font-semibold text-[#351047]">
                              {therapyTitle} — {formatLabel}
                            </h4>

                            {req.notes && (
                              <p className="text-sm text-[#351047]/80">{req.notes}</p>
                            )}
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-2">
                            {isAdmin ? (
                              <select
                                aria-label="Alterar status da solicitação"
                                value={req.status}
                                onChange={(e) =>
                                  void handleAdminStatusChange(
                                    req.id,
                                    e.target.value as AppointmentStatus,
                                    req.notes
                                  )
                                }
                                className="min-h-[42px] rounded-xl border border-[#BCA2D8] bg-white px-3 py-2 text-xs font-semibold text-[#351047]"
                              >
                                <option value="pendente">Pendente</option>
                                <option value="em_contato">Em contato</option>
                                <option value="agendado">Agendado</option>
                                <option value="concluido">Concluído</option>
                                <option value="cancelado">Cancelado</option>
                              </select>
                            ) : (
                              !isTerminal && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleCancelRequest(req.id, req.notes)
                                  }
                                  className="min-h-[42px] whitespace-nowrap rounded-xl border border-[#351047]/25 bg-white px-4 py-2 text-xs font-semibold text-[#351047] hover:bg-[#E5D4F4]/50"
                                >
                                  Cancelar solicitação
                                </button>
                              )
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Perfil e Dados Privados */}
            {activeTab === 'perfil' && (
              <form
                onSubmit={handleSaveProfile}
                className="mt-6 max-w-xl space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00483F]">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Seus dados de contato ficam isolados e protegidos</span>
                </div>

                <div>
                  <label
                    htmlFor="profile-name"
                    className="block text-xs font-semibold text-[#351047]"
                  >
                    Nome de exibição
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.maxDisplayNameLength}
                    value={displayNameInput}
                    onChange={(e) => setDisplayNameInput(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#BCA2D8]/70 bg-[#F8F5FA] px-4 py-3 text-sm text-[#351047] focus:border-[#6633A6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="block text-xs font-semibold text-[#351047]"
                  >
                    WhatsApp / Telefone (opcional)
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    maxLength={BLUEPRINT_LIMITS.maxPhoneLength}
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="+55 (34) 99999-9999"
                    className="mt-1.5 w-full rounded-xl border border-[#BCA2D8]/70 bg-[#F8F5FA] px-4 py-3 text-sm text-[#351047] focus:border-[#6633A6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-pref"
                    className="block text-xs font-semibold text-[#351047]"
                  >
                    Canal preferido para retorno
                  </label>
                  <select
                    id="profile-pref"
                    value={preferredContact}
                    onChange={(e) =>
                      setPreferredContact(e.target.value as 'whatsapp' | 'email')
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#BCA2D8]/70 bg-[#F8F5FA] px-4 py-3 text-sm text-[#351047] focus:border-[#6633A6] focus:outline-none"
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">E-mail ({user.email})</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#6633A6] px-6 py-2.5 text-sm font-semibold text-[#F8F5FA] hover:bg-[#351047] disabled:opacity-60"
                >
                  {savingProfile ? 'Salvando...' : 'Salvar preferências'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

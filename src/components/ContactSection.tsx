import React, { useEffect, useState } from 'react';
import {
  Database,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { BRAND_CONTACT, buildWhatsAppUrl } from '../data/almaData';
import { useFirebase } from '../contexts/FirebaseContext';
import {
  AppointmentFormatId,
  AppointmentTherapyId,
  BLUEPRINT_LIMITS,
  createAppointmentRequest,
} from '../lib/almaFirestore';

export interface PreselectedContactOption {
  therapyId: AppointmentTherapyId;
  formatId: AppointmentFormatId;
  key: number;
}

export function ContactSection({
  preselectedSelection,
}: {
  preselectedSelection?: PreselectedContactOption | null;
}) {
  const { user, profile, signInWithGoogle } = useFirebase();

  const [name, setName] = useState('');
  const [therapyId, setTherapyId] = useState<AppointmentTherapyId>('geral');
  const [formatId, setFormatId] = useState<AppointmentFormatId>('duvida-geral');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [whatsappNotice, setWhatsappNotice] = useState(false);
  const [dbSaving, setDbSaving] = useState(false);
  const [dbSuccess, setDbSuccess] = useState(false);

  useEffect(() => {
    if (!name && (profile?.displayName || user?.displayName)) {
      setName(profile?.displayName || user?.displayName || '');
    }
  }, [profile, user, name]);

  useEffect(() => {
    if (preselectedSelection) {
      setTherapyId(preselectedSelection.therapyId);
      setFormatId(preselectedSelection.formatId);
      setDbSuccess(false);
    }
  }, [preselectedSelection]);

  const handleQuickWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Por favor, informe como gostaria de ser chamada(o).');
      return;
    }
    setErrorMsg('');
    const composed = `Olá, Aline! Meu nome é ${name.trim()}. Conheci o site Alma Reconectar e meu interesse é: ${therapyId} (${formatId}).${
      note.trim() ? ` ${note.trim()}` : ''
    }`;
    setWhatsappNotice(true);
    window.open(buildWhatsAppUrl(composed), '_blank', 'noopener,noreferrer');
  };

  const handleSaveRequestToDatabase = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg('Por favor, informe seu nome antes de registrar a solicitação.');
      return;
    }
    setErrorMsg('');
    setDbSuccess(false);
    setDbSaving(true);
    try {
      const activeUser = user ?? (await signInWithGoogle());
      if (!activeUser) {
        setDbSaving(false);
        return;
      }
      await createAppointmentRequest(activeUser, {
        clientName: trimmedName,
        therapyId,
        formatId,
        notes: note,
      });
      setDbSuccess(true);
      setNote('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Não foi possível registrar sua solicitação agora.'
      );
    } finally {
      setDbSaving(false);
    }
  };

  return (
    <section
      id="contato"
      className="bg-gradient-to-b from-[#E5D4F4]/40 to-[#E5D4F4]/75 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#00483F]">
              Acolhimento e contato
            </p>
            <h2
              className="mt-3 font-serif font-semibold tracking-tight text-[#351047]"
              style={{
                fontSize: 'clamp(2rem, 3.2vw, 2.85rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              {BRAND_CONTACT.mainPhrase}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#351047]/85">
              Você está pronta para iniciar sua jornada de autoconhecimento? Entre em
              contato e descubra como podemos caminhar juntas.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#00483F] px-6 py-3 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#00352E] focus-visible:outline-2 focus-visible:outline-[#00483F]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Conversar pelo WhatsApp</span>
              </a>

              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#6633A6]/40 bg-white/80 px-5 py-3 text-sm font-semibold text-[#351047] transition-colors hover:bg-[#6633A6] hover:text-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-[#6633A6]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Visitar o Instagram</span>
              </a>

              <a
                href={`mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(
                  'Contato via site Alma Reconectar'
                )}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#6633A6]/40 bg-white/80 px-5 py-3 text-sm font-semibold text-[#351047] transition-colors hover:bg-[#6633A6] hover:text-[#F8F5FA] focus-visible:outline-2 focus-visible:outline-[#6633A6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Enviar um e-mail</span>
              </a>
            </div>

            <dl className="mt-10 space-y-4 border-t border-[#BCA2D8]/50 pt-7 text-sm text-[#351047]">
              <div className="flex items-start gap-3">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00483F]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold text-[#6633A6]">WhatsApp</dt>
                  <dd className="mt-0.5 font-medium tabular-nums">
                    {BRAND_CONTACT.whatsappDisplay}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00483F]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold text-[#6633A6]">Instagram</dt>
                  <dd className="mt-0.5 font-medium">{BRAND_CONTACT.instagramHandle}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00483F]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold text-[#6633A6]">E-mail</dt>
                  <dd className="mt-0.5 font-medium">{BRAND_CONTACT.email}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00483F]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold text-[#6633A6]">Endereço</dt>
                  <dd className="mt-0.5 font-medium">{BRAND_CONTACT.address}</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Column: Dual-action Composer (WhatsApp + Database Request) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleQuickWhatsAppSubmit}
              noValidate
              className="rounded-3xl border border-[#BCA2D8]/60 bg-[#F8F5FA] p-6 shadow-sm sm:p-8"
            >
              <h3 className="font-serif text-2xl font-semibold text-[#351047]">
                Solicite seu atendimento ou envie mensagem
              </h3>
              <p className="mt-2 text-sm text-[#351047]/75">
                Você pode registrar sua solicitação na base de dados para acompanhar o
                status ou abrir diretamente a conversa no WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#351047]"
                  >
                    Seu nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.maxDisplayNameLength}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Como gostaria de ser chamada(o)?"
                    className="mt-1.5 w-full rounded-xl border border-[#BCA2D8]/70 bg-white px-4 py-3 text-sm text-[#351047] placeholder:text-[#351047]/45 focus:border-[#6633A6] focus:outline-none focus:ring-2 focus:ring-[#BCA2D8]/50"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-therapy"
                      className="block text-xs font-semibold text-[#351047]"
                    >
                      Terapia de interesse
                    </label>
                    <select
                      id="contact-therapy"
                      value={therapyId}
                      onChange={(e) =>
                        setTherapyId(e.target.value as AppointmentTherapyId)
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#BCA2D8]/70 bg-white px-4 py-3 text-sm text-[#351047] focus:border-[#6633A6] focus:outline-none focus:ring-2 focus:ring-[#BCA2D8]/50"
                    >
                      <option value="geral">Orientação geral</option>
                      <option value="mapa-astral">Mapa Astral</option>
                      <option value="quiromancia">Quiromancia Védica</option>
                      <option value="tarot-cigano">Tarot e Baralho Cigano</option>
                      <option value="campo-energetico">
                        Leitura do Campo Energético
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-format"
                      className="block text-xs font-semibold text-[#351047]"
                    >
                      Formato desejado
                    </label>
                    <select
                      id="contact-format"
                      value={formatId}
                      onChange={(e) =>
                        setFormatId(e.target.value as AppointmentFormatId)
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#BCA2D8]/70 bg-white px-4 py-3 text-sm text-[#351047] focus:border-[#6633A6] focus:outline-none focus:ring-2 focus:ring-[#BCA2D8]/50"
                    >
                      <option value="duvida-geral">Consultar opções</option>
                      <optgroup label="Catálogo de Preços">
                        <option value="combo-tarot-cigano">
                          Combo Promoção: Tarot + Cigano (R$ 125,00)
                        </option>
                        <option value="tarot-completo">
                          Tarot Completo — 12 casas (R$ 100,00)
                        </option>
                        <option value="cigano-completo">
                          Cigano Completo (R$ 50,00)
                        </option>
                        <option value="tarot-pocket">
                          Tarot Pocket — 5 perguntas (R$ 50,00)
                        </option>
                        <option value="leitura-maos-basica">
                          Leitura de Mãos — Básica (R$ 50,00)
                        </option>
                        <option value="leitura-maos-completa">
                          Leitura de Mãos — Completa (R$ 100,00)
                        </option>
                        <option value="mapa-astral-revolucao">
                          Mapa Astral ou Revolução Solar (R$ 100,00)
                        </option>
                        <option value="campo-alinhamento-chakras">
                          Leitura do Campo e Alinhamento dos Chakras (R$ 100,00)
                        </option>
                      </optgroup>
                      <optgroup label="Formatos e Acompanhamento">
                        <option value="pdf-completo">
                          PDF completo e explicativo
                        </option>
                        <option value="pdf-resumo">PDF resumo</option>
                        <option value="audios-explicativos">
                          Áudios explicativos
                        </option>
                        <option value="ligacao-video-30">
                          Ligação por vídeo (30 min)
                        </option>
                        <option value="ligacao-video-60">
                          Ligação por vídeo (1 hora)
                        </option>
                        <option value="acompanhamento-semanal">
                          Acompanhamento semanal
                        </option>
                        <option value="acompanhamento-quinzenal">
                          Acompanhamento quinzenal
                        </option>
                        <option value="acompanhamento-mensal">
                          Acompanhamento mensal
                        </option>
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-note"
                    className="block text-xs font-semibold text-[#351047]"
                  >
                    Compartilhe um pouco do seu momento (opcional)
                  </label>
                  <textarea
                    id="contact-note"
                    rows={3}
                    maxLength={BLUEPRINT_LIMITS.maxNotesLength}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Escreva com liberdade se desejar antecipar alguma dúvida."
                    className="mt-1.5 w-full rounded-xl border border-[#BCA2D8]/70 bg-white px-4 py-3 text-sm text-[#351047] placeholder:text-[#351047]/45 focus:border-[#6633A6] focus:outline-none focus:ring-2 focus:ring-[#BCA2D8]/50"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#6633A6]">
                    {errorMsg}
                  </p>
                )}

                {whatsappNotice && (
                  <p role="status" className="text-xs font-medium text-[#00483F]">
                    Conversa preparada com carinho. Caso a janela do WhatsApp não tenha
                    aberto automaticamente, utilize o botão “Conversar pelo WhatsApp” ao
                    lado.
                  </p>
                )}

                {dbSuccess && (
                  <p role="status" className="text-xs font-medium text-[#00483F]">
                    Solicitação registrada com segurança na base de dados! Acompanhe na
                    seção{' '}
                    <a href="#espaco-alma" className="underline">
                      Seu espaço pessoal
                    </a>
                    .
                  </p>
                )}

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    disabled={dbSaving}
                    onClick={() => void handleSaveRequestToDatabase()}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#00483F] px-5 py-3 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#00352E] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#00483F]"
                  >
                    <Database className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {dbSaving
                        ? 'Registrando...'
                        : user
                          ? 'Registrar solicitação'
                          : 'Entrar e registrar'}
                    </span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#6633A6] px-5 py-3 text-sm font-semibold text-[#F8F5FA] transition-colors hover:bg-[#351047] focus-visible:outline-2 focus-visible:outline-[#6633A6]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Enviar pelo WhatsApp</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

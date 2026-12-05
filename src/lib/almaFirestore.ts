import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  PriceCatalogCategory,
  PriceCatalogEntry,
  TherapyId,
} from '../types/alma';

// Constantes sincronizadas com firebase-blueprint.json
export const BLUEPRINT_LIMITS = {
  idPattern: /^[a-zA-Z0-9_\-]+$/,
  maxIdLength: 128,
  maxDisplayNameLength: 100,
  maxEmailLength: 200,
  maxPhoneLength: 30,
  maxTherapyTitleLength: 120,
  maxJourneyAnswerLength: 80,
  maxReflectionLength: 500,
  maxNotesLength: 1000,
} as const;

export type AppointmentStatus =
  | 'pendente'
  | 'em_contato'
  | 'agendado'
  | 'concluido'
  | 'cancelado';

export type AppointmentTherapyId = TherapyId | 'geral';

export type AppointmentFormatId =
  | 'tarot-completo'
  | 'cigano-completo'
  | 'combo-tarot-cigano'
  | 'tarot-pocket'
  | 'leitura-maos-basica'
  | 'leitura-maos-completa'
  | 'mapa-astral-revolucao'
  | 'campo-alinhamento-chakras'
  | 'pdf-completo'
  | 'pdf-resumo'
  | 'audios-explicativos'
  | 'ligacao-video-30'
  | 'ligacao-video-60'
  | 'acompanhamento-semanal'
  | 'acompanhamento-quinzenal'
  | 'acompanhamento-mensal'
  | 'duvida-geral';

const CATEGORY_LABELS: Record<PriceCatalogCategory, string> = {
  'tarot-cigano': 'Tarot e Baralho Cigano',
  quiromancia: 'Quiromancia Védica',
  astrologia: 'Astrologia Kármica',
  energia: 'Campo Energético',
};

export interface StoredUserProfile {
  uid: string;
  displayName: string;
  role: 'client';
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface StoredPrivateContact {
  email: string;
  phone?: string;
  preferredContact: 'whatsapp' | 'email';
  updatedAt: Timestamp | null;
}

export interface StoredJourneyRecord {
  id: string;
  userId: string;
  recommendedTherapyId: TherapyId;
  recommendedTherapyTitle: string;
  desejo: string;
  curiosidade: string;
  vivencia: string;
  personalReflection: string;
  createdAt: Timestamp | null;
}

export interface StoredAppointmentRequest {
  id: string;
  userId: string;
  clientName: string;
  therapyId: AppointmentTherapyId;
  formatId: AppointmentFormatId;
  notes: string;
  status: AppointmentStatus;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

function sanitizeString(input: string, maxLen: number): string {
  return input.trim().slice(0, maxLen);
}

function generateSafeDocId(prefix: string): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${randomPart}`.slice(0, BLUEPRINT_LIMITS.maxIdLength);
}

const ensureProfileInFlight = new Map<string, Promise<void>>();

export async function ensureUserProfile(
  user: User,
  overrides?: {
    displayName?: string;
    phone?: string;
    preferredContact?: 'whatsapp' | 'email';
  }
): Promise<void> {
  if (!BLUEPRINT_LIMITS.idPattern.test(user.uid)) {
    throw new Error('Identificador de usuário inválido.');
  }

  // Serializa chamadas simultâneas para o mesmo UID evitando corrida entre onAuthStateChanged e signInWithPopup
  const previous = ensureProfileInFlight.get(user.uid);
  if (previous && !overrides) {
    return previous;
  }

  const task = (async () => {
    if (previous) {
      await previous.catch(() => undefined);
    }

    const userPath = `users/${user.uid}`;
    const privatePath = `users/${user.uid}/private/contact`;
    const userRef = doc(db, 'users', user.uid);
    const privateRef = doc(db, 'users', user.uid, 'private', 'contact');

    let existingUserSnap;
    try {
      existingUserSnap = await getDoc(userRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, userPath);
    }

    const displayName = sanitizeString(
      overrides?.displayName ||
        user.displayName ||
        user.email?.split('@')[0] ||
        'Visitante Alma',
      BLUEPRINT_LIMITS.maxDisplayNameLength
    );
    const safeEmail = sanitizeString(
      user.email || 'contato@almareconectar.local',
      BLUEPRINT_LIMITS.maxEmailLength
    );

    const batch = writeBatch(db);
    let hasWrites = false;

    if (!existingUserSnap.exists()) {
      batch.set(userRef, {
        uid: user.uid,
        displayName: displayName || 'Visitante Alma',
        role: 'client',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      hasWrites = true;
    } else if (overrides?.displayName) {
      batch.update(userRef, {
        displayName,
        updatedAt: serverTimestamp(),
      });
      hasWrites = true;
    }

    let existingPrivateSnap;
    try {
      existingPrivateSnap = await getDoc(privateRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, privatePath);
    }

    if (
      !existingPrivateSnap.exists() ||
      overrides?.phone !== undefined ||
      overrides?.preferredContact !== undefined
    ) {
      const prevData = existingPrivateSnap.exists()
        ? (existingPrivateSnap.data() as Partial<StoredPrivateContact>)
        : {};
      const phone = sanitizeString(
        overrides?.phone ?? prevData.phone ?? '',
        BLUEPRINT_LIMITS.maxPhoneLength
      );
      const preferredContact =
        overrides?.preferredContact ?? prevData.preferredContact ?? 'whatsapp';

      batch.set(privateRef, {
        email: safeEmail,
        phone,
        preferredContact,
        updatedAt: serverTimestamp(),
      });
      hasWrites = true;
    }

    if (!hasWrites) return;

    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    }
  })();

  ensureProfileInFlight.set(user.uid, task);
  try {
    await task;
  } finally {
    if (ensureProfileInFlight.get(user.uid) === task) {
      ensureProfileInFlight.delete(user.uid);
    }
  }
}

export async function saveJourneyRecord(
  user: User,
  payload: {
    recommendedTherapyId: TherapyId;
    recommendedTherapyTitle: string;
    desejo: string;
    curiosidade: string;
    vivencia: string;
    personalReflection: string;
  }
): Promise<string> {
  await ensureUserProfile(user);

  const journeyId = generateSafeDocId('jornada');
  const path = `users/${user.uid}/journeys/${journeyId}`;
  const ref = doc(db, 'users', user.uid, 'journeys', journeyId);

  try {
    const batch = writeBatch(db);
    batch.set(ref, {
      userId: user.uid,
      recommendedTherapyId: payload.recommendedTherapyId,
      recommendedTherapyTitle: sanitizeString(
        payload.recommendedTherapyTitle,
        BLUEPRINT_LIMITS.maxTherapyTitleLength
      ),
      desejo: sanitizeString(payload.desejo, BLUEPRINT_LIMITS.maxJourneyAnswerLength) || 'geral',
      curiosidade:
        sanitizeString(payload.curiosidade, BLUEPRINT_LIMITS.maxJourneyAnswerLength) || 'geral',
      vivencia: sanitizeString(payload.vivencia, BLUEPRINT_LIMITS.maxJourneyAnswerLength) || 'geral',
      personalReflection: sanitizeString(
        payload.personalReflection,
        BLUEPRINT_LIMITS.maxReflectionLength
      ),
      createdAt: serverTimestamp(),
    });
    await batch.commit();
    return journeyId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteJourneyRecord(
  userId: string,
  journeyId: string
): Promise<void> {
  const path = `users/${userId}/journeys/${journeyId}`;
  try {
    await deleteDoc(doc(db, 'users', userId, 'journeys', journeyId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createAppointmentRequest(
  user: User,
  payload: {
    clientName: string;
    therapyId: AppointmentTherapyId;
    formatId: AppointmentFormatId;
    notes: string;
  }
): Promise<string> {
  const safeName = sanitizeString(
    payload.clientName,
    BLUEPRINT_LIMITS.maxDisplayNameLength
  );
  if (!safeName) {
    throw new Error('Informe seu nome para registrar a solicitação.');
  }

  await ensureUserProfile(user, { displayName: safeName });

  const requestId = generateSafeDocId('solicitacao');
  const path = `appointmentRequests/${requestId}`;
  const ref = doc(db, 'appointmentRequests', requestId);

  try {
    const batch = writeBatch(db);
    batch.set(ref, {
      userId: user.uid,
      clientName: safeName,
      therapyId: payload.therapyId,
      formatId: payload.formatId,
      notes: sanitizeString(payload.notes, BLUEPRINT_LIMITS.maxNotesLength),
      status: 'pendente',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return requestId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function cancelAppointmentRequest(
  requestId: string,
  notes: string
): Promise<void> {
  const path = `appointmentRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'appointmentRequests', requestId), {
      status: 'cancelado',
      notes: sanitizeString(notes, BLUEPRINT_LIMITS.maxNotesLength),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateAppointmentStatusAdmin(
  requestId: string,
  status: AppointmentStatus,
  notes: string
): Promise<void> {
  const path = `appointmentRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'appointmentRequests', requestId), {
      status,
      notes: sanitizeString(notes, BLUEPRINT_LIMITS.maxNotesLength),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeUserProfileAndContact(
  userId: string,
  onProfile: (profile: StoredUserProfile | null) => void,
  onContact: (contact: StoredPrivateContact | null) => void,
  onError: (err: Error) => void
): () => void {
  const profilePath = `users/${userId}`;
  const contactPath = `users/${userId}/private/contact`;

  const unsubProfile = onSnapshot(
    doc(db, 'users', userId),
    (snap) => {
      onProfile(snap.exists() ? (snap.data() as StoredUserProfile) : null);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, profilePath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );

  const unsubContact = onSnapshot(
    doc(db, 'users', userId, 'private', 'contact'),
    (snap) => {
      onContact(snap.exists() ? (snap.data() as StoredPrivateContact) : null);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, contactPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );

  return () => {
    unsubProfile();
    unsubContact();
  };
}

export function subscribeUserJourneys(
  userId: string,
  onData: (items: StoredJourneyRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = `users/${userId}/journeys`;
  const q = query(
    collection(db, 'users', userId, 'journeys'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: StoredJourneyRecord[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<StoredJourneyRecord, 'id'>),
      }));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeAppointments(
  userId: string,
  isAdmin: boolean,
  onData: (items: StoredAppointmentRequest[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'appointmentRequests';
  const q = isAdmin
    ? query(collection(db, 'appointmentRequests'), orderBy('createdAt', 'desc'))
    : query(
        collection(db, 'appointmentRequests'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: StoredAppointmentRequest[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<StoredAppointmentRequest, 'id'>),
      }));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function fetchPriceCatalog(): Promise<PriceCatalogEntry[]> {
  const path = 'priceCatalog';
  try {
    const q = query(collection(db, path), orderBy('sortOrder', 'asc'));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data() as {
          id: string;
          title: string;
          category: PriceCatalogCategory;
          description: string;
          priceFormatted: string;
          priceCents: number;
          isComboPromo: boolean;
          therapyId: TherapyId;
          sortOrder: number;
          active: boolean;
        };
        return {
          id: data.id || d.id,
          title: data.title,
          category: data.category,
          categoryLabel: CATEGORY_LABELS[data.category] ?? 'Atendimento',
          description: data.description,
          priceFormatted: data.priceFormatted,
          priceCents: data.priceCents,
          isComboPromo: Boolean(data.isComboPromo),
          therapyId: data.therapyId,
          sortOrder: data.sortOrder,
          active: Boolean(data.active),
        } satisfies PriceCatalogEntry;
      })
      .filter((item) => item.active);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function seedPriceCatalogAdmin(
  items: PriceCatalogEntry[]
): Promise<void> {
  const path = 'priceCatalog';
  try {
    const batch = writeBatch(db);
    for (const item of items) {
      const safeId = sanitizeString(item.id, 64);
      if (!BLUEPRINT_LIMITS.idPattern.test(safeId)) continue;

      batch.set(doc(db, path, safeId), {
        id: safeId,
        title: sanitizeString(item.title, 120),
        category: item.category,
        description: sanitizeString(item.description, 240),
        priceFormatted: sanitizeString(item.priceFormatted, 30),
        priceCents: Math.max(0, Math.round(item.priceCents)),
        isComboPromo: Boolean(item.isComboPromo),
        therapyId: item.therapyId,
        sortOrder: Math.max(0, Math.round(item.sortOrder)),
        active: Boolean(item.active),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Security Rules Verification Suite (Dirty Dozen Adversarial Scenarios)
 * Maps each invariant in security_spec.md to expected PERMISSION_DENIED outcomes.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Identity Spoofing on Profile',
    path: '/users/userB',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { uid: 'userB', displayName: 'Spoof', role: 'client' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Privilege Escalation on Profile',
    path: '/users/userA',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { uid: 'userA', displayName: 'Ana', role: 'admin' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow Update Ghost Field',
    path: '/users/userA',
    operation: 'update',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { displayName: 'Ana', isAdmin: true },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Unverified Email Write Bypass',
    path: '/users/userA',
    operation: 'create',
    auth: { uid: 'userA', email: 'thamirisbarboza35@gmail.com', email_verified: false },
    payload: { uid: 'userA', displayName: 'Unverified', role: 'client' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'PII Cross-User Read',
    path: '/users/userB/private/contact',
    operation: 'get',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Orphaned Journey Without Parent User',
    path: '/users/userA/journeys/j1',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      userId: 'userA',
      recommendedTherapyId: 'mapa-astral',
      recommendedTherapyTitle: 'Mapa Astral',
      desejo: 'conhecer-melhor',
      curiosidade: 'astrologia',
      vivencia: 'orientacao-individual',
      personalReflection: '',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'ID Poisoning with Invalid Characters',
    path: '/appointmentRequests/bad$$id',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { userId: 'userA', clientName: 'Ana', status: 'pendente' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Client-Forged Timestamp',
    path: '/appointmentRequests/req1',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      userId: 'userA',
      clientName: 'Ana',
      therapyId: 'mapa-astral',
      formatId: 'ligacao-video-30',
      notes: '',
      status: 'pendente',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'State Shortcutting on Create',
    path: '/appointmentRequests/req2',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      userId: 'userA',
      clientName: 'Ana',
      therapyId: 'tarot-cigano',
      formatId: 'ligacao-video-60',
      notes: '',
      status: 'agendado',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Terminal State Tampering',
    path: '/appointmentRequests/reqConcluido',
    operation: 'update',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { status: 'pendente' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Blanket Collection List Scraping',
    path: '/appointmentRequests',
    operation: 'list',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Non-Admin Catalog Write',
    path: '/therapiesCatalog/mapa-astral',
    operation: 'update',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { title: 'Hacked' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
];

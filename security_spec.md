# Security Specification — Alma Reconectar Firestore

## 1. Data Invariants
1. **Identity Ownership (Master Gate)**:
   - A `UserProfile` at `/users/{userId}` can only be created, read, or updated by the authenticated verified user matching `userId` (or an admin). Self-assigned privileged roles are forbidden (`role == 'client'`).
   - Private PII at `/users/{userId}/private/{docId}` is strictly isolated and readable/writable only by the verified owner (`request.auth.uid == userId`) or admin.
   - A `JourneyRecord` at `/users/{userId}/journeys/{journeyId}` requires both parent `/users/{userId}` existence (`exists(...)` Master Gate) and `request.auth.uid == userId == incoming().userId`.
2. **Temporal & Immutable Integrity**:
   - `createdAt`, `uid`, and `userId` are immutable once created.
   - All `createdAt` and `updatedAt` fields must equal `request.time`.
3. **Appointment State Integrity**:
   - Clients can only create `AppointmentRequest` documents with `status == 'pendente'` and `userId == request.auth.uid`.
   - Clients can only transition their own request from `'pendente'` to `'cancelado'` (and update `notes`/`updatedAt`).
   - Terminal states (`'concluido'`, `'cancelado'`) lock the document against further non-admin modifications.
4. **Admin & Public Catalog Separation**:
   - `therapiesCatalog` and `priceCatalog` are publicly readable (`get`, `list`), writable only by verified admins.
   - `admins/{uid}` is never client-writable.
5. **Strict Key & Volumetric Boundaries**:
   - Every write enforces `keys().hasAll(...)` + `keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update, `isValidId()` regex on single-doc paths, and strict `.size()` limits on every string.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Identity Spoofing on Profile**: Creating `/users/userB` while authenticated as `userA`. -> `PERMISSION_DENIED`
2. **Privilege Escalation on Profile**: Creating `/users/userA` with `"role": "admin"`. -> `PERMISSION_DENIED`
3. **Ghost Field Injection (Shadow Update)**: Updating `/users/userA` with `{"displayName": "Ana", "isAdmin": true}`. -> `PERMISSION_DENIED`
4. **Unverified Email Bypass**: Attempting write with `email_verified: false`. -> `PERMISSION_DENIED`
5. **PII Leak Cross-Read**: `userA` reading `/users/userB/private/contact`. -> `PERMISSION_DENIED`
6. **Orphaned Journey Creation**: Creating `/users/userA/journeys/j1` without an existing `/users/userA` parent doc. -> `PERMISSION_DENIED`
7. **ID Poisoning**: Creating `/appointmentRequests/invalid$$$id_exceeding_bounds` or 200-char ID. -> `PERMISSION_DENIED`
8. **Client-Spoofed Timestamp**: Creating an `AppointmentRequest` with a backdated `createdAt` instead of `request.time`. -> `PERMISSION_DENIED`
9. **State Shortcutting**: Client creating an `AppointmentRequest` directly with `"status": "agendado"` or `"status": "concluido"`. -> `PERMISSION_DENIED`
10. **Terminal State Tampering**: Client trying to update an `AppointmentRequest` whose `status` is already `'cancelado'` or `'concluido'`. -> `PERMISSION_DENIED`
11. **Collection Scraping (Blanket List)**: `userA` running `list` on `/appointmentRequests` without filtering `where('userId', '==', userA.uid)`. -> `PERMISSION_DENIED`
12. **Catalog / Admin Tampering**: Non-admin attempting to write to `/therapiesCatalog/mapa-astral` or `/admins/userA`. -> `PERMISSION_DENIED`

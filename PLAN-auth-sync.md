# Implementation Plan: Auth + LLM-Proxy + Cross-Device Sync

> Single backend (Supabase) eliminates two release blockers (LLM-Proxy + cross-device sync) and lays the foundation for the future paywall. Auth stays optional — the app works fully offline without an account.

## Goal

After this work is complete:
1. The Anthropic API key lives only on the backend — never bundled into the app.
2. Users can optionally sign in (Apple / Google / Email magic link) to sync their progress across devices (browser, iPhone, iPad).
3. Conflict resolution is automatic via per-record `updated_at` timestamps.
4. App still works completely offline without login (current behavior preserved).
5. Backend is one Supabase project in EU region — auth, database, and Edge Function in one place.

## Architecture

```
┌──────────────────────────┐         ┌──────────────────────────────────┐
│ Expo App (iOS / Android  │  HTTPS  │ Supabase (EU region)             │
│  / Web)                  │ ──────► │                                  │
│                          │         │  ┌────────────────────────────┐ │
│  ┌─────────────────────┐ │         │  │ Auth                       │ │
│  │ Zustand stores      │ │         │  │  - Apple, Google, Magic    │ │
│  │  (sm2, vocab, ...)  │ │         │  │    Link                    │ │
│  └─────────────────────┘ │         │  └────────────────────────────┘ │
│           │              │         │  ┌────────────────────────────┐ │
│  ┌─────────────────────┐ │         │  │ Postgres + RLS             │ │
│  │ AsyncStorage cache  │ │         │  │  - sm2_items               │ │
│  │  (offline-first)    │ │         │  │  - vocab_items             │ │
│  └─────────────────────┘ │         │  │  - diagnostic_results      │ │
│           │              │         │  │  - settings                │ │
│  ┌─────────────────────┐ │         │  │  - error_log               │ │
│  │ Sync engine         │◄┼─────────┤  │  - lesson_progress         │ │
│  │  push/pull on auth  │ │         │  │  - session_history         │ │
│  └─────────────────────┘ │         │  │  - seen_exercises          │ │
│           │              │         │  └────────────────────────────┘ │
│  ┌─────────────────────┐ │         │  ┌────────────────────────────┐ │
│  │ LLM utils           │ │         │  │ Edge Function: /llm-proxy  │ │
│  │  (explain, transl,  │ ┼────────►│  │  - Auth-gated              │ │
│  │   diagnostic-gen)   │ │         │  │  - Rate limit per user     │ │
│  └─────────────────────┘ │         │  │  - Forwards to Anthropic   │ │
└──────────────────────────┘         │  └────────────────────────────┘ │
                                     └──────────────────────────────────┘
                                                  │
                                                  │ HTTPS (server-side only)
                                                  ▼
                                     ┌──────────────────────────┐
                                     │ Anthropic API            │
                                     │  (sk-ant-... lives here) │
                                     └──────────────────────────┘
```

## Decisions still needed before coding starts

| # | Decision | Recommendation | Reason |
|---|---|---|---|
| D1 | **Anonymous LLM access?** Allow unauthenticated users to call LLM-proxy? | **No.** Auth required. | Otherwise abuse risk via reverse-engineered endpoint; harder to rate-limit. Workaround for opt-out users: LLM features simply degrade gracefully (static dictionary fallback already exists). |
| D2 | **Auto-sync on first login or ask user?** Existing local data + cloud merge strategy | **Ask once:** "Merge local data into your account, or replace it with cloud version?" Defaults to merge. | Avoids destroying local progress if user had been using app offline first |
| D3 | **Anonymous (UUID) cloud accounts before login?** | **No.** Either fully local OR signed-in. | Adds complexity; users who want sync log in. Users who don't want login stay local. |
| D4 | **Free tier of LLM proxy after launch?** | **Yes, rate-limited.** E.g. 50 LLM calls/day for free, more for premium. | LLM costs scale with usage. Need a brake. |
| D5 | **Sync frequency?** | **Debounced (5s after last store change) + on app foreground + on app background.** | Balances battery + freshness. |

Confirm these in chat before Phase 1.

## Phase 1 — Backend Setup (Supabase project)

**Time estimate: 3–5h**

### 1.1 Create Supabase project
- Region: **eu-central-1** (Frankfurt) for DSGVO
- Project name: `verbio`
- Save credentials in password manager (anon key + service role key + DB URL)

### 1.2 Configure Auth providers
**Apple Sign In:**
- Apple Developer Console: create Service ID `com.verbio.app.signin`
- Configure Sign in with Apple key in Apple Developer
- Add credentials to Supabase Auth → Providers → Apple

**Google Sign-in:**
- Google Cloud Console: create OAuth 2.0 Client ID (iOS + Web)
- Add iOS bundle ID `com.verbio.app` + web origins
- Add Client ID + Secret to Supabase Auth → Providers → Google

**Email Magic Link:**
- Supabase Auth → Providers → Email: enable magic link
- Customize email template (sender, branding) — VerbIO logo, German + English
- Set up custom SMTP (recommended: Resend or AWS SES — free tier covers MVP)

### 1.3 Database schema
Create `supabase/migrations/0001_initial.sql`:
```sql
-- Each user owns one row per syncable entity
-- All tables have user_id (FK to auth.users), updated_at (timestamptz), and a JSON payload

create table sm2_items (
  user_id uuid references auth.users on delete cascade,
  key text not null,            -- "{lang}:{tense}:{verb}" or "{lang}:topic:{topicType}"
  data jsonb not null,          -- ease, interval, repetitions, nextReview, etc.
  updated_at timestamptz default now(),
  primary key (user_id, key)
);

create table vocab_items (
  user_id uuid references auth.users on delete cascade,
  key text not null,            -- "{lang}:{word.toLowerCase()}"
  data jsonb not null,
  updated_at timestamptz default now(),
  primary key (user_id, key)
);

create table diagnostic_results (
  user_id uuid references auth.users on delete cascade,
  id uuid not null,             -- UUID per result (multiple per user)
  lang text not null,
  data jsonb not null,
  taken_at timestamptz not null,
  updated_at timestamptz default now(),
  primary key (user_id, id)
);

create table settings (
  user_id uuid references auth.users on delete cascade primary key,
  data jsonb not null,          -- entire settings store as JSON
  updated_at timestamptz default now()
);

create table error_log (
  user_id uuid references auth.users on delete cascade,
  id uuid not null,
  data jsonb not null,
  occurred_at timestamptz not null,
  updated_at timestamptz default now(),
  primary key (user_id, id)
);

create table lesson_progress (
  user_id uuid references auth.users on delete cascade,
  key text not null,            -- "{lang}:{lessonId}"
  data jsonb not null,
  updated_at timestamptz default now(),
  primary key (user_id, key)
);

create table session_history (
  user_id uuid references auth.users on delete cascade,
  id uuid not null,
  data jsonb not null,
  recorded_at timestamptz not null,
  updated_at timestamptz default now(),
  primary key (user_id, id)
);

create table seen_exercises (
  user_id uuid references auth.users on delete cascade,
  key text not null,            -- "{lang}:{topicType}"
  data jsonb not null,          -- string[] of exercise IDs
  updated_at timestamptz default now(),
  primary key (user_id, key)
);

-- Indexes for efficient delta sync
create index idx_sm2_updated on sm2_items (user_id, updated_at);
create index idx_vocab_updated on vocab_items (user_id, updated_at);
create index idx_diag_updated on diagnostic_results (user_id, updated_at);
create index idx_error_updated on error_log (user_id, updated_at);
create index idx_progress_updated on lesson_progress (user_id, updated_at);
create index idx_history_updated on session_history (user_id, updated_at);
create index idx_seen_updated on seen_exercises (user_id, updated_at);
```

### 1.4 Row Level Security
For every table:
```sql
alter table {table} enable row level security;

create policy "users access own rows"
  on {table} for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

### 1.5 Edge Function: `llm-proxy`
`supabase/functions/llm-proxy/index.ts`:
```ts
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';

const ANTHROPIC_KEY = Deno.env.get('ANTHROPIC_API_KEY')!;
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_ANON = Deno.env.get('SUPABASE_ANON_KEY')!;

serve(async (req) => {
  // 1. Auth check: extract JWT, verify with Supabase
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return new Response('Unauthorized', { status: 401 });

  // 2. Rate limit check (per user, e.g. 50/day for free tier)
  //    Read from rate_limits table or Supabase KV

  // 3. Forward request body to Anthropic
  const body = await req.json();
  const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': ANTHROPIC_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  // 4. Stream / pass through response
  return new Response(anthropicRes.body, {
    status: anthropicRes.status,
    headers: { 'content-type': 'application/json' },
  });
});
```

Set secrets via CLI:
```bash
supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
```

## Phase 2 — App: Supabase Client + Auth

**Time estimate: 8–12h**

### 2.1 Dependencies
```bash
npm install @supabase/supabase-js
npm install @react-native-async-storage/async-storage  # already installed
npm install expo-apple-authentication
npm install expo-auth-session expo-web-browser expo-crypto
npm install react-native-url-polyfill
```

### 2.2 Config
`app.json` plugins:
```json
"plugins": [
  "expo-router",
  "expo-localization",
  "expo-font",
  "expo-apple-authentication",
  "expo-web-browser"
]
```

`.env`:
```
EXPO_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```
(anon key is safe to bundle — it's public; RLS enforces access)

### 2.3 Client setup
`src/lib/supabase.ts`:
```ts
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);
```

### 2.4 Auth store
`src/stores/auth-store.ts`:
```ts
interface AuthState {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  signInWithApple: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithMagicLink: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
}
```

### 2.5 Auth flows
`src/lib/auth.ts`:
- `signInWithApple()` — uses `expo-apple-authentication`, sends identity token to Supabase
- `signInWithGoogle()` — uses `expo-auth-session/providers/google`, exchanges code for session
- `signInWithMagicLink(email)` — calls `supabase.auth.signInWithOtp`, deep-link returns to app

### 2.6 Auth screen
`app/auth/login.tsx`:
- Apple button (iOS only, prominent)
- Google button
- "Continue with Email" → email input → "Magic link sent, check inbox"
- Skip button: "Continue without account" → returns to app (no sync)
- Tiny footnote: "Login only syncs your data across devices. Nothing else."

### 2.7 Settings UI
`app/(tabs)/settings.tsx` additions:
- If logged in: avatar + email + "Sign out" button + "Delete account + cloud data" button
- If not logged in: "Sign in to sync across devices" button

## Phase 3 — LLM Proxy Migration

**Time estimate: 3–5h**

### 3.1 Replace direct Anthropic calls
Files to migrate:
- `src/utils/llm-explainer.ts`
- `src/utils/llm-word-translator.ts`
- `src/engine/llm-diagnostic-generator.ts`
- `src/engine/llm-exercise-generator.ts`

New helper `src/utils/llm-client.ts`:
```ts
import { supabase } from '../lib/supabase';

export async function callLLM(body: AnthropicMessagesBody) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('LLM features require sign-in');

  const res = await fetch(
    `${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/llm-proxy`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${session.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    if (res.status === 429) throw new Error('Rate limit reached');
    throw new Error(`LLM proxy error: ${res.status}`);
  }
  return res.json();
}
```

### 3.2 Graceful degradation
LLM features called when not signed in:
- **Explainer:** show "Sign in to enable AI explanations" instead of explanation
- **Word translation:** fall back to static dictionary (already implemented)
- **Diagnostic generation:** static pool only (already implemented — 300 items/lang covers most cases)
- **Exercise generation:** static fallback (already implemented)

### 3.3 Remove API key from bundle
- Delete `EXPO_PUBLIC_ANTHROPIC_API_KEY` from `.env`
- Rotate the key in Anthropic console (it was leaked in chat earlier)
- Add new key as Supabase secret only

## Phase 4 — Sync Layer

**Time estimate: 10–15h**

### 4.1 Schema migration (app-side)
Add `updated_at: string` (ISO timestamp) to every persisted record:
- `SM2Item.updatedAt`
- `VocabItem.updatedAt`
- `DiagnosticResult.takenAt` (already has `takenAt`, treat as updated_at)
- `ErrorLog.occurredAt` (already has)
- `SessionHistoryRecord.recordedAt` (already has)
- `LessonProgressRecord` — add
- `SeenExercises` — add per-topic-type entry

Stores that mutate these must bump `updated_at` on every write.

### 4.2 Sync engine
`src/lib/sync.ts`:
```ts
type SyncTable = 'sm2_items' | 'vocab_items' | 'diagnostic_results' | ...;

async function pullChanges(table: SyncTable, lastPullAt: string) {
  const { data } = await supabase.from(table)
    .select('*').gt('updated_at', lastPullAt);
  return data;
}

async function pushChanges(table: SyncTable, dirtyRows: Row[]) {
  const { error } = await supabase.from(table).upsert(dirtyRows);
  if (error) throw error;
}

async function syncAll() {
  for (const table of ALL_SYNC_TABLES) {
    const lastPull = await getLastPullAt(table);
    const remoteChanges = await pullChanges(table, lastPull);
    const localDirty = await getDirtyRows(table);

    // Conflict: same key in both -> compare updated_at, newer wins
    const merged = mergeByUpdatedAt(remoteChanges, localDirty);

    await applyLocally(table, merged.remoteWins);
    await pushChanges(table, merged.localWins);
    await setLastPullAt(table, new Date().toISOString());
  }
}
```

### 4.3 Sync triggers
- **On login:** full pull → merge with local → push merged → done. Show "Syncing..." overlay.
- **On store mutation:** mark row dirty, schedule debounced push (5s).
- **On app foreground:** pull changes since lastPullAt.
- **On app background:** flush dirty queue.
- **On network reconnect:** retry failed pushes.

### 4.4 First-login merge UX (D2)
If both local and cloud have data:
- Modal: "We found data both on this device and in your account."
- Options: "Merge (recommended)" / "Use cloud version (replace local)" / "Use local (replace cloud)"
- Merge = per-record last-write-wins.

### 4.5 Sync status indicator
- Settings → "Last synced: 2 min ago" + manual "Sync now" button
- Status icons in header (only when relevant): cloud icon (synced), pulsing dot (syncing), warning (offline / sync failed)

## Phase 5 — Settings UI + DSGVO

**Time estimate: 4–6h**

### 5.1 Settings additions
- **Sign in / Sign out** (already in Phase 2)
- **Last sync time** with "Sync now" action
- **Export all data as JSON** (extends existing CSV export)
- **Delete account + all cloud data** (DSGVO Art. 17 right to erasure)
  - Confirm modal: "This will delete your VerbIO account and all synced data. Local data on this device stays. Continue?"
  - Implementation: call Edge Function that deletes user from auth.users, which cascades all rows

### 5.2 Privacy policy
Required by Apple + Google for OAuth apps. Pages on a static site (Cloudflare Pages, free):
- `/privacy` — what data we collect (email + sync content), where it lives (Supabase EU), retention, deletion right
- `/terms` — usage terms

Link from app: Settings → "Privacy Policy" / "Terms"

## Phase 6 — Testing + Rollout

**Time estimate: 4–6h**

### 6.1 Test matrix
- iOS Apple Sign In + Sync
- iOS Google Sign In + Sync
- iOS Magic Link + Sync
- Android (all 3 providers)
- Web (Magic Link + Google; Apple Sign In on web works but rarely used)
- Cross-device: log in on iPhone → progress appears on web within 30s
- Offline: turn on airplane mode, drill, turn off airplane mode → changes push to cloud
- Conflict: edit same vocab item on two devices → newer wins, no data loss
- Account deletion: full erasure verified in DB

### 6.2 TestFlight rollout
- Build with new features (Phase 2-5 complete)
- TestFlight internal: yourself + 2-3 trusted users with multi-device setups
- Watch logs for auth failures, sync conflicts, rate limit hits

## Total estimate

| Phase | Time |
|---|---|
| 1. Backend setup | 3–5h |
| 2. Supabase client + Auth | 8–12h |
| 3. LLM proxy migration | 3–5h |
| 4. Sync layer | 10–15h |
| 5. Settings + DSGVO | 4–6h |
| 6. Testing | 4–6h |
| **Total** | **32–49h** |

Realistic over 3-4 weekend sessions.

## Cost forecast

| Resource | Free tier limit | When you'd exceed it |
|---|---|---|
| Supabase Auth | 50,000 MAU | Probably never as solo indie |
| Supabase Postgres | 500 MB DB, 8 GB bandwidth | ~10,000 active users |
| Supabase Edge Functions | 500,000 invocations/month | If each user makes 5 LLM calls/day: ~3,000 users |
| Anthropic Claude Haiku 4.5 | Pay-per-token | $0.25/M input, $1.25/M output — ~$0.001 per typical request |
| Custom SMTP (Resend) | 100 emails/day free, 3,000/mo | Magic links: roughly 1 login = 1 email |
| Cloudflare Pages (privacy site) | Unlimited | Never |

Estimated monthly cost at 1,000 active users: **~$5–15** (mostly Anthropic API for LLM features). With paywall in place this cost is covered by ~1 premium conversion.

## Risks + mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| Apple Sign In rejection in App Review | Low if Google not offered; **High if Google offered without Apple** | Always offer Apple if any OAuth is offered |
| Supabase outage breaks LLM features | Low | Cache last-known responses; degrade gracefully to static dictionary |
| Sync race condition corrupts data | Medium | `updated_at` last-write-wins is simple but loses data on simultaneous writes — acceptable for personal-use app, document the limitation |
| Conflict-merge UX confuses users | Medium | Default to merge; test the modal copy with 2-3 users before rollout |
| User loses access to email + login provider | Low | Email magic link with email change flow; document recovery |
| LLM proxy abuse via account farming | Low at small scale | Rate limit per user; flag accounts that exceed N tokens/day |

## Rollout order (recommended)

1. **Phase 1** alone first — get Supabase + Auth provider configs working, no app changes yet
2. **Phase 3 (LLM proxy)** before Phase 2 (full auth) — solves the publish-blocker without committing to UX work
3. **Phase 2 (Auth UI)** + **Phase 4 (Sync)** together — they share infrastructure
4. **Phase 5 (DSGVO)** before any public release — non-optional for EU
5. **Phase 6 (Testing)** continuously

## What is NOT in this plan

- **Paywall / Freemium** — separate later effort. Auth is prerequisite (receipts need to attach to a user).
- **Real-time sync** (Supabase Realtime) — overkill for SM-2 data. Polling on foreground is enough.
- **End-to-end encryption** of sync payloads — possible later but adds significant complexity.
- **OAuth with other providers** (Facebook, GitHub, etc.) — not needed for target audience.

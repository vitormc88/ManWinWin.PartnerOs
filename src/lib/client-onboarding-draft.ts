const LEGACY_KEY = "clients:onboardingDraft:v1";
const DRAFT_KEY = "clients:onboardingDraft:v2";
let draftGeneration = 0;

export function onboardingDraftScope(
  userId: string | undefined,
  profile: { id: string; partner_id: string | null; is_active: boolean } | null,
  isHQ: boolean,
): string | null {
  if (!userId || profile?.id !== userId || !profile.is_active || (!isHQ && !profile.partner_id)) return null;
  return JSON.stringify([userId, isHQ ? "hq" : "partner", profile.partner_id]);
}

export function removeLegacyOnboardingDraft() {
  // The legacy key has no owner. Never read or migrate its contents.
  try { localStorage.removeItem(LEGACY_KEY); } catch { /* Storage can be disabled. */ }
}

function readEnvelope(): { scope: string; draft: unknown } | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function readOnboardingDraft<T>(scope: string): Partial<T> | undefined {
  const saved = readEnvelope();
  if (saved?.scope === scope && saved.draft && typeof saved.draft === "object" && !Array.isArray(saved.draft)) {
    return saved.draft as Partial<T>;
  }
}

export function discardOnboardingDraftOutside(scope: string | null) {
  if (scope && readEnvelope()?.scope === scope) return;
  try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* Storage can be disabled. */ }
}

export function clearOnboardingDraft() {
  draftGeneration++;
  discardOnboardingDraftOutside(null);
}

export function getOnboardingDraftGeneration() {
  return draftGeneration;
}

export function saveOnboardingDraft(scope: string, generation: number, draft: unknown): boolean {
  if (generation !== draftGeneration) return false;
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ scope, draft }));
    return true;
  } catch {
    return false;
  }
}

// Regra pura: bot sem batida há mais de 90 s é offline.
export const OFFLINE_APOS_MS = 90_000;

export function botOnline(ultimaBatida: string | null, agora: number = Date.now()): boolean {
  if (!ultimaBatida) return false;
  const t = Date.parse(ultimaBatida);
  return Number.isFinite(t) && agora - t <= OFFLINE_APOS_MS;
}

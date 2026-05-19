export function calculateRemainingMinutes(endTime: string) {
  const parsed = parseMaybeNoTZ(endTime);
  const end = parsed.getTime();
  const now = Date.now();

  return Math.max(0, Math.ceil((end - now) / (1000 * 60)));
}

export function formatTimeInUserTimeZone(dateString: string) {
  const parsed = parseMaybeNoTZ(dateString);
  return parsed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function parseMaybeNoTZ(dateString: string) {
  if (!dateString) return new Date(dateString);

  // If the string already contains a timezone indicator (Z or +/-hh:mm), parse as-is
  if (/[zZ]$|[+-]\d{2}:?\d{2}$/.test(dateString)) {
    return new Date(dateString);
  }

  // If ISO-like without timezone (e.g. 2026-05-19T20:00:00 or without ms), treat it as UTC
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?$/.test(dateString)) {
    return new Date(dateString + "Z");
  }

  // Fallback to default parsing
  return new Date(dateString);
}
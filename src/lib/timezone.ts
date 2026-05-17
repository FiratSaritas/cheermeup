export function calculateRemainingMinutes(endTime: string) {
  const end = new Date(endTime).getTime();
  const now = Date.now();

  return Math.max(
    0,
    Math.ceil((end - now) / (1000 * 60))
  );
}

export function formatTimeInUserTimeZone(dateString: string) {
  return new Date(dateString).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}
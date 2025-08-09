export function formatTime(ms: number) {
  const seconds = (ms / 1e3).toFixed(1);
  return seconds + "s";
}

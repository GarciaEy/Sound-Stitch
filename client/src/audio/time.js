// "3:56" -> 236 seconds
export function toSeconds(duration) {
  const [minutes, seconds] = String(duration).split(":").map(Number);
  return (minutes || 0) * 60 + (seconds || 0);
}

// 236 -> "3:56"
export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

// haptics.js — tiny vibration helper (Android; iOS ignores silently).
export function buzz(pattern) {
  try { if (navigator.vibrate) navigator.vibrate(pattern || 12); } catch (e) {}
}

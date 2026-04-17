export function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

export function num(value) {
  if (value == null) return null;
  const s = String(value).replace(/[$,%]/g, "").replace(/,/g, "").trim();
  if (!s || s === "-" || s.toLowerCase() === "nan") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function getIgnoreCase(obj, candidates) {
  if (!obj) return undefined;

  const map = Object.keys(obj).reduce((acc, key) => {
    acc[key.toLowerCase()] = obj[key];
    return acc;
  }, {});

  for (const c of candidates) {
    const v = map[c.toLowerCase()];
    if (v !== undefined) return v;
  }

  return undefined;
}

export function cleanBullet(value) {
  return String(value || "").replace(/^\d+\s*[:：.-]?\s*/, "").trim();
}
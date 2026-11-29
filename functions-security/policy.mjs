export const DEFAULTS = Object.freeze({
  automaticWarnings: true, automaticTemporaryBlocking: false,
  automaticPermanentBlocking: false, copyDetection: true, rightClickMonitoring: true,
  keyboardMonitoring: true, imageMonitoring: true, audioMonitoring: true,
  rapidRequestDetection: true, riskMonitoring: true,
  warningThreshold: 6, warningCooldownSeconds: 300, temporaryThreshold: 60,
  permanentThreshold: 95, temporaryMinutes: 30, behaviorCap: 30,
  rapidRequestsPerMinute: 120, maxSessions: 3, mediumRisk: 20, highRisk: 50,
  criticalRisk: 80, revision: 1
});
export const CLIENT_EVENTS = Object.freeze({
  copy: ['copyDetection', 2], cut: ['copyDetection', 2], paste: ['copyDetection', 2],
  selection: ['copyDetection', 1], context_menu: ['rightClickMonitoring', 1],
  shortcut: ['keyboardMonitoring', 2], tab_hidden: [null, 1], tab_visible: [null, 0],
  image_drag: ['imageMonitoring', 2]
});
export const SERVER_EVENTS = Object.freeze({
  media_denied: 8, set_denied: 8, rapid_requests: 10, concurrent_sessions: 0,
  session_started: 0, session_ended: 0, image_access: 0, audio_access: 0, set_access: 0, access_denied: 0
});
export const millis = value => value?.toMillis?.() ?? (value?.seconds ? value.seconds * 1000 : Number(value) || 0);
export const blocked = (block, now = Date.now()) => !!block?.active &&
  (block.kind === 'permanent' || millis(block.until) > now);
export function label(score, settings = DEFAULTS) {
  return score >= settings.criticalRisk ? 'Critical' : score >= settings.highRisk ? 'High' : score >= settings.mediumRisk ? 'Medium' : 'Low';
}
export function validateSettings(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error('Settings object required');
  const out = {};
  for (const [key, fallback] of Object.entries(DEFAULTS)) {
    if (key === 'revision') continue;
    const value = input[key] ?? fallback;
    if (typeof fallback === 'boolean') {
      if (typeof value !== 'boolean') throw Error(`Invalid ${key}`);
    } else {
      if (!Number.isInteger(value) || value < 1 || value > (key === 'temporaryMinutes' ? 43200 : key === 'warningCooldownSeconds' ? 86400 : key === 'rapidRequestsPerMinute' ? 2000 : 100)) throw Error(`Invalid ${key}`);
    }
    out[key] = value;
  }
  if (!(out.mediumRisk < out.highRisk && out.highRisk < out.criticalRisk) || out.temporaryThreshold > out.permanentThreshold || out.behaviorCap > 30) throw Error('Check risk thresholds (browser contribution maximum 30)');
  return out;
}
export function riskUpdate(profile, delta, source, settings, now) {
  // Decay over real elapsed time; server abuse is tracked separately from browser claims.
  const hours = Math.max(0, (now - millis(profile.riskUpdatedAt || now)) / 3600000);
  let behavior = Math.max(0, (profile.behaviorRisk || 0) - hours * 2);
  let verified = Math.max(0, (profile.verifiedRisk || 0) - hours * 2);
  if (settings.riskMonitoring) {
    if (source === 'client') behavior = Math.min(settings.behaviorCap, behavior + delta);
    else verified = Math.min(100, verified + delta);
  }
  const score = Math.round(Math.min(100, behavior + verified));
  return {behaviorRisk: behavior, verifiedRisk: verified, riskScore: score, riskLabel: label(score, settings), riskUpdatedAt: now};
}
export function normalizeRows(data) {
  const rows = Array.isArray(data?.questions) ? data.questions : Object.values(data || {}).find(Array.isArray) || [];
  return rows.map((r, i) => {
    if (Array.isArray(r)) r = {set:r[0],section:r[1],question:r[2],passage:r[3],image:r[4],audio:r[5],answer:r[6],A:r[7],B:r[8],C:r[9],D:r[10],marks:r[11] ?? null,explanation:r[12] ?? ''};
    const clean = v => /^(NA|null|undefined)$/i.test(String(v).trim()) ? '' : String(v ?? '').trim();
    return {...r, id:clean(r.id) || `legacy_${i}`, set:Number(r.set) || 1, section:clean(r.section || 'sv').toLowerCase(), image:clean(r.image), audio:clean(r.audio)};
  });
}
export function sourceURL(value, kind) {
  let source = String(value || '').trim();
  if (!source || /^(scene:|tts:|data:|blob:)/i.test(source)) return source;
  if (!/^(https?:|\/\/|photos\/|audio\/)/i.test(source)) source = `${kind === 'image' ? 'photos' : 'audio'}/${source}`;
  const gh = source.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i);
  if (gh) return `https://raw.githubusercontent.com/${gh[1]}/${gh[2]}/${gh[3]}`;
  if (source.startsWith('//')) return `https:${source}`;
  return /^https?:/.test(source) ? source : `https://deepakrajpant.github.io/Info/${source.replace(/^\/+/, '')}`;
}
export function permittedSet(idx, catalog, user, now) {
  if (!Number.isInteger(idx) || idx < 1 || idx > 12 || user.status !== 'active') return false;
  const legacy = idx <= 6 && catalog.legacySplit !== true;
  const meta = catalog.sets?.[`set_${idx}`] || {};
  const published = legacy ? (meta.isPublished ?? true) : meta.isPublished === true;
  if (!published) return false;
  // Legacy banks have always required premium, including when metadata is absent.
  return (!legacy && meta.access === 'free') || millis(user.premium?.expiry) > now;
}
export function validateAsset(asset) {
  const mime = String(asset?.mime || '');
  const image = /^image\/(png|jpeg|webp)$/.test(mime);
  const audio = /^audio\/(mpeg|mp4|ogg|wav|webm|x-wav)$/.test(mime);
  if ((!image && !audio) || typeof asset.path !== 'string' || !asset.path.startsWith('protected-exams/') || asset.path.includes('..') || asset.path.includes('\\') || !Array.isArray(asset.sets) || !asset.sets.length || asset.sets.some(n => !Number.isInteger(n) || n < 1 || n > 12)) throw Error('Invalid private asset');
  return image ? 'image' : 'audio';
}

const encoder = new TextEncoder();

export function T(val, maxLen = 200) {
  if (val === null || val === undefined) return "";
  return String(val)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function cleanInt(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function cleanPhone(val) {
  return String(val || "").replace(/[^0-9+]/g, "").slice(0, 16);
}

export function randomHex(bytes = 16) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

function toBase64Url(buf) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(str) {
  const norm = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = norm.length % 4 ? "=".repeat(4 - (norm.length % 4)) : "";
  const bin = atob(norm + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function hashPassword(password, salt) {
  const keyMat = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: encoder.encode(salt), iterations: 60000, hash: "SHA-256" },
    keyMat,
    256
  );
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function safeEqualStrings(a, b) {
  const ha = await crypto.subtle.digest("SHA-256", encoder.encode(String(a)));
  const hb = await crypto.subtle.digest("SHA-256", encoder.encode(String(b)));
  return crypto.subtle.timingSafeEqual(ha, hb);
}

function getSecret(env) {
  return env.SESSION_SECRET || ("gl-makeover-local-" + (env.DEFAULT_ADMIN_PASS || "glmakeover2026"));
}

export async function signSessionToken(payloadObj, env) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret(env)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const payloadStr = toBase64Url(encoder.encode(JSON.stringify(payloadObj)));
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payloadStr));
  return payloadStr + "." + toBase64Url(sig);
}

export async function verifySessionToken(token, env) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  try {
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(getSecret(env)),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const ok = await crypto.subtle.verify("HMAC", key, fromBase64Url(parts[1]), encoder.encode(parts[0]));
    if (!ok) return null;
    const data = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[0])));
    if (!data || typeof data.exp !== "number" || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

export function parseCookie(header, name) {
  if (!header) return null;
  for (const p of header.split(";")) {
    const idx = p.indexOf("=");
    if (idx === -1) continue;
    if (p.slice(0, idx).trim() === name) return decodeURIComponent(p.slice(idx + 1).trim());
  }
  return null;
}

export function checkCsrf(request) {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") return true;
  const secFetch = (request.headers.get("Sec-Fetch-Site") || "").toLowerCase();
  if (secFetch === "cross-site") return false;
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return false;
  const ct = (request.headers.get("Content-Type") || "").toLowerCase();
  if (!ct.includes("application/json")) return false;
  return true;
}

export async function readJsonBody(request, maxBytes = 240000) {
  const len = Number(request.headers.get("Content-Length") || 0);
  if (len > maxBytes) return { error: "Payload exceeds limit.", status: 413 };
  const text = await request.text();
  if (encoder.encode(text).length > maxBytes) return { error: "Payload exceeds limit.", status: 413 };
  if (!text.trim()) return { data: {} };
  try {
    return { data: JSON.parse(text) };
  } catch {
    return { error: "Invalid JSON.", status: 400 };
  }
}

export async function checkRateLimit(db, key, maxHits, windowSec) {
  if (!db) return true;
  const now = Math.floor(Date.now() / 1000);
  const cutoff = now - windowSec;
  if (Math.random() < 0.08) {
    await db.prepare("DELETE FROM rate_limits WHERE ts < ?").bind(now - 3600).run().catch(() => {});
  }
  const row = await db
    .prepare("SELECT COUNT(*) as cnt FROM rate_limits WHERE key = ? AND ts >= ?")
    .bind(key, cutoff)
    .first();
  if (row && Number(row.cnt) >= maxHits) return false;
  await db.prepare("INSERT INTO rate_limits (key, ts) VALUES (?, ?)").bind(key, now).run();
  return true;
}

export function securityHeaders(isHtml = false) {
  const h = new Headers();
  h.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  h.set("X-Content-Type-Options", "nosniff");
  h.set("X-Frame-Options", "DENY");
  h.set("Cross-Origin-Resource-Policy", "same-origin");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  h.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'"
    ].join("; ")
  );
  if (isHtml) {
    h.set("Cache-Control", "no-store, no-cache, must-revalidate");
    h.set("Pragma", "no-cache");
  }
  return h;
}

export function jsonResponse(body, status = 200, extraHeaders = {}) {
  const h = securityHeaders(false);
  h.set("Content-Type", "application/json; charset=utf-8");
  h.set("Cache-Control", "no-store");
  for (const [k, v] of Object.entries(extraHeaders)) h.set(k, v);
  return new Response(JSON.stringify(body), { status, headers: h });
}

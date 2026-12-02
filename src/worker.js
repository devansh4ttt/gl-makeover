import {
  T,
  cleanInt,
  cleanPhone,
  randomHex,
  hashPassword,
  safeEqualStrings,
  signSessionToken,
  verifySessionToken,
  parseCookie,
  checkCsrf,
  readJsonBody,
  checkRateLimit,
  securityHeaders,
  jsonResponse
} from "./security.js";

const COOKIE_NAME = "glm_admin_sess";

function parseJsonSafe(str, fallback) {
  try { return JSON.parse(str); } catch { return fallback; }
}

function publicSettings(row) {
  if (!row) return null;
  return {
    brand_name: row.brand_name,
    short_name: row.short_name,
    tagline: row.tagline,
    city: row.city,
    address: row.address,
    whatsapp_phone: row.whatsapp_phone,
    display_phone: row.display_phone,
    instagram_url: row.instagram_url,
    instagram_handle: row.instagram_handle,
    hours_text: row.hours_text,
    maps_url: row.maps_url,
    promo_enabled: Boolean(row.promo_enabled),
    promo_text: row.promo_text,
    promo_cta: row.promo_cta
  };
}

async function requireAdmin(request, env) {
  const cookie = parseCookie(request.headers.get("Cookie"), COOKIE_NAME);
  const sess = await verifySessionToken(cookie, env);
  if (!sess || sess.role !== "admin" || !env.DB) return null;
  const row = await env.DB.prepare("SELECT admin_ver FROM site_settings WHERE id = 1").first();
  if (!row || Number(row.admin_ver) !== Number(sess.ver)) return null;
  return sess;
}

function getClientIp(request) {
  return request.headers.get("CF-Connecting-IP") || "local";
}

async function handleApi(request, env, url) {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  if (path === "/api/status" && method === "GET") {
    let dbOk = false;
    let counts = null;
    if (env.DB) {
      try {
        const [p, m, b] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) as c FROM plans").first(),
          env.DB.prepare("SELECT COUNT(*) as c FROM media").first(),
          env.DB.prepare("SELECT COUNT(*) as c FROM bookings").first()
        ]);
        dbOk = true;
        counts = { plans: Number(p?.c || 0), media: Number(m?.c || 0), bookings: Number(b?.c || 0) };
      } catch {
        dbOk = false;
      }
    }
    return jsonResponse({ ok: true, app: "gl-makeover", version: env.APP_VERSION || "2.0.0", db: dbOk ? "connected" : "unbound", counts });
  }

  if (!checkCsrf(request)) {
    return jsonResponse({ error: "Cross-site or malformed request blocked." }, 403);
  }
  if (!env.DB) {
    return jsonResponse({ error: "D1 database not bound yet." }, 503);
  }

  if (path === "/api/public/bootstrap" && method === "GET") {
    const [settingsRow, plansRes, addonsRes, datesRes, mediaRes] = await Promise.all([
      env.DB.prepare("SELECT * FROM site_settings WHERE id = 1").first(),
      env.DB.prepare("SELECT * FROM plans WHERE active = 1 ORDER BY sort_order ASC, id ASC").all(),
      env.DB.prepare("SELECT * FROM addons WHERE active = 1 ORDER BY sort_order ASC, id ASC").all(),
      env.DB.prepare("SELECT event_date, slot_status, note FROM booked_dates ORDER BY event_date ASC").all(),
      env.DB.prepare("SELECT * FROM media ORDER BY featured DESC, sort_order ASC, id DESC").all()
    ]);

    return jsonResponse({
      settings: publicSettings(settingsRow),
      plans: (plansRes.results || []).map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: Number(p.price),
        duration: p.duration,
        summary: p.summary,
        includes: parseJsonSafe(p.includes_json, []),
        featured: Boolean(p.featured)
      })),
      addons: (addonsRes.results || []).map((a) => ({
        id: a.id,
        name: a.name,
        price: Number(a.price),
        note: a.note
      })),
      booked_dates: datesRes.results || [],
      media: mediaRes.results || []
    });
  }

  if (path === "/api/public/bookings" && method === "POST") {
    const allowed = await checkRateLimit(env.DB, "book:" + getClientIp(request), 8, 600);
    if (!allowed) return jsonResponse({ error: "Too many requests. Please wait a few minutes." }, 429);

    const parsed = await readJsonBody(request, 16384);
    if (parsed.error) return jsonResponse({ error: parsed.error }, parsed.status);
    const b = parsed.data;

    const customerName = T(b.customer_name, 80);
    const phone = cleanPhone(b.phone);
    const eventDate = T(b.event_date, 20);
    const eventType = T(b.event_type || "Bridal Makeup", 48);
    const notes = T(b.notes, 320);

    if (customerName.length < 2 || phone.replace(/[^0-9]/g, "").length < 10 || !eventDate) {
      return jsonResponse({ error: "Please enter your name, 10-digit WhatsApp number, and event date." }, 400);
    }

    let planId = null;
    let planName = "";
    let total = 0;

    if (b.plan_id) {
      const pRow = await env.DB.prepare("SELECT id, name, price FROM plans WHERE id = ? AND active = 1").bind(cleanInt(b.plan_id, 1, 999999, 0)).first();
      if (pRow) {
        planId = pRow.id;
        planName = pRow.name;
        total += Number(pRow.price);
      }
    }

    const chosenAddons = [];
    if (Array.isArray(b.addon_ids)) {
      for (const rawId of b.addon_ids.slice(0, 6)) {
        const aRow = await env.DB.prepare("SELECT id, name, price FROM addons WHERE id = ? AND active = 1").bind(cleanInt(rawId, 1, 999999, 0)).first();
        if (aRow) {
          chosenAddons.push({ id: aRow.id, name: aRow.name, price: Number(aRow.price) });
          total += Number(aRow.price);
        }
      }
    }

    const refCode = "GLM-" + randomHex(3).toUpperCase();
    await env.DB.prepare(
      `INSERT INTO bookings (ref_code, customer_name, phone, event_date, event_type, plan_id, plan_name, addons_json, estimated_total, notes, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
    )
      .bind(refCode, customerName, phone, eventDate, eventType, planId, planName, JSON.stringify(chosenAddons), total, notes)
      .run();

    return jsonResponse({ ok: true, ref_code: refCode, plan_name: planName, estimated_total: total }, 201);
  }

  if (path === "/api/admin/login" && method === "POST") {
    const ip = getClientIp(request);
    const okIp = await checkRateLimit(env.DB, "login:ip:" + ip, 8, 900);
    const okAll = await checkRateLimit(env.DB, "login:global", 60, 900);
    if (!okIp || !okAll) return jsonResponse({ error: "Login paused due to repeated attempts." }, 429);

    const parsed = await readJsonBody(request, 4096);
    if (parsed.error) return jsonResponse({ error: parsed.error }, parsed.status);
    const password = String(parsed.data.password || "");

    const s = await env.DB.prepare("SELECT admin_pass_hash, admin_pass_salt, admin_ver FROM site_settings WHERE id = 1").first();
    if (!s) return jsonResponse({ error: "Database not seeded." }, 500);

    let verified = false;
    if (s.admin_pass_hash && s.admin_pass_salt) {
      verified = await safeEqualStrings(await hashPassword(password, s.admin_pass_salt), s.admin_pass_hash);
    } else {
      const expected = env.ADMIN_PASSWORD || env.DEFAULT_ADMIN_PASS || "glmakeover2026";
      verified = await safeEqualStrings(password, expected);
    }
    if (!verified) return jsonResponse({ error: "Incorrect passcode." }, 401);

    const token = await signSessionToken({ role: "admin", ver: Number(s.admin_ver || 1), exp: Date.now() + 7 * 24 * 3600 * 1000 }, env);
    const sec = url.protocol === "https:" ? "; Secure" : "";
    return jsonResponse({ ok: true }, 200, {
      "Set-Cookie": `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${7 * 24 * 3600}${sec}`
    });
  }

  if (path === "/api/admin/logout" && method === "POST") {
    const sess = await requireAdmin(request, env);
    if (sess) await env.DB.prepare("UPDATE site_settings SET admin_ver = admin_ver + 1 WHERE id = 1").run();
    const sec = url.protocol === "https:" ? "; Secure" : "";
    return jsonResponse({ ok: true }, 200, {
      "Set-Cookie": `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${sec}`
    });
  }

  if (path.startsWith("/api/admin/")) {
    const sess = await requireAdmin(request, env);
    if (!sess) return jsonResponse({ error: "Unauthorized" }, 401);

    if (path === "/api/admin/overview" && method === "GET") {
      const [settingsRow, plansRes, addonsRes, datesRes, mediaRes, bookingsRes] = await Promise.all([
        env.DB.prepare("SELECT * FROM site_settings WHERE id = 1").first(),
        env.DB.prepare("SELECT * FROM plans ORDER BY sort_order ASC, id ASC").all(),
        env.DB.prepare("SELECT * FROM addons ORDER BY sort_order ASC, id ASC").all(),
        env.DB.prepare("SELECT * FROM booked_dates ORDER BY event_date ASC").all(),
        env.DB.prepare("SELECT * FROM media ORDER BY sort_order ASC, id DESC").all(),
        env.DB.prepare("SELECT * FROM bookings ORDER BY id DESC LIMIT 120").all()
      ]);

      return jsonResponse({
        settings: publicSettings(settingsRow),
        plans: (plansRes.results || []).map((p) => ({ ...p, price: Number(p.price), includes: parseJsonSafe(p.includes_json, []), featured: Boolean(p.featured), active: Boolean(p.active) })),
        addons: (addonsRes.results || []).map((a) => ({ ...a, price: Number(a.price), active: Boolean(a.active) })),
        booked_dates: datesRes.results || [],
        media: mediaRes.results || [],
        bookings: (bookingsRes.results || []).map((bk) => ({ ...bk, addons: parseJsonSafe(bk.addons_json, []), estimated_total: Number(bk.estimated_total || 0) }))
      });
    }

    if (path === "/api/admin/settings" && method === "PUT") {
      const parsed = await readJsonBody(request, 16384);
      if (parsed.error) return jsonResponse({ error: parsed.error }, parsed.status);
      const b = parsed.data;
      await env.DB.prepare(
        `UPDATE site_settings SET
          brand_name=?, short_name=?, tagline=?, city=?, address=?, whatsapp_phone=?, display_phone=?,
          instagram_url=?, instagram_handle=?, hours_text=?, maps_url=?,
          promo_enabled=?, promo_text=?, promo_cta=?, updated_at=datetime('now')
         WHERE id = 1`
      )
        .bind(
          T(b.brand_name || "Gorgeous Look Makeover", 80),
          T(b.short_name || "G L Makeover", 40),
          T(b.tagline || "", 180),
          T(b.city || "", 80),
          T(b.address || "", 180),
          cleanPhone(b.whatsapp_phone || "916307855239").replace(/^\+/, ""),
          T(b.display_phone || "+91 63078 55239", 30),
          T(b.instagram_url || "https://www.instagram.com/", 240),
          T(b.instagram_handle || "@glmakeover", 48),
          T(b.hours_text || "", 140),
          T(b.maps_url || "", 260),
          b.promo_enabled ? 1 : 0,
          T(b.promo_text || "", 180),
          T(b.promo_cta || "Check Bridal Dates", 36)
        )
        .run();

      if (b.new_password && String(b.new_password).trim().length >= 6) {
        const salt = randomHex(16);
        const hash = await hashPassword(String(b.new_password).trim(), salt);
        await env.DB.prepare("UPDATE site_settings SET admin_pass_hash=?, admin_pass_salt=? WHERE id=1").bind(hash, salt).run();
      }
      return jsonResponse({ ok: true });
    }

    if (path === "/api/admin/plans" && (method === "POST" || method === "PUT")) {
      const parsed = await readJsonBody(request, 16384);
      if (parsed.error) return jsonResponse({ error: parsed.error }, parsed.status);
      const b = parsed.data;
      const name = T(b.name, 70);
      if (!name) return jsonResponse({ error: "Package name required." }, 400);
      const includes = Array.isArray(b.includes) ? b.includes.map((x) => T(x, 100)).filter(Boolean).slice(0, 8) : [];
      const price = cleanInt(b.price, 499, 150000, 2999);
      const duration = T(b.duration || "2 hours", 32);
      const summary = T(b.summary || "", 180);
      const category = T(b.category || "bridal", 24);
      const featured = b.featured ? 1 : 0;
      const active = b.active === false ? 0 : 1;

      if (method === "PUT" && b.id) {
        await env.DB.prepare("UPDATE plans SET name=?, category=?, price=?, duration=?, summary=?, includes_json=?, featured=?, active=? WHERE id=?")
          .bind(name, category, price, duration, summary, JSON.stringify(includes), featured, active, cleanInt(b.id, 1, 999999, 0))
          .run();
      } else {
        await env.DB.prepare("INSERT INTO plans (name, category, price, duration, summary, includes_json, featured, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
          .bind(name, category, price, duration, summary, JSON.stringify(includes), featured, active)
          .run();
      }
      return jsonResponse({ ok: true });
    }

    if (path === "/api/admin/dates" && method === "POST") {
      const parsed = await readJsonBody(request, 4096);
      if (parsed.error) return jsonResponse({ error: parsed.error }, parsed.status);
      const dt = T(parsed.data.event_date, 20);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dt)) return jsonResponse({ error: "Valid YYYY-MM-DD date required." }, 400);
      const status = parsed.data.slot_status === "limited" ? "limited" : "booked";
      const note = T(parsed.data.note || "", 100);
      await env.DB.prepare("INSERT OR REPLACE INTO booked_dates (event_date, slot_status, note) VALUES (?, ?, ?)").bind(dt, status, note).run();
      return jsonResponse({ ok: true });
    }

    const delDate = path.match(/^\/api\/admin\/dates\/(\d{4}-\d{2}-\d{2})$/);
    if (delDate && method === "DELETE") {
      await env.DB.prepare("DELETE FROM booked_dates WHERE event_date = ?").bind(delDate[1]).run();
      return jsonResponse({ ok: true });
    }

    if (path === "/api/admin/media" && method === "POST") {
      const parsed = await readJsonBody(request, 220000);
      if (parsed.error) return jsonResponse({ error: parsed.error }, parsed.status);
      const b = parsed.data;
      const title = T(b.title, 70);
      const imageUrl = typeof b.image_url === "string" ? b.image_url.trim() : "";
      if (!title || (!imageUrl.startsWith("/images/") && !/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(imageUrl))) {
        return jsonResponse({ error: "Valid title and WebP image required." }, 400);
      }
      await env.DB.prepare("INSERT INTO media (title, category, caption, image_url, featured, sort_order) VALUES (?, ?, ?, ?, 1, 5)")
        .bind(title, T(b.category || "bridal", 24), T(b.caption || "", 160), imageUrl)
        .run();
      return jsonResponse({ ok: true }, 201);
    }

    const delMedia = path.match(/^\/api\/admin\/media\/(\d+)$/);
    if (delMedia && method === "DELETE") {
      await env.DB.prepare("DELETE FROM media WHERE id = ?").bind(cleanInt(delMedia[1], 1, 999999, 0)).run();
      return jsonResponse({ ok: true });
    }

    const bookMatch = path.match(/^\/api\/admin\/bookings\/(\d+)$/);
    if (bookMatch && method === "PUT") {
      const parsed = await readJsonBody(request, 4096);
      if (parsed.error) return jsonResponse({ error: parsed.error }, parsed.status);
      const allowed = new Set(["pending", "confirmed", "completed", "cancelled"]);
      const status = allowed.has(parsed.data.status) ? parsed.data.status : "pending";
      await env.DB.prepare("UPDATE bookings SET status=?, updated_at=datetime('now') WHERE id=?").bind(status, cleanInt(bookMatch[1], 1, 999999, 0)).run();
      return jsonResponse({ ok: true });
    }
  }

  return jsonResponse({ error: "Endpoint not found." }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.includes("..") || url.pathname.includes("\\")) {
      return new Response("Bad Request", { status: 400 });
    }

    if (url.pathname.startsWith("/api/")) {
      return handleApi(request, env, url);
    }

    // Serve clean /admin directly without breaking Cloudflare's .html redirect
    const assetUrl = new URL(request.url);
    if (url.pathname === "/admin/") {
      assetUrl.pathname = "/admin";
    }

    const assetRes = env.ASSETS ? await env.ASSETS.fetch(new Request(assetUrl, request)) : null;

    if (!assetRes || assetRes.status === 404) {
      if (env.ASSETS) {
        const nfRes = await env.ASSETS.fetch(new URL("/404", url.origin));
        if (nfRes.ok) {
          const h = new Headers(nfRes.headers);
          for (const [k, v] of securityHeaders(true).entries()) h.set(k, v);
          h.set("Content-Type", "text/html; charset=utf-8");
          return new Response(nfRes.body, { status: 404, headers: h });
        }
      }
      return new Response("Not Found", { status: 404 });
    }

    const ct = assetRes.headers.get("Content-Type") || "";
    const isHtml = ct.includes("text/html") || assetUrl.pathname === "/" || assetUrl.pathname === "/admin" || assetUrl.pathname.endsWith(".html");
    const headers = new Headers(assetRes.headers);
    for (const [k, v] of securityHeaders(isHtml).entries()) {
      headers.set(k, v);
    }
    if (!isHtml && assetRes.status === 200) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }

    return new Response(assetRes.body, {
      status: assetRes.status,
      headers
    });
  }
};

const SANDBOX_KEY = "glm_studio_sandbox_v2";

const admin = {
  liveDb: false,
  settings: {
    brand_name: "Gorgeous Look Makeover",
    short_name: "G L Makeover",
    city: "Manhari, Farrukhabad",
    address: "Manhari, Farrukhabad, Uttar Pradesh",
    whatsapp_phone: "916307855239",
    display_phone: "+91 63078 55239",
    hours_text: "Mon-Sun: 10:00 AM - 8:30 PM",
    promo_enabled: true,
    promo_text: "15% off on advance Bridal & Engagement bookings this wedding season.",
    promo_cta: "Check Bridal Dates"
  },
  plans: [],
  booked_dates: [],
  media: [],
  bookings: []
};

function esc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function toast(msg) {
  const host = document.getElementById("toastHost");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function saveSandbox() {
  localStorage.setItem(SANDBOX_KEY, JSON.stringify({
    settings: admin.settings,
    plans: admin.plans,
    booked_dates: admin.booked_dates,
    media: admin.media,
    bookings: admin.bookings
  }));
}

function loadSandbox() {
  const raw = JSON.parse(localStorage.getItem(SANDBOX_KEY) || "null");
  if (raw) {
    if (raw.settings) admin.settings = { ...admin.settings, ...raw.settings };
    if (Array.isArray(raw.plans)) admin.plans = raw.plans;
    if (Array.isArray(raw.booked_dates)) admin.booked_dates = raw.booked_dates;
    if (Array.isArray(raw.media)) admin.media = raw.media;
    if (Array.isArray(raw.bookings)) admin.bookings = raw.bookings;
  }
}

async function detectDb() {
  const badge = document.getElementById("dbStatusBadge");
  try {
    const res = await fetch("/api/status");
    if (res.ok) {
      const d = await res.json();
      if (d.db === "connected") {
        admin.liveDb = true;
        badge.textContent = "Cloudflare D1 Live";
        return;
      }
    }
  } catch {
    // offline
  }
  admin.liveDb = false;
  badge.textContent = "Local Preview Mode";
}

async function loadOverview() {
  if (admin.liveDb) {
    const res = await fetch("/api/admin/overview");
    if (!res.ok) return false;
    const d = await res.json();
    admin.settings = d.settings || admin.settings;
    admin.plans = d.plans || [];
    admin.booked_dates = d.booked_dates || [];
    admin.media = d.media || [];
    admin.bookings = d.bookings || [];
    return true;
  }
  loadSandbox();
  return sessionStorage.getItem("glm_preview_auth") === "1";
}

function compressToWebp(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("File read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const scale = Math.min(1, 760 / Math.max(1, img.width));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        let out = c.toDataURL("image/webp", 0.78);
        if (!out.startsWith("data:image/webp")) out = c.toDataURL("image/jpeg", 0.78);
        resolve(out);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function renderAll() {
  document.getElementById("kLeads").textContent = String(admin.bookings.filter((b) => b.status === "pending").length);
  document.getElementById("kDates").textContent = String(admin.booked_dates.length);
  document.getElementById("kPhotos").textContent = String(admin.media.length);
  document.getElementById("kPlans").textContent = String(admin.plans.length);

  // Bookings
  const bHost = document.getElementById("adminBookingsHost");
  bHost.innerHTML = admin.bookings.length ? "" : '<div class="surface-card">No bridal inquiries yet.</div>';
  admin.bookings.forEach((b) => {
    const digits = String(b.phone || "").replace(/[^0-9]/g, "");
    const waHref = `https://wa.me/${digits.length === 10 ? "91" + digits : digits}?text=${encodeURIComponent(
      `Namaste ${b.customer_name} ji, thank you for contacting ${admin.settings.brand_name}. Your inquiry (${b.ref_code}) for ${b.event_date} is received.`
    )}`;
    const row = document.createElement("div");
    row.className = "row-card";
    row.innerHTML = `
      <div>
        <strong>${esc(b.customer_name)}</strong> (${esc(b.status)}) &bull; <span class="tabular">${esc(b.ref_code)}</span>
        <div style="font-size:var(--fs-14);color:var(--ink-muted);" class="tabular">${esc(b.phone)} &bull; ${esc(b.event_date)} &bull; ${esc(b.plan_name || b.event_type)} &bull; Rs. ${Number(b.estimated_total || 0).toLocaleString("en-IN")}</div>
        ${b.notes ? `<div style="font-size:var(--fs-12);color:var(--ink-secondary);margin-top:4px;">${esc(b.notes)}</div>` : ""}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary btn-sm" data-b-ok="${b.id}">Confirm</button>
        <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-wa btn-sm">WhatsApp</a>
      </div>
    `;
    row.querySelector("[data-b-ok]").addEventListener("click", async () => {
      if (admin.liveDb) {
        await fetch(`/api/admin/bookings/${b.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "confirmed" }) });
      }
      b.status = "confirmed";
      if (!admin.liveDb) saveSandbox();
      renderAll();
      toast("Booking marked confirmed.");
    });
    bHost.appendChild(row);
  });

  // Blocked Dates
  const dHost = document.getElementById("adminDatesHost");
  dHost.innerHTML = admin.booked_dates.length ? "" : '<div class="surface-card">No blocked dates yet.</div>';
  admin.booked_dates.forEach((d) => {
    const row = document.createElement("div");
    row.className = "row-card";
    row.innerHTML = `<div><strong class="tabular">${esc(d.event_date)}</strong> — ${esc(d.slot_status)} ${d.note ? " (" + esc(d.note) + ")" : ""}</div><button type="button" class="btn btn-secondary btn-sm" data-del-date="${esc(d.event_date)}">Open Date</button>`;
    row.querySelector("[data-del-date]").addEventListener("click", async () => {
      if (admin.liveDb) {
        await fetch(`/api/admin/dates/${d.event_date}`, { method: "DELETE", headers: { "Content-Type": "application/json" } });
      }
      admin.booked_dates = admin.booked_dates.filter((x) => x.event_date !== d.event_date);
      if (!admin.liveDb) saveSandbox();
      renderAll();
      toast("Date reopened.");
    });
    dHost.appendChild(row);
  });

  // Media
  const mHost = document.getElementById("adminMediaHost");
  mHost.innerHTML = "";
  admin.media.forEach((m) => {
    const card = document.createElement("div");
    card.className = "look-card";
    card.innerHTML = `
      <div class="look-img-wrap"><img src="${esc(m.image_url)}" alt="${esc(m.title)}"></div>
      <div class="look-meta">
        <span class="look-tag">${esc(m.category)}</span>
        <strong style="font-size:var(--fs-14);">${esc(m.title)}</strong>
        <button type="button" class="btn btn-secondary btn-sm" data-del-media="${m.id}" style="margin-top:8px;">Remove</button>
      </div>
    `;
    card.querySelector("[data-del-media]").addEventListener("click", async () => {
      if (admin.liveDb) {
        await fetch(`/api/admin/media/${m.id}`, { method: "DELETE", headers: { "Content-Type": "application/json" } });
      }
      admin.media = admin.media.filter((x) => x.id !== m.id);
      if (!admin.liveDb) saveSandbox();
      renderAll();
      toast("Photo removed.");
    });
    mHost.appendChild(card);
  });

  // Plans
  const pHost = document.getElementById("adminPlansHost");
  pHost.innerHTML = "";
  admin.plans.forEach((p) => {
    const f = document.createElement("form");
    f.className = "row-card";
    f.innerHTML = `
      <div><strong>${esc(p.name)}</strong><div style="font-size:var(--fs-12);color:var(--ink-muted);">${esc(p.summary)}</div></div>
      <div style="display:flex;gap:8px;align-items:center;">
        <input name="price" class="input tabular" type="number" value="${p.price}" style="width:120px;min-height:40px;">
        <button type="submit" class="btn btn-primary btn-sm">Update Rs.</button>
      </div>
    `;
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const price = Number(f.elements.price.value) || p.price;
      if (admin.liveDb) {
        await fetch("/api/admin/plans", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...p, price }) });
      }
      p.price = price;
      if (!admin.liveDb) saveSandbox();
      toast(`${p.name} updated to Rs. ${price}.`);
    });
    pHost.appendChild(f);
  });

  // Settings
  const s = admin.settings;
  document.getElementById("sBrand").value = s.brand_name || "";
  document.getElementById("sCity").value = s.city || "";
  document.getElementById("sAddress").value = s.address || "";
  document.getElementById("sWa").value = s.whatsapp_phone || "";
  document.getElementById("sPhone").value = s.display_phone || "";
  document.getElementById("sHours").value = s.hours_text || "";
  document.getElementById("sPromoOn").checked = Boolean(s.promo_enabled);
  document.getElementById("sPromoText").value = s.promo_text || "";
  document.getElementById("sPromoCta").value = s.promo_cta || "";
}

function openWorkspace() {
  document.getElementById("loginSection").style.display = "none";
  document.getElementById("workspaceSection").style.display = "block";
  document.getElementById("adminLogoutWrap").style.display = "block";
  renderAll();
}

function bindEvents() {
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      document.querySelectorAll(".admin-panel").forEach((p) => p.classList.toggle("is-active", p.id === "tab-" + btn.dataset.tab));
    });
  });

  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const pass = document.getElementById("passInput").value;
    const err = document.getElementById("loginErr");
    err.hidden = true;

    if (admin.liveDb) {
      const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pass }) });
      if (!res.ok) {
        err.textContent = "Incorrect passcode.";
        err.hidden = false;
        return;
      }
      await loadOverview();
      openWorkspace();
    } else {
      if (pass !== "glmakeover2026") {
        err.textContent = "Preview passcode is glmakeover2026";
        err.hidden = false;
        return;
      }
      sessionStorage.setItem("glm_preview_auth", "1");
      loadSandbox();
      openWorkspace();
    }
  });

  document.getElementById("logoutBtn").addEventListener("click", async () => {
    if (admin.liveDb) await fetch("/api/admin/logout", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
    sessionStorage.removeItem("glm_preview_auth");
    location.reload();
  });

  document.getElementById("dateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = { event_date: document.getElementById("dDate").value, slot_status: document.getElementById("dStatus").value, note: document.getElementById("dNote").value.trim() };
    if (admin.liveDb) {
      await fetch("/api/admin/dates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      await loadOverview();
    } else {
      admin.booked_dates = admin.booked_dates.filter((d) => d.event_date !== payload.event_date);
      admin.booked_dates.push(payload);
      saveSandbox();
    }
    e.target.reset();
    renderAll();
    toast("Bridal date updated.");
  });

  document.getElementById("mediaForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const file = document.getElementById("mFile").files?.[0];
    if (!file) return;
    const imageUrl = await compressToWebp(file);
    const payload = { title: document.getElementById("mTitle").value.trim(), category: document.getElementById("mCat").value, caption: document.getElementById("mCaption").value.trim(), image_url: imageUrl };
    if (admin.liveDb) {
      const res = await fetch("/api/admin/media", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) return toast("Upload failed.");
      await loadOverview();
    } else {
      admin.media.unshift({ ...payload, id: Date.now() });
      saveSandbox();
    }
    e.target.reset();
    renderAll();
    toast("Lookbook photo added.");
  });

  document.getElementById("settingsForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      brand_name: document.getElementById("sBrand").value.trim(),
      city: document.getElementById("sCity").value.trim(),
      address: document.getElementById("sAddress").value.trim(),
      whatsapp_phone: document.getElementById("sWa").value.trim(),
      display_phone: document.getElementById("sPhone").value.trim(),
      hours_text: document.getElementById("sHours").value.trim(),
      promo_enabled: document.getElementById("sPromoOn").checked,
      promo_text: document.getElementById("sPromoText").value.trim(),
      promo_cta: document.getElementById("sPromoCta").value.trim(),
      new_password: document.getElementById("sNewPass").value.trim()
    };
    if (admin.liveDb) {
      await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    }
    admin.settings = { ...admin.settings, ...payload };
    if (!admin.liveDb) saveSandbox();
    document.getElementById("sNewPass").value = "";
    renderAll();
    toast("Settings saved.");
  });
}

async function boot() {
  bindEvents();
  await detectDb();
  if (await loadOverview()) openWorkspace();
}

boot();

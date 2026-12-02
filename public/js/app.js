const SANDBOX_KEY = "glm_studio_sandbox_v2";

const DEFAULT_DATA = {
  settings: {
    brand_name: "Gorgeous Look Makeover",
    short_name: "G L Makeover",
    tagline: "Bridal, engagement, and party makeup in Manhari, Farrukhabad with skin-true finish, secure jewellery setting, and neat double-dupatta draping.",
    city: "Manhari, Farrukhabad",
    address: "Manhari, Farrukhabad, Uttar Pradesh",
    whatsapp_phone: "916307855239",
    display_phone: "+91 63078 55239",
    hours_text: "Mon-Sun: 10:00 AM - 8:30 PM (Early bridal slots available on request)",
    maps_url: "https://maps.google.com/?q=Manhari+Farrukhabad+Uttar+Pradesh",
    promo_enabled: true,
    promo_text: "15% off on advance Bridal & Engagement bookings this wedding season.",
    promo_cta: "Check Bridal Dates"
  },
  plans: [
    { id: 1, name: "Party Makeup", category: "party", price: 2999, duration: "90 mins", summary: "Soft glam base, eye definition, and neat hairstyling for wedding guests and family events.", includes: ["Long-wear soft glam base", "Lashes and eye styling", "Blow-dry, curls, or bun", "Outfit and dupatta pinning"], featured: false },
    { id: 2, name: "Engagement & Reception Glam", category: "engagement", price: 7999, duration: "2.5 hours", summary: "Camera-ready HD finish tailored for indoor stage lighting and evening photography.", includes: ["HD skin prep and base", "Custom eye makeup and lashes", "Styled hair bun or soft waves", "Jewellery setting and draping"], featured: false },
    { id: 3, name: "Signature HD Bridal", category: "bridal", price: 14999, duration: "3.5 hours", summary: "Full wedding-day bridal look built to hold comfortably through pheras and portraits.", includes: ["Complete skin prep and HD bridal base", "Detailed eye makeup with mink lashes", "Structured bridal bun with fresh floral setting", "Double dupatta draping and jewellery pinning"], featured: true },
    { id: 4, name: "Luxury Airbrush Bridal", category: "bridal", price: 22999, duration: "4 hours", summary: "Weightless, sweat-resistant airbrush bridal finish with extended pre-event consultation.", includes: ["Silicon-based waterproof airbrush base", "Multi-dimensional bridal eye art and lashes", "Hair extensions and custom floral bun", "Full bridal lehenga, double dupatta, and touch-up kit"], featured: true }
  ],
  addons: [
    { id: 1, name: "Real Floral Bun Setting", price: 999, note: "Fresh mogra or rose gajra arrangement" },
    { id: 2, name: "Saree or Lehenga Pre-Pleating", price: 799, note: "Steam-pressed pleats ready for quick draping" },
    { id: 3, name: "Hair Extensions Styling", price: 1499, note: "Volume and length padding for braids or waves" },
    { id: 4, name: "Nail Press-On Application", price: 899, note: "Bridal french or nude shimmer finish" }
  ],
  booked_dates: [],
  media: [
    { id: 1, title: "Signature Red Lehenga Bridal", category: "bridal", caption: "Skin-true HD base with soft crimson lip and kundan-pearl jewellery setting.", image_url: "/images/bridal-signature.webp" },
    { id: 2, title: "Classic Red & Emerald Bridal", category: "bridal", caption: "Traditional red bridal glam balanced with emerald kundan layering and braided bun.", image_url: "/images/bridal-classic-red.webp" },
    { id: 3, title: "Rani Pink & Kaleere Bridal", category: "bridal", caption: "Luminous shimmer lids and neat matha patti placement for a bright rani pink lehenga.", image_url: "/images/bridal-rani-pink.webp" },
    { id: 4, title: "Royal Red Profile Bridal", category: "bridal", caption: "Warm bronze eye definition and clean wing liner framed with fresh floral bun.", image_url: "/images/bridal-royal-profile.webp" },
    { id: 5, title: "Dusty Mauve & Pearl Bridal", category: "bridal", caption: "Soft rose-taupe bridal palette paired with layered pearl jewellery and mauve veil.", image_url: "/images/bridal-mauve-pearl.webp" },
    { id: 6, title: "Emerald Velvet Bridal", category: "bridal", caption: "Cool-toned glam eye makeup and matte nude lip paired with emerald velvet drape.", image_url: "/images/bridal-emerald-velvet.webp" },
    { id: 7, title: "Golden Pasa & Nath Look", category: "engagement", caption: "Warm metallic bronze eyeshadow and soft blush for sangeet and nikah portraits.", image_url: "/images/bridal-golden-pasa.webp" },
    { id: 8, title: "Rose Pink Close-Up Bridal", category: "bridal", caption: "Soft lavender-pink shimmer lid with crisp matte rose lip and open wavy styling.", image_url: "/images/bridal-rose-closeup.webp" },
    { id: 9, title: "Maroon Sequin Party Glam", category: "party", caption: "Braided low updo and warm berry eyes for reception and cocktail evenings.", image_url: "/images/party-maroon.webp" }
  ]
};

const state = {
  ...DEFAULT_DATA,
  liveDb: false,
  activeCat: "all",
  lbIdx: 0
};

function esc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function inr(n) {
  return "Rs. " + Number(n || 0).toLocaleString("en-IN");
}

function waUrl(text) {
  const num = String(state.settings.whatsapp_phone || "916307855239").replace(/[^0-9]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

function toast(msg) {
  const host = document.getElementById("toastHost");
  if (!host) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

async function bootstrap() {
  try {
    const res = await fetch("/api/public/bootstrap", { headers: { Accept: "application/json" } });
    if (res.ok) {
      const d = await res.json();
      if (d.settings) state.settings = { ...DEFAULT_DATA.settings, ...d.settings };
      if (Array.isArray(d.plans) && d.plans.length) state.plans = d.plans;
      if (Array.isArray(d.addons) && d.addons.length) state.addons = d.addons;
      if (Array.isArray(d.booked_dates)) state.booked_dates = d.booked_dates;
      if (Array.isArray(d.media) && d.media.length) state.media = d.media;
      state.liveDb = true;
      return;
    }
  } catch {
    // fallback to local preview
  }
  try {
    const raw = JSON.parse(localStorage.getItem(SANDBOX_KEY) || "null");
    if (raw) {
      if (raw.settings) state.settings = { ...DEFAULT_DATA.settings, ...raw.settings };
      if (Array.isArray(raw.plans) && raw.plans.length) state.plans = raw.plans;
      if (Array.isArray(raw.booked_dates)) state.booked_dates = raw.booked_dates;
      if (Array.isArray(raw.media) && raw.media.length) state.media = raw.media;
    }
  } catch {
    // ignore
  }
}

function applySettings() {
  const s = state.settings;
  document.getElementById("offerBar").hidden = !s.promo_enabled;
  document.getElementById("offerText").textContent = s.promo_text;
  document.getElementById("offerCta").textContent = s.promo_cta || "Check Bridal Dates";
  document.getElementById("navBrand").textContent = s.brand_name;
  document.getElementById("navCity").textContent = s.city;
  document.getElementById("drawerBrand").textContent = s.short_name || s.brand_name;
  document.getElementById("heroTagline").textContent = s.tagline;
  document.getElementById("infoAddress").textContent = s.address;
  document.getElementById("infoPhone").textContent = s.display_phone;
  document.getElementById("infoHours").textContent = s.hours_text;
  document.getElementById("footBrand").textContent = s.brand_name;
  document.getElementById("footTag").textContent = s.tagline;
  document.getElementById("footAddr").textContent = s.address;
  document.getElementById("footPhone").textContent = s.display_phone;
  document.getElementById("footBrandCopy").textContent = s.brand_name;
  document.getElementById("footYear").textContent = String(new Date().getFullYear());

  const introMsg = `Namaste ${s.brand_name}, I would like to check bridal / party makeup availability.`;
  document.getElementById("packagesWaBtn").href = waUrl(introMsg);
  document.getElementById("infoWaBtn").href = waUrl(introMsg);
  document.getElementById("infoMapsBtn").href = s.maps_url || "https://maps.google.com/?q=Manhari+Farrukhabad+Uttar+Pradesh";

  const bdHost = document.getElementById("bookedDatesDisplay");
  if (state.booked_dates.length === 0) {
    bdHost.textContent = "Upcoming dates are currently open for advance booking.";
  } else {
    bdHost.textContent = state.booked_dates.map((d) => `${d.event_date} (${d.slot_status})`).join(" | ");
  }
}

function renderLookbook() {
  const host = document.getElementById("lookbookGrid");
  const list = state.media.filter((m) => state.activeCat === "all" || m.category === state.activeCat);
  host.innerHTML = "";
  list.forEach((m) => {
    const realIdx = state.media.indexOf(m);
    const card = document.createElement("article");
    card.className = "look-card";
    card.innerHTML = `
      <div class="look-img-wrap" data-lb="${realIdx}">
        <img src="${esc(m.image_url)}" alt="${esc(m.title)}" loading="lazy">
      </div>
      <div class="look-meta">
        <span class="look-tag">${esc(m.category)}</span>
        <h3 class="look-title">${esc(m.title)}</h3>
        <p class="look-desc">${esc(m.caption)}</p>
      </div>
    `;
    card.querySelector("[data-lb]").addEventListener("click", () => openLightbox(realIdx));
    host.appendChild(card);
  });
}

function renderPlansAndAddons() {
  const pHost = document.getElementById("plansGrid");
  const aHost = document.getElementById("addonsGrid");
  const pSel = document.getElementById("bPlan");
  const aChecks = document.getElementById("bAddonsHost");

  pHost.innerHTML = "";
  pSel.innerHTML = "";
  state.plans.forEach((p) => {
    const card = document.createElement("article");
    card.className = "plan-card" + (p.featured ? " is-featured" : "");
    card.innerHTML = `
      <div class="plan-top">
        <div>
          <span class="eyebrow" style="margin-bottom:4px;">${esc(p.category)} / ${esc(p.duration)}</span>
          <h3 class="h3-title" style="color:var(--ink-on-dark);margin:0;">${esc(p.name)}</h3>
        </div>
        <div class="plan-price tabular">${inr(p.price)}</div>
      </div>
      <p style="margin:0;font-size:var(--fs-14);color:var(--ink-on-dark-muted);">${esc(p.summary)}</p>
      <ul class="plan-list">${(p.includes || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      <div style="margin-top:auto;padding-top:8px;">
        <button type="button" class="btn btn-primary" data-pick-plan="${p.id}" style="width:100%;">Book ${esc(p.name)}</button>
      </div>
    `;
    card.querySelector("[data-pick-plan]").addEventListener("click", () => {
      pSel.value = String(p.id);
      updateEstimate();
      scrollToSection("booking");
    });
    pHost.appendChild(card);

    const opt = document.createElement("option");
    opt.value = String(p.id);
    opt.textContent = `${p.name} — ${inr(p.price)}`;
    if (p.id === 3) opt.selected = true;
    pSel.appendChild(opt);
  });

  aHost.innerHTML = "";
  aChecks.innerHTML = "";
  state.addons.forEach((a) => {
    const box = document.createElement("div");
    box.className = "addon-box";
    box.innerHTML = `<span class="addon-name">${esc(a.name)}</span><span class="addon-price tabular">${inr(a.price)}</span><span class="addon-note">${esc(a.note)}</span>`;
    aHost.appendChild(box);

    const lbl = document.createElement("label");
    lbl.className = "addon-check-lbl";
    lbl.innerHTML = `<input type="checkbox" value="${a.id}" data-addon-cb><span>${esc(a.name)} (${inr(a.price)})</span>`;
    lbl.querySelector("input").addEventListener("change", updateEstimate);
    aChecks.appendChild(lbl);
  });
}

function updateEstimate() {
  const planId = Number(document.getElementById("bPlan").value);
  const plan = state.plans.find((p) => Number(p.id) === planId);
  let total = plan ? Number(plan.price) : 0;
  const parts = plan ? [plan.name] : [];

  document.querySelectorAll("[data-addon-cb]:checked").forEach((cb) => {
    const a = state.addons.find((x) => Number(x.id) === Number(cb.value));
    if (a) {
      total += Number(a.price);
      parts.push(a.name);
    }
  });

  document.getElementById("estSummary").textContent = parts.join(" + ") || "Select a package";
  document.getElementById("estTotal").textContent = inr(total);
}

function checkDateAvailability() {
  const val = document.getElementById("bDate").value;
  const warn = document.getElementById("dateWarning");
  const hit = state.booked_dates.find((d) => d.event_date === val);
  if (hit) {
    warn.hidden = false;
    warn.textContent = hit.slot_status === "booked"
      ? `Note: ${val} is marked Fully Booked (${hit.note || "high bridal demand"}). Send an inquiry to check alternate timing.`
      : `Note: ${val} has Limited Slots remaining (${hit.note || "confirm soon"}).`;
  } else {
    warn.hidden = true;
  }
}

function openLightbox(idx) {
  state.lbIdx = (idx + state.media.length) % state.media.length;
  const item = state.media[state.lbIdx];
  if (!item) return;
  document.getElementById("lbImg").src = item.image_url;
  document.getElementById("lbImg").alt = item.title;
  document.getElementById("lbTitle").textContent = item.title;
  document.getElementById("lbCaption").textContent = item.caption;
  const m = document.getElementById("lightboxModal");
  m.classList.add("is-open");
  m.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const m = document.getElementById("lightboxModal");
  m.classList.remove("is-open");
  m.setAttribute("aria-hidden", "true");
}

function scrollToSection(id) {
  const drawer = document.getElementById("mobileDrawer");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.getElementById("menuBtn")?.setAttribute("aria-expanded", "false");

  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  document.querySelectorAll(".nav-link[data-scroll]").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.scroll === id);
  });
}

async function boot() {
  // Keep --header-h synced dynamically so sticky header + 15% offer strip never overlap content
  if (typeof ResizeObserver !== "undefined") {
    const hdr = document.getElementById("siteHeader");
    const ro = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--header-h", Math.round(hdr.getBoundingClientRect().height) + "px");
    });
    ro.observe(hdr);
  }

  await bootstrap();
  applySettings();
  renderLookbook();
  renderPlansAndAddons();
  updateEstimate();

  const dateEl = document.getElementById("bDate");
  const nextWeek = new Date(Date.now() + 7 * 86400000);
  dateEl.value = nextWeek.toISOString().slice(0, 10);
  dateEl.min = new Date().toISOString().slice(0, 10);
  dateEl.addEventListener("change", checkDateAvailability);

  document.getElementById("bPlan").addEventListener("change", updateEstimate);

  document.querySelectorAll("[data-scroll]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection(el.dataset.scroll);
    });
  });

  document.querySelectorAll("[data-open-look]").forEach((el) => {
    el.addEventListener("click", () => openLightbox(Number(el.dataset.openLook)));
  });

  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCat = btn.dataset.cat;
      document.querySelectorAll("[data-cat]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderLookbook();
    });
  });

  document.getElementById("menuBtn").addEventListener("click", () => {
    const d = document.getElementById("mobileDrawer");
    const open = d.classList.toggle("is-open");
    d.setAttribute("aria-hidden", String(!open));
    document.getElementById("menuBtn").setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => {
      document.getElementById("mobileDrawer").classList.remove("is-open");
      document.getElementById("mobileDrawer").setAttribute("aria-hidden", "true");
    });
  });

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => openLightbox(state.lbIdx - 1));
  document.getElementById("lbNext").addEventListener("click", () => openLightbox(state.lbIdx + 1));
  document.getElementById("lightboxModal").addEventListener("click", (e) => { if (e.target.id === "lightboxModal") closeLightbox(); });
  window.addEventListener("keydown", (e) => {
    if (!document.getElementById("lightboxModal").classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") openLightbox(state.lbIdx + 1);
    if (e.key === "ArrowLeft") openLightbox(state.lbIdx - 1);
  });

  document.getElementById("bookingForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("bName").value.trim();
    const phone = document.getElementById("bPhone").value.trim();
    const eventDate = document.getElementById("bDate").value;
    const eventType = document.getElementById("bEventType").value;
    const planId = Number(document.getElementById("bPlan").value);
    const notes = document.getElementById("bNotes").value.trim();
    const addonIds = Array.from(document.querySelectorAll("[data-addon-cb]:checked")).map((x) => Number(x.value));

    if (name.length < 2 || phone.replace(/[^0-9]/g, "").length < 10 || !eventDate) {
      toast("Enter your name, 10-digit WhatsApp number, and event date.");
      return;
    }

    const plan = state.plans.find((p) => Number(p.id) === planId);
    const chosenAddons = state.addons.filter((a) => addonIds.includes(Number(a.id)));
    let total = (plan ? plan.price : 0) + chosenAddons.reduce((s, a) => s + Number(a.price), 0);
    let refCode = "GLM-" + Math.random().toString(16).slice(2, 8).toUpperCase();

    const btn = document.getElementById("bSubmitBtn");
    btn.disabled = true;
    btn.textContent = "Saving Inquiry...";

    try {
      if (state.liveDb) {
        const res = await fetch("/api/public/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ customer_name: name, phone, event_date: eventDate, event_type: eventType, plan_id: planId, addon_ids: addonIds, notes })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Booking failed.");
        refCode = data.ref_code || refCode;
        if (typeof data.estimated_total === "number") total = data.estimated_total;
      } else {
        const raw = JSON.parse(localStorage.getItem(SANDBOX_KEY) || "{}");
        const list = Array.isArray(raw.bookings) ? raw.bookings : [];
        list.unshift({ id: Date.now(), ref_code: refCode, customer_name: name, phone, event_date: eventDate, event_type: eventType, plan_name: plan?.name || "", addons: chosenAddons, estimated_total: total, notes, status: "pending" });
        raw.bookings = list;
        localStorage.setItem(SANDBOX_KEY, JSON.stringify(raw));
      }

      const msg = [
        `Namaste ${state.settings.brand_name}, I would like to book ${eventType} (Ref: ${refCode}).`,
        `Name: ${name}`,
        `Date: ${eventDate}`,
        plan ? `Package: ${plan.name} (${inr(plan.price)})` : "",
        chosenAddons.length ? `Add-ons: ${chosenAddons.map((a) => a.name).join(", ")}` : "",
        `Estimated Total: ${inr(total)}`,
        notes ? `Notes: ${notes}` : ""
      ].filter(Boolean).join("\n");

      const url = waUrl(msg);
      document.getElementById("bRefLabel").textContent = `Saved • Ref ${refCode} • ${inr(total)}`;
      document.getElementById("bWaFollowLink").href = url;
      document.getElementById("bSuccessBox").hidden = false;
      window.open(url, "_blank", "noopener");
      toast("Booking inquiry saved!");
    } catch (err) {
      toast(err.message || "Could not save booking.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Confirm Inquiry & Open WhatsApp";
    }
  });
}

boot();

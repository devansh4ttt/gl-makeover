/* ==========================================================================
   Gorgeous Look Makeover (G L Makeover) - Atelier Admin Panel (v2.3)
   Strict 8-Step Type Scale & 8px Grid Classes (Zero Inline Font/Gap Drift)
   ========================================================================== */

import { mountAdminVanitySphere3D } from './scene3d.js?v=8';

const SLOT_LABELS = {
  home_hero: 'Home Hero & 3D Vanity',
  home_signature: 'Home Oval Signature Look',
  about_atelier: 'About Us Studio Photo',
  gallery: 'Bridal Lookbook'
};

const LOOK_CATEGORIES = [
  'HD Bridal',
  'Airbrush Bridal',
  'Reception Glam',
  'Engagement & Party',
  'Hairstyling & Draping',
  'Atelier'
];

const LEAD_STATUSES = [
  { id: 'new', label: 'New' },
  { id: 'trial', label: 'Trial / Called' },
  { id: 'advance', label: 'Advance Paid' },
  { id: 'completed', label: 'Completed' }
];

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatINR(n) {
  return '₹' + Math.round(Number(n || 0)).toLocaleString('en-IN');
}

function formatTs(ms) {
  if (!ms) return '-';
  const d = new Date(Number(ms));
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

async function apiFetch(url, options = {}) {
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(), 10000) : 0;
  const opts = {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    signal: controller ? controller.signal : undefined,
    ...options
  };
  let res;
  try {
    res = await fetch(url, opts);
  } catch (err) {
    throw new Error(
      err && err.name === 'AbortError'
        ? 'Request timed out. Check connection and try again.'
        : 'Network error. Please try again.'
    );
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
  let data = {};
  try {
    data = await res.json();
  } catch (_) {}
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

async function compressImageFile(file) {
  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read the selected image file.'));
      el.src = bitmapUrl;
    });

    const maxEdge = 1200;
    let w = img.naturalWidth || img.width;
    let h = img.naturalHeight || img.height;
    if (w > maxEdge || h > maxEdge) {
      if (w >= h) {
        h = Math.round((h * maxEdge) / w);
        w = maxEdge;
      } else {
        w = Math.round((w * maxEdge) / h);
        h = maxEdge;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);

    let mime = 'image/webp';
    let dataUrl = canvas.toDataURL(mime, 0.8);
    if (!dataUrl.startsWith('data:image/webp')) {
      mime = 'image/jpeg';
      dataUrl = canvas.toDataURL(mime, 0.8);
    }

    let quality = 0.72;
    while (dataUrl.length > 320000 && quality >= 0.42) {
      dataUrl = canvas.toDataURL(mime, quality);
      quality -= 0.1;
    }

    if (dataUrl.length > 360000) {
      canvas.width = Math.round(w * 0.75);
      canvas.height = Math.round(h * 0.75);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      dataUrl = canvas.toDataURL(mime, 0.72);
    }

    const kb = Math.round((dataUrl.length * 3) / 4 / 1024);
    return { dataUrl, kb, width: canvas.width, height: canvas.height };
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

function showAdminToast(message) {
  let el = document.getElementById('gl-admin-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'gl-admin-toast';
    el.className = 'admin-toast liquid-glass has-refract';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.hidden = false;
  clearTimeout(el._t);
  el._t = setTimeout(() => {
    el.hidden = true;
  }, 3400);
}

function attachHoldToConfirm(container, selector, onConfirmed, signal) {
  const HOLD_MS = 820;
  let activeBtn = null;
  let timerId = 0;
  let startedAt = 0;

  function cancelHold(showHint = false) {
    const elapsed = startedAt ? performance.now() - startedAt : 0;
    if (timerId) {
      clearTimeout(timerId);
      timerId = 0;
    }
    if (activeBtn) {
      activeBtn.classList.remove('is-holding');
      if (showHint && elapsed > 30 && elapsed < HOLD_MS) {
        showAdminToast('Hold button for 1 second to confirm removal.');
      }
      activeBtn = null;
    }
    startedAt = 0;
  }

  function startHold(btn) {
    if (btn.disabled) return;
    cancelHold(false);
    activeBtn = btn;
    startedAt = performance.now();
    btn.classList.add('is-holding');
    timerId = setTimeout(async () => {
      const target = activeBtn;
      activeBtn = null;
      timerId = 0;
      startedAt = 0;
      if (!target) return;
      target.classList.remove('is-holding');
      target.disabled = true;
      await onConfirmed(target);
    }, HOLD_MS);
  }

  container.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const btn = e.target.closest(selector);
    if (!btn) return;
    startHold(btn);
  }, { signal });
  container.addEventListener('pointerup', () => cancelHold(true), { signal });
  container.addEventListener('pointerleave', () => cancelHold(false), { signal });
  container.addEventListener('pointercancel', () => cancelHold(false), { signal });
  container.addEventListener('keydown', (e) => {
    if (e.repeat || (e.key !== ' ' && e.key !== 'Enter')) return;
    const btn = e.target.closest(selector);
    if (!btn) return;
    e.preventDefault();
    startHold(btn);
  }, { signal });
  container.addEventListener('keyup', () => cancelHold(true), { signal });
  container.addEventListener('blur', () => cancelHold(false), { capture: true, signal });
  if (signal) {
    signal.addEventListener('abort', () => cancelHold(false), { once: true });
  }
}

function bindLiquidSwitch(btn, { initial = false, onChange } = {}, signal) {
  let checked = Boolean(initial);
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startPx = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0;
  let lastPointerToggleAt = 0;
  const maxTravel = 28;
  const fill = btn.querySelector('.lg-switch-fill');

  function sync(next, emit = false) {
    checked = Boolean(next);
    btn.classList.toggle('is-on', checked);
    btn.setAttribute('aria-checked', String(checked));
    btn.style.removeProperty('--sw-x');
    btn.style.removeProperty('--sw-sx');
    btn.style.removeProperty('--sw-sy');
    if (fill) fill.style.removeProperty('transform');
    if (emit && typeof onChange === 'function') onChange(checked);
  }

  sync(checked, false);

  btn.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    moved = false;
    startX = lastX = e.clientX;
    lastT = performance.now();
    velocity = 0;
    startPx = checked ? maxTravel : 0;
    btn.classList.add('is-pressing');
    if (btn.setPointerCapture) {
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    }
  }, { signal });

  btn.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) {
      moved = true;
      btn.classList.add('is-dragging');
    }
    if (!moved) return;
    const now = performance.now();
    velocity = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX;
    lastT = now;
    const clamped = Math.max(0, Math.min(maxTravel, startPx + dx));
    const stretch = Math.min(0.26, Math.abs(velocity) * 0.16 + 0.14);
    btn.style.setProperty('--sw-x', `${clamped.toFixed(1)}px`);
    btn.style.setProperty('--sw-sx', (1 + stretch).toFixed(3));
    btn.style.setProperty('--sw-sy', (1 - stretch * 0.44).toFixed(3));
    if (fill) fill.style.transform = `scaleX(${(clamped / maxTravel).toFixed(3)})`;
  }, { signal });

  const finishDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    lastPointerToggleAt = performance.now();
    btn.classList.remove('is-pressing', 'is-dragging');
    if (!moved) {
      sync(!checked, true);
      return;
    }
    const dx = e.clientX - startX;
    const pos = Math.max(0, Math.min(maxTravel, startPx + dx));
    const commitOn = Math.abs(velocity) > 0.35 ? velocity > 0 : pos >= maxTravel * 0.5;
    sync(commitOn, commitOn !== checked);
  };

  btn.addEventListener('pointerup', finishDrag, { signal });
  btn.addEventListener('pointercancel', () => {
    dragging = false;
    btn.classList.remove('is-pressing', 'is-dragging');
    sync(checked, false);
  }, { signal });

  btn.addEventListener('click', () => {
    if (performance.now() - lastPointerToggleAt < 320) return;
    sync(!checked, true);
  }, { signal });

  btn.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      lastPointerToggleAt = performance.now();
      sync(!checked, true);
    } else if (e.key === 'ArrowRight' && !checked) {
      e.preventDefault();
      lastPointerToggleAt = performance.now();
      sync(true, true);
    } else if (e.key === 'ArrowLeft' && checked) {
      e.preventDefault();
      lastPointerToggleAt = performance.now();
      sync(false, true);
    }
  }, { signal });

  return { set: (val) => sync(val, false), get: () => checked };
}

export async function mountAdminApp(rootEl, { onDataChanged } = {}) {
  const cleanups = [];
  let sphereCtrl = null;
  let state = null;
  let activeTab = 'analytics';
  let editingPlanId = null;
  let editingAddonId = null;
  let editingMediaId = null;
  let pendingImageData = '';
  let mediaSlotFilter = 'all';
  let leadStatusFilter = 'all';
  let prefillDateDraft = null;
  let tabAbort = null;
  let shellAbort = null;

  function resetTabSignal() {
    if (tabAbort) tabAbort.abort();
    tabAbort = new AbortController();
    return tabAbort.signal;
  }

  function resetShellSignal() {
    if (shellAbort) shellAbort.abort();
    shellAbort = new AbortController();
    return shellAbort.signal;
  }

  function disposeSphere() {
    if (sphereCtrl) {
      sphereCtrl.dispose();
      sphereCtrl = null;
    }
  }
  cleanups.push(() => {
    if (tabAbort) tabAbort.abort();
    if (shellAbort) shellAbort.abort();
    delete rootEl._switchAdminTab;
    disposeSphere();
  });

  function renderLoginView(errMsg = '', adminConfigured = true) {
    if (tabAbort) tabAbort.abort();
    if (shellAbort) shellAbort.abort();
    delete rootEl._switchAdminTab;
    disposeSphere();
    rootEl.innerHTML = `
      <section class="admin-login-wrap">
        <div class="admin-login-card">
          <span class="live-status-pill">
            <span>Gorgeous Look Atelier Control</span>
          </span>
          <h1>Atelier Admin Sign In</h1>
          <p>Sign in with your studio password to manage makeup packages, add-ons, booked bridal dates, live offers, lookbook photos, and incoming inquiries.</p>
          ${
            !adminConfigured
              ? `<div class="field-error err-light mb-2">Set the <strong>ADMIN_PASSWORD</strong> secret in Cloudflare Worker Settings to enable sign-in.</div>`
              : ''
          }
          <form id="adm-login-form" novalidate>
            <div class="form-block mb-2">
              <label class="form-label t-light" for="adm-pass">Admin Password</label>
              <input class="dark-input" id="adm-pass" type="password" autocomplete="current-password" placeholder="Enter studio password" required />
            </div>
            <div id="adm-login-err" class="field-error err-light mb-2">${esc(errMsg)}</div>
            <button type="submit" class="btn btn-rosegold full-w" id="adm-login-btn">Sign In to Admin Panel</button>
          </form>
          <div class="mt-2 text-center">
            <a href="#/" class="t-sm t-taupe link-underline">Return to Public Website</a>
          </div>
        </div>
      </section>
    `;

    const form = rootEl.querySelector('#adm-login-form');
    const passInput = rootEl.querySelector('#adm-pass');
    const errEl = rootEl.querySelector('#adm-login-err');
    const btn = rootEl.querySelector('#adm-login-btn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pw = passInput.value;
      if (!pw) {
        errEl.textContent = 'Please enter your admin password.';
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Verifying...';
      errEl.textContent = '';
      try {
        await apiFetch('/api/v1/makeover-auth/login', {
          method: 'POST',
          body: JSON.stringify({ password: pw })
        });
        await loadAndRenderDashboard();
      } catch (err) {
        errEl.textContent = err.message || 'Sign in failed.';
        btn.disabled = false;
        btn.textContent = 'Sign In to Admin Panel';
        passInput.value = '';
        passInput.focus();
      }
    });
  }

  async function loadAndRenderDashboard() {
    try {
      state = await apiFetch('/api/v1/makeover-cms/overview');
    } catch (err) {
      if (String(err.message).toLowerCase().includes('unauthorized')) {
        renderLoginView('Your session ended. Please sign in again.');
        return;
      }
      showAdminToast(err.message);
      return;
    }

    if (typeof onDataChanged === 'function') onDataChanged();
    renderDashboardShell();
  }

  function renderDashboardShell() {
    const { analytics, plans, offer, bookedDates, media, recentBookings } = state;
    const trendingPlan = plans.find((p) => p.id === analytics.trendingPlanId) || plans[0];

    const tabs = [
      { id: 'analytics', label: `Analytics & Brides (${recentBookings.length})` },
      { id: 'plans', label: `Packages (${plans.length})` },
      { id: 'offer', label: offer.active ? `Offer (${offer.percent}%) & Add-Ons` : 'Offer & Add-Ons' },
      { id: 'dates', label: `Slot Calendar (${bookedDates.length})` },
      { id: 'media', label: `Lookbook (${media.length})` },
      { id: 'reviews', label: 'Reviews & Studio' }
    ];

    rootEl.innerHTML = `
      <section class="admin-hero">
        <div class="container admin-hero-grid">
          <div>
            <div class="live-status-pill">
                <span>Gorgeous Look Atelier Connected - Secure Session</span>
            </div>
            <h1 class="display-lg">Makeover Command Center</h1>
            <p class="t-taupe mt-1 mb-3">
              Update bridal makeup packages, launch seasonal offers, mark busy wedding dates, upload fresh bride photos from your phone, and manage every inquiry in one place.
            </p>
            <div class="flex-row">
              <a class="btn btn-rosegold btn-sm" href="#/" target="_blank" rel="noopener noreferrer">Open Live Site</a>
              <button type="button" class="btn btn-ghost-dark btn-sm" id="adm-refresh-btn">Refresh Data</button>
              <button type="button" class="btn btn-ghost-dark btn-sm" id="adm-logout-btn">Sign Out All Devices</button>
            </div>
          </div>

          <div class="sphere-stage" id="admin-sphere-stage">
            <div class="sphere-fallback-rings" aria-hidden="true">
              <div class="sphere-fallback-inner"></div>
            </div>
            <div class="sphere-canvas-host" id="admin-sphere-host" aria-label="Interactive 3D vanity activity sphere - drag to spin"></div>
            <div class="sphere-caption">
              <span>Atelier Activity Sphere</span>
              <span>Drag to spin</span>
            </div>
          </div>
        </div>
      </section>

      <section class="admin-shell">
        <div class="container">
          <div class="admin-toolbar">
            <div class="segmented-control" id="admin-tabs" role="tablist" aria-label="Admin sections">
              <span class="seg-indicator is-liquid-lens" id="admin-tab-ind" aria-hidden="true"></span>
              ${tabs
                .map(
                  (t) =>
                    `<button type="button" role="tab" aria-selected="${t.id === activeTab}" class="seg-btn ${t.id === activeTab ? 'is-active' : ''}" data-adm-tab="${t.id}">${esc(t.label)}</button>`
                )
                .join('')}
            </div>
            <div class="t-sm t-muted">
              Trending: <strong class="t-mulberry">${esc(trendingPlan ? trendingPlan.name : '-')}</strong> | Top Look: <strong class="t-ink">${esc(analytics.topLookStyle || 'HD Bridal')}</strong>
            </div>
          </div>

          <div id="admin-tab-body"></div>
        </div>
      </section>
    `;

    const sphereHost = rootEl.querySelector('#admin-sphere-host');
    const activityScore = analytics.totalBookings * 3 + Math.min(20, analytics.totalViews * 0.2);
    disposeSphere();
    mountAdminVanitySphere3D(sphereHost, activityScore).then((ctrl) => {
      if (!document.body.contains(sphereHost)) {
        ctrl.dispose();
        return;
      }
      sphereCtrl = ctrl;
      if (ctrl.supported) {
        const fb = rootEl.querySelector('.sphere-fallback-rings');
        if (fb) fb.style.display = 'none';
      }
    });

    const shellSignal = resetShellSignal();
    const tabWrap = rootEl.querySelector('#admin-tabs');
    const tabInd = rootEl.querySelector('#admin-tab-ind');
    const tabBtns = Array.from(tabWrap.querySelectorAll('.seg-btn'));
    let admStretchTimer = 0;
    const reducedM = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const posTabInd = (animateStretch = false) => {
      const act = tabWrap.querySelector('.seg-btn.is-active');
      if (!act) return;
      if (animateStretch && !reducedM) {
        tabInd.classList.add('is-stretching');
        if (admStretchTimer) clearTimeout(admStretchTimer);
        admStretchTimer = setTimeout(() => {
          admStretchTimer = 0;
          tabInd.classList.remove('is-stretching');
        }, 240);
      }
      tabInd.style.width = `${act.offsetWidth}px`;
      tabInd.style.transform = `translate3d(${act.offsetLeft}px, 0, 0)`;
    };
    requestAnimationFrame(() => posTabInd(false));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (!shellSignal.aborted) posTabInd(false); });
    }
    window.addEventListener('resize', () => posTabInd(false), { passive: true, signal: shellSignal });
    shellSignal.addEventListener('abort', () => { if (admStretchTimer) clearTimeout(admStretchTimer); }, { once: true });

    function switchAdminTab(nextTab) {
      activeTab = nextTab;
      tabBtns.forEach((b) => {
        const on = b.dataset.admTab === nextTab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      posTabInd(true);
      renderActiveTab();
    }
    rootEl._switchAdminTab = switchAdminTab;

    tabWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-adm-tab]');
      if (!btn) return;
      switchAdminTab(btn.dataset.admTab);
    }, { signal: shellSignal });

    tabWrap.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const idx = tabBtns.findIndex((b) => b.classList.contains('is-active'));
      const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabBtns.length) % tabBtns.length;
      switchAdminTab(tabBtns[nextIdx].dataset.admTab);
      tabBtns[nextIdx].focus();
    }, { signal: shellSignal });

    rootEl.querySelector('#adm-refresh-btn').addEventListener('click', async () => {
      showAdminToast('Refreshing live studio data...');
      await loadAndRenderDashboard();
    });

    rootEl.querySelector('#adm-logout-btn').addEventListener('click', async () => {
      try {
        await apiFetch('/api/v1/makeover-auth/logout', { method: 'POST', body: '{}' });
      } catch (_) {}
      showAdminToast('Signed out from all devices.');
      renderLoginView('');
    });

    renderActiveTab();
  }

  function renderActiveTab() {
    const body = rootEl.querySelector('#admin-tab-body');
    if (!body) return;
    const signal = resetTabSignal();
    if (activeTab === 'analytics') renderAnalyticsTab(body, signal);
    else if (activeTab === 'plans') renderPlansTab(body, signal);
    else if (activeTab === 'offer') renderOfferAddonsTab(body, signal);
    else if (activeTab === 'dates') renderDatesTab(body, signal);
    else if (activeTab === 'media') renderMediaTab(body, signal);
    else if (activeTab === 'reviews') renderReviewsSettingsTab(body, signal);
  }

  function renderAnalyticsTab(container, signal) {
    const { analytics, plans, offer, recentBookings } = state;
    const trendingPlan = plans.find((p) => p.id === analytics.trendingPlanId) || plans[0];
    const maxViews = Math.max(1, ...plans.map((p) => p.views));

    const statusCounts = { all: recentBookings.length, new: 0, trial: 0, advance: 0, completed: 0 };
    for (const b of recentBookings) {
      if (statusCounts[b.status] != null) statusCounts[b.status] += 1;
    }
    const visibleBookings = leadStatusFilter === 'all'
      ? recentBookings
      : recentBookings.filter((b) => b.status === leadStatusFilter);

    const barsHtml = plans
      .map((p) => {
        const isTrend = p.id === analytics.trendingPlanId;
        const rate = p.views > 0 ? Math.round((p.bookings / p.views) * 100) : 0;
        const viewPct = Math.max(4, Math.round((p.views / maxViews) * 100));
        const bookPct = Math.min(viewPct, Math.round((p.bookings / maxViews) * 100));
        return `
          <div class="bar-row">
            <div class="bar-row-top">
              <strong>
                ${esc(p.name)}
                ${isTrend ? ' <span class="badge-trending">Most Trending</span>' : ''}
              </strong>
              <span class="t-muted">
                <strong>${p.views}</strong> visits | <strong class="t-mulberry">${p.bookings}</strong> booked (${rate}% conv.)
              </span>
            </div>
            <div class="bar-track" aria-hidden="true">
              <div class="bar-fill-book" data-bar-w="${bookPct}"></div>
              <div class="bar-fill-views" data-bar-w="${Math.max(0, viewPct - bookPct)}"></div>
            </div>
          </div>`;
      })
      .join('');

    const filterBtnsHtml = [
      { id: 'all', label: 'All' },
      ...LEAD_STATUSES
    ]
      .map(
        (st) => `
        <button type="button" class="lead-filter-btn ${leadStatusFilter === st.id ? 'is-active' : ''}" data-lead-filter="${st.id}" aria-pressed="${leadStatusFilter === st.id}">
          <span>${esc(st.label)}</span>
          <span class="lead-count-pill">${statusCounts[st.id] || 0}</span>
        </button>`
      )
      .join('');

    const leadsHtml = visibleBookings.length
      ? `
        <div class="table-scroll">
          <table class="bookings-table">
            <thead>
              <tr>
                <th>Bride / Client</th>
                <th>Package, Siders &amp; Quote</th>
                <th>Date, Ready-By &amp; Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${visibleBookings
                .map((b) => {
                  const cleanPhone = String(b.customer_phone || '').replace(/[^0-9]/g, '');
                  const replyLink = cleanPhone.length >= 10
                    ? `https://wa.me/${cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone}?text=${encodeURIComponent(`Namaste ${b.customer_name}, thank you for contacting Gorgeous Look Makeover regarding ${b.plan_name} on ${b.event_date}. Let us finalize your Ready-By timing.`)}`
                    : '';
                  const noteDraft = `${b.customer_name} - ${b.plan_name}${Number(b.sider_count) > 0 ? ` (+${b.sider_count} siders)` : ''}`;
                  return `
                    <tr>
                      <td>
                        <strong>${esc(b.customer_name)}</strong>
                        ${b.customer_phone ? `<div class="t-xs t-muted">${esc(b.customer_phone)}</div>` : ''}
                        <div class="t-xs t-muted">${formatTs(b.created_at)}</div>
                      </td>
                      <td>
                        <strong>${esc(b.plan_name)}</strong>
                        <div class="t-sm t-mulberry t-bold">${formatINR(b.quoted_price)}</div>
                        ${Number(b.sider_count) > 0 ? `<div class="t-xs t-sage t-semi">+ ${b.sider_count} Family Sider(s)</div>` : ''}
                        ${b.addon_names ? `<div class="t-xs t-muted">+ ${esc(b.addon_names)}</div>` : ''}
                        ${b.offer_applied ? `<div class="t-xs t-sage">${esc(b.offer_applied)}</div>` : ''}
                      </td>
                      <td>
                        <strong>${esc(b.event_date)} - ${esc(b.event_type)}</strong>
                        <div class="t-xs t-muted">Ready by ${esc(b.ready_time)} (${esc(b.event_shift)})</div>
                        <div class="t-xs t-ink">${esc(b.service_mode)}${b.venue ? ` - ${esc(b.venue)}` : ''}</div>
                        ${b.notes ? `<div class="t-xs t-muted">${esc(b.notes)}</div>` : ''}
                      </td>
                      <td>
                        <select class="text-input status-select" data-status-booking="${b.id}" aria-label="Status for ${esc(b.customer_name)}">
                          ${LEAD_STATUSES.map((st) => `<option value="${st.id}" ${b.status === st.id ? 'selected' : ''}>${st.label}</option>`).join('')}
                        </select>
                      </td>
                      <td>
                        <div class="flex-row">
                          ${replyLink ? `<a class="btn btn-sage btn-sm" href="${replyLink}" target="_blank" rel="noopener noreferrer">Reply</a>` : ''}
                          <button type="button" class="btn btn-ghost-light btn-sm" data-block-date="${esc(b.event_date)}" data-block-note="${esc(noteDraft)}">Mark Date</button>
                          <button type="button" class="btn btn-danger btn-sm hold-confirm-btn" data-del-booking="${b.id}" aria-label="Hold to delete inquiry for ${esc(b.customer_name)}"><span class="hold-fill" aria-hidden="true"></span><span class="hold-label">Hold to Delete</span></button>
                        </div>
                      </td>
                    </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>`
      : recentBookings.length
        ? `<div class="empty-state-box">
             <h3>No inquiries in this stage</h3>
             <p>Switch back to All to inspect all ${recentBookings.length} logged bridal slot inquiries.</p>
             <button type="button" class="btn btn-primary btn-sm" data-lead-filter="all">Show All Inquiries</button>
           </div>`
        : `<div class="empty-state-box">
             <h3>No bridal inquiries logged yet</h3>
             <p>Whenever a bride checks a date and taps Book Slot on WhatsApp, her details appear here automatically.</p>
           </div>`;

    container.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Package Visits</div>
          <div class="kpi-value">${analytics.totalViews.toLocaleString('en-IN')}</div>
          <div class="kpi-sub">Unique visitor views across packages</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Bridal Inquiries</div>
          <div class="kpi-value">${analytics.totalBookings.toLocaleString('en-IN')}</div>
          <div class="kpi-sub">${analytics.conversionRate}% conversion - ${offer.active ? `${offer.percent}% offer on` : 'Standard pricing'}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Most Viewed Look</div>
          <div class="kpi-value-sm">${esc(analytics.topLookStyle || 'HD Bridal')}</div>
          <div class="kpi-sub">Top lookbook filter tapped</div>
        </div>
        <div class="kpi-card is-highlight">
          <div class="kpi-label">Most Trending Package</div>
          <div class="kpi-value-sm">${esc(trendingPlan ? trendingPlan.name : '-')}</div>
          <div class="kpi-sub">${trendingPlan ? `${trendingPlan.views} visits | ${trendingPlan.bookings} booked` : ''}</div>
        </div>
      </div>

      <div class="admin-panel-card">
        <div class="admin-panel-head">
          <h2>Makeup Package Performance</h2>
          <span class="t-xs t-muted">Mulberry = Booked | Espresso = Visits</span>
        </div>
        <div class="bar-list">${barsHtml}</div>
      </div>

      <div class="admin-panel-card">
        <div class="admin-panel-head">
          <h2>Incoming Bridal Slot Inquiries</h2>
          <span class="t-sm t-muted tabular">${visibleBookings.length} of ${recentBookings.length} shown</span>
        </div>
        ${recentBookings.length ? `<div class="lead-filter-bar" role="group" aria-label="Filter inquiries by status">${filterBtnsHtml}</div>` : ''}
        ${leadsHtml}
      </div>
    `;

    container.querySelectorAll('[data-bar-w]').forEach((el) => {
      el.style.width = `${el.dataset.barW}%`;
    });

    container.addEventListener('change', async (e) => {
      const sel = e.target.closest('[data-status-booking]');
      if (!sel) return;
      const nextStatus = sel.value;
      const targetId = Number(sel.dataset.statusBooking);
      try {
        await apiFetch(`/api/v1/makeover-cms/bookings/${targetId}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: nextStatus })
        });
        const rec = state.recentBookings.find((x) => Number(x.id) === targetId);
        if (rec) rec.status = nextStatus;
        showAdminToast(`Lead updated to ${nextStatus}.`);
        renderActiveTab();
      } catch (err) {
        showAdminToast(err.message);
      }
    }, { signal });

    container.addEventListener('click', (e) => {
      const flt = e.target.closest('[data-lead-filter]');
      if (flt) {
        leadStatusFilter = flt.dataset.leadFilter;
        renderActiveTab();
        return;
      }
      const blk = e.target.closest('[data-block-date]');
      if (blk) {
        prefillDateDraft = {
          event_date: blk.dataset.blockDate || '',
          note: blk.dataset.blockNote || ''
        };
        if (typeof rootEl._switchAdminTab === 'function') {
          rootEl._switchAdminTab('dates');
          showAdminToast(`Loaded ${prefillDateDraft.event_date} into Slot Calendar.`);
        }
      }
    }, { signal });

    attachHoldToConfirm(container, '[data-del-booking]', async (delBtn) => {
      try {
        await apiFetch(`/api/v1/makeover-cms/bookings/${delBtn.dataset.delBooking}`, { method: 'DELETE' });
        showAdminToast('Lead removed.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        delBtn.disabled = false;
      }
    }, signal);
  }

  function renderPlansTab(container, signal) {
    const { plans } = state;
    const editing = editingPlanId ? plans.find((p) => p.id === editingPlanId) : null;

    container.innerHTML = `
      <div class="admin-split">
        <div class="admin-panel-card">
          <div class="admin-panel-head">
            <h2>${editing ? 'Edit Makeup Package' : 'Add New Makeup Package'}</h2>
            ${editing ? '<button type="button" class="btn btn-ghost-light btn-sm" id="plan-cancel-edit">Add New Instead</button>' : ''}
          </div>
          <form id="adm-plan-form">
            <div class="form-block mb-2">
              <label class="form-label" for="pf-name">Package Name *</label>
              <input class="text-input" id="pf-name" required value="${esc(editing ? editing.name : '')}" placeholder="e.g. Royal Bridal Package" />
            </div>
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="pf-price">Base Price (₹) *</label>
                <input class="text-input" id="pf-price" type="number" min="500" max="1000000" required value="${esc(editing ? editing.price : '')}" placeholder="15999" />
              </div>
              <div>
                <label class="form-label" for="pf-order">Display Order</label>
                <input class="text-input" id="pf-order" type="number" min="1" max="99" value="${esc(editing ? editing.sort_order : plans.length + 1)}" />
              </div>
            </div>
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="pf-dur">Prep Duration *</label>
                <input class="text-input" id="pf-dur" required value="${esc(editing ? editing.duration : '')}" placeholder="3.5 Hours Prep" />
              </div>
              <div>
                <label class="form-label" for="pf-finish">Skin Finish *</label>
                <input class="text-input" id="pf-finish" required value="${esc(editing ? editing.finish_scope : '')}" placeholder="Silicone Airbrush Finish" />
              </div>
            </div>
            <div class="form-block mb-2">
              <label class="form-label" for="pf-desc">Short Description *</label>
              <textarea class="text-area" id="pf-desc" required placeholder="Describe the look, finish, and occasion">${esc(editing ? editing.tagline : '')}</textarea>
            </div>
            <div class="form-block mb-3">
              <label class="form-label" for="pf-deliv">Included Services (One item per line) *</label>
              <textarea class="text-area" id="pf-deliv" required placeholder="Skin prep and custom undertone base&#10;Mink-effect lashes and colored lenses&#10;Bridal floral bun and double dupatta draping">${esc(editing ? editing.deliverables.join('\n') : '')}</textarea>
            </div>
            <button type="submit" class="btn btn-primary" id="pf-submit">${editing ? 'Save Package Changes' : 'Publish New Package'}</button>
          </form>
        </div>

        <div class="admin-panel-card">
          <div class="admin-panel-head">
            <h2>Active Website Packages</h2>
            <span class="t-sm t-muted">Changes publish live</span>
          </div>
          <div class="cms-list">
            ${plans
              .map(
                (p) => `
                <div class="cms-item">
                  <div>
                    <strong class="t-base">${esc(p.name)}</strong>
                    <div class="t-sm t-mulberry t-bold">${formatINR(p.price)} - ${esc(p.duration)}</div>
                    <div class="t-xs t-muted">${p.views} visits | ${p.bookings} booked | ${p.deliverables.length} inclusions</div>
                  </div>
                  <div class="cms-item-actions">
                    <button type="button" class="btn btn-ghost-light btn-sm" data-edit-plan="${esc(p.id)}">Edit</button>
                    <button type="button" class="btn btn-danger btn-sm hold-confirm-btn" data-del-plan="${esc(p.id)}" aria-label="Hold to delete package"><span class="hold-fill" aria-hidden="true"></span><span class="hold-label">Hold to Delete</span></button>
                  </div>
                </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    const cancelBtn = container.querySelector('#plan-cancel-edit');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        editingPlanId = null;
        renderActiveTab();
      });
    }

    container.querySelector('#adm-plan-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = container.querySelector('#pf-submit');
      const deliverables = container
        .querySelector('#pf-deliv')
        .value.split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving...';
      try {
        await apiFetch('/api/v1/makeover-cms/plans', {
          method: 'POST',
          body: JSON.stringify({
            id: editing ? editing.id : undefined,
            name: container.querySelector('#pf-name').value.trim(),
            price: Number(container.querySelector('#pf-price').value),
            sort_order: Number(container.querySelector('#pf-order').value || 1),
            duration: container.querySelector('#pf-dur').value.trim(),
            finish_scope: container.querySelector('#pf-finish').value.trim(),
            tagline: container.querySelector('#pf-desc').value.trim(),
            deliverables
          })
        });
        editingPlanId = null;
        showAdminToast('Makeup package saved live.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        submitBtn.disabled = false;
        submitBtn.textContent = editing ? 'Save Package Changes' : 'Publish New Package';
      }
    });

    container.addEventListener('click', (e) => {
      const ed = e.target.closest('[data-edit-plan]');
      if (ed) {
        editingPlanId = ed.dataset.editPlan;
        renderActiveTab();
      }
    }, { signal });

    attachHoldToConfirm(container, '[data-del-plan]', async (del) => {
      try {
        await apiFetch(`/api/v1/makeover-cms/plans/${encodeURIComponent(del.dataset.delPlan)}`, { method: 'DELETE' });
        if (editingPlanId === del.dataset.delPlan) editingPlanId = null;
        showAdminToast('Package deleted.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        del.disabled = false;
      }
    }, signal);
  }

  function renderOfferAddonsTab(container, signal) {
    const { offer, plans, addons } = state;
    let liveActive = Boolean(offer.active);
    const editAddon = editingAddonId ? addons.find((a) => a.id === editingAddonId) : null;

    container.innerHTML = `
      <div class="admin-split mb-3">
        <div class="admin-panel-card mb-0">
          <div class="admin-panel-head">
            <h2>Live Bridal Offer Switch</h2>
          </div>
          <div class="switch-row">
            <div>
              <strong>Offer Ribbon &amp; Automatic Discount</strong>
              <div class="t-xs t-muted">Turns seasonal bridal savings ON or OFF across Home, Packages, and WhatsApp quotes</div>
            </div>
            <button type="button" id="offer-toggle" class="lg-switch ${liveActive ? 'is-on' : ''}" role="switch" aria-checked="${liveActive}" aria-label="Drag or tap to toggle live bridal offer"><span class="lg-switch-fill" aria-hidden="true"></span><span class="lg-switch-thumb" aria-hidden="true"></span></button>
          </div>
          <form id="adm-offer-form">
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="of-title">Offer Title</label>
                <input class="text-input" id="of-title" value="${esc(offer.title)}" required />
              </div>
              <div>
                <label class="form-label" for="of-pct">Discount (%)</label>
                <input class="text-input" id="of-pct" type="number" min="0" max="75" value="${esc(offer.percent)}" required />
              </div>
            </div>
            <div class="form-block mb-2">
              <label class="form-label" for="of-note">Offer Banner Message</label>
              <input class="text-input" id="of-note" value="${esc(offer.note)}" />
            </div>
            <div class="form-block mb-3">
              <label class="form-label" for="of-valid">Valid Till Text</label>
              <input class="text-input" id="of-valid" value="${esc(offer.validTill)}" placeholder="31 Dec 2026" />
            </div>
            <button type="submit" class="btn btn-primary" id="of-save-btn">Update Live Offer</button>
          </form>
        </div>

        <div class="admin-panel-card mb-0">
          <div class="admin-panel-head">
            <h2>Live Bride Price Preview</h2>
          </div>
          <div class="cms-list" id="offer-price-preview"></div>
        </div>
      </div>

      <div class="admin-split">
        <div class="admin-panel-card">
          <div class="admin-panel-head">
            <h2>${editAddon ? 'Edit Styling Add-On' : 'Add Optional Styling Upgrade'}</h2>
            ${editAddon ? '<button type="button" class="btn btn-ghost-light btn-sm" id="addon-cancel-edit">Add New Instead</button>' : ''}
          </div>
          <form id="adm-addon-form">
            <div class="form-block mb-2">
              <label class="form-label" for="ad-name">Add-On Name *</label>
              <input class="text-input" id="ad-name" required value="${esc(editAddon ? editAddon.name : '')}" placeholder="Fresh Mogra Floral Hair Bun Set" />
            </div>
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="ad-price">Extra Price (₹) *</label>
                <input class="text-input" id="ad-price" type="number" min="100" max="250000" required value="${esc(editAddon ? editAddon.price : '')}" placeholder="1200" />
              </div>
              <div>
                <label class="form-label" for="ad-order">Order</label>
                <input class="text-input" id="ad-order" type="number" min="1" max="99" value="${esc(editAddon ? editAddon.sort_order : addons.length + 1)}" />
              </div>
            </div>
            <div class="form-block mb-3">
              <label class="form-label" for="ad-note">Short Note</label>
              <input class="text-input" id="ad-note" value="${esc(editAddon ? editAddon.note : '')}" placeholder="Arranged fresh on the wedding morning" />
            </div>
            <button type="submit" class="btn btn-primary" id="ad-save-btn">${editAddon ? 'Save Add-On' : 'Publish Add-On'}</button>
          </form>
        </div>

        <div class="admin-panel-card">
          <div class="admin-panel-head">
            <h2>Active Styling Add-Ons (${addons.length})</h2>
          </div>
          <div class="cms-list">
            ${addons
              .map(
                (a) => `
                <div class="cms-item">
                  <div>
                    <strong>${esc(a.name)}</strong>
                    <div class="t-sm t-mulberry t-bold">+${formatINR(a.price)}</div>
                    <div class="t-xs t-muted">${esc(a.note)}</div>
                  </div>
                  <div class="cms-item-actions">
                    <button type="button" class="btn btn-ghost-light btn-sm" data-edit-addon="${esc(a.id)}">Edit</button>
                    <button type="button" class="btn btn-danger btn-sm hold-confirm-btn" data-del-addon="${esc(a.id)}" aria-label="Hold to delete add-on"><span class="hold-fill" aria-hidden="true"></span><span class="hold-label">Hold to Delete</span></button>
                  </div>
                </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    const toggleBtn = container.querySelector('#offer-toggle');
    const pctInput = container.querySelector('#of-pct');
    const previewList = container.querySelector('#offer-price-preview');

    function syncPreview() {
      const rawPct = Number(pctInput.value);
      const pct = liveActive && Number.isFinite(rawPct) ? Math.max(0, Math.min(75, Math.round(rawPct))) : 0;
      previewList.innerHTML = plans
        .map((p) => {
          const finalP = pct > 0 ? Math.round((p.price * (100 - pct)) / 100) : p.price;
          return `
            <div class="cms-item">
              <div>
                <strong>${esc(p.name)}</strong>
                <div class="t-xs t-muted">Base: ${formatINR(p.price)}</div>
              </div>
              <div class="text-right">
                <strong class="t-mulberry t-base">${formatINR(finalP)}</strong>
                <div class="t-xs t-sage">${pct > 0 ? `-${pct}% live` : 'Regular rate'}</div>
              </div>
            </div>`;
        })
        .join('');
    }

    bindLiquidSwitch(toggleBtn, {
      initial: liveActive,
      onChange(nextVal) {
        liveActive = nextVal;
        syncPreview();
      }
    }, signal);
    pctInput.addEventListener('input', syncPreview);
    syncPreview();

    container.querySelector('#adm-offer-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = container.querySelector('#of-save-btn');
      btn.disabled = true;
      btn.textContent = 'Saving...';
      try {
        await apiFetch('/api/v1/makeover-cms/offer', {
          method: 'PUT',
          body: JSON.stringify({
            active: liveActive,
            title: container.querySelector('#of-title').value.trim(),
            percent: Number(pctInput.value || 0),
            note: container.querySelector('#of-note').value.trim(),
            validTill: container.querySelector('#of-valid').value.trim()
          })
        });
        showAdminToast(liveActive ? 'Live bridal offer published.' : 'Bridal offer switched off.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        btn.disabled = false;
        btn.textContent = 'Update Live Offer';
      }
    });

    const cancelAd = container.querySelector('#addon-cancel-edit');
    if (cancelAd) {
      cancelAd.addEventListener('click', () => {
        editingAddonId = null;
        renderActiveTab();
      });
    }

    container.querySelector('#adm-addon-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = container.querySelector('#ad-save-btn');
      btn.disabled = true;
      btn.textContent = 'Saving...';
      try {
        await apiFetch('/api/v1/makeover-cms/addons', {
          method: 'POST',
          body: JSON.stringify({
            id: editAddon ? editAddon.id : undefined,
            name: container.querySelector('#ad-name').value.trim(),
            price: Number(container.querySelector('#ad-price').value),
            sort_order: Number(container.querySelector('#ad-order').value || 1),
            note: container.querySelector('#ad-note').value.trim()
          })
        });
        editingAddonId = null;
        showAdminToast('Styling add-on saved live.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        btn.disabled = false;
        btn.textContent = editAddon ? 'Save Add-On' : 'Publish Add-On';
      }
    });

    container.addEventListener('click', (e) => {
      const ed = e.target.closest('[data-edit-addon]');
      if (ed) {
        editingAddonId = ed.dataset.editAddon;
        renderActiveTab();
      }
    }, { signal });

    attachHoldToConfirm(container, '[data-del-addon]', async (del) => {
      try {
        await apiFetch(`/api/v1/makeover-cms/addons/${encodeURIComponent(del.dataset.delAddon)}`, { method: 'DELETE' });
        if (editingAddonId === del.dataset.delAddon) editingAddonId = null;
        showAdminToast('Add-on removed.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        del.disabled = false;
      }
    }, signal);
  }

  function renderDatesTab(container, signal) {
    const { bookedDates } = state;
    const draftDate = prefillDateDraft ? prefillDateDraft.event_date : '';
    const draftNote = prefillDateDraft ? prefillDateDraft.note : '';
    prefillDateDraft = null;

    container.innerHTML = `
      <div class="admin-split">
        <div class="admin-panel-card">
          <div class="admin-panel-head">
            <h2>Mark Busy Bridal Dates</h2>
          </div>
          <p class="t-sm t-muted mb-2">
            Dates marked here immediately show live slot availability on the public Booking page (your private bride note stays visible inside Admin only).
          </p>
          <form id="adm-date-form">
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="dt-val">Wedding Date *</label>
                <input class="text-input" id="dt-val" type="date" min="${todayISO()}" value="${esc(draftDate)}" required />
              </div>
              <div>
                <label class="form-label" for="dt-status">Slot Status *</label>
                <select class="text-input" id="dt-status">
                  <option value="booked">Bridal Slots Full</option>
                  <option value="limited">1 Bridal Slot Left</option>
                </select>
              </div>
            </div>
            <div class="form-block mb-3">
              <label class="form-label" for="dt-note">Private Bride Note (Admin Only)</label>
              <input class="text-input" id="dt-note" value="${esc(draftNote)}" placeholder="Bride name, time, and sider count" />
            </div>
            <button type="submit" class="btn btn-primary" id="dt-save-btn">Save Slot Status</button>
          </form>
        </div>

        <div class="admin-panel-card">
          <div class="admin-panel-head">
            <h2>Marked Calendar Dates (${bookedDates.length})</h2>
          </div>
          <div class="cms-list">
            ${
              bookedDates.length
                ? bookedDates
                    .map(
                      (d) => `
                      <div class="cms-item">
                        <div>
                          <strong>${esc(d.event_date)}</strong>
                          <span class="status-pill ${d.status === 'booked' ? 'is-booked' : 'is-limited'}">
                            ${d.status === 'booked' ? 'Slots Full' : '1 Slot Left'}
                          </span>
                          ${d.note ? `<div class="t-xs t-muted mt-1">Note: ${esc(d.note)}</div>` : ''}
                        </div>
                        <button type="button" class="btn btn-ghost-light btn-sm" data-open-date="${esc(d.event_date)}">Re-Open Date</button>
                      </div>`
                    )
                    .join('')
                : `<div class="empty-state-box"><h3>All dates currently open</h3><p>Mark a busy wedding date on the left to update live availability on the Booking page.</p></div>`
            }
          </div>
        </div>
      </div>
    `;

    container.querySelector('#adm-date-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = container.querySelector('#dt-save-btn');
      btn.disabled = true;
      btn.textContent = 'Saving...';
      try {
        await apiFetch('/api/v1/makeover-cms/dates', {
          method: 'POST',
          body: JSON.stringify({
            event_date: container.querySelector('#dt-val').value,
            status: container.querySelector('#dt-status').value,
            note: container.querySelector('#dt-note').value.trim()
          })
        });
        showAdminToast('Bridal slot calendar updated live.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        btn.disabled = false;
        btn.textContent = 'Save Slot Status';
      }
    });

    container.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-open-date]');
      if (!btn) return;
      btn.disabled = true;
      try {
        await apiFetch(`/api/v1/makeover-cms/dates/${encodeURIComponent(btn.dataset.openDate)}`, { method: 'DELETE' });
        showAdminToast('Date re-opened.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        btn.disabled = false;
      }
    }, { signal });
  }

  function renderMediaTab(container, signal) {
    const { media } = state;
    const editing = editingMediaId ? media.find((m) => m.id === editingMediaId) : null;
    const filteredMedia = mediaSlotFilter === 'all' ? media : media.filter((m) => m.slot === mediaSlotFilter);

    container.innerHTML = `
      <div class="admin-panel-card">
        <div class="admin-panel-head">
          <h2>${editing ? 'Edit / Replace Lookbook Photo' : 'Upload Bride Photo to Home, About Us, or Lookbook'}</h2>
          ${editing ? '<button type="button" class="btn btn-ghost-light btn-sm" id="media-cancel-edit">Upload New Photo Instead</button>' : ''}
        </div>
        <form id="adm-media-form">
          <div class="field-row-2 mb-2">
            <div>
              <label class="form-label" for="mf-slot">Page Section *</label>
              <select class="text-input" id="mf-slot">
                <option value="gallery" ${(!editing || editing.slot === 'gallery') ? 'selected' : ''}>Bridal Lookbook Page</option>
                <option value="home_hero" ${(editing && editing.slot === 'home_hero') ? 'selected' : ''}>Home Page - 3D Vanity Mirror</option>
                <option value="home_signature" ${(editing && editing.slot === 'home_signature') ? 'selected' : ''}>Home Page - Oval Signature Portrait</option>
                <option value="about_atelier" ${(editing && editing.slot === 'about_atelier') ? 'selected' : ''}>About Us Page - Main Studio Photo</option>
              </select>
            </div>
            <div>
              <label class="form-label" for="mf-cat">Look Category *</label>
              <select class="text-input" id="mf-cat">
                ${LOOK_CATEGORIES.map((c) => `<option value="${c}" ${(editing && editing.category === c) ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="field-row-2 mb-2">
            <div>
              <label class="form-label" for="mf-title">Look Title *</label>
              <input class="text-input" id="mf-title" required value="${esc(editing ? editing.title : '')}" placeholder="Royal Red Airbrush Bride" />
            </div>
            <div>
              <label class="form-label" for="mf-loc">Finish / Styling Caption</label>
              <input class="text-input" id="mf-loc" value="${esc(editing ? editing.location : '')}" placeholder="Soft Bronze Eyes &amp; Mogra Bun" />
            </div>
          </div>

          <div class="form-block mb-2">
            <label class="form-label" for="mf-file">${editing ? 'Replace Photo File (Optional)' : 'Choose Photo From Phone or PC *'}</label>
            <label class="upload-drop" for="mf-file">
              <input id="mf-file" type="file" accept="image/*" class="sr-only-input" />
              <strong id="mf-file-status" class="t-sm">Tap to choose a photo (auto-compressed to WebP under 220 KB)</strong>
              <img id="mf-preview" class="upload-preview-img" src="${editing ? esc(editing.src) : ''}" ${editing ? '' : 'hidden'} alt="Selected preview" />
            </label>
          </div>

          <div class="flex-between">
            <label class="flex-row t-sm is-clickable">
              <input type="checkbox" id="mf-wide" ${editing && editing.wide ? 'checked' : ''} />
              <span>Span wide (2 columns) inside Bridal Lookbook</span>
            </label>
            <button type="submit" class="btn btn-primary" id="mf-save-btn">${editing ? 'Save Photo Update' : 'Upload &amp; Publish Photo'}</button>
          </div>
        </form>
      </div>

      <div class="admin-panel-card">
        <div class="admin-panel-head">
          <h2>Current Live Photos (${filteredMedia.length})</h2>
          <div class="flex-row">
            ${[
              ['all', 'All'],
              ['home_hero', 'Home Vanity'],
              ['home_signature', 'Home Oval'],
              ['about_atelier', 'About Studio'],
              ['gallery', 'Lookbook']
            ]
              .map(
                ([k, lbl]) =>
                  `<button type="button" class="btn btn-sm ${mediaSlotFilter === k ? 'btn-primary' : 'btn-ghost-light'}" data-mslot="${k}">${lbl}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="media-admin-grid">
          ${
            filteredMedia.length
              ? filteredMedia
                  .map(
                    (m) => `
                    <article class="media-admin-card">
                      <div class="media-admin-thumb">
                        <img src="${esc(m.src)}" alt="${esc(m.title)}" loading="lazy" />
                        <span class="media-slot-badge">${esc(SLOT_LABELS[m.slot] || m.slot)}</span>
                      </div>
                      <div class="media-admin-body">
                        <div>
                          <strong class="t-sm">${esc(m.title)}</strong>
                          <div class="t-xs t-muted">${esc(m.category)} - ${esc(m.location)}</div>
                        </div>
                        <div class="cms-item-actions mt-1">
                          <button type="button" class="btn btn-ghost-light btn-sm" data-edit-media="${esc(m.id)}">Edit / Replace</button>
                          ${
                            m.slot === 'gallery' || m.slot === 'home_hero'
                              ? `<button type="button" class="btn btn-danger btn-sm hold-confirm-btn" data-del-media="${esc(m.id)}" aria-label="Hold to remove photo"><span class="hold-fill" aria-hidden="true"></span><span class="hold-label">Hold to Remove</span></button>`
                              : ''
                          }
                        </div>
                      </div>
                    </article>`
                  )
                  .join('')
              : `<div class="empty-state-box">
                   <h3>No photos in this slot</h3>
                   <p>Upload a new studio photo above or switch back to All to see every live portrait.</p>
                   <button type="button" class="btn btn-primary btn-sm" data-mslot="all">Show All Photos</button>
                 </div>`
          }
        </div>
      </div>
    `;

    const cancelEdit = container.querySelector('#media-cancel-edit');
    if (cancelEdit) {
      cancelEdit.addEventListener('click', () => {
        editingMediaId = null;
        pendingImageData = '';
        renderActiveTab();
      });
    }

    const fileInput = container.querySelector('#mf-file');
    const fileStatus = container.querySelector('#mf-file-status');
    const previewImg = container.querySelector('#mf-preview');

    fileInput.addEventListener('change', async () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      fileStatus.textContent = 'Compressing photo to WebP...';
      try {
        const res = await compressImageFile(f);
        pendingImageData = res.dataUrl;
        previewImg.src = res.dataUrl;
        previewImg.hidden = false;
        fileStatus.textContent = `Ready: ${res.width}x${res.height}px (${res.kb} KB optimized)`;
      } catch (err) {
        pendingImageData = '';
        fileStatus.textContent = err.message;
      }
    });

    container.querySelector('#adm-media-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const saveBtn = container.querySelector('#mf-save-btn');
      if (!editing && !pendingImageData) {
        showAdminToast('Please choose an image file first.');
        return;
      }
      saveBtn.disabled = true;
      saveBtn.textContent = 'Publishing...';
      try {
        await apiFetch('/api/v1/makeover-cms/media', {
          method: 'POST',
          body: JSON.stringify({
            id: editing ? editing.id : undefined,
            slot: container.querySelector('#mf-slot').value,
            category: container.querySelector('#mf-cat').value,
            title: container.querySelector('#mf-title').value.trim(),
            location: container.querySelector('#mf-loc').value.trim(),
            wide: container.querySelector('#mf-wide').checked,
            imageData: pendingImageData || ''
          })
        });
        editingMediaId = null;
        pendingImageData = '';
        showAdminToast('Lookbook photo published live.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        saveBtn.disabled = false;
        saveBtn.textContent = editing ? 'Save Photo Update' : 'Upload & Publish Photo';
      }
    });

    container.addEventListener('click', (e) => {
      const mf = e.target.closest('[data-mslot]');
      if (mf) {
        mediaSlotFilter = mf.dataset.mslot;
        renderActiveTab();
        return;
      }
      const ed = e.target.closest('[data-edit-media]');
      if (ed) {
        editingMediaId = ed.dataset.editMedia;
        pendingImageData = '';
        renderActiveTab();
        window.scrollTo({ top: 180, behavior: 'smooth' });
      }
    }, { signal });

    attachHoldToConfirm(container, '[data-del-media]', async (del) => {
      try {
        await apiFetch(`/api/v1/makeover-cms/media/${encodeURIComponent(del.dataset.delMedia)}`, { method: 'DELETE' });
        showAdminToast('Photo removed.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        del.disabled = false;
      }
    }, signal);
  }

  function renderReviewsSettingsTab(container, signal) {
    const { reviews, studio } = state;

    container.innerHTML = `
      <div class="admin-split">
        <div class="admin-panel-card">
          <div class="admin-panel-head">
            <h2>Add Verified Bride Review</h2>
          </div>
          <p class="t-sm t-muted mb-2">Only verified client reviews you add here appear on the website. Leave empty to show studio details instead.</p>
          <form id="adm-rev-form">
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="rv-name">Bride Name &amp; Area *</label>
                <input class="text-input" id="rv-name" required placeholder="Client name and locality" />
              </div>
              <div>
                <label class="form-label" for="rv-ev">Makeup Package *</label>
                <input class="text-input" id="rv-ev" required placeholder="HD Signature Bridal" />
              </div>
            </div>
            <div class="form-block mb-2">
              <label class="form-label" for="rv-quote">Review Quote *</label>
              <textarea class="text-area" id="rv-quote" required placeholder="Paste the client's verified WhatsApp review"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" id="rv-save-btn">Publish Review</button>
          </form>

          <div class="cms-list mt-3">
            ${
              reviews.length
                ? reviews
                    .map(
                      (r) => `
                      <div class="cms-item">
                        <div>
                          <strong>${esc(r.bride_name)}</strong>
                          <div class="t-xs t-mulberry t-semi">${esc(r.event_type)}</div>
                          <div class="t-sm t-muted mt-1">"${esc(r.quote)}"</div>
                        </div>
                        <button type="button" class="btn btn-danger btn-sm hold-confirm-btn" data-del-rev="${esc(r.id)}" aria-label="Hold to remove review"><span class="hold-fill" aria-hidden="true"></span><span class="hold-label">Hold to Remove</span></button>
                      </div>`
                    )
                    .join('')
                : `<div class="empty-state-box"><h3>No client reviews published yet</h3><p>Add a verified WhatsApp review above to display testimonials on Home and About.</p></div>`
            }
          </div>
        </div>

        <div class="admin-panel-card">
          <div class="admin-panel-head">
            <h2>Studio Profile &amp; Sider Rate</h2>
          </div>
          <form id="adm-studio-form">
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="st-name">Studio Full Name</label>
                <input class="text-input" id="st-name" value="${esc(studio.name)}" required />
              </div>
              <div>
                <label class="form-label" for="st-short">Short Name</label>
                <input class="text-input" id="st-short" value="${esc(studio.shortName || 'G L Makeover')}" required />
              </div>
            </div>
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="st-wa">WhatsApp Number (With 91)</label>
                <input class="text-input" id="st-wa" value="${esc(studio.whatsapp)}" required />
              </div>
              <div>
                <label class="form-label" for="st-phone">Display Phone</label>
                <input class="text-input" id="st-phone" value="${esc(studio.phone)}" required />
              </div>
            </div>
            <div class="form-block field-row-2 mb-2">
              <div>
                <label class="form-label" for="st-sider">Extra Sider Rate (₹ / person)</label>
                <input class="text-input" id="st-sider" type="number" min="500" max="25000" value="${esc(studio.siderPrice || 2500)}" required />
              </div>
              <div>
                <label class="form-label" for="st-hours">Studio Hours</label>
                <input class="text-input" id="st-hours" value="${esc(studio.hours)}" required />
              </div>
            </div>
            <div class="form-block mb-2">
              <label class="form-label" for="st-city">Studio Address</label>
              <input class="text-input" id="st-city" value="${esc(studio.city)}" required />
            </div>
            <div class="form-block mb-2">
              <label class="form-label" for="st-ig">Official Instagram URL</label>
              <input class="text-input" id="st-ig" value="${esc(studio.instagram || '')}" placeholder="https://www.instagram.com/gl_makeover_/" />
            </div>
            <div class="form-block mb-3">
              <label class="form-label" for="st-maps">Google Maps Link</label>
              <input class="text-input" id="st-maps" value="${esc(studio.mapsUrl)}" />
            </div>
            <button type="submit" class="btn btn-primary" id="st-save-btn">Save Studio Settings</button>
          </form>
        </div>
      </div>
    `;

    container.querySelector('#adm-rev-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = container.querySelector('#rv-save-btn');
      btn.disabled = true;
      btn.textContent = 'Publishing...';
      try {
        await apiFetch('/api/v1/makeover-cms/reviews', {
          method: 'POST',
          body: JSON.stringify({
            bride_name: container.querySelector('#rv-name').value.trim(),
            event_type: container.querySelector('#rv-ev').value.trim(),
            quote: container.querySelector('#rv-quote').value.trim()
          })
        });
        showAdminToast('Bride review published live.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        btn.disabled = false;
        btn.textContent = 'Publish Review';
      }
    });

    attachHoldToConfirm(container, '[data-del-rev]', async (del) => {
      try {
        await apiFetch(`/api/v1/makeover-cms/reviews/${encodeURIComponent(del.dataset.delRev)}`, { method: 'DELETE' });
        showAdminToast('Review removed.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        del.disabled = false;
      }
    }, signal);

    container.querySelector('#adm-studio-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = container.querySelector('#st-save-btn');
      btn.disabled = true;
      btn.textContent = 'Saving...';
      try {
        await apiFetch('/api/v1/makeover-cms/studio', {
          method: 'PUT',
          body: JSON.stringify({
            name: container.querySelector('#st-name').value.trim(),
            shortName: container.querySelector('#st-short').value.trim(),
            whatsapp: container.querySelector('#st-wa').value.trim(),
            phone: container.querySelector('#st-phone').value.trim(),
            siderPrice: Number(container.querySelector('#st-sider').value || 2500),
            city: container.querySelector('#st-city').value.trim(),
            hours: container.querySelector('#st-hours').value.trim(),
            instagram: container.querySelector('#st-ig').value.trim(),
            mapsUrl: container.querySelector('#st-maps').value.trim()
          })
        });
        showAdminToast('Studio profile and Sider rate updated live.');
        await loadAndRenderDashboard();
      } catch (err) {
        showAdminToast(err.message);
        btn.disabled = false;
        btn.textContent = 'Save Studio Settings';
      }
    });
  }

  rootEl.innerHTML = `<section class="admin-login-wrap"><p class="t-taupe">Checking atelier session...</p></section>`;
  try {
    const sess = await apiFetch('/api/v1/makeover-auth/session');
    if (sess.authenticated) {
      await loadAndRenderDashboard();
    } else {
      renderLoginView('', sess.adminConfigured !== false);
    }
  } catch (_) {
    renderLoginView('Could not connect to server. Deploy on Cloudflare Workers with D1 attached.', true);
  }

  return () => cleanups.forEach((fn) => fn());
}

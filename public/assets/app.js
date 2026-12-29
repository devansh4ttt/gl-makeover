/* ==========================================================================
   Gorgeous Look Makeover (G L Makeover), Manhari, Farrukhabad - v2.3
   Verified Bridal Portfolio, Zero Fake Reviews, Zero Dead Links,
   Zero Glowing Blobs, Strict 8-Step Type Scale & 8px Spatial Grid.
   ========================================================================== */

import { mountVanityMirror3D } from './scene3d.js?v=8';

const CHECK_SVG = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';

const FALLBACK_DATA = {
  studio: {
    name: 'Gorgeous Look Makeover',
    shortName: 'G L Makeover',
    city: 'Manhari, Farrukhabad, UP',
    whatsapp: '916307855239',
    phone: '+91 63078 55239',
    hours: 'Daily, 10:00 AM to 8:30 PM',
    siderPrice: 2500,
    instagram: 'https://www.instagram.com/gl_makeover_/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=G+L+makeover+Manhari+Farrukhabad'
  },
  offer: {
    active: true,
    title: 'Bridal Season Offer',
    percent: 15,
    note: 'Flat 15% off on HD and Airbrush Bridal Makeup slots booked 30+ days ahead',
    validTill: '31 Dec 2026'
  },
  trendingPlanId: 'hd-signature-bridal',
  plans: [
    {
      id: 'party-sider-glam',
      name: 'Party & Sider Makeup',
      tagline: 'Soft-glam makeup and styled hair for sisters, mothers, bridesmaids, and family guests.',
      price: 2999,
      duration: '1.5 Hours Prep',
      finish_scope: 'HD Dewy or Soft Matte Finish',
      deliverables: [
        'Skin prep, color correction, and lightweight HD base',
        'Soft shimmer or kohl-defined eye makeup with natural lashes',
        'Blow-dry waves, curls, or classic neat bun hairstyling',
        'Saree, lehenga, or dupatta pinning included'
      ],
      views: 0,
      bookings: 0
    },
    {
      id: 'haldi-mehendi-dewy',
      name: 'Haldi & Mehendi Dewy Look',
      tagline: 'Breathable, sweat-resistant daytime bridal radiance paired with floral hairstyling.',
      price: 6999,
      duration: '2 Hours Prep',
      finish_scope: 'Daylight Natural Dewy Finish',
      deliverables: [
        'Hydrating skin prep built for outdoor daytime sunlight',
        'Soft blush, defined eyes, and long-wear satin lip',
        'Braid, soft curls, or floral jewellery placement',
        'Outfit and dupatta draping with waterproof setting mist'
      ],
      views: 0,
      bookings: 0
    },
    {
      id: 'engagement-reception-glam',
      name: 'Engagement & Reception Glam',
      tagline: 'Camera-ready evening glamour with sculpted shimmer eyes, luminous highlight, and styled hair.',
      price: 9999,
      duration: '2.5 Hours Prep',
      finish_scope: 'HD Evening Glam Finish',
      deliverables: [
        'Skin-matched HD complexion with smooth photo finish',
        'Custom smoky or shimmer eye artistry with lashes and lenses',
        'Signature soft curls, braided updo, or structured waves',
        'Gown or lehenga draping and jewelry setting included'
      ],
      views: 0,
      bookings: 0
    },
    {
      id: 'hd-signature-bridal',
      name: 'HD Signature Bridal Makeup',
      tagline: 'Our signature Farrukhabad wedding look with true skin-tone matching and full bridal draping.',
      price: 15999,
      duration: '3.5 Hours Prep',
      finish_scope: 'High-Definition Long-Wear Bridal (16+ Hours)',
      deliverables: [
        'Custom undertone matching with zero grey cast or cakey finish',
        'Sculpted bridal eye makeup, mink-effect lashes, and contact lenses',
        'Braided bridal bun with floral gajra setting and hair padding',
        'Complete bridal jewellery setting and double dupatta pinning'
      ],
      views: 0,
      bookings: 0
    },
    {
      id: 'luxury-airbrush-bridal',
      name: 'Luxury Airbrush Bridal Atelier',
      tagline: 'Feather-light silicone airbrush base built to stay water-resistant from varmala to vidaai.',
      price: 22999,
      duration: '4 Hours Prep',
      finish_scope: 'Water-Resistant Silicone Airbrush Finish',
      deliverables: [
        'Ultra-fine silicone airbrush foundation for smooth skin texture',
        'Custom bridal eye artistry, premium lashes, lenses, and nail finish',
        'Advance hair styling with padding and fresh floral gajra work',
        'Double dupatta architectural draping and mini touch-up kit'
      ],
      views: 0,
      bookings: 0
    }
  ],
  addons: [
    { id: 'addon-hair-ext', name: 'Natural-Blend Hair Extensions', price: 1500, note: 'Added volume and length matched to your natural hair shade' },
    { id: 'addon-double-drape', name: 'Double Dupatta & Heavy Lehenga Draping', price: 1200, note: 'Clean pleating and secure pin-work for heavy bridal veils' },
    { id: 'addon-bridal-nails', name: 'Gel / Acrylic Bridal Nail Extensions', price: 1400, note: 'French tip, pearl, or neutral bridal nail styling' },
    { id: 'addon-bridal-trial', name: 'Pre-Wedding Makeup Shade & Eye Trial', price: 2500, note: '90-minute studio session to finalize base undertone and eye look' },
    { id: 'addon-venue-kit', name: 'On-Venue Bridal Suite Travel Setup', price: 2500, note: 'Portable studio lighting and artist team travel within Farrukhabad' }
  ],
  bookedDates: [],
  media: [
    { id: 'hero-1', slot: 'home_hero', category: 'HD Bridal', title: 'Royal Red & Emerald Bridal', location: 'HD Bridal - Braided Bun, Matha Patti & Emerald Kundan', src: '/assets/photos/01-hero-bridal-velvet.webp', wide: true },
    { id: 'hero-2', slot: 'home_hero', category: 'Airbrush Bridal', title: 'Rani Pink & Diamond Bridal', location: 'Airbrush Bridal - Soft Shimmer Eyes & Silver Jewellery', src: '/assets/photos/03-airbrush-ivory-bride.webp', wide: true },
    { id: 'hero-3', slot: 'home_hero', category: 'Reception Glam', title: 'Wine Sequin Reception Glam', location: 'Reception - Braided Updo & Shimmer Rose Eyes', src: '/assets/photos/04-reception-smoky-glam.webp', wide: false },
    { id: 'hero-4', slot: 'home_hero', category: 'Engagement & Party', title: 'Lavender Gown Engagement Look', location: 'Engagement - Glitter Cut-Crease & Soft Wavy Curls', src: '/assets/photos/05-engagement-rose-glam.webp', wide: true },
    { id: 'home-sig-main', slot: 'home_signature', category: 'HD Bridal', title: 'Coral Rose-Gold Signature Bride', location: 'True Skin-Tone HD Finish - Manhari Studio', src: '/assets/photos/02-hd-bridal-window.webp', wide: false },
    { id: 'about-atelier-main', slot: 'about_atelier', category: 'HD Bridal', title: 'Mauve Pearl Bridal Portrait', location: 'Gorgeous Look Makeover - Manhari, Farrukhabad', src: '/assets/photos/10-vanity-atelier-kit.webp', wide: true },
    { id: 'gal-1', slot: 'gallery', category: 'HD Bridal', title: 'Royal Red & Emerald Bridal', location: 'Classic Red Velvet, Emerald Rani Haar & Floral Bun', src: '/assets/photos/01-hero-bridal-velvet.webp', wide: true },
    { id: 'gal-2', slot: 'gallery', category: 'HD Bridal', title: 'Coral Rose-Gold Signature Bride', location: 'Soft Luminous HD Base & Rose-Gold Kundan Setting', src: '/assets/photos/02-hd-bridal-window.webp', wide: false },
    { id: 'gal-3', slot: 'gallery', category: 'Airbrush Bridal', title: 'Rani Pink & Diamond Bridal', location: 'Dewy Airbrush Finish with Silver Matha Patti & Kaleeras', src: '/assets/photos/03-airbrush-ivory-bride.webp', wide: true },
    { id: 'gal-4', slot: 'gallery', category: 'Reception Glam', title: 'Wine Sequin Reception Glam', location: 'Sculpted Braided Updo & Soft Berry-Rose Glow', src: '/assets/photos/04-reception-smoky-glam.webp', wide: false },
    { id: 'gal-5', slot: 'gallery', category: 'Engagement & Party', title: 'Lavender Gown Engagement Look', location: 'Voluminous Hollywood Curls & Shimmer Eye Artistry', src: '/assets/photos/05-engagement-rose-glam.webp', wide: true },
    { id: 'gal-6', slot: 'gallery', category: 'HD Bridal', title: 'Classic Crimson & Emerald Close-Up', location: 'Bold Matte Red Lip, Delicate Nath & Open Waves', src: '/assets/photos/06-haldi-dewy-floral.webp', wide: true },
    { id: 'gal-7', slot: 'gallery', category: 'Hairstyling & Draping', title: 'Mogra Gajra & Classic Red Veil', location: 'Fresh Jasmine Gajra, Emerald Choker & Bridal Draping', src: '/assets/photos/07-bridal-floral-bun.webp', wide: false },
    { id: 'gal-8', slot: 'gallery', category: 'Reception Glam', title: 'Emerald Velvet Heritage Portrait', location: 'Soft Matte Nude Lip, Bold Liner & Gold Jewellery', src: '/assets/photos/08-party-sider-sage.webp', wide: false },
    { id: 'gal-9', slot: 'gallery', category: 'Airbrush Bridal', title: 'Golden Glitter Eyes & Royal Passa', location: 'Gold Shimmer Lids, Pearl Passa & Satin Nude Lip', src: '/assets/photos/09-bridal-veil-draping.webp', wide: true },
    { id: 'gal-10', slot: 'gallery', category: 'Hairstyling & Draping', title: 'Mauve Plum Pearl Bridal Setting', location: 'Layered Pearl Choker, Bridal Chooda & Veil Pin-Work', src: '/assets/photos/10-vanity-atelier-kit.webp', wide: true }
  ],
  reviews: []
};

const SHIFTS = [
  { id: 'Early Morning', label: 'Early Morning', range: 'Ready by 6:00 - 9:30 AM', defaultTime: '08:00' },
  { id: 'Morning / Day', label: 'Morning / Day', range: 'Ready by 10:00 AM - 2:00 PM', defaultTime: '11:30' },
  { id: 'Afternoon', label: 'Afternoon', range: 'Ready by 2:00 - 5:30 PM', defaultTime: '16:00' },
  { id: 'Evening / Night', label: 'Evening / Night', range: 'Ready by 6:00 - 9:00 PM', defaultTime: '19:30' }
];

const EVENT_TYPES = [
  'Wedding Bridal',
  'Engagement / Ring Ceremony',
  'Reception',
  'Haldi & Mehendi',
  'Party / Sider Makeup',
  'Pre-Wedding Shoot'
];

const SERVICE_MODES = [
  { id: 'At Manhari Studio', title: 'At Manhari Studio', sub: 'Calm AC studio vanity with pro lighting' },
  { id: 'At Venue / Home Travel', title: 'At Venue / Home Travel', sub: 'Our artists travel to your hotel or lawn' }
];

let siteData = structuredClone ? structuredClone(FALLBACK_DATA) : JSON.parse(JSON.stringify(FALLBACK_DATA));

async function syncFromServer() {
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(), 3500) : 0;
  try {
    const res = await fetch('/api/v1/bootstrap', {
      credentials: 'same-origin',
      cache: 'no-store',
      signal: controller ? controller.signal : undefined
    });
    if (!res.ok) return false;
    const data = await res.json();
    if (data && Array.isArray(data.plans) && data.plans.length) {
      siteData = {
        studio: { ...FALLBACK_DATA.studio, ...(data.studio || {}) },
        offer: { ...FALLBACK_DATA.offer, ...(data.offer || {}) },
        plans: data.plans,
        addons: Array.isArray(data.addons) ? data.addons : FALLBACK_DATA.addons,
        bookedDates: Array.isArray(data.bookedDates) ? data.bookedDates : [],
        media: Array.isArray(data.media) && data.media.length ? data.media : FALLBACK_DATA.media,
        reviews: Array.isArray(data.reviews) ? data.reviews : [],
        trendingPlanId: data.trendingPlanId || data.plans[0].id
      };
      updateShellBranding();
      return true;
    }
  } catch (_) {
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
  return false;
}

function syncHeaderHeight() {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;
  document.documentElement.style.setProperty('--header-h', `${headerEl.offsetHeight}px`);
}

(function observeHeaderStack() {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;
  syncHeaderHeight();
  if ('ResizeObserver' in window) {
    new ResizeObserver(syncHeaderHeight).observe(headerEl);
  }
  window.addEventListener('resize', syncHeaderHeight, { passive: true });
})();

(function bindLiquidGlassSheen() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let rafId = 0;
  let pending = null;

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target && e.target.closest ? e.target.closest('.liquid-glass') : null;
    if (!el) return;
    pending = { el, x: e.clientX, y: e.clientY };
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      if (!pending) return;
      const r = pending.el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const px = Math.max(0, Math.min(100, ((pending.x - r.left) / r.width) * 100));
        const py = Math.max(0, Math.min(100, ((pending.y - r.top) / r.height) * 100));
        pending.el.style.setProperty('--lg-x', `${px.toFixed(1)}%`);
        pending.el.style.setProperty('--lg-y', `${py.toFixed(1)}%`);
      }
      pending = null;
    });
  }, { passive: true });
})();

function renderHeaderOffer(routePath = currentPath || '/') {
  const slot = document.getElementById('header-offer-slot');
  if (!slot) return;
  const offer = siteData.offer;
  if (routePath === '/admin' || !offer || !offer.active || Number(offer.percent || 0) <= 0) {
    slot.innerHTML = '';
    syncHeaderHeight();
    return;
  }
  slot.innerHTML = `
    <div class="offer-ribbon">
      <div class="offer-ribbon-inner">
        <div class="offer-ribbon-main">
          <span class="offer-pill-tag">${escapeHtml(offer.title)} - ${offer.percent}% Off</span>
          <span>${escapeHtml(offer.note)}</span>
        </div>
        <a class="offer-ribbon-link" href="#/plans">See Offer Packages</a>
      </div>
    </div>`;
  syncHeaderHeight();
}

function updateShellBranding() {
  const label = document.getElementById('nav-plans-label');
  if (label) label.textContent = siteData.offer && siteData.offer.active ? `Packages (${siteData.offer.percent}% Off)` : 'Packages';

  const brandName = document.getElementById('shell-brand-name');
  const footerPhone = document.getElementById('footer-phone-line');
  const footerWa = document.getElementById('footer-wa-link');
  const footerMaps = document.getElementById('footer-maps-link');
  const footerIg = document.getElementById('footer-ig-link');
  const drawerContact = document.getElementById('drawer-contact-line');
  if (brandName && siteData.studio.name) brandName.textContent = siteData.studio.name;
  if (footerPhone) footerPhone.textContent = `${siteData.studio.phone} - ${siteData.studio.hours}`;
  if (footerWa) footerWa.href = `https://wa.me/${siteData.studio.whatsapp}`;
  if (footerMaps && siteData.studio.mapsUrl) footerMaps.href = siteData.studio.mapsUrl;
  if (footerIg) {
    if (siteData.studio.instagram) {
      footerIg.href = siteData.studio.instagram;
      footerIg.style.display = '';
    } else {
      footerIg.style.display = 'none';
    }
  }
  if (drawerContact) drawerContact.textContent = `${siteData.studio.city} - ${siteData.studio.phone}`;
  renderHeaderOffer();
}

function trackPulse(payload) {
  const key = 'gl_pulse_' + (payload.planId || payload.category || '');
  if (!key || sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');
  fetch('/api/v1/pulse', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true
  }).catch(() => {});
}

function sendBookingRecord(payload) {
  fetch('/api/v1/book', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true
  }).catch(() => {});
}

function getHeroFrames() {
  const list = siteData.media.filter((m) => m.slot === 'home_hero');
  return list.length ? list : FALLBACK_DATA.media.filter((m) => m.slot === 'home_hero');
}

function getGalleryItems() {
  const list = siteData.media.filter((m) => m.slot === 'gallery');
  return list.length ? list : FALLBACK_DATA.media.filter((m) => m.slot === 'gallery');
}

function getSlotPhoto(slotName, fallbackSrc) {
  const found = siteData.media.find((m) => m.slot === slotName);
  return found || { src: fallbackSrc, title: 'Gorgeous Look Makeover', location: 'Manhari, Farrukhabad' };
}

function formatINR(amount) {
  return '₹' + Math.round(Number(amount || 0)).toLocaleString('en-IN');
}

function getPlanPricing(plan) {
  const base = Number(plan.price || 0);
  const off = siteData.offer;
  if (off && off.active && Number(off.percent) > 0) {
    const finalPrice = Math.round((base * (100 - Number(off.percent))) / 100);
    return { base, finalPrice, savings: base - finalPrice, hasOffer: true, percent: Number(off.percent) };
  }
  return { base, finalPrice: base, savings: 0, hasOffer: false, percent: 0 };
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDateNice(iso) {
  if (!iso) return 'Not selected yet';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
}

function formatTime12h(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return 'Flexible';
  const [hStr, mStr] = hhmm.split(':');
  let h = parseInt(hStr, 10);
  if (Number.isNaN(h)) return hhmm;
  const suffix = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${mStr} ${suffix}`;
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/* ---------- Fullscreen Lightbox ---------- */
const lightboxEl = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbMeta = document.getElementById('lb-meta');
const lbCounter = document.getElementById('lb-counter');
const lbClose = document.getElementById('lb-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');
const lbBook = document.getElementById('lb-book');

let lbItems = [];
let lbIndex = 0;
let lbTouchX = 0;
let lastFocusedEl = null;

function renderLightboxFrame(animate = false) {
  const item = lbItems[lbIndex];
  if (!item) return;
  if (animate && !prefersReducedMotion()) {
    lbImg.classList.remove('is-swapping');
    void lbImg.offsetWidth;
    lbImg.classList.add('is-swapping');
  }
  lbImg.src = item.src;
  lbImg.alt = item.title;
  lbTitle.textContent = item.title;
  lbMeta.textContent = item.location || item.category || '';
  lbCounter.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(lbItems.length).padStart(2, '0')}`;
}

function openLightbox(items, startIdx = 0) {
  if (!items || !items.length) return;
  lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  lbItems = items;
  lbIndex = Math.max(0, Math.min(startIdx, items.length - 1));
  renderLightboxFrame(false);
  lightboxEl.classList.add('is-open');
  lightboxEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lbClose.focus();
}

function closeLightbox() {
  lightboxEl.classList.remove('is-open');
  lightboxEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

function stepLightbox(delta) {
  if (!lbItems.length) return;
  lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
  renderLightboxFrame(true);
}

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => stepLightbox(-1));
lbNext.addEventListener('click', () => stepLightbox(1));
lbBook.addEventListener('click', () => {
  const item = lbItems[lbIndex];
  closeLightbox();
  const note = item ? `?look=${encodeURIComponent(item.title)}` : '';
  navigate('/booking' + note);
});
lightboxEl.addEventListener('click', (e) => { if (e.target === lightboxEl) closeLightbox(); });
lightboxEl.addEventListener('touchstart', (e) => { if (e.touches && e.touches[0]) lbTouchX = e.touches[0].clientX; }, { passive: true });
lightboxEl.addEventListener('touchend', (e) => {
  if (!e.changedTouches || !e.changedTouches[0]) return;
  const dx = e.changedTouches[0].clientX - lbTouchX;
  if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
}, { passive: true });
window.addEventListener('keydown', (e) => {
  if (!lightboxEl.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowRight') stepLightbox(1);
  else if (e.key === 'ArrowLeft') stepLightbox(-1);
});

/* ---------- Mobile Drawer ---------- */
const drawer = document.getElementById('mobile-drawer');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const menuToggle = document.getElementById('menu-toggle');
const drawerClose = document.getElementById('drawer-close');

function setDrawer(open) {
  const wasOpen = drawer.classList.contains('is-open');
  drawer.classList.toggle('is-open', open);
  drawerBackdrop.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  menuToggle.setAttribute('aria-expanded', String(open));
  if (!lightboxEl.classList.contains('is-open')) {
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (open && !wasOpen) {
    drawerClose.focus();
  } else if (!open && wasOpen) {
    menuToggle.focus();
  }
}

menuToggle.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
drawerClose.addEventListener('click', () => setDrawer(false));
drawerBackdrop.addEventListener('click', () => setDrawer(false));
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
    setDrawer(false);
  }
});

/* ==========================================================================
   PAGE 1: HOME (#/)
   ========================================================================== */
function renderHomePage() {
  const { studio, offer, plans, reviews, trendingPlanId } = siteData;
  const heroFrames = getHeroFrames();
  const gallery = getGalleryItems();
  const homeSig = getSlotPhoto('home_signature', '/assets/photos/02-hd-bridal-window.webp');
  const cfItems = gallery.slice(0, Math.min(6, gallery.length));

  const findCatImg = (cat, fb) => {
    const found = gallery.find((g) => g.category === cat);
    return found ? found.src : fb;
  };

  const coverflowSlides = cfItems
    .map(
      (item, idx) => `
      <article class="cf-slide" data-cf-idx="${idx}">
        <div class="cf-card">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="${idx < 2 ? 'eager' : 'lazy'}" />
          <div class="cf-overlay">
            <div class="cf-meta">
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.category)} - ${escapeHtml(item.location)}</p>
            </div>
            <button type="button" class="cf-expand liquid-glass" data-expand-idx="${idx}" aria-label="View ${escapeHtml(item.title)} fullscreen">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
            </button>
          </div>
        </div>
      </article>`
    )
    .join('');

  const cfDots = cfItems
    .map(
      (_, idx) => `
      <button type="button" class="cf-dot ${idx === 0 ? 'is-active' : ''}" data-cf-dot="${idx}" aria-label="Go to slide ${idx + 1}">
        <span class="cf-dot-fill"></span>
      </button>`
    )
    .join('');

  const featuredPlans = plans.slice(0, 4);
  const planTeasers = featuredPlans
    .map((plan) => {
      const { base, finalPrice, savings, hasOffer } = getPlanPricing(plan);
      const isTrend = plan.id === trendingPlanId;
      return `
        <article class="plan-card ${isTrend ? 'is-trending' : ''}">
          <div>
            <div class="plan-badges">
              ${isTrend ? '<span class="badge-trending">Most Booked Bridal Plan</span>' : `<span class="badge-views">${escapeHtml(plan.duration)}</span>`}
              <span class="badge-views">${escapeHtml(plan.finish_scope)}</span>
            </div>
            <h3>${escapeHtml(plan.name)}</h3>
            <p class="plan-desc">${escapeHtml(plan.tagline)}</p>
            <div class="plan-price-row">
              <span class="price-final">${formatINR(finalPrice)}</span>
              ${hasOffer ? `<span class="price-old">${formatINR(base)}</span><span class="price-save">Save ${formatINR(savings)}</span>` : ''}
            </div>
            <ul class="plan-features">
              ${plan.deliverables.slice(0, 3).map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
          </div>
          <div class="plan-card-actions">
            <a class="btn btn-rosegold" href="#/booking?plan=${encodeURIComponent(plan.id)}">Check Slot &amp; Book</a>
            <a class="btn btn-ghost-dark" href="#/plans">Full Details</a>
          </div>
        </article>`;
    })
    .join('');

  const reviewsBlock = reviews.length
    ? `
      <div class="chapter-rail">
        <span>Client Testimonials</span>
        <span>Verified reviews added by ${escapeHtml(studio.shortName)}</span>
      </div>
      <div class="chapter-head">
        <div>
          <h2 class="display-lg">Words from brides after their wedding day</h2>
        </div>
      </div>
      <div class="reviews-grid mb-4">
        ${reviews
          .slice(0, 3)
          .map(
            (r) => `
            <article class="review-card">
              <p class="review-quote">"${escapeHtml(r.quote)}"</p>
              <div class="review-author">
                <strong>${escapeHtml(r.bride_name)}</strong>
                <span>${escapeHtml(r.event_type)}</span>
              </div>
            </article>`
          )
          .join('')}
      </div>`
    : `
      <div class="chapter-rail">
        <span>Visit Our Manhari Studio</span>
        <span>Direct consultation and bridal slot booking</span>
      </div>
      <div class="chapter-head">
        <div>
          <h2 class="display-lg">Plan your wedding look directly with our artists</h2>
        </div>
      </div>
      <div class="location-grid">
        <div class="info-card">
          <h3>Manhari Studio</h3>
          <p>${escapeHtml(studio.city)}. Calm AC vanity suite for brides and wedding families.</p>
          <a class="btn btn-ghost-light btn-sm mt-2" href="${escapeHtml(studio.mapsUrl)}" target="_blank" rel="noopener noreferrer">Open Google Maps</a>
        </div>
        <div class="info-card">
          <h3>Working Hours</h3>
          <p>${escapeHtml(studio.hours)}. Early-morning bridal bookings arranged by appointment.</p>
        </div>
        <div class="info-card">
          <h3>Direct WhatsApp</h3>
          <p>Message ${escapeHtml(studio.phone)} with your event date and lehenga reference to check slot availability.</p>
          <a class="btn btn-primary btn-sm mt-2" href="#/booking">Check Date Slot</a>
        </div>
      </div>`;

  return `
    <section class="hero-atelier">
      <div class="hero-studio-keylight" aria-hidden="true"></div>
      <div class="hero-monumental-type" aria-hidden="true">G L MAKEOVER</div>

      <div class="container hero-shell">
        <div class="hero-grid">
          <div class="hero-copy">
            <p class="hero-location">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>
              <span>${escapeHtml(studio.shortName)}, ${escapeHtml(studio.city)}</span>
            </p>
            <h1 class="display-xl">HD and Airbrush bridal makeup built for 16-hour weddings.</h1>
            <p class="lead-copy">
              Skin-matched HD and silicone airbrush looks, fresh floral buns, and double-dupatta draping for brides in Manhari and Farrukhabad. Transparent packages from ₹2,999 to ₹22,999.
            </p>
            <div class="hero-cta-row">
              <a class="btn btn-rosegold" href="#/booking">Book Bridal Slot</a>
              <a class="btn btn-ghost-dark" href="#/gallery">Explore Lookbook</a>
              <a class="btn btn-ghost-dark" href="#/plans">Compare Packages</a>
            </div>
          </div>

          <div class="stage-card" id="hero-stage-card">
            <img id="hero-fallback-img" class="stage-photo-fallback" src="${escapeHtml(heroFrames[0].src)}" alt="${escapeHtml(heroFrames[0].title)}" fetchpriority="high" />
            <div id="hero-3d-host" class="stage-canvas-host" aria-label="Interactive 3D bridal vanity mirror - drag horizontally to tilt"></div>
            <div class="stage-vignette" aria-hidden="true"></div>

            <div class="stage-top-bar">
              <div class="glass-segment liquid-glass has-refract" id="hero-mode-toggle" role="tablist" aria-label="Display mode - tap or swipe to switch">
                <span class="hero-mode-lens" id="hero-mode-lens" aria-hidden="true"></span>
                <button type="button" role="tab" aria-selected="true" class="glass-seg-btn is-active" id="mode-3d-btn">
                  <svg class="mode-glyph" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="11" rx="6.5" ry="8"/><line x1="7" y1="21" x2="17" y2="21"/></svg>
                  <span>3D Vanity</span>
                </button>
                <button type="button" role="tab" aria-selected="false" class="glass-seg-btn" id="mode-photo-btn">
                  <svg class="mode-glyph" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="12" r="3.2"/></svg>
                  <span>Photo</span>
                </button>
              </div>
              <button type="button" class="stage-icon-btn liquid-glass" id="stage-pause-btn">Pause</button>
            </div>

            <div class="stage-dock liquid-glass has-refract">
              <div class="stage-caption">
                <strong id="stage-frame-title">${escapeHtml(heroFrames[0].title)}</strong>
                <span id="stage-frame-meta">${escapeHtml(heroFrames[0].location)}</span>
              </div>
              <div class="stage-dock-controls">
                <div class="stage-frame-dots" aria-label="Switch bridal look">
                  ${heroFrames
                    .slice(0, 4)
                    .map(
                      (f, i) => `<button type="button" class="stage-dot ${i === 0 ? 'is-active' : ''}" data-hero-frame="${i}" aria-label="Preview ${escapeHtml(f.title)}"><img src="${escapeHtml(f.src)}" alt="" /></button>`
                    )
                    .join('')}
                </div>
                <a class="dock-book-cta" href="#/booking">Reserve</a>
              </div>
            </div>
          </div>
        </div>

        <div class="hero-spec-ledger" aria-label="Studio specifications">
          <div class="spec-cell">
            <span class="spec-label">Packages</span>
            <strong class="spec-value">₹2,999 - ₹22,999</strong>
          </div>
          <div class="spec-cell">
            <span class="spec-label">Wear Longevity</span>
            <strong class="spec-value">16+ Hours HD &amp; Airbrush</strong>
          </div>
          <div class="spec-cell">
            <span class="spec-label">Studio Hours</span>
            <strong class="spec-value">10:00 AM - 8:30 PM</strong>
          </div>
          <div class="spec-cell">
            <span class="spec-label">${offer.active ? escapeHtml(offer.title) : 'Booking Line'}</span>
            <strong class="spec-value">${offer.active ? `${offer.percent}% Off Early Slots` : escapeHtml(studio.phone)}</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="lifted-sheet">
      <div class="container">
        <div class="chapter-rail">
          <span>Brides of ${escapeHtml(studio.name)}</span>
          <span>Swipe or drag the reel - tap expand for fullscreen</span>
        </div>
        <div class="chapter-head">
          <div>
            <h2 class="display-lg">Natural radiance built for daylight and flash cameras</h2>
            <p>Every skin tone receives a custom-mixed undertone rather than a pale mask. From daytime functions to late-night pheras, our bases stay breathable and smooth.</p>
          </div>
          <a class="btn btn-ghost-light" href="#/gallery">Open Full Lookbook</a>
        </div>

        <div class="coverflow-track" id="cf-track">${coverflowSlides}</div>
        <div class="cf-controls">
          <div class="cf-dots" id="cf-dots">${cfDots}</div>
          <div class="cf-nav-btns">
            <button type="button" class="icon-circle-btn" id="cf-play-btn" aria-label="Pause slideshow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            </button>
            <button type="button" class="icon-circle-btn" id="cf-prev-btn" aria-label="Previous look">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <button type="button" class="icon-circle-btn" id="cf-next-btn" aria-label="Next look">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="cashmere-chapter">
      <div class="container">
        <div class="chapter-rail">
          <span>Explore By Ceremony &amp; Finish</span>
          <span>Tap any category to inspect matching looks</span>
        </div>
        <div class="chapter-head">
          <div>
            <h2 class="display-lg">Tailored to every ceremony on your wedding calendar</h2>
          </div>
          <a class="btn btn-primary" href="#/gallery">Browse Lookbook</a>
        </div>

        <div class="ceremony-editorial">
          <a class="ceremony-lead" href="#/gallery?cat=HD+Bridal">
            <div class="ceremony-lead-media">
              <img src="${escapeHtml(findCatImg('HD Bridal', '/assets/photos/01-hero-bridal-velvet.webp'))}" alt="HD Signature Bridal Makeup" loading="lazy" />
            </div>
            <div class="ceremony-lead-body">
              <div class="ceremony-row-head">
                <h3>HD &amp; Airbrush Bridal</h3>
                <span class="ceremony-link-label">Inspect Bridal Looks</span>
              </div>
              <p>Undertone-matched luminous coverage, kundan jewellery setting, braided floral buns, and secure double-dupatta draping built for 16-hour weddings.</p>
            </div>
          </a>

          <div class="ceremony-index">
            <a class="ceremony-row" href="#/gallery?cat=Reception+Glam">
              <div class="ceremony-thumb">
                <img src="${escapeHtml(findCatImg('Reception Glam', '/assets/photos/04-reception-smoky-glam.webp'))}" alt="Reception Evening Glam" loading="lazy" />
              </div>
              <div class="ceremony-row-body">
                <div class="ceremony-row-head">
                  <h3>Reception Glam</h3>
                  <span class="ceremony-link-label">View</span>
                </div>
                <p>Smoked shimmer eyes, luminous cheekbones, and sculpted evening updos or soft waves.</p>
              </div>
            </a>

            <a class="ceremony-row" href="#/gallery?cat=Engagement+%26+Party">
              <div class="ceremony-thumb">
                <img src="${escapeHtml(findCatImg('Engagement & Party', '/assets/photos/05-engagement-rose-glam.webp'))}" alt="Engagement and Party Makeup" loading="lazy" />
              </div>
              <div class="ceremony-row-body">
                <div class="ceremony-row-head">
                  <h3>Engagement &amp; Party Glam</h3>
                  <span class="ceremony-link-label">View</span>
                </div>
                <p>Voluminous Hollywood curls, pastel shimmer lids, and camera-ready styling for brides and sisters.</p>
              </div>
            </a>

            <a class="ceremony-row" href="#/gallery?cat=Hairstyling+%26+Draping">
              <div class="ceremony-thumb">
                <img src="${escapeHtml(findCatImg('Hairstyling & Draping', '/assets/photos/07-bridal-floral-bun.webp'))}" alt="Bridal hairstyling and draping" loading="lazy" />
              </div>
              <div class="ceremony-row-body">
                <div class="ceremony-row-head">
                  <h3>Floral Hairstyles &amp; Veil Draping</h3>
                  <span class="ceremony-link-label">View</span>
                </div>
                <p>Fresh mogra gajra buns, balanced matha patti placement, and neat bridal dupatta pleating.</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="silk-chapter">
      <div class="container editorial-split">
        <div class="oval-vanity-frame">
          <img src="${escapeHtml(homeSig.src)}" alt="${escapeHtml(homeSig.title)}" loading="lazy" />
        </div>
        <div>
          <h2 class="display-lg">Why brides across Farrukhabad book their wedding morning with us</h2>
          <p class="lead-copy t-muted mt-2">
            Your wedding morning should feel calm and unrushed. We take limited brides per wedding date so you get full attention, clean tools, and on-time finishing before your portraits begin.
          </p>
          <div class="atelier-points">
            <div class="atelier-point">
              <h3>True undertone matching with zero white cast</h3>
              <p>Foundation and concealer are blended specifically for Indian golden and warm undertones so flash photography looks natural.</p>
            </div>
            <div class="atelier-point">
              <h3>Clean brushes and hygienic skin prep</h3>
              <p>Every brush is sanitized between clients, with skin prep tailored to oily, dry, or sensitive skin types.</p>
            </div>
            <div class="atelier-point">
              <h3>Finished on your exact Ready-By clock</h3>
              <p>Whether you get ready in our Manhari AC studio or book our travel team to your wedding venue, you step out on time.</p>
            </div>
          </div>
          <div class="hero-cta-row">
            <a class="btn btn-primary" href="#/about">About Our Studio</a>
            <a class="btn btn-ghost-light" href="#/booking">Check Date Slot</a>
          </div>
        </div>
      </div>
    </section>

    <section class="espresso-chapter">
      <div class="container">
        <div class="chapter-rail">
          <span>Transparent Makeup Packages</span>
          <span>${offer.active ? `${offer.percent}% ${escapeHtml(offer.title)} active` : 'Direct studio pricing'}</span>
        </div>
        <div class="chapter-head">
          <div>
            <h2 class="display-lg">Packages built for brides and wedding families</h2>
            <p>Pick your bridal look, add extra Sider / Family makeups on the Booking page, and confirm your slot straight on WhatsApp.</p>
          </div>
          <a class="btn btn-rosegold" href="#/plans">See All ${plans.length} Packages</a>
        </div>
        <div class="plans-grid">${planTeasers}</div>
      </div>
    </section>

    <section class="silk-chapter">
      <div class="container">
        ${reviewsBlock}

        <div class="next-page-bar">
          <div>
            <span class="t-sm t-muted">Next Page</span>
            <h3 class="display-md">Browse the Complete Bridal Lookbook</h3>
          </div>
          <a class="btn btn-primary" href="#/gallery">Open Bridal Lookbook</a>
        </div>
      </div>
    </section>
  `;
}

function hydrateHomePage(rootEl) {
  const cleanups = [];
  const heroFrames = getHeroFrames().slice(0, 5);
  const gallery = getGalleryItems();
  const cfItems = gallery.slice(0, Math.min(6, gallery.length));

  const stageCard = rootEl.querySelector('#hero-stage-card');
  const stageHost = rootEl.querySelector('#hero-3d-host');
  const fallbackImg = rootEl.querySelector('#hero-fallback-img');
  const titleEl = rootEl.querySelector('#stage-frame-title');
  const metaEl = rootEl.querySelector('#stage-frame-meta');
  const modeWrap = rootEl.querySelector('#hero-mode-toggle');
  const modeLens = rootEl.querySelector('#hero-mode-lens');
  const btn3d = rootEl.querySelector('#mode-3d-btn');
  const btnPhoto = rootEl.querySelector('#mode-photo-btn');
  const btnPause = rootEl.querySelector('#stage-pause-btn');
  const frameDots = Array.from(rootEl.querySelectorAll('[data-hero-frame]'));

  let stageCtrl = null;
  let is3dMode = true;
  let isPaused = false;
  let unmounted = false;
  let lensStretchTimer = 0;

  function syncHeroLens(animateStretch = false) {
    if (!modeLens || !modeWrap) return;
    const active = is3dMode ? btn3d : btnPhoto;
    if (!active) return;
    if (animateStretch && !prefersReducedMotion()) {
      modeLens.classList.add('is-stretching');
      if (lensStretchTimer) clearTimeout(lensStretchTimer);
      lensStretchTimer = setTimeout(() => {
        lensStretchTimer = 0;
        modeLens.classList.remove('is-stretching');
      }, 240);
    }
    modeLens.style.width = `${active.offsetWidth}px`;
    modeLens.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
  }

  const init3D = async () => {
    const ctrl = await mountVanityMirror3D(stageHost, heroFrames[0].src, {
      onReady() {
        if (!unmounted && is3dMode) stageCard.classList.add('is-3d-live');
      }
    });
    if (unmounted) {
      ctrl.dispose();
      return;
    }
    stageCtrl = ctrl;
    if (!ctrl.supported) {
      is3dMode = false;
      stageCard.classList.remove('is-3d-live');
      btn3d.classList.remove('is-active');
      btn3d.setAttribute('aria-selected', 'false');
      btnPhoto.classList.add('is-active');
      btnPhoto.setAttribute('aria-selected', 'true');
      btn3d.disabled = true;
      btnPause.style.display = 'none';
      syncHeroLens(false);
    }
  };

  const tId = setTimeout(init3D, 120);
  requestAnimationFrame(() => syncHeroLens(false));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { if (!unmounted) syncHeroLens(false); });
  }
  cleanups.push(() => {
    unmounted = true;
    clearTimeout(tId);
    if (lensStretchTimer) clearTimeout(lensStretchTimer);
    if (stageCtrl) stageCtrl.dispose();
  });

  const onMode3d = () => {
    if (!stageCtrl || !stageCtrl.supported) return;
    const changed = !is3dMode;
    is3dMode = true;
    stageCard.classList.add('is-3d-live');
    stageHost.style.opacity = '1';
    stageHost.style.pointerEvents = 'auto';
    stageCtrl.setPaused(isPaused);
    btn3d.classList.add('is-active');
    btn3d.setAttribute('aria-selected', 'true');
    btnPhoto.classList.remove('is-active');
    btnPhoto.setAttribute('aria-selected', 'false');
    btnPause.style.display = '';
    syncHeroLens(changed);
  };

  const onModePhoto = () => {
    const changed = is3dMode;
    is3dMode = false;
    stageCard.classList.remove('is-3d-live');
    stageHost.style.opacity = '0';
    stageHost.style.pointerEvents = 'none';
    if (stageCtrl) stageCtrl.setPaused(true);
    btnPhoto.classList.add('is-active');
    btnPhoto.setAttribute('aria-selected', 'true');
    btn3d.classList.remove('is-active');
    btn3d.setAttribute('aria-selected', 'false');
    btnPause.style.display = 'none';
    syncHeroLens(changed);
  };

  // Horizontal swipe gesture directly on the Liquid Glass mode pill
  let modeDragStartX = 0;
  let modeDragging = false;
  const onModeDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    modeDragging = true;
    modeDragStartX = e.clientX;
  };
  const onModeUp = (e) => {
    if (!modeDragging) return;
    modeDragging = false;
    const dx = e.clientX - modeDragStartX;
    if (Math.abs(dx) > 22) {
      if (dx > 0) onModePhoto();
      else onMode3d();
    }
  };
  const onModeKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); onModePhoto(); btnPhoto.focus(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); onMode3d(); btn3d.focus(); }
  };
  const onModeResize = () => syncHeroLens(false);

  const onPauseToggle = () => {
    isPaused = !isPaused;
    btnPause.textContent = isPaused ? 'Play' : 'Pause';
    if (stageCtrl && is3dMode) stageCtrl.setPaused(isPaused);
  };

  btn3d.addEventListener('click', onMode3d);
  btnPhoto.addEventListener('click', onModePhoto);
  modeWrap.addEventListener('pointerdown', onModeDown);
  window.addEventListener('pointerup', onModeUp, { passive: true });
  modeWrap.addEventListener('keydown', onModeKey);
  window.addEventListener('resize', onModeResize, { passive: true });
  btnPause.addEventListener('click', onPauseToggle);
  cleanups.push(() => {
    btn3d.removeEventListener('click', onMode3d);
    btnPhoto.removeEventListener('click', onModePhoto);
    modeWrap.removeEventListener('pointerdown', onModeDown);
    window.removeEventListener('pointerup', onModeUp);
    modeWrap.removeEventListener('keydown', onModeKey);
    window.removeEventListener('resize', onModeResize);
    btnPause.removeEventListener('click', onPauseToggle);
  });

  frameDots.forEach((dot, idx) => {
    const h = () => {
      const f = heroFrames[idx];
      if (!f) return;
      frameDots.forEach((d, j) => d.classList.toggle('is-active', j === idx));
      fallbackImg.src = f.src;
      fallbackImg.alt = f.title;
      titleEl.textContent = f.title;
      metaEl.textContent = f.location;
      if (stageCtrl && stageCtrl.supported) stageCtrl.setPhoto(f.src);
    };
    dot.addEventListener('click', h);
    cleanups.push(() => dot.removeEventListener('click', h));
  });

  const track = rootEl.querySelector('#cf-track');
  const slides = Array.from(track.querySelectorAll('.cf-slide'));
  const dots = Array.from(rootEl.querySelectorAll('.cf-dot'));
  const prevBtn = rootEl.querySelector('#cf-prev-btn');
  const nextBtn = rootEl.querySelector('#cf-next-btn');
  const playBtn = rootEl.querySelector('#cf-play-btn');

  let activeIdx = 0;
  let scrollLockUntil = 0;
  let autoPlay = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let hovering = false;
  let touching = false;
  let inView = true;
  let slideStart = performance.now();
  const SLIDE_MS = 5200;
  let cfRaf = 0;

  function updateCoverflowTransforms() {
    const trackRect = track.getBoundingClientRect();
    const center = trackRect.left + trackRect.width / 2;
    let closest = 0;
    let closestDist = Infinity;

    for (let i = 0; i < slides.length; i++) {
      const r = slides[i].getBoundingClientRect();
      const slideCenter = r.left + r.width / 2;
      const shift = Math.max(-1, Math.min(1, (slideCenter - center) / Math.max(r.width, 1)));
      const absShift = Math.abs(shift);
      slides[i].style.setProperty('--hl-shift', shift.toFixed(4));
      slides[i].style.setProperty('--hl-abs', absShift.toFixed(4));
      if (absShift < closestDist) {
        closestDist = absShift;
        closest = i;
      }
    }
    if (performance.now() > scrollLockUntil && closest !== activeIdx) setActiveDot(closest);
  }

  function setActiveDot(idx) {
    activeIdx = idx;
    slideStart = performance.now();
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === idx);
      const fill = d.querySelector('.cf-dot-fill');
      if (fill) fill.style.transform = 'scaleX(0)';
    });
  }

  function goToSlide(idx, smooth = true) {
    if (!slides.length) return;
    const target = (idx + slides.length) % slides.length;
    setActiveDot(target);
    scrollLockUntil = performance.now() + 560;
    const s = slides[target];
    if (s) {
      const left = s.offsetLeft - (track.clientWidth - s.clientWidth) / 2;
      track.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
    }
  }

  let dragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragLastX = 0;
  let dragLastTime = 0;
  let dragVelocity = 0;
  let elasticTimer = 0;

  const onTrackDown = (e) => {
    if (e.pointerType !== 'mouse' || e.target.closest('button')) return;
    if (elasticTimer) {
      clearTimeout(elasticTimer);
      elasticTimer = 0;
    }
    dragging = true;
    track.classList.add('is-dragging');
    track.style.transition = 'none';
    dragStartX = e.clientX;
    dragLastX = e.clientX;
    dragLastTime = performance.now();
    dragStartScroll = track.scrollLeft;
    dragVelocity = 0;
  };
  const onTrackMove = (e) => {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(1, now - dragLastTime);
    dragVelocity = (e.clientX - dragLastX) / dt;
    dragLastX = e.clientX;
    dragLastTime = now;
    const targetScroll = dragStartScroll - (e.clientX - dragStartX);
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (targetScroll < 0) {
      track.scrollLeft = 0;
      const rawDelta = -targetScroll;
      const rubber = rawDelta * 0.25 / (1 + Math.abs(rawDelta) * 0.004);
      track.style.transform = `translate3d(${rubber.toFixed(1)}px, 0, 0)`;
    } else if (targetScroll > maxScroll) {
      track.scrollLeft = maxScroll;
      const rawDelta = targetScroll - maxScroll;
      const rubber = -(rawDelta * 0.25 / (1 + Math.abs(rawDelta) * 0.004));
      track.style.transform = `translate3d(${rubber.toFixed(1)}px, 0, 0)`;
    } else {
      track.style.transform = '';
      track.scrollLeft = targetScroll;
    }
  };
  const onTrackUp = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('is-dragging');
    if (track.style.transform) {
      track.style.transition = 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = 'translate3d(0, 0, 0)';
      elasticTimer = setTimeout(() => {
        elasticTimer = 0;
        track.style.transition = '';
        track.style.transform = '';
      }, 290);
    }
    if (Math.abs(dragVelocity) > 0.45) goToSlide(activeIdx + (dragVelocity < 0 ? 1 : -1));
  };

  const onTrackScroll = () => updateCoverflowTransforms();
  const onTrackEnter = () => { hovering = true; };
  const onTrackLeave = () => { hovering = false; slideStart = performance.now(); };
  const onTrackTouchStart = () => { touching = true; };
  const onTrackTouchEnd = () => { touching = false; slideStart = performance.now(); };

  track.addEventListener('scroll', onTrackScroll, { passive: true });
  track.addEventListener('pointerdown', onTrackDown);
  window.addEventListener('pointermove', onTrackMove, { passive: true });
  window.addEventListener('pointerup', onTrackUp, { passive: true });
  track.addEventListener('mouseenter', onTrackEnter);
  track.addEventListener('mouseleave', onTrackLeave);
  track.addEventListener('touchstart', onTrackTouchStart, { passive: true });
  track.addEventListener('touchend', onTrackTouchEnd, { passive: true });
  window.addEventListener('resize', updateCoverflowTransforms, { passive: true });

  const onPrev = () => goToSlide(activeIdx - 1);
  const onNext = () => goToSlide(activeIdx + 1);
  const onTogglePlay = () => {
    autoPlay = !autoPlay;
    slideStart = performance.now();
    playBtn.setAttribute('aria-label', autoPlay ? 'Pause slideshow' : 'Play slideshow');
    playBtn.innerHTML = autoPlay
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
      : '<svg class="play-icon-optical" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
  };

  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  playBtn.addEventListener('click', onTogglePlay);

  dots.forEach((d, idx) => {
    const h = () => goToSlide(idx);
    d.addEventListener('click', h);
    cleanups.push(() => d.removeEventListener('click', h));
  });

  Array.from(rootEl.querySelectorAll('[data-expand-idx]')).forEach((btn) => {
    const h = () => openLightbox(cfItems, Number(btn.dataset.expandIdx));
    btn.addEventListener('click', h);
    cleanups.push(() => btn.removeEventListener('click', h));
  });

  const cfIo = new IntersectionObserver((entries) => {
    inView = !!(entries[0] && entries[0].isIntersecting);
    if (inView) slideStart = performance.now();
  }, { threshold: 0.15 });
  cfIo.observe(track);

  function cfLoop(now) {
    cfRaf = requestAnimationFrame(cfLoop);
    const activeFill = dots[activeIdx] && dots[activeIdx].querySelector('.cf-dot-fill');
    if (autoPlay && !hovering && !touching && !dragging && inView && !document.hidden) {
      const progress = Math.min(1, (now - slideStart) / SLIDE_MS);
      if (activeFill) activeFill.style.transform = `scaleX(${progress.toFixed(4)})`;
      if (progress >= 1) goToSlide(activeIdx + 1);
    } else {
      slideStart = now;
    }
  }
  cfRaf = requestAnimationFrame(cfLoop);
  requestAnimationFrame(updateCoverflowTransforms);

  cleanups.push(() => {
    if (elasticTimer) clearTimeout(elasticTimer);
    cancelAnimationFrame(cfRaf);
    cfIo.disconnect();
    track.removeEventListener('scroll', onTrackScroll);
    track.removeEventListener('pointerdown', onTrackDown);
    window.removeEventListener('pointermove', onTrackMove);
    window.removeEventListener('pointerup', onTrackUp);
    track.removeEventListener('mouseenter', onTrackEnter);
    track.removeEventListener('mouseleave', onTrackLeave);
    track.removeEventListener('touchstart', onTrackTouchStart);
    track.removeEventListener('touchend', onTrackTouchEnd);
    window.removeEventListener('resize', updateCoverflowTransforms);
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    playBtn.removeEventListener('click', onTogglePlay);
  });

  return () => cleanups.forEach((fn) => fn());
}

/* ==========================================================================
   PAGE 2: BRIDAL LOOKBOOK (#/gallery)
   ========================================================================== */
function renderGalleryPage(query) {
  const gallery = getGalleryItems();
  const presentCats = Array.from(new Set(gallery.map((g) => g.category)));
  const categories = ['All', ...presentCats];
  const reqCat = query.get('cat');
  const startCat = reqCat && categories.includes(reqCat) ? reqCat : 'All';
  const headerPhoto = gallery.find((g) => g.category === 'Airbrush Bridal') || gallery[0];

  return `
    <section class="sub-hero">
      <img class="sub-hero-bg" src="${escapeHtml(headerPhoto.src)}" alt="" />
      <div class="sub-hero-scrim" aria-hidden="true"></div>
      <div class="container sub-hero-inner">
        <h1 class="display-xl">Bridal Makeup Lookbook</h1>
        <p class="lead-copy">
          Filter studio bridal finishes by ceremony - HD Bridal, Airbrush Bridal, Reception Glam, Engagement &amp; Party, and Hairstyling &amp; Draping. Tap any portrait to zoom fullscreen or book that exact look.
        </p>
      </div>
    </section>

    <section class="lifted-sheet">
      <div class="container">
        <div class="filter-rail-wrap">
          <div class="segmented-control" id="gallery-filter" role="tablist" aria-label="Filter lookbook by finish or ceremony">
            <span class="seg-indicator is-liquid-lens" id="seg-indicator" aria-hidden="true"></span>
            ${categories
              .map(
                (cat) => `<button type="button" role="tab" aria-selected="${cat === startCat}" class="seg-btn ${cat === startCat ? 'is-active' : ''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
              )
              .join('')}
          </div>
          <span id="gallery-count" class="t-sm t-muted">Showing ${gallery.length} looks</span>
        </div>

        <div class="spotlight-box" id="spotlight-box">
          <div class="spotlight-stage" id="spotlight-stage">
            <img class="spotlight-img" id="spotlight-img" src="${escapeHtml(gallery[0].src)}" alt="${escapeHtml(gallery[0].title)}" />
          </div>
          <div class="spotlight-bar">
            <div>
              <strong id="spotlight-title" class="t-display t-xl">${escapeHtml(gallery[0].title)}</strong>
              <div id="spotlight-meta" class="t-sm t-taupe">${escapeHtml(gallery[0].category)} - ${escapeHtml(gallery[0].location)}</div>
            </div>
            <div class="flex-row">
              <button type="button" class="stage-icon-btn liquid-glass" id="spot-prev">Prev</button>
              <button type="button" class="stage-icon-btn liquid-glass" id="spot-next">Next</button>
              <button type="button" class="btn btn-rosegold btn-sm" id="spot-expand">Fullscreen</button>
            </div>
          </div>
          <div class="thumb-strip" id="thumb-strip"></div>
        </div>

        <div class="gallery-grid" id="gallery-grid"></div>

        <div class="next-page-bar">
          <div>
            <span class="t-sm t-muted">Next Page</span>
            <h3 class="display-md">Inside Gorgeous Look Makeover</h3>
          </div>
          <a class="btn btn-primary" href="#/about">About Studio</a>
        </div>
      </div>
    </section>
  `;
}

function hydrateGalleryPage(rootEl, query) {
  const gallery = getGalleryItems();
  const filterWrap = rootEl.querySelector('#gallery-filter');
  const segBtns = Array.from(filterWrap.querySelectorAll('.seg-btn'));
  const indicator = rootEl.querySelector('#seg-indicator');
  const countEl = rootEl.querySelector('#gallery-count');
  const gridEl = rootEl.querySelector('#gallery-grid');

  const spotBox = rootEl.querySelector('#spotlight-box');
  const spotStage = rootEl.querySelector('#spotlight-stage');
  const spotTitle = rootEl.querySelector('#spotlight-title');
  const spotMeta = rootEl.querySelector('#spotlight-meta');
  const spotPrev = rootEl.querySelector('#spot-prev');
  const spotNext = rootEl.querySelector('#spot-next');
  const spotExpand = rootEl.querySelector('#spot-expand');
  const thumbStrip = rootEl.querySelector('#thumb-strip');

  const reqCat = query.get('cat');
  let activeCat = segBtns.some((b) => b.dataset.cat === reqCat) ? reqCat : 'All';
  let filtered = [...gallery];
  let spotIdx = 0;
  let touchStartX = 0;

  let segStretchTimer = 0;
  function positionIndicator(animateStretch = false) {
    const active = filterWrap.querySelector('.seg-btn.is-active');
    if (!active) return;
    if (animateStretch && !prefersReducedMotion()) {
      indicator.classList.add('is-stretching');
      if (segStretchTimer) clearTimeout(segStretchTimer);
      segStretchTimer = setTimeout(() => {
        segStretchTimer = 0;
        indicator.classList.remove('is-stretching');
      }, 240);
    }
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
  }

  function renderSpotlight(dir = '') {
    const item = filtered[spotIdx] || filtered[0];
    if (!item) return;
    const wipeClass = !prefersReducedMotion() && dir ? (dir === 'prev' ? ' is-wipe-prev' : ' is-wipe-next') : '';
    spotStage.innerHTML = `<img class="spotlight-img${wipeClass}" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" />`;
    spotTitle.textContent = item.title;
    spotMeta.textContent = `${item.category} - ${item.location}`;
    Array.from(thumbStrip.querySelectorAll('.thumb-btn')).forEach((b, i) => {
      b.classList.toggle('is-active', i === spotIdx);
    });
  }

  function renderFiltered() {
    filtered = activeCat === 'All' ? [...gallery] : gallery.filter((g) => g.category === activeCat);
    spotIdx = 0;
    countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'look' : 'looks'}`;
    if (spotBox) spotBox.classList.toggle('is-hidden', filtered.length === 0);

    thumbStrip.innerHTML = filtered
      .map(
        (item, idx) => `<button type="button" class="thumb-btn ${idx === 0 ? 'is-active' : ''}" data-thumb="${idx}" aria-label="Show ${escapeHtml(item.title)}"><img src="${escapeHtml(item.src)}" alt="" /></button>`
      )
      .join('');

    gridEl.innerHTML = filtered.length
      ? filtered
          .map(
            (item, idx) => `
            <button type="button" class="gallery-tile ${item.wide && activeCat === 'All' ? 'is-wide' : ''}" data-tile-idx="${idx}">
              <div class="gallery-tile-media">
                <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
              </div>
              <div class="gallery-tile-cap">
                <strong>${escapeHtml(item.title)}</strong>
                <span>${escapeHtml(item.category)} - ${escapeHtml(item.location)}</span>
              </div>
            </button>`
          )
          .join('')
      : `<div class="empty-state-box">
           <h3>No looks in this category yet</h3>
           <p>Switch back to All to inspect every bridal portrait from our studio.</p>
           <button type="button" class="btn btn-primary btn-sm" id="gallery-reset-cat">Show All Looks</button>
         </div>`;

    renderSpotlight('');
  }

  const onFilterClick = (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    if (activeCat !== 'All') trackPulse({ category: activeCat });
    segBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    positionIndicator(true);
    renderFiltered();
  };

  // Horizontal swipe-to-scrub & Arrow-key navigation on Lookbook Liquid-Lens rail
  let railDrag = false;
  let railStartX = 0;
  const onRailDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (filterWrap.scrollWidth > filterWrap.clientWidth + 4) return;
    railDrag = true;
    railStartX = e.clientX;
  };
  const onRailUp = (e) => {
    if (!railDrag) return;
    railDrag = false;
    const dx = e.clientX - railStartX;
    if (Math.abs(dx) > 36) {
      const idx = segBtns.findIndex((b) => b.classList.contains('is-active'));
      if (idx >= 0) {
        const nextIdx = Math.max(0, Math.min(segBtns.length - 1, idx + (dx < 0 ? 1 : -1)));
        if (nextIdx !== idx) segBtns[nextIdx].click();
      }
    }
  };
  const onRailKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const idx = segBtns.findIndex((b) => b.classList.contains('is-active'));
    const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + segBtns.length) % segBtns.length;
    segBtns[nextIdx].click();
    segBtns[nextIdx].focus();
  };

  const onThumbClick = (e) => {
    const btn = e.target.closest('.thumb-btn');
    if (!btn) return;
    const nextIdx = Number(btn.dataset.thumb);
    const dir = nextIdx < spotIdx ? 'prev' : 'next';
    spotIdx = nextIdx;
    renderSpotlight(dir);
  };

  const onGridClick = (e) => {
    if (e.target.closest('#gallery-reset-cat')) {
      const allBtn = filterWrap.querySelector('[data-cat="All"]');
      if (allBtn) allBtn.click();
      return;
    }
    const tile = e.target.closest('.gallery-tile');
    if (!tile) return;
    openLightbox(filtered, Number(tile.dataset.tileIdx));
  };

  const onPrev = () => { if (!filtered.length) return; spotIdx = (spotIdx - 1 + filtered.length) % filtered.length; renderSpotlight('prev'); };
  const onNext = () => { if (!filtered.length) return; spotIdx = (spotIdx + 1) % filtered.length; renderSpotlight('next'); };
  const onExpand = () => openLightbox(filtered, spotIdx);

  const onTouchStart = (e) => { if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 42) (dx < 0 ? onNext : onPrev)();
  };

  filterWrap.addEventListener('click', onFilterClick);
  filterWrap.addEventListener('pointerdown', onRailDown);
  window.addEventListener('pointerup', onRailUp, { passive: true });
  filterWrap.addEventListener('keydown', onRailKey);
  thumbStrip.addEventListener('click', onThumbClick);
  gridEl.addEventListener('click', onGridClick);
  spotPrev.addEventListener('click', onPrev);
  spotNext.addEventListener('click', onNext);
  spotExpand.addEventListener('click', onExpand);
  spotStage.addEventListener('touchstart', onTouchStart, { passive: true });
  spotStage.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('resize', positionIndicator, { passive: true });

  if (activeCat !== 'All') trackPulse({ category: activeCat });
  renderFiltered();
  requestAnimationFrame(positionIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionIndicator);

  return () => {
    if (segStretchTimer) clearTimeout(segStretchTimer);
    filterWrap.removeEventListener('click', onFilterClick);
    filterWrap.removeEventListener('pointerdown', onRailDown);
    window.removeEventListener('pointerup', onRailUp);
    filterWrap.removeEventListener('keydown', onRailKey);
    thumbStrip.removeEventListener('click', onThumbClick);
    gridEl.removeEventListener('click', onGridClick);
    spotPrev.removeEventListener('click', onPrev);
    spotNext.removeEventListener('click', onNext);
    spotExpand.removeEventListener('click', onExpand);
    spotStage.removeEventListener('touchstart', onTouchStart);
    spotStage.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('resize', positionIndicator);
  };
}

/* ==========================================================================
   PAGE 3: ABOUT STUDIO (#/about)
   ========================================================================== */
function getBridalPrepSteps() {
  const atelierPhoto = getSlotPhoto('about_atelier', '/assets/photos/10-vanity-atelier-kit.webp');
  const gallery = getGalleryItems();
  const airbrush = gallery.find((g) => g.category === 'Airbrush Bridal') || gallery[0];
  const bun = gallery.find((g) => g.category === 'Hairstyling & Draping') || gallery[0];
  const hero = gallery[0] || atelierPhoto;

  return [
    {
      step: 'Step 01 - Skin Prep & Shade Match',
      title: 'Hydration and true-undertone base check',
      copy: 'We begin with pH-balanced cleansing, hydrating prep, and primer matched to your skin type so makeup sits comfortably like natural skin.',
      img: atelierPhoto.src,
      alt: atelierPhoto.title
    },
    {
      step: 'Step 02 - Eye Artistry & Complexion',
      title: 'Lightweight HD or Airbrush finish built for flash',
      copy: 'We build eye shimmer, liner, and complexion in thin breathable layers that resist tears, humidity, and wedding stage lights.',
      img: airbrush.src,
      alt: airbrush.title
    },
    {
      step: 'Step 03 - Hair Sculpture & Fresh Florals',
      title: 'Secure bridal buns, mogra gajra, or soft waves',
      copy: 'Hair is prepped for volume and pinned symmetrically with fresh mogra garlands, roses, or curls designed to hold heavy matha patti comfortably.',
      img: bun.src,
      alt: bun.title
    },
    {
      step: 'Step 04 - Jewellery & Double Dupatta Draping',
      title: 'Neat pleating and final portrait check',
      copy: 'We set your nath, choker, rani haar, and bridal veil cleanly before your photos so every frame looks balanced from every angle.',
      img: hero.src,
      alt: hero.title
    }
  ];
}

function renderAboutPage() {
  const { studio, reviews } = siteData;
  const atelierPhoto = getSlotPhoto('about_atelier', '/assets/photos/10-vanity-atelier-kit.webp');
  const steps = getBridalPrepSteps();

  const reviewsSection = reviews.length
    ? `
      <div class="reviews-grid mb-4">
        ${reviews
          .slice(0, 3)
          .map(
            (r) => `
            <article class="review-card">
              <p class="review-quote">"${escapeHtml(r.quote)}"</p>
              <div class="review-author">
                <strong>${escapeHtml(r.bride_name)}</strong>
                <span>${escapeHtml(r.event_type)}</span>
              </div>
            </article>`
          )
          .join('')}
      </div>`
    : '';

  return `
    <section class="sub-hero">
      <img class="sub-hero-bg" src="${escapeHtml(atelierPhoto.src)}" alt="" />
      <div class="sub-hero-scrim" aria-hidden="true"></div>
      <div class="container sub-hero-inner">
        <h1 class="display-xl">Skin-first bridal artistry in Manhari.</h1>
        <p class="lead-copy">
          ${escapeHtml(studio.name)} (${escapeHtml(studio.shortName)}) brings calm wedding-morning preparation, neat hairstyling, and clean long-wear bridal makeup to brides across Farrukhabad and Fatehgarh.
        </p>
      </div>
    </section>

    <section class="lifted-sheet">
      <div class="container editorial-split">
        <div>
          <div class="sticky-frame">
            <img src="${escapeHtml(atelierPhoto.src)}" alt="${escapeHtml(atelierPhoto.title)}" />
          </div>
        </div>
        <div>
          <h2 class="display-lg">Unrushed prep, sanitized brushes, natural skin glow</h2>
          <p class="t-muted mt-2">
            Every bride has a distinct skin tone, lehenga shade, and ceremony light. At ${escapeHtml(studio.name)}, we match complexion tones accurately and design eye makeup and hairstyling to complement your jewelry without looking heavy.
          </p>
          <div class="atelier-points">
            <div class="atelier-point">
              <h3>Dedicated Bridal Attention</h3>
              <p>Limited bridal bookings per date ensure dedicated time for skin prep, hair sculpture, and jewelry setting.</p>
            </div>
            <div class="atelier-point">
              <h3>Manhari Studio &amp; Venue Travel</h3>
              <p>Get ready in our calm AC bridal studio in Manhari, or book our portable lighting travel team to your wedding lawn or hotel.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cashmere-chapter">
      <div class="container">
        <div class="chapter-rail">
          <span>Your 4-Step Bridal Preparation</span>
          <span>How we pace 3.5 calm hours from bare skin to bridal reveal</span>
        </div>
        <div class="chapter-head">
          <div>
            <h2 class="display-lg">Inside a Gorgeous Look bridal session</h2>
            <p>Tap or scroll through each stage of our bridal prep workflow.</p>
          </div>
        </div>

        <div class="sticky-walkthrough">
          <div class="sticky-visual-col">
            <div class="sticky-frame" id="about-sticky-frame">
              <div class="sticky-frame-inner">
                <img src="${escapeHtml(steps[0].img)}" alt="${escapeHtml(steps[0].alt)}" />
              </div>
            </div>
            <div class="flex-between mt-2">
              <span id="about-step-counter" class="t-sm t-muted">Step 01 of 04</span>
              <div class="flex-row">
                <button type="button" class="icon-circle-btn" id="step-prev-btn" aria-label="Previous step">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <button type="button" class="icon-circle-btn" id="step-next-btn" aria-label="Next step">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>
            </div>
          </div>

          <div class="step-cards">
            ${steps
              .map(
                (s, i) => `
              <article class="step-card ${i === 0 ? 'is-active' : ''}" data-step-idx="${i}" tabindex="0">
                <div class="step-tag">${escapeHtml(s.step)}</div>
                <h3>${escapeHtml(s.title)}</h3>
                <p>${escapeHtml(s.copy)}</p>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="silk-chapter">
      <div class="container">
        ${reviewsSection}

        <div class="location-grid">
          <div class="info-card">
            <h3>Visit Our Manhari Studio</h3>
            <p>${escapeHtml(studio.city)}. Private AC bridal dressing space with easy access.</p>
            <a class="btn btn-ghost-light btn-sm mt-2" href="${escapeHtml(studio.mapsUrl)}" target="_blank" rel="noopener noreferrer">Open Google Maps</a>
          </div>
          <div class="info-card">
            <h3>Studio Timings</h3>
            <p>${escapeHtml(studio.hours)}. Early-morning bridal slots from 5:00 AM arranged by advance booking.</p>
          </div>
          <div class="info-card">
            <h3>Direct Booking Line</h3>
            <p>Call or WhatsApp ${escapeHtml(studio.phone)} to check bridal slot availability for your wedding date.</p>
            <a class="btn btn-primary btn-sm mt-2" href="#/booking">Book Bridal Slot</a>
          </div>
        </div>

        <div class="next-page-bar">
          <div>
            <span class="t-sm t-muted">Next Page</span>
            <h3 class="display-md">Compare Bridal Packages &amp; Styling Add-Ons</h3>
          </div>
          <a class="btn btn-primary" href="#/plans">View Makeup Packages</a>
        </div>
      </div>
    </section>
  `;
}

function hydrateAboutPage(rootEl) {
  const steps = getBridalPrepSteps();
  const frameWrap = rootEl.querySelector('#about-sticky-frame');
  const counterEl = rootEl.querySelector('#about-step-counter');
  const cards = Array.from(rootEl.querySelectorAll('.step-card'));
  const prevBtn = rootEl.querySelector('#step-prev-btn');
  const nextBtn = rootEl.querySelector('#step-next-btn');

  let cur = 0;
  function setStep(idx) {
    const next = (idx + steps.length) % steps.length;
    if (next === cur && frameWrap.querySelector('img')) return;
    cur = next;
    const s = steps[cur];
    cards.forEach((c, i) => c.classList.toggle('is-active', i === cur));
    frameWrap.innerHTML = `<div class="sticky-frame-inner"><img src="${escapeHtml(s.img)}" alt="${escapeHtml(s.alt)}" /></div>`;
    counterEl.textContent = `Step 0${cur + 1} of 0${steps.length}`;
  }

  const cardHandlers = cards.map((card, i) => {
    const h = () => setStep(i);
    const kh = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setStep(i);
      }
    };
    card.addEventListener('click', h);
    card.addEventListener('keydown', kh);
    return { card, h, kh };
  });

  const onPrev = () => setStep(cur - 1);
  const onNext = () => setStep(cur + 1);
  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.stepIdx);
          if (!Number.isNaN(idx)) setStep(idx);
        }
      }
    },
    { rootMargin: '-36% 0px -44% 0px', threshold: 0.1 }
  );
  cards.forEach((c) => io.observe(c));

  return () => {
    io.disconnect();
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    cardHandlers.forEach(({ card, h, kh }) => {
      card.removeEventListener('click', h);
      card.removeEventListener('keydown', kh);
    });
  };
}

/* ==========================================================================
   PAGE 4: MAKEUP PACKAGES & STYLING ADD-ONS (#/plans)
   ========================================================================== */
const BRIDAL_FAQS = [
  {
    q: 'How far in advance should I reserve my wedding bridal slot?',
    a: 'We take limited full bridal bookings per wedding date so every bride receives calm, dedicated attention. Booking 30 to 60 days ahead guarantees your preferred Ready-By time and locks any active seasonal discount.'
  },
  {
    q: 'What is the difference between HD Bridal and Airbrush Bridal?',
    a: 'HD Signature Bridal uses creamy, high-definition liquid foundations blended with pro brushes and sponges for a natural skin glow. Luxury Airbrush uses an ultra-fine silicone mist sprayed evenly onto skin for maximum sweat-resistance and oil control.'
  },
  {
    q: 'Are lashes, lenses, hairstyling, and lehenga dupatta draping included?',
    a: 'Yes. Both HD Signature Bridal and Luxury Airbrush Bridal include lashes, colored contact lenses, sculpted bridal hairstyling with padding, jewellery setting, and double dupatta draping.'
  },
  {
    q: 'Can you also do party makeup for my sisters, mother, and relatives?',
    a: 'Yes. On our Booking page, use the Extra Family / Sider Makeup counter to add family members so our assistant artists coordinate alongside your bridal prep.'
  }
];

function renderPlansPage() {
  const { offer, plans, addons, studio, trendingPlanId } = siteData;
  const gallery = getGalleryItems();
  const headerPhoto = gallery.find((g) => g.src.includes('09-bridal-veil-draping')) || gallery[0];

  const offerCard = offer.active
    ? `
      <div class="live-offer-card">
        <div>
          <span class="offer-pill-tag">Live Bridal Offer${offer.validTill ? ` - Valid till ${escapeHtml(offer.validTill)}` : ''}</span>
          <h3>${escapeHtml(offer.title)} - ${offer.percent}% Off Automatically Applied</h3>
          <p>${escapeHtml(offer.note)}. Prices below already reflect your discounted rate.</p>
        </div>
        <a class="btn btn-rosegold" href="#/booking">Book Slot With Offer</a>
      </div>`
    : '';

  const cardsHtml = plans
    .map((plan) => {
      const { base, finalPrice, savings, hasOffer } = getPlanPricing(plan);
      const isTrend = plan.id === trendingPlanId;
      return `
        <article class="plan-card ${isTrend ? 'is-trending' : ''}" data-plan-card="${escapeHtml(plan.id)}">
          <div>
            <div class="plan-badges">
              ${isTrend ? '<span class="badge-trending">Most Trending Package</span>' : `<span class="badge-views">${escapeHtml(plan.duration)}</span>`}
              <span class="badge-views">${escapeHtml(plan.finish_scope)}</span>
            </div>
            <h3>${escapeHtml(plan.name)}</h3>
            <p class="plan-desc">${escapeHtml(plan.tagline)}</p>
            <div class="plan-price-row">
              <span class="price-final">${formatINR(finalPrice)}</span>
              ${hasOffer ? `<span class="price-old">${formatINR(base)}</span><span class="price-save">Save ${formatINR(savings)}</span>` : ''}
            </div>
            <p class="t-sm t-muted mb-2">
              <strong>Finish:</strong> ${escapeHtml(plan.finish_scope)} | <strong>Prep:</strong> ${escapeHtml(plan.duration)}
            </p>
            <ul class="plan-features">
              ${plan.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
          </div>
          <div class="plan-card-actions">
            <a class="btn btn-primary" href="#/booking?plan=${encodeURIComponent(plan.id)}">Book This Look</a>
          </div>
        </article>`;
    })
    .join('');

  const addonsSection = addons.length
    ? `
      <section class="cashmere-chapter">
        <div class="container">
          <div class="chapter-rail">
            <span>Optional Styling Upgrades &amp; Family Siders</span>
            <span>Extra Sider / Party Makeup: ${formatINR(studio.siderPrice || 2500)} per person</span>
          </div>
          <div class="chapter-head">
            <div>
              <h2 class="display-lg">Add hair extensions, bridal nails, trials, or venue travel</h2>
              <p>Select any optional upgrade on the Booking page and your live estimate updates automatically.</p>
            </div>
            <a class="btn btn-primary" href="#/booking">Customize Your Slot</a>
          </div>
          <div class="addons-grid">
            ${addons
              .map(
                (a) => `
                <article class="addon-card">
                  <div>
                    <h3>${escapeHtml(a.name)}</h3>
                    <p>${escapeHtml(a.note)}</p>
                  </div>
                  <div class="addon-foot">
                    <span class="addon-price">+${formatINR(a.price)}</span>
                    <a class="btn btn-ghost-light btn-sm" href="#/booking?addon=${encodeURIComponent(a.id)}">Add to Booking</a>
                  </div>
                </article>`
              )
              .join('')}
          </div>
        </div>
      </section>`
    : '';

  return `
    <section class="sub-hero">
      <img class="sub-hero-bg" src="${escapeHtml(headerPhoto.src)}" alt="" />
      <div class="sub-hero-scrim" aria-hidden="true"></div>
      <div class="container sub-hero-inner">
        <h1 class="display-xl">Makeup Packages &amp; Bridal Details</h1>
        <p class="lead-copy">
          Clear inclusions and transparent rates for every wedding ceremony. Choose any package to check open slots for your date.
        </p>
      </div>
    </section>

    <section class="lifted-sheet">
      <div class="container">
        ${offerCard}
        <div class="plans-grid">${cardsHtml}</div>
      </div>
    </section>

    ${addonsSection}

    <section class="silk-chapter">
      <div class="container-narrow">
        <div class="chapter-rail">
          <span>Bridal Booking Policies &amp; FAQs</span>
          <span>Everything to know before reserving your date</span>
        </div>
        <h2 class="display-lg mb-3">Common questions from brides and families</h2>
        <div class="accordion-list" id="plans-accordion">
          ${BRIDAL_FAQS.map(
            (item, idx) => `
            <div class="acc-item ${idx === 0 ? 'is-open' : ''}">
              <button type="button" class="acc-trigger" aria-expanded="${idx === 0}">
                <span>${escapeHtml(item.q)}</span>
                <svg class="acc-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </button>
              <div class="acc-body">
                <div class="acc-body-inner"><p>${escapeHtml(item.a)}</p></div>
              </div>
            </div>`
          ).join('')}
        </div>

        <div class="next-page-bar">
          <div>
            <span class="t-sm t-muted">Ready to check your date?</span>
            <h3 class="display-md">Reserve Your Bridal Slot on WhatsApp</h3>
          </div>
          <a class="btn btn-primary" href="#/booking">Book Your Slot</a>
        </div>
      </div>
    </section>
  `;
}

function hydratePlansPage(rootEl) {
  const cards = Array.from(rootEl.querySelectorAll('[data-plan-card]'));
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          trackPulse({ planId: entry.target.dataset.planCard });
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.35 }
  );
  cards.forEach((c) => io.observe(c));

  const acc = rootEl.querySelector('#plans-accordion');
  const onAccClick = (e) => {
    const trig = e.target.closest('.acc-trigger');
    if (!trig) return;
    const item = trig.parentElement;
    const willOpen = !item.classList.contains('is-open');
    item.classList.toggle('is-open', willOpen);
    trig.setAttribute('aria-expanded', String(willOpen));
  };
  acc.addEventListener('click', onAccClick);

  return () => {
    io.disconnect();
    acc.removeEventListener('click', onAccClick);
  };
}

/* ==========================================================================
   PAGE 5: BRIDAL SLOT BOOKING PAGE (#/booking)
   ========================================================================== */
function renderBookingPage(query) {
  const { studio, plans, addons, trendingPlanId } = siteData;
  const gallery = getGalleryItems();
  const headerPhoto = gallery.find((g) => g.category === 'Reception Glam') || gallery[0];
  const prePlanId = query.get('plan') || trendingPlanId || plans[0].id;
  const validPlan = plans.find((p) => p.id === prePlanId) ? prePlanId : plans[0].id;
  const preAddon = query.get('addon') || '';
  const preLook = query.get('look') || '';
  const minDate = todayISO();
  const siderRate = Number(studio.siderPrice || 2500);

  return `
    <section class="sub-hero">
      <img class="sub-hero-bg" src="${escapeHtml(headerPhoto.src)}" alt="" />
      <div class="sub-hero-scrim" aria-hidden="true"></div>
      <div class="container sub-hero-inner">
        <h1 class="display-xl">Check Date &amp; Book Your Bridal Slot</h1>
        <p class="lead-copy">
          Pick your makeup package, optional styling add-ons, extra family siders, and Ready-By time, then send your complete bridal booking brief directly to ${escapeHtml(studio.name)} on WhatsApp.
        </p>
      </div>
    </section>

    <section class="lifted-sheet">
      <div class="container booking-layout">
        <form class="booking-form-card" id="booking-form" novalidate>
          <div class="booking-progress" id="bk-progress" aria-label="Booking brief completion">
            <div class="bp-step is-done" data-bp="1"><span class="bp-num">1</span><span class="bp-label">Package</span></div>
            <div class="bp-track" aria-hidden="true"><span class="bp-fill" id="bp-fill-1"></span></div>
            <div class="bp-step" data-bp="2"><span class="bp-num">2</span><span class="bp-label">Bride &amp; Date</span></div>
            <div class="bp-track" aria-hidden="true"><span class="bp-fill" id="bp-fill-2"></span></div>
            <div class="bp-step" data-bp="3"><span class="bp-num">3</span><span class="bp-label">WhatsApp Brief</span></div>
          </div>
          <div class="form-block">
            <label class="form-label">1. Select Makeup Package</label>
            <div class="plan-picker-grid" id="plan-picker">
              ${plans
                .map((p) => {
                  const { finalPrice } = getPlanPricing(p);
                  const sel = p.id === validPlan;
                  return `
                    <button type="button" class="plan-pick-btn ${sel ? 'is-selected' : ''}" data-pick-plan="${escapeHtml(p.id)}" aria-pressed="${sel}">
                      <strong>${escapeHtml(p.name)}</strong>
                      <span>${formatINR(finalPrice)} - ${escapeHtml(p.duration)}</span>
                    </button>`;
                })
                .join('')}
            </div>
          </div>

          <div class="form-block">
            <label class="form-label">2. Extra Family / Sider Party Makeups (Optional)</label>
            <div class="sider-stepper-bar">
              <div>
                <strong class="t-sm">Sisters, Mother &amp; Bridesmaids</strong>
                <div class="t-xs t-muted">${formatINR(siderRate)} per person - Includes hair and saree/dupatta pinning</div>
              </div>
              <div class="stepper-controls">
                <button type="button" class="stepper-btn" id="sider-minus" aria-label="Decrease sider count">-</button>
                <span class="stepper-val" id="sider-count-val">0</span>
                <button type="button" class="stepper-btn" id="sider-plus" aria-label="Increase sider count">+</button>
              </div>
            </div>
          </div>

          ${
            addons.length
              ? `
          <div class="form-block">
            <label class="form-label">
              3. Optional Styling Add-Ons
              <span class="form-hint">Tap any extras you want included</span>
            </label>
            <div class="addon-toggle-list" id="addon-picker">
              ${addons
                .map((a) => {
                  const sel = a.id === preAddon;
                  return `
                    <button type="button" class="addon-toggle-btn ${sel ? 'is-selected' : ''}" data-pick-addon="${escapeHtml(a.id)}" aria-pressed="${sel}">
                      <div>
                        <strong>${escapeHtml(a.name)}</strong>
                        <span>+${formatINR(a.price)}</span>
                      </div>
                      <span class="addon-check" aria-hidden="true">${sel ? CHECK_SVG : ''}</span>
                    </button>`;
                })
                .join('')}
            </div>
          </div>`
              : ''
          }

          <div class="form-block field-row-2">
            <div>
              <label class="form-label" for="bk-name">4. Bride / Customer Full Name *</label>
              <div class="input-wrap" id="bk-name-wrap">
                <input class="text-input" id="bk-name" type="text" placeholder="Enter full name" autocomplete="name" required />
                <span class="input-check" id="bk-name-check" aria-hidden="true">${CHECK_SVG}</span>
              </div>
            </div>
            <div>
              <label class="form-label" for="bk-phone">Mobile Number (Optional)</label>
              <div class="input-wrap" id="bk-phone-wrap">
                <input class="text-input" id="bk-phone" type="tel" placeholder="10-digit mobile number" autocomplete="tel" />
                <span class="input-check" id="bk-phone-check" aria-hidden="true">${CHECK_SVG}</span>
              </div>
            </div>
          </div>

          <div class="form-block">
            <label class="form-label">5. Where Will You Get Ready?</label>
            <div class="shift-grid" id="mode-picker">
              ${SERVICE_MODES.map(
                (m, i) => `
                <button type="button" class="shift-btn ${i === 0 ? 'is-selected' : ''}" data-mode="${escapeHtml(m.id)}" aria-pressed="${i === 0}">
                  <strong>${escapeHtml(m.title)}</strong>
                  <span>${escapeHtml(m.sub)}</span>
                </button>`
              ).join('')}
            </div>
          </div>

          <div class="form-block field-row-2">
            <div>
              <label class="form-label" for="bk-type">6. Ceremony / Occasion *</label>
              <select class="text-input" id="bk-type">
                ${EVENT_TYPES.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label" for="bk-time">
                7. Ready-By Time *
                <span class="form-hint">When do you need to be ready?</span>
              </label>
              <input class="text-input" id="bk-time" type="time" value="19:30" required />
            </div>
          </div>

          <div class="form-block">
            <label class="form-label" for="bk-date">
              8. Event Date *
              <span class="form-hint">Live bridal slot calendar checks automatically</span>
            </label>
            <input class="text-input" id="bk-date" type="date" min="${minDate}" required />
            <div id="date-avail-chip" class="date-status-chip is-open">Bridal slot is open on our calendar</div>
          </div>

          <div class="form-block">
            <label class="form-label">Preferred Slot Window</label>
            <div class="shift-grid" id="shift-picker">
              ${SHIFTS.map(
                (s, i) => `
                <button type="button" class="shift-btn ${i === 3 ? 'is-selected' : ''}" data-shift="${escapeHtml(s.id)}" data-default-time="${s.defaultTime}" aria-pressed="${i === 3}">
                  <strong>${escapeHtml(s.label)}</strong>
                  <span>${escapeHtml(s.range)}</span>
                </button>`
              ).join('')}
            </div>
          </div>

          <div class="form-block">
            <label class="form-label" for="bk-venue">Venue / Hotel / Address (Optional)</label>
            <input class="text-input" id="bk-venue" type="text" placeholder="Manhari Studio or wedding venue name" />
          </div>

          <div class="form-block mb-0">
            <div class="label-counter-row">
              <label class="form-label mb-0" for="bk-notes">Outfit Color / Makeup Preferences (Optional)</label>
              <span class="t-xs t-muted tabular" id="bk-notes-count">0 / 400</span>
            </div>
            <textarea class="text-area mt-1" id="bk-notes" maxlength="400" placeholder="Lehenga shade, preferred eye look, or hairstyle preference">${preLook ? `Interested in look: ${escapeHtml(preLook)}` : ''}</textarea>
          </div>

          <div id="bk-error" class="field-error" role="alert" aria-live="polite"></div>
        </form>

        <aside class="booking-slip" aria-label="Live Bridal Booking Estimate">
          <div class="slip-head">
            <h3>Bridal Slot Slip</h3>
            <p>Sends directly to ${escapeHtml(studio.name)} (${escapeHtml(studio.phone)})</p>
          </div>

          <div class="slip-rows">
            <div class="slip-row"><span>Bride / Client</span><strong id="slip-name">Enter your name</strong></div>
            <div class="slip-row"><span>Occasion</span><strong id="slip-type">Wedding Bridal</strong></div>
            <div class="slip-row"><span>Location</span><strong id="slip-mode">At Manhari Studio</strong></div>
            <div class="slip-row"><span>Package</span><strong id="slip-plan">-</strong></div>
            <div class="slip-row is-hidden" id="slip-sider-row"><span>Family Siders</span><strong id="slip-sider">-</strong></div>
            <div class="slip-row is-hidden" id="slip-addons-row"><span>Add-Ons</span><strong id="slip-addons">-</strong></div>
            <div class="slip-row"><span>Event Date</span><strong id="slip-date">-</strong></div>
            <div class="slip-row"><span>Ready-By Time</span><strong id="slip-time">Evening / Night - 7:30 PM</strong></div>
            <div class="slip-row" id="slip-offer-row"><span>Live Offer</span><strong class="t-rosegold" id="slip-offer">-</strong></div>
          </div>

          <div class="slip-total">
            <span class="t-sm t-taupe">Estimated Total</span>
            <strong id="slip-total">₹0</strong>
          </div>

          <div class="t-xs t-taupe mb-1">WhatsApp Message Preview</div>
          <div class="slip-preview-msg" id="slip-msg-preview"></div>

          <div class="slip-actions">
            <a id="bk-whatsapp-btn" class="btn btn-rosegold" href="https://wa.me/${escapeHtml(studio.whatsapp)}" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              <span>Book Slot on WhatsApp</span>
            </a>
            <button type="button" id="bk-copy-btn" class="btn btn-ghost-dark">Copy Booking Summary</button>
          </div>

          <div id="bk-toast" class="booking-toast" hidden></div>
        </aside>
      </div>
    </section>
  `;
}

function hydrateBookingPage(rootEl, query) {
  const { studio, plans, addons, bookedDates, offer, trendingPlanId } = siteData;
  const prePlanId = query.get('plan') || trendingPlanId || plans[0].id;
  let selectedPlanId = plans.find((p) => p.id === prePlanId) ? prePlanId : plans[0].id;
  let selectedShift = 'Evening / Night';
  let selectedMode = 'At Manhari Studio';
  let siderCount = 0;
  const siderRate = Number(studio.siderPrice || 2500);
  const selectedAddonIds = new Set();
  const preAddon = query.get('addon');
  if (preAddon && addons.some((a) => a.id === preAddon)) selectedAddonIds.add(preAddon);

  trackPulse({ planId: selectedPlanId });

  const planPicker = rootEl.querySelector('#plan-picker');
  const addonPicker = rootEl.querySelector('#addon-picker');
  const modePicker = rootEl.querySelector('#mode-picker');
  const shiftPicker = rootEl.querySelector('#shift-picker');
  const siderMinus = rootEl.querySelector('#sider-minus');
  const siderPlus = rootEl.querySelector('#sider-plus');
  const siderVal = rootEl.querySelector('#sider-count-val');

  const nameInput = rootEl.querySelector('#bk-name');
  const phoneInput = rootEl.querySelector('#bk-phone');
  const typeSelect = rootEl.querySelector('#bk-type');
  const dateInput = rootEl.querySelector('#bk-date');
  const timeInput = rootEl.querySelector('#bk-time');
  const venueInput = rootEl.querySelector('#bk-venue');
  const notesInput = rootEl.querySelector('#bk-notes');
  const availChip = rootEl.querySelector('#date-avail-chip');
  const errEl = rootEl.querySelector('#bk-error');

  const slipName = rootEl.querySelector('#slip-name');
  const slipType = rootEl.querySelector('#slip-type');
  const slipMode = rootEl.querySelector('#slip-mode');
  const slipPlan = rootEl.querySelector('#slip-plan');
  const slipSiderRow = rootEl.querySelector('#slip-sider-row');
  const slipSider = rootEl.querySelector('#slip-sider');
  const slipAddonsRow = rootEl.querySelector('#slip-addons-row');
  const slipAddons = rootEl.querySelector('#slip-addons');
  const slipDate = rootEl.querySelector('#slip-date');
  const slipTime = rootEl.querySelector('#slip-time');
  const slipOffer = rootEl.querySelector('#slip-offer');
  const slipOfferRow = rootEl.querySelector('#slip-offer-row');
  const slipTotal = rootEl.querySelector('#slip-total');
  const slipPreview = rootEl.querySelector('#slip-msg-preview');
  const waBtn = rootEl.querySelector('#bk-whatsapp-btn');
  const copyBtn = rootEl.querySelector('#bk-copy-btn');
  const toastEl = rootEl.querySelector('#bk-toast');

  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 21);
  dateInput.value = `${defaultDate.getFullYear()}-${String(defaultDate.getMonth() + 1).padStart(2, '0')}-${String(defaultDate.getDate()).padStart(2, '0')}`;

  function updateDateAvailability() {
    const val = dateInput.value;
    const match = bookedDates.find((d) => d.event_date === val);
    availChip.classList.remove('is-open', 'is-limited', 'is-booked');
    if (match && match.status === 'booked') {
      availChip.classList.add('is-booked');
      availChip.textContent = 'Bridal slots marked Full on this date - message on WhatsApp to check early/late timing.';
    } else if (match && match.status === 'limited') {
      availChip.classList.add('is-limited');
      availChip.textContent = 'Only 1 bridal slot left for this date - send your inquiry soon to lock it.';
    } else {
      availChip.classList.add('is-open');
      availChip.textContent = 'Bridal slot is open on our calendar - send WhatsApp brief to reserve.';
    }
  }

  function calcTotals() {
    const plan = plans.find((p) => p.id === selectedPlanId) || plans[0];
    const pkg = getPlanPricing(plan);
    const chosenAddons = addons.filter((a) => selectedAddonIds.has(a.id));
    const addonsSum = chosenAddons.reduce((s, a) => s + Number(a.price || 0), 0);
    const siderSum = siderCount * siderRate;
    return { plan, pkg, chosenAddons, addonsSum, siderSum, grandTotal: pkg.finalPrice + addonsSum + siderSum };
  }

  function buildMessage() {
    const { plan, pkg, chosenAddons, siderSum, grandTotal } = calcTotals();
    const custName = nameInput.value.trim() || '[Your Name]';
    const custPhone = phoneInput.value.trim();
    const evType = typeSelect.value;
    const niceDate = formatDateNice(dateInput.value);
    const niceTime = formatTime12h(timeInput.value);
    const venue = venueInput.value.trim();
    const notes = notesInput.value.trim();

    return [
      `Namaste ${studio.name}!`,
      `I would like to check bridal slot availability and book makeup:`,
      ``,
      `Name: ${custName}`,
      ...(custPhone ? [`Phone: ${custPhone}`] : []),
      `Occasion: ${evType}`,
      `Service Location: ${selectedMode}`,
      `Package: ${plan.name} (${formatINR(pkg.finalPrice)}${pkg.hasOffer ? ` - ${offer.percent}% ${offer.title} applied` : ''})`,
      ...(siderCount > 0 ? [`Extra Family / Sider Makeups: ${siderCount} person(s) (+${formatINR(siderSum)})`] : []),
      ...(chosenAddons.length ? [`Add-Ons: ${chosenAddons.map((a) => `${a.name} (+${formatINR(a.price)})`).join(', ')}`] : []),
      `Estimated Total: ${formatINR(grandTotal)}`,
      `Event Date: ${niceDate}`,
      `Ready-By Time: ${niceTime} (${selectedShift})`,
      ...(venue ? [`Venue / Address: ${venue}`] : []),
      ...(notes ? [`Outfit / Look Notes: ${notes}`] : []),
      ``,
      `Please confirm slot availability and advance booking details.`
    ].join('\n');
  }

  function syncSummary() {
    updateDateAvailability();
    const { plan, pkg, chosenAddons, addonsSum, siderSum, grandTotal } = calcTotals();

    slipName.textContent = nameInput.value.trim() || 'Enter your name';
    slipType.textContent = typeSelect.value;
    slipMode.textContent = selectedMode;
    slipPlan.textContent = plan.name;
    slipDate.textContent = formatDateNice(dateInput.value);
    slipTime.textContent = `${selectedShift} - ${formatTime12h(timeInput.value)}`;
    slipTotal.textContent = formatINR(grandTotal);
    siderVal.textContent = String(siderCount);

    if (siderCount > 0) {
      slipSiderRow.classList.remove('is-hidden');
      slipSider.textContent = `${siderCount} x ${formatINR(siderRate)} (+${formatINR(siderSum)})`;
    } else {
      slipSiderRow.classList.add('is-hidden');
    }

    if (chosenAddons.length) {
      slipAddonsRow.classList.remove('is-hidden');
      slipAddons.textContent = `${chosenAddons.length} selected (+${formatINR(addonsSum)})`;
    } else {
      slipAddonsRow.classList.add('is-hidden');
    }

    if (pkg.hasOffer) {
      slipOfferRow.classList.remove('is-hidden');
      slipOffer.textContent = `-${formatINR(pkg.savings)} (${offer.percent}% Off)`;
    } else {
      slipOfferRow.classList.add('is-hidden');
    }

    const nameValid = nameInput.value.trim().length >= 2;
    const phoneDigits = phoneInput.value.replace(/[^0-9]/g, '');
    const phoneValid = phoneDigits.length >= 10;
    const dateValid = Boolean(dateInput.value && timeInput.value);
    const nameWrap = rootEl.querySelector('#bk-name-wrap');
    const phoneWrap = rootEl.querySelector('#bk-phone-wrap');
    const notesCount = rootEl.querySelector('#bk-notes-count');
    if (nameWrap) nameWrap.classList.toggle('is-valid', nameValid);
    if (phoneWrap) phoneWrap.classList.toggle('is-valid', phoneValid);
    if (notesCount) notesCount.textContent = `${notesInput.value.length} / 400`;

    const fill1 = rootEl.querySelector('#bp-fill-1');
    const fill2 = rootEl.querySelector('#bp-fill-2');
    const bp2 = rootEl.querySelector('[data-bp="2"]');
    const bp3 = rootEl.querySelector('[data-bp="3"]');
    if (fill1) fill1.style.transform = `scaleX(${nameValid || dateValid ? 1 : 0.45})`;
    if (fill2) fill2.style.transform = `scaleX(${nameValid && dateValid ? 1 : 0})`;
    if (bp2) bp2.classList.toggle('is-done', nameValid && dateValid);
    if (bp3) bp3.classList.toggle('is-done', nameValid && dateValid);

    const msg = buildMessage();
    slipPreview.textContent = msg;
    waBtn.href = `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  const onPlanPick = (e) => {
    const btn = e.target.closest('[data-pick-plan]');
    if (!btn) return;
    selectedPlanId = btn.dataset.pickPlan;
    trackPulse({ planId: selectedPlanId });
    Array.from(planPicker.querySelectorAll('.plan-pick-btn')).forEach((b) => {
      const sel = b === btn;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-pressed', String(sel));
    });
    syncSummary();
  };

  const onAddonPick = (e) => {
    const btn = e.target.closest('[data-pick-addon]');
    if (!btn) return;
    const aid = btn.dataset.pickAddon;
    if (selectedAddonIds.has(aid)) selectedAddonIds.delete(aid);
    else selectedAddonIds.add(aid);
    const on = selectedAddonIds.has(aid);
    btn.classList.toggle('is-selected', on);
    btn.setAttribute('aria-pressed', String(on));
    const chk = btn.querySelector('.addon-check');
    if (chk) chk.innerHTML = on ? CHECK_SVG : '';
    syncSummary();
  };

  const onModePick = (e) => {
    const btn = e.target.closest('[data-mode]');
    if (!btn) return;
    selectedMode = btn.dataset.mode;
    Array.from(modePicker.querySelectorAll('.shift-btn')).forEach((b) => {
      const sel = b === btn;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-pressed', String(sel));
    });
    syncSummary();
  };

  const onShiftPick = (e) => {
    const btn = e.target.closest('[data-shift]');
    if (!btn) return;
    selectedShift = btn.dataset.shift;
    if (btn.dataset.defaultTime) timeInput.value = btn.dataset.defaultTime;
    Array.from(shiftPicker.querySelectorAll('.shift-btn')).forEach((b) => {
      const sel = b === btn;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-pressed', String(sel));
    });
    syncSummary();
  };

  const onSiderMinus = () => { siderCount = Math.max(0, siderCount - 1); syncSummary(); };
  const onSiderPlus = () => { siderCount = Math.min(10, siderCount + 1); syncSummary(); };

  function triggerShake(el) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove('is-shake');
    void el.offsetWidth;
    el.classList.add('is-shake');
  }

  function fireConfirmBurst(anchorEl) {
    if (!anchorEl || prefersReducedMotion()) return;
    const rect = anchorEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#DFB98A', '#FAF8F4', '#6D213C'];
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement('span');
      dot.className = 'burst-particle';
      const angle = (i / 10) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const dist = 28 + Math.random() * 24;
      dot.style.left = `${cx}px`;
      dot.style.top = `${cy}px`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--bx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      dot.style.setProperty('--by', `${(Math.sin(angle) * dist).toFixed(1)}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 440);
    }
  }

  const onWaClick = (e) => {
    const custName = nameInput.value.trim();
    if (custName.length < 2) {
      e.preventDefault();
      errEl.textContent = 'Please enter the bride or customer name before opening WhatsApp.';
      triggerShake(nameInput);
      nameInput.focus();
      return;
    }
    if (!dateInput.value) {
      e.preventDefault();
      errEl.textContent = 'Please choose your event date.';
      triggerShake(dateInput);
      dateInput.focus();
      return;
    }
    if (!timeInput.value) {
      e.preventDefault();
      errEl.textContent = 'Please select your Ready-By time.';
      triggerShake(timeInput);
      timeInput.focus();
      return;
    }
    errEl.textContent = '';
    syncSummary();
    fireConfirmBurst(waBtn);
    sendBookingRecord({
      planId: selectedPlanId,
      addonIds: Array.from(selectedAddonIds),
      siderCount,
      customerName: custName,
      customerPhone: phoneInput.value.trim(),
      eventType: typeSelect.value,
      serviceMode: selectedMode,
      eventDate: dateInput.value,
      eventShift: selectedShift,
      readyTime: timeInput.value,
      venue: venueInput.value.trim(),
      notes: notesInput.value.trim()
    });
    toastEl.hidden = false;
    toastEl.textContent = `Bridal slot inquiry logged. Opening WhatsApp for ${studio.name}...`;
  };

  const onCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      toastEl.hidden = false;
      toastEl.textContent = 'Booking summary copied. Paste it directly into WhatsApp.';
    } catch (_) {
      toastEl.hidden = false;
      toastEl.textContent = 'Copy blocked by browser - tap Book Slot on WhatsApp above.';
    }
  };

  planPicker.addEventListener('click', onPlanPick);
  if (addonPicker) addonPicker.addEventListener('click', onAddonPick);
  modePicker.addEventListener('click', onModePick);
  shiftPicker.addEventListener('click', onShiftPick);
  siderMinus.addEventListener('click', onSiderMinus);
  siderPlus.addEventListener('click', onSiderPlus);
  nameInput.addEventListener('input', syncSummary);
  phoneInput.addEventListener('input', syncSummary);
  typeSelect.addEventListener('change', syncSummary);
  dateInput.addEventListener('change', syncSummary);
  timeInput.addEventListener('change', syncSummary);
  venueInput.addEventListener('input', syncSummary);
  notesInput.addEventListener('input', syncSummary);
  waBtn.addEventListener('click', onWaClick);
  copyBtn.addEventListener('click', onCopyClick);

  syncSummary();

  return () => {
    planPicker.removeEventListener('click', onPlanPick);
    if (addonPicker) addonPicker.removeEventListener('click', onAddonPick);
    modePicker.removeEventListener('click', onModePick);
    shiftPicker.removeEventListener('click', onShiftPick);
    siderMinus.removeEventListener('click', onSiderMinus);
    siderPlus.removeEventListener('click', onSiderPlus);
    nameInput.removeEventListener('input', syncSummary);
    phoneInput.removeEventListener('input', syncSummary);
    typeSelect.removeEventListener('change', syncSummary);
    dateInput.removeEventListener('change', syncSummary);
    timeInput.removeEventListener('change', syncSummary);
    venueInput.removeEventListener('input', syncSummary);
    notesInput.removeEventListener('input', syncSummary);
    waBtn.removeEventListener('click', onWaClick);
    copyBtn.removeEventListener('click', onCopyClick);
  };
}

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function renderPrivacyPage() {
  const { studio } = siteData;
  return `
    <section class="sub-hero">
      <div class="sub-hero-scrim" aria-hidden="true"></div>
      <div class="container sub-hero-inner">
        <h1 class="display-xl">Privacy Policy</h1>
        <p class="lead-copy">
          How ${escapeHtml(studio.name)} handles booking inquiry details submitted on this website.
        </p>
      </div>
    </section>

    <section class="lifted-sheet">
      <div class="container-narrow privacy-prose">
        <div class="chapter-rail">
          <span>Data Handling Notice</span>
          <span>Effective December 2026</span>
        </div>

        <h2>Information You Submit</h2>
        <p>When you check a wedding date or tap Book Slot on WhatsApp, we record the name, optional phone number, ceremony type, event date, Ready-By time, venue note, and package selection you enter so our Manhari studio can confirm your bridal slot.</p>

        <h2>How Your Details Are Used</h2>
        <p>Your inquiry details are used strictly to verify studio calendar availability, prepare your bridal quote, and follow up with you on WhatsApp or phone. We do not sell, rent, or share client details with outside marketers or ad networks.</p>

        <h2>Cookies &amp; Analytics</h2>
        <p>Public visitors do not receive advertising trackers or third-party tracking cookies. An HttpOnly security cookie is set exclusively when the studio owner signs in to the private Admin dashboard.</p>

        <h2>Data Retention &amp; Deletion</h2>
        <p>To update or delete a past bridal inquiry record, message or call ${escapeHtml(studio.name)} directly at ${escapeHtml(studio.phone)} (${escapeHtml(studio.city)}).</p>

        <div class="next-page-bar">
          <div>
            <span class="t-sm t-muted">Questions about your booking?</span>
            <h3 class="display-md">Message ${escapeHtml(studio.shortName)} Directly</h3>
          </div>
          <a class="btn btn-primary" href="#/booking">Check Date &amp; Book Slot</a>
        </div>
      </div>
    </section>
  `;
}

function renderErrorState(message) {
  return `
    <section class="page-404">
      <div class="vanity-404-box">
        <h1>Something interrupted this page.</h1>
        <p>${escapeHtml(message || 'Reload the view or return to the homepage to continue browsing.')}</p>
        <div class="flex-row justify-center">
          <button type="button" class="btn btn-rosegold" id="err-retry-btn">Try Again</button>
          <a class="btn btn-ghost-dark" href="#/">Return Home</a>
        </div>
      </div>
    </section>
  `;
}

function renderNotFoundPage(badPath) {
  return `
    <section class="page-404">
      <div class="vanity-404-box">
        <div class="vanity-ring" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#DFB98A" stroke-width="1.6"><ellipse cx="12" cy="12" rx="7" ry="9"/><circle cx="12" cy="12" r="2.2"/></svg>
        </div>
        <p class="code-404">404</p>
        <h1>This bridal look page was not found.</h1>
        <p>
          We could not find <strong>${escapeHtml(badPath || '/unknown')}</strong> in the Gorgeous Look Makeover archive. Browse our bridal lookbook or reserve your wedding slot below.
        </p>
        <div class="flex-row justify-center">
          <a class="btn btn-rosegold" href="#/">Return Home</a>
          <a class="btn btn-ghost-dark" href="#/gallery">Bridal Lookbook</a>
          <a class="btn btn-ghost-dark" href="#/booking">Book a Slot</a>
        </div>
      </div>
    </section>
  `;
}

/* ---------- Clean Hash Router With Directional Transitions & Error Boundary ---------- */
const ROUTE_ORDER = { '/': 0, '/home': 0, '/gallery': 1, '/about': 2, '/plans': 3, '/booking': 4, '/privacy': 5, '/admin': 6 };
const viewRoot = document.getElementById('view-root');
let currentPath = null;
let currentCleanup = null;
let renderSeq = 0;

function parseHash() {
  const raw = window.location.hash || '#/';
  const cleaned = raw.startsWith('#') ? raw.slice(1) : raw;
  const [pathPart, queryPart] = cleaned.split('?');
  const path = pathPart ? (pathPart.startsWith('/') ? pathPart : '/' + pathPart) : '/';
  return { path: path === '' ? '/' : path, query: new URLSearchParams(queryPart || '') };
}

function updateActiveNav(path) {
  document.querySelectorAll('[data-route]').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.route === path);
  });
}

async function mountRoute(path, query) {
  const seq = ++renderSeq;
  setDrawer(false);

  const isSwap = currentPath !== null && currentPath !== path && !prefersReducedMotion();
  const prevRank = ROUTE_ORDER[currentPath] ?? 0;
  const nextRank = ROUTE_ORDER[path] ?? 0;
  const dir = nextRank >= prevRank ? 'fwd' : 'bwd';

  if (isSwap) {
    viewRoot.classList.remove('enter-fwd', 'enter-bwd', 'exit-fwd', 'exit-bwd');
    viewRoot.classList.add(dir === 'fwd' ? 'exit-fwd' : 'exit-bwd');
    await new Promise((r) => setTimeout(r, 135));
    if (seq !== renderSeq) return;
  }

  if (currentCleanup) {
    currentCleanup();
    currentCleanup = null;
  }

  currentPath = path;
  updateActiveNav(path);
  renderHeaderOffer(path);
  window.scrollTo({ top: 0, behavior: 'auto' });

  const finalizeEnter = () => {
    viewRoot.classList.remove('exit-fwd', 'exit-bwd');
    if (isSwap) {
      const enterCls = dir === 'fwd' ? 'enter-fwd' : 'enter-bwd';
      viewRoot.classList.add(enterCls);
      setTimeout(() => {
        if (seq === renderSeq) viewRoot.classList.remove(enterCls);
      }, 380);
    }
  };

  if (path === '/admin') {
    document.title = 'Atelier Admin - Gorgeous Look Makeover';
    viewRoot.innerHTML = `<section class="admin-login-wrap"><p class="t-taupe">Loading Makeover Command Center...</p></section>`;
    finalizeEnter();
    try {
      const mod = await import('./admin.js?v=8');
      if (seq !== renderSeq) return;
      const admCleanup = await mod.mountAdminApp(viewRoot, {
        onDataChanged: () => { syncFromServer(); }
      });
      if (seq !== renderSeq) {
        if (admCleanup) admCleanup();
        return;
      }
      currentCleanup = admCleanup;
    } catch (_) {
      viewRoot.innerHTML = renderErrorState('Could not load the Admin dashboard. Check your connection and try again.');
      const retry = viewRoot.querySelector('#err-retry-btn');
      if (retry) retry.addEventListener('click', () => mountRoute(path, query), { once: true });
    }
    return;
  }

  try {
    let html = '';
    let hydrate = null;

    if (path === '/' || path === '/home') {
      html = renderHomePage();
      hydrate = hydrateHomePage;
      document.title = 'Gorgeous Look Makeover (G L Makeover) - Bridal Makeup Studio, Manhari, Farrukhabad';
    } else if (path === '/gallery') {
      html = renderGalleryPage(query);
      hydrate = hydrateGalleryPage;
      document.title = 'Bridal Lookbook - Gorgeous Look Makeover, Farrukhabad';
    } else if (path === '/about') {
      html = renderAboutPage();
      hydrate = hydrateAboutPage;
      document.title = 'About Studio - Gorgeous Look Makeover, Manhari';
    } else if (path === '/plans') {
      html = renderPlansPage();
      hydrate = hydratePlansPage;
      document.title = 'Makeup Packages & Add-Ons - Gorgeous Look Makeover';
    } else if (path === '/booking') {
      html = renderBookingPage(query);
      hydrate = hydrateBookingPage;
      document.title = 'Check Date & Book Bridal Slot - Gorgeous Look Makeover';
    } else if (path === '/privacy') {
      html = renderPrivacyPage();
      document.title = 'Privacy Policy - Gorgeous Look Makeover';
    } else {
      html = renderNotFoundPage(path);
      document.title = '404 Page Not Found - Gorgeous Look Makeover';
    }

    viewRoot.innerHTML = html;
    finalizeEnter();
    const pageCleanup = hydrate ? hydrate(viewRoot, query) : null;
    currentCleanup = () => { if (pageCleanup) pageCleanup(); };
  } catch (_) {
    viewRoot.innerHTML = renderErrorState('This view encountered an unexpected error. Try reloading or return home.');
    finalizeEnter();
    const retry = viewRoot.querySelector('#err-retry-btn');
    if (retry) retry.addEventListener('click', () => mountRoute(path, query), { once: true });
  }
}

export function navigate(targetHash) {
  window.location.hash = targetHash.startsWith('#') ? targetHash : '#' + targetHash;
}

window.addEventListener('hashchange', () => {
  const { path, query } = parseHash();
  mountRoute(path, query);
});

(async function boot() {
  await syncFromServer();
  updateShellBranding();
  const initial = parseHash();
  mountRoute(initial.path, initial.query);
})();

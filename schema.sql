CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  brand_name TEXT NOT NULL DEFAULT 'Gorgeous Look Makeover',
  short_name TEXT NOT NULL DEFAULT 'G L Makeover',
  tagline TEXT NOT NULL DEFAULT 'Bridal, reception, and party makeup in Manhari, Farrukhabad.',
  city TEXT NOT NULL DEFAULT 'Manhari, Farrukhabad',
  address TEXT NOT NULL DEFAULT 'Manhari, Farrukhabad, Uttar Pradesh',
  whatsapp_phone TEXT NOT NULL DEFAULT '916307855239',
  display_phone TEXT NOT NULL DEFAULT '+91 63078 55239',
  instagram_url TEXT NOT NULL DEFAULT 'https://www.instagram.com/',
  instagram_handle TEXT NOT NULL DEFAULT '@glmakeover',
  hours_text TEXT NOT NULL DEFAULT 'Mon-Sun: 10:00 AM - 8:30 PM (Prior bridal slots open early)',
  maps_url TEXT NOT NULL DEFAULT 'https://maps.google.com/?q=Manhari+Farrukhabad+Uttar+Pradesh',
  promo_enabled INTEGER NOT NULL DEFAULT 1,
  promo_text TEXT NOT NULL DEFAULT '15% off on advance Bridal & Engagement bookings this wedding season.',
  promo_cta TEXT NOT NULL DEFAULT 'Check Bridal Dates',
  admin_pass_hash TEXT NOT NULL DEFAULT '',
  admin_pass_salt TEXT NOT NULL DEFAULT '',
  admin_ver INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'bridal',
  price INTEGER NOT NULL DEFAULT 12999,
  duration TEXT NOT NULL DEFAULT '3 hours',
  summary TEXT NOT NULL DEFAULT '',
  includes_json TEXT NOT NULL DEFAULT '[]',
  featured INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 10
);

CREATE TABLE IF NOT EXISTS addons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 999,
  note TEXT NOT NULL DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 10
);

CREATE TABLE IF NOT EXISTS booked_dates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_date TEXT NOT NULL UNIQUE,
  slot_status TEXT NOT NULL DEFAULT 'booked',
  note TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS media (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'bridal',
  caption TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,
  featured INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 10,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref_code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  event_date TEXT NOT NULL,
  event_type TEXT NOT NULL DEFAULT 'Bridal Makeup',
  plan_id INTEGER,
  plan_name TEXT NOT NULL DEFAULT '',
  addons_json TEXT NOT NULL DEFAULT '[]',
  estimated_total INTEGER NOT NULL DEFAULT 0,
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT NOT NULL,
  ts INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_plans_active ON plans (active, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_media_sort ON media (featured DESC, sort_order ASC, id DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_rate_limits_key_ts ON rate_limits (key, ts);

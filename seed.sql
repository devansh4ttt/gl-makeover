INSERT OR IGNORE INTO site_settings (
  id, brand_name, short_name, tagline, city, address, whatsapp_phone, display_phone,
  instagram_url, instagram_handle, hours_text, maps_url, promo_enabled, promo_text, promo_cta, admin_ver
) VALUES (
  1,
  'Gorgeous Look Makeover',
  'G L Makeover',
  'Bridal, engagement, and party makeup in Manhari, Farrukhabad with skin-true finish and secure hairstyling.',
  'Manhari, Farrukhabad',
  'Manhari, Farrukhabad, Uttar Pradesh',
  '916307855239',
  '+91 63078 55239',
  'https://www.instagram.com/',
  '@glmakeover',
  'Mon-Sun: 10:00 AM - 8:30 PM (Early bridal slots available on request)',
  'https://maps.google.com/?q=Manhari+Farrukhabad+Uttar+Pradesh',
  1,
  '15% off on advance Bridal & Engagement bookings this wedding season.',
  'Check Bridal Dates',
  1
);

INSERT OR IGNORE INTO plans (id, name, category, price, duration, summary, includes_json, featured, active, sort_order) VALUES
(1, 'Party Makeup', 'party', 2999, '90 mins', 'Soft glam base, eye definition, and neat hairstyling for wedding guests and family events.', '["Long-wear soft glam base","Lashes and eye styling","Blow-dry, curls, or bun","Outfit and dupatta pinning"]', 0, 1, 10),
(2, 'Engagement & Reception Glam', 'engagement', 7999, '2.5 hours', 'Camera-ready HD finish tailored for indoor stage lighting and evening photography.', '["HD skin prep and base","Custom eye makeup and lashes","Styled hair bun or soft waves","Jewellery setting and draping"]', 0, 1, 20),
(3, 'Signature HD Bridal', 'bridal', 14999, '3.5 hours', 'Full wedding-day bridal look built to hold comfortably through pheras and portraits.', '["Complete skin prep and HD bridal base","Detailed eye makeup with mink lashes","Structured bridal bun with fresh floral setting","Double dupatta draping and jewellery pinning"]', 1, 1, 30),
(4, 'Luxury Airbrush Bridal', 'bridal', 22999, '4 hours', 'Weightless, sweat-resistant airbrush bridal finish with extended pre-event consultation.', '["Silicon-based waterproof airbrush base","Multi-dimensional bridal eye art and lashes","Hair extensions and custom floral bun","Full bridal lehenga, double dupatta, and touch-up kit"]', 1, 1, 40);

INSERT OR IGNORE INTO addons (id, name, price, note, active, sort_order) VALUES
(1, 'Real Floral Bun Setting', 999, 'Fresh mogra or rose gajra arrangement', 1, 10),
(2, 'Saree or Lehenga Pre-Pleating', 799, 'Steam-pressed pleats ready for quick draping', 1, 20),
(3, 'Hair Extensions Styling', 1499, 'Volume and length padding for braids or waves', 1, 30),
(4, 'Nail Press-On Application', 899, 'Bridal french or nude shimmer finish', 1, 40);

INSERT OR IGNORE INTO media (id, title, category, caption, image_url, featured, sort_order) VALUES
(1, 'Signature Red Lehenga Bridal', 'bridal', 'Skin-true HD base with soft crimson lip and kundan-pearl jewellery setting.', '/images/bridal-signature.webp', 1, 10),
(2, 'Classic Red & Emerald Bridal', 'bridal', 'Traditional red bridal glam balanced with emerald kundan layering and braided bun.', '/images/bridal-classic-red.webp', 1, 20),
(3, 'Rani Pink & Kaleere Bridal', 'bridal', 'Luminous shimmer lids and neat matha patti placement for a bright rani pink lehenga.', '/images/bridal-rani-pink.webp', 1, 30),
(4, 'Royal Red Profile Bridal', 'bridal', 'Warm bronze eye definition and clean wing liner framed with fresh floral bun.', '/images/bridal-royal-profile.webp', 1, 40),
(5, 'Dusty Mauve & Pearl Bridal', 'bridal', 'Soft rose-taupe bridal palette paired with layered pearl jewellery and mauve veil.', '/images/bridal-mauve-pearl.webp', 1, 50),
(6, 'Emerald Velvet Bridal', 'bridal', 'Cool-toned glam eye makeup and matte nude lip paired with emerald velvet drape.', '/images/bridal-emerald-velvet.webp', 1, 60),
(7, 'Golden Pasa & Nath Look', 'engagement', 'Warm metallic bronze eyeshadow and soft blush for sangeet and nikah portraits.', '/images/bridal-golden-pasa.webp', 1, 70),
(8, 'Rose Pink Close-Up Bridal', 'bridal', 'Soft lavender-pink shimmer lid with crisp matte rose lip and open wavy styling.', '/images/bridal-rose-closeup.webp', 1, 80),
(9, 'Maroon Sequin Party Glam', 'party', 'Braided low updo and warm berry eyes for reception and cocktail evenings.', '/images/party-maroon.webp', 1, 90);

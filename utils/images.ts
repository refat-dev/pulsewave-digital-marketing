/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Auto-imported by Nuxt from /utils.
 */
export type Photo = { id: string; alt: string; by: string };
const p = (id: string, alt: string, by: string): Photo => ({ id, alt, by });

/** Sized, auto-format (WebP/AVIF) CDN URL. */
export const photoUrl = (img: Photo, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

/** Case-study photos, keyed by case slug. */
export const casePhotos: Record<string, Photo> = {
  "greenleaf-dental": p("1777331903190-341a3dd0441b", "Dentist talking to a patient in a modern dental office", "tdgphilippines"),
  "nomad-gear": p("1499803270242-467f7311582d", "Hiking backpacks on grass with mountains behind", "blavon"),
  "brightpath-tutors": p("1514369118554-e20d93546b30", "Student writing in a notebook", "kyledevaras"),
  "forge-saas": p("1522071820081-009f0129c71c", "Team working together on laptops", "anniespratt"),
};

/** Service header photos, keyed by service slug. */
export const servicePhotos: Record<string, Photo> = {
  seo: p("1460925895917-afdab827c52f", "Laptop showing website analytics on a glass table", "kmuza"),
  "performance-marketing": p("1551288049-bebda4e38f71", "Performance analytics graphs on a laptop screen", "lukechesser"),
  "social-media": p("1684134618795-4b5146cd33f0", "Woman holding a smartphone", "viralyft"),
  branding: p("1578401056371-96e0b72cffd5", "Designer sketching ideas on paper", "amayli"),
  "web-cro": p("1666875753105-c63a6f3bdc86", "Website interface design on screen", "dengxiangs"),
};

export const studioPhoto = p("1603202662747-00e33e7d1468", "Pulsewave strategists in a meeting around a table", "cherrydeck");

/** Leadership portraits, keyed by name. */
export const teamPhotos: Record<string, Photo> = {
  "Sana Malik": p("1701728667207-54b43dbdab97", "Portrait of Sana Malik", "amirreza_momennia"),
  "Oliver Grant": p("1610903866883-c280999dcc0e", "Portrait of Oliver Grant", "taumorfilms"),
  "Rhea Kapoor": p("1760552069633-c05f246a5d8c", "Portrait of Rhea Kapoor", "aminnaderloei"),
  "Tariq Hasan": p("1609224871627-4f69e57d9380", "Portrait of Tariq Hasan", "elsbethcat"),
};

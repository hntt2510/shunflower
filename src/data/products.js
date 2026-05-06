/**
 * Mock flower catalog.
 *
 * Image assets live in /public so Vite serves them at the site root.
 * Folder/file names contain Vietnamese diacritics + spaces, so we wrap
 * every path with encodeURI() to keep the resulting URL safe.
 *
 * Each product has:
 *   id, name, price (USD), occasion, type, tag (emotional label),
 *   image (primary), images (gallery), description, addedAt (for "newest" sort).
 */

const img = (path) => encodeURI(path);

export const PRODUCTS = [
  {
    id: 'tulip-blush-dream',
    name: 'Blush Dream Tulips',
    price: 48,
    occasion: 'love',
    type: 'tulip',
    tag: 'Romantic',
    image: img('/ảnh hoa/hoa tulip/tulip1.jpg'),
    images: [
      img('/ảnh hoa/hoa tulip/tulip1.jpg'),
      img('/ảnh hoa/hoa tulip/tulip2.jpg'),
      img('/ảnh hoa/hoa tulip/tulip3.jpg'),
    ],
    description:
      'A soft cascade of pastel tulips wrapped in linen. Their gentle blush is a quiet way to say "I think of you" — without saying anything at all.',
    addedAt: '2026-04-28',
  },
  {
    id: 'tulip-sunrise-bundle',
    name: 'Sunrise Tulip Bundle',
    price: 42,
    occasion: 'birthday',
    type: 'tulip',
    tag: 'Cheerful',
    image: img('/ảnh hoa/hoa tulip/tulip2.jpg'),
    images: [
      img('/ảnh hoa/hoa tulip/tulip2.jpg'),
      img('/ảnh hoa/hoa tulip/tulip3.jpg'),
      img('/ảnh hoa/hoa tulip/tulip1.jpg'),
    ],
    description:
      'Warm yellows and corals hand-tied for the kind of birthday morning that feels like sunlight on the kitchen table.',
    addedAt: '2026-05-02',
  },
  {
    id: 'tulip-classic-white',
    name: 'Classic White Tulips',
    price: 56,
    occasion: 'anniversary',
    type: 'tulip',
    tag: 'Timeless',
    image: img('/ảnh hoa/hoa tulip/tulip3.jpg'),
    images: [
      img('/ảnh hoa/hoa tulip/tulip3.jpg'),
      img('/ảnh hoa/hoa tulip/tulip1.jpg'),
      img('/ảnh hoa/hoa tulip/tulip2.jpg'),
    ],
    description:
      'Pure white tulips, generously gathered. A timeless gesture for milestone anniversaries — quiet, devoted, beautifully classic.',
    addedAt: '2026-04-15',
  },
  {
    id: 'hydrangea-cloud',
    name: 'Hydrangea Cloud Bouquet',
    price: 64,
    occasion: 'love',
    type: 'hydrangea',
    tag: 'Romantic',
    image: img('/ảnh hoa/hoa cam tu cau/cau1.jpg'),
    images: [
      img('/ảnh hoa/hoa cam tu cau/cau1.jpg'),
      img('/ảnh hoa/hoa cam tu cau/cau2.jpg'),
      img('/ảnh hoa/hoa cam tu cau/cau3.jpg'),
    ],
    description:
      'Full, voluminous hydrangea blooms in dreamy lilac and powder blue. A romantic statement piece that fills any room with a soft hush.',
    addedAt: '2026-05-01',
  },
  {
    id: 'hydrangea-secret-garden',
    name: 'Secret Garden Hydrangea',
    price: 72,
    occasion: 'anniversary',
    type: 'hydrangea',
    tag: 'Elegant',
    image: img('/ảnh hoa/hoa cam tu cau/cau2.jpg'),
    images: [
      img('/ảnh hoa/hoa cam tu cau/cau2.jpg'),
      img('/ảnh hoa/hoa cam tu cau/cau3.jpg'),
      img('/ảnh hoa/hoa cam tu cau/cau1.jpg'),
    ],
    description:
      'Hand-arranged hydrangeas with trailing eucalyptus. Reminiscent of strolling through an old English garden after the rain.',
    addedAt: '2026-04-22',
  },
  {
    id: 'hydrangea-soft-blue',
    name: 'Soft Blue Hydrangea',
    price: 58,
    occasion: 'sympathy',
    type: 'hydrangea',
    tag: 'Sympathy',
    image: img('/ảnh hoa/hoa cam tu cau/cau3.jpg'),
    images: [
      img('/ảnh hoa/hoa cam tu cau/cau3.jpg'),
      img('/ảnh hoa/hoa cam tu cau/cau1.jpg'),
      img('/ảnh hoa/hoa cam tu cau/cau2.jpg'),
    ],
    description:
      'A calm, soft-blue arrangement to convey what words sometimes cannot. A respectful, gentle bouquet for moments of quiet remembrance.',
    addedAt: '2026-04-08',
  },
  {
    id: 'dried-everlasting-meadow',
    name: 'Everlasting Meadow',
    price: 38,
    occasion: 'birthday',
    type: 'dried',
    tag: 'Forever',
    image: img('/ảnh hoa/hoa khô/kho1.jpg'),
    images: [
      img('/ảnh hoa/hoa khô/kho1.jpg'),
      img('/ảnh hoa/hoa khô/kho2.jpg'),
      img('/ảnh hoa/hoa khô/kho3.jpg'),
    ],
    description:
      'Sun-dried wildflowers and pampas — a meadow you can keep on the dresser. No water, no fuss, lasts the whole year.',
    addedAt: '2026-05-04',
  },
  {
    id: 'dried-amber-bundle',
    name: 'Amber Bundle',
    price: 34,
    occasion: 'birthday',
    type: 'dried',
    tag: 'Cozy',
    image: img('/ảnh hoa/hoa khô/kho2.jpg'),
    images: [
      img('/ảnh hoa/hoa khô/kho2.jpg'),
      img('/ảnh hoa/hoa khô/kho3.jpg'),
      img('/ảnh hoa/hoa khô/kho1.jpg'),
    ],
    description:
      'Warm amber and cinnamon dried stems, tied in raw twine. A cozy housewarming gift that smells faintly of late autumn.',
    addedAt: '2026-04-18',
  },
  {
    id: 'dried-quiet-tribute',
    name: 'Quiet Tribute',
    price: 46,
    occasion: 'sympathy',
    type: 'dried',
    tag: 'Sympathy',
    image: img('/ảnh hoa/hoa khô/kho3.jpg'),
    images: [
      img('/ảnh hoa/hoa khô/kho3.jpg'),
      img('/ảnh hoa/hoa khô/kho1.jpg'),
      img('/ảnh hoa/hoa khô/kho2.jpg'),
    ],
    description:
      'A muted, dignified arrangement of preserved blooms. Designed to honor and remember — softly, and for a long time.',
    addedAt: '2026-03-30',
  },
  {
    id: 'felt-pastel-posy',
    name: 'Pastel Felt Posy',
    price: 28,
    occasion: 'birthday',
    type: 'felt',
    tag: 'Handmade',
    image: img('/ảnh hoa/hoa len/len1.jpg'),
    images: [
      img('/ảnh hoa/hoa len/len1.jpg'),
      img('/ảnh hoa/hoa len/len2.jpg'),
      img('/ảnh hoa/hoa len/len3.jpg'),
    ],
    description:
      'Hand-crocheted from soft cotton yarn — a keepsake bouquet that will never wilt. A thoughtful birthday gift with real charm.',
    addedAt: '2026-05-05',
  },
  {
    id: 'felt-rosy-keepsake',
    name: 'Rosy Keepsake',
    price: 32,
    occasion: 'love',
    type: 'felt',
    tag: 'Romantic',
    image: img('/ảnh hoa/hoa len/len2.jpg'),
    images: [
      img('/ảnh hoa/hoa len/len2.jpg'),
      img('/ảnh hoa/hoa len/len3.jpg'),
      img('/ảnh hoa/hoa len/len1.jpg'),
    ],
    description:
      'A blush-pink crocheted bouquet, sweet and tactile. Romantic in a quiet, handmade way — perfect for a first anniversary or a "just because".',
    addedAt: '2026-04-10',
  },
  {
    id: 'felt-cottage-bundle',
    name: 'Cottage Bundle',
    price: 30,
    occasion: 'anniversary',
    type: 'felt',
    tag: 'Handmade',
    image: img('/ảnh hoa/hoa len/len3.jpg'),
    images: [
      img('/ảnh hoa/hoa len/len3.jpg'),
      img('/ảnh hoa/hoa len/len1.jpg'),
      img('/ảnh hoa/hoa len/len2.jpg'),
    ],
    description:
      'Earthy yarn flowers in cottage tones. A cozy, lasting gift that suits paper anniversaries, new homes, or quiet weekday surprises.',
    addedAt: '2026-04-02',
  },
];

/* ---- Filter / sort metadata --------------------------------------- */

export const OCCASIONS = [
  { id: 'birthday', label: 'Birthday' },
  { id: 'love', label: 'Love' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'sympathy', label: 'Sympathy' },
];

export const FLOWER_TYPES = [
  { id: 'tulip', label: 'Tulip' },
  { id: 'hydrangea', label: 'Hydrangea' },
  { id: 'dried', label: 'Dried' },
  { id: 'felt', label: 'Felt / Yarn' },
];

export const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low → High' },
  { id: 'price-desc', label: 'Price: High → Low' },
];

/**
 * Tag → tailwind classes for the colored emotional pill.
 * Using a lookup keeps ProductCard / ProductDetail consistent.
 */
export const TAG_STYLES = {
  Romantic: 'bg-petal-100 text-petal-500 ring-petal-200',
  Cheerful: 'bg-amber-100 text-amber-700 ring-amber-200',
  Timeless: 'bg-cream-200 text-ink-700 ring-cream-200',
  Elegant: 'bg-blush-100 text-blush-600 ring-blush-200',
  Sympathy: 'bg-slate-100 text-slate-600 ring-slate-200',
  Forever: 'bg-leaf-100 text-leaf-500 ring-leaf-200',
  Cozy: 'bg-orange-100 text-orange-700 ring-orange-200',
  Handmade: 'bg-leaf-100 text-leaf-500 ring-leaf-200',
};

export const getProductById = (id) => PRODUCTS.find((p) => p.id === id);

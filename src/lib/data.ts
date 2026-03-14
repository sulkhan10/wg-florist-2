export interface Product {
  id: string;
  slug: string;
  name: string;
  price: string;
  image: string;
  badge?: string;
  description: string;
  category: 'Bunga' | 'Hadiah' | 'Tambahan';
  sizes?: { label: string; price: string }[];
}

export interface Occasion {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  content: string;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'day-dream-bouquet',
    name: 'Buket Day Dream',
    price: 'Rp 1.450.000',
    image: '/images/product1.png',
    badge: 'Terlaris',
    description: 'Rangkaian mawar pastel dan lili yang indah, sempurna untuk setiap momen spesial.',
    category: 'Bunga',
    sizes: [
      { label: 'Paket Setengah', price: 'Rp 1.450.000' },
      { label: 'Paket Penuh', price: 'Rp 1.950.000' },
      { label: 'Paket Ekstra', price: 'Rp 2.450.000' },
    ]
  },
  {
    id: '2',
    slug: 'wild-native-harvest',
    name: 'Wild Native Harvest',
    price: 'Rp 950.000',
    image: '/images/product2.png',
    description: 'Rangkaian bunga liar asli Indonesia yang cerah dalam pot rustik.',
    category: 'Bunga',
    sizes: [
      { label: 'Paket Setengah', price: 'Rp 950.000' },
      { label: 'Paket Penuh', price: 'Rp 1.350.000' },
      { label: 'Paket Ekstra', price: 'Rp 1.750.000' },
    ]
  },
  {
    id: '3',
    slug: 'modern-orchid-elegance',
    name: 'Modern Orchid Elegance',
    price: 'Rp 1.200.000',
    image: '/images/product3.png',
    badge: 'Produk Baru',
    description: 'Anggrek putih minimalis dipadukan dengan daun eucalyptus segar.',
    category: 'Bunga',
    sizes: [
      { label: 'Paket Setengah', price: 'Rp 1.200.000' },
      { label: 'Paket Penuh', price: 'Rp 1.600.000' },
      { label: 'Paket Ekstra', price: 'Rp 2.000.000' },
    ]
  },
  {
    id: '4',
    slug: 'loco-love-chocolates',
    name: 'Cokelat Loco Love',
    price: 'Rp 120.000',
    image: '/images/product1.png',
    description: 'Cokelat artisan untuk melengkapi hadiah manis Anda.',
    category: 'Tambahan'
  },
  {
    id: '5',
    slug: 'etikette-candle',
    name: 'Lilin Etikette',
    price: 'Rp 350.000',
    image: '/images/product2.png',
    description: 'Lilin buatan tangan lokal dengan aroma yang menenangkan.',
    category: 'Tambahan'
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'panduan-bunga-musiman',
    title: 'Panduan Esensial Bunga Musiman',
    date: '12 Maret 2024',
    excerpt: 'Temukan bunga mana yang sedang mekar dan cara menatanya di rumah Anda.',
    image: '/images/product1.png',
    content: 'Konten lengkap artikel blog di sini...'
  },
  {
    slug: 'tur-studio-jakarta',
    title: 'Melihat Isi Studio Kami di Jakarta',
    date: '28 Februari 2024',
    excerpt: 'Intip di balik layar tempat keajaiban rangkaian bunga kami tercipta.',
    image: '/images/product2.png',
    content: 'Konten lengkap artikel blog di sini...'
  }
];

export const occasions: Occasion[] = [
  { id: '1', name: 'Cinta & Romansa', image: '/images/product1.png', slug: 'love-romance' },
  { id: '2', name: 'Ulang Tahun', image: '/images/product2.png', slug: 'birthday' },
  { id: '3', name: 'Simpati', image: '/images/product3.png', slug: 'sympathy' },
  { id: '4', name: 'Perayaan', image: '/images/product1.png', slug: 'celebration' },
  { id: '5', name: 'Kelahiran Bayi', image: '/images/product2.png', slug: 'new-baby' },
  { id: '6', name: 'Semua Momen', image: '/images/product3.png', slug: 'all-occasions' },
];

export const services = {
  workshops: {
    title: 'Workshop Khas Kami',
    description: 'Pesan Pengalaman Workshop Luar Biasa',
    cta: 'Lihat Workshop',
    image: '/images/hero.png',
    items: [
      {
        title: 'Buket Bunga Ikat Tangan',
        duration: '2 jam',
        price: 'Rp 1.800.000',
        includes: ['Semua bunga dan alat disediakan', 'Bawa pulang karya Anda', 'Minuman dan camilan'],
        description: 'Pelajari seni memilin batang bunga untuk membuat buket ikat tangan yang sempurna.'
      },
      {
        title: 'Rangkaian Vas',
        duration: '1.5 jam',
        price: 'Rp 1.500.000',
        includes: ['Vas sudah termasuk', 'Bunga musiman', 'Panduan profesional'],
        description: 'Kuasai prinsip keseimbangan dan bentuk dalam vas kaca.'
      }
    ]
  },
  weddings: {
    title: 'Bunga Pernikahan Pesanan',
    subtitle: 'Buket & Dekorasi Pernikahan Mewah',
    description: 'Kami spesialisasi dalam menciptakan rangkaian bunga yang memukau untuk hari istimewa Anda. Mulai dari buket pengantin hingga dekorasi venue lengkap.',
    cta: 'Pesan Konsultasi Saya',
    image: '/images/product1.png'
  },
  corporate: {
    title: 'Solusi Bunga Perusahaan',
    description: 'Bunga Premium Untuk Kantor & Hadiah Klien',
    cta: 'Tanya Sekarang',
    sections: [
      { id: 'office', title: 'Bunga Kantor', desc: 'Pengiriman rutin mingguan untuk mencerahkan ruang kerja Anda.' },
      { id: 'gifting', title: 'Hadiah Perusahaan', desc: 'Pukau klien dengan set bunga dan hadiah pilihan kami.' },
      { id: 'events', title: 'Acara', desc: 'Instalasi bunga menakjubkan untuk peluncuran produk dan gala.' }
    ],
    image: '/images/product2.png'
  },
  about: {
    title: 'Kenali floristindah',
    subtitle: 'Pendiri & Florist Generasi Ketiga',
    narrative: [
      'Bunga selalu menjadi bagian dari hidup saya. Sebagai florist generasi ketiga, saya tumbuh dikelilingi oleh keindahan lanskap flora Indonesia.',
      'Di Florist Indah, kami percaya pada kekuatan bunga untuk mengubah suasana ruang dan perasaan. Setiap rangkaian dibuat dengan penuh kasih dan gairah di studio kami di Jakarta.'
    ],
    highlights: [
      'Keahlian floristry generasi ketiga',
      'Kualitas bunga segar pilihan setiap hari',
      'Rangkaian klasik, musiman, dan pesanan khusus'
    ],
    image: '/images/hero.png'
  }
};

export const getCollection = (slug: string) => {
  if (slug === 'flowers') return products.filter(p => p.category === 'Bunga');
  if (slug === 'gifts') return products.filter(p => p.category === 'Hadiah');
  if (slug === 'best-sellers') return products.filter(p => p.badge === 'Terlaris');
  const occasion = occasions.find(o => o.slug === slug);
  if (occasion) return products.filter(p => p.category === 'Bunga');
  return [];
};

export const getProductBySlug = (slug: string) => products.find(p => p.slug === slug);
export const getAddOns = () => products.filter(p => p.category === 'Tambahan');
export const getBlogPost = (slug: string) => blogPosts.find(b => b.slug === slug);

const products = [
  {
    id: 1,
    name: 'Apple MacBook Pro 14"',
    brand: 'Apple',
    category: 'Laptop',
    price: 27999000,
    image: '/products/macbook-pro.webp',
    description:
      'Laptop premium dengan chip Apple M1 Pro dan layar Retina 14 inci, ' +
      'dirancang untuk pekerjaan kreatif dan multitasking.',
    specs: [
      'Chip Apple M1 Pro',
      'Layar Retina 14 inci',
      'Cocok untuk kerja kreatif dan multitasking',
    ],
  },
  {
    id: 2,
    name: 'ASUS Zenbook Pro Duo',
    brand: 'ASUS',
    category: 'Laptop',
    price: 31999000,
    image: '/products/zenbook-pro.webp',
    description:
      'Laptop performa tinggi dengan dua layar untuk membantu alur kerja kreatif, produktivitas, dan multitasking.',
    specs: [
      'Desain dua layar',
      'Fokus pada produktivitas',
      'Untuk kreator dan profesional',
    ],
  },
  {
    id: 3,
    name: 'HUAWEI MateBook X Pro',
    brand: 'HUAWEI',
    category: 'Laptop',
    price: 23999000,
    image: '/products/matebook-x-pro.webp',
    description:
      'Laptop ramping dengan layar sentuh beresolusi tinggi yang nyaman dibawa untuk bekerja dan belajar.',
    specs: [
      'Layar sentuh beresolusi tinggi',
      'Desain tipis dan portabel',
      'Untuk kerja dan belajar',
    ],
  },
  {
    id: 4,
    name: 'Amazon Echo Plus',
    brand: 'Amazon',
    category: 'Smart Device',
    price: 2299000,
    image: '/products/echo-plus.webp',
    description:
      'Speaker pintar dengan kontrol suara Alexa dan audio berkualitas untuk menemani aktivitas di rumah.',
    specs: [
      'Kontrol suara Alexa',
      'Audio premium',
      'Dapat menjadi hub perangkat smart home',
    ],
  },
  {
    id: 5,
    name: 'Apple AirPods',
    brand: 'Apple',
    category: 'Audio',
    price: 2499000,
    image: '/products/airpods.webp',
    description:
      'Earphone nirkabel dengan proses pairing praktis, kualitas suara jernih, dan integrasi Siri.',
    specs: [
      'Koneksi nirkabel',
      'Pairing praktis',
      'Mendukung integrasi Siri',
    ],
  },
  {
    id: 6,
    name: 'Apple AirPods Max Silver',
    brand: 'Apple',
    category: 'Audio',
    price: 8999000,
    image: '/products/airpods-max.webp',
    description:
      'Headphone over-ear premium dengan audio high-fidelity, Adaptive EQ, dan active noise cancellation.',
    specs: [
      'Desain over-ear',
      'Adaptive EQ',
      'Active noise cancellation',
    ],
  },
];

export function formatRupiah(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
}

export default products;

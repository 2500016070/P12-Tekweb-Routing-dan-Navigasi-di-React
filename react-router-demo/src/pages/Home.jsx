import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

const benefits = [
  ['Produk pilihan', 'Gadget untuk kerja, belajar, dan hiburan'],
  ['Info transparan', 'Lihat ringkasan fitur sebelum memilih'],
  ['Bantuan personal', 'Hubungi kami untuk pertanyaan produk'],
];

function Home() {
  return (
    <div>
      <section className="home-hero px-6 py-20 text-center sm:py-24">
        <p className="mb-4 text-xs font-extrabold tracking-[.24em] text-cyan-300">
          NEXTECH / GADGET STORE
        </p>
        <h1 className="mx-auto mb-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
          Teknologi pilihan untuk aktivitas tanpa batas
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-slate-300">
          Jelajahi laptop, audio, dan smart device pilihan untuk kerja, belajar, hiburan, dan
          kreativitas.
        </p>
        <Link to="/products" className="tech-button">
          Jelajahi Katalog
        </Link>
      </section>

      <section className="tech-page">
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {benefits.map(([title, description]) => (
            <article key={title} className="glass-panel p-5">
              <h2 className="mb-2 font-bold text-cyan-200">{title}</h2>
              <p className="tech-muted text-sm">{description}</p>
            </article>
          ))}
        </div>

        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-xs font-extrabold tracking-[.18em] text-cyan-300">
              PILIHAN NEXTECH
            </p>
            <h2 className="tech-heading mb-0 text-2xl">Produk Unggulan</h2>
          </div>
          <Link to="/products" className="text-sm font-semibold text-cyan-300 hover:text-cyan-200">
            Lihat semua produk &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;

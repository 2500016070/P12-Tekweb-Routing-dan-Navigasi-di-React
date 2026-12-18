import { Link, useNavigate, useParams } from 'react-router-dom';
import products, { formatRupiah } from '../data/products';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="tech-page text-center">
        <h1 className="tech-heading">Produk tidak ditemukan</h1>
        <p className="tech-muted mb-6">
          Produk dengan ID "{id}" tidak tersedia di katalog NexTech.
        </p>
        <button onClick={() => navigate('/products')} className="tech-button">
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  return (
    <div className="tech-page tech-page--detail">
      <p className="mb-5 text-sm text-slate-500">
        <Link to="/products" className="text-cyan-300 hover:text-cyan-200">
          Katalog
        </Link>
        <span className="mx-2">/</span>
        {product.name}
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="min-h-72 w-full rounded-xl border border-slate-400/10 bg-slate-900 object-contain p-6"
        />

        <section>
          <span className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-200">
            {product.category}
          </span>
          <h1 className="tech-heading mt-4 text-3xl">{product.name}</h1>
          <p className="mb-3 text-slate-400">{product.brand}</p>
          <p className="mb-5 text-2xl font-bold text-teal-300">
            {formatRupiah(product.price)}
          </p>
          <p className="tech-muted mb-6">{product.description}</p>

          <h2 className="mb-3 font-semibold text-slate-100">Fitur Produk</h2>
          <ul className="list-inside list-disc space-y-2 text-slate-300">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </section>
      </div>

      <button
        onClick={() => navigate(-1)}
        className="tech-button mt-8"
      >
        &larr; Kembali
      </button>
    </div>
  );
}

export default ProductDetail;

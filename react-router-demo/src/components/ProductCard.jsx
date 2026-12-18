import { Link } from 'react-router-dom';
import { formatRupiah } from '../data/products';

function ProductCard({ product }) {
  return (
    <article className="tech-card overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="h-56 w-full border-b border-slate-400/10 bg-slate-900 object-contain p-4"
      />

      <div className="p-4">
        <span className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-2 py-0.5 text-xs text-cyan-200">
          {product.category}
        </span>
        <h3 className="mb-1 mt-2 text-lg font-semibold text-slate-100">
          {product.name}
        </h3>
        <p className="mb-2 text-sm text-slate-400">{product.brand}</p>
        <p className="mb-3 font-bold text-teal-300">{formatRupiah(product.price)}</p>
        <Link
          to={`/products/${product.id}`}
          className="tech-button block p-2 text-center text-sm"
        >
          Lihat Detail
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;

import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

function ProductList() {
  const [search, setSearch] = useState('');
  const searchTerm = search.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const searchableText = `${product.name} ${product.brand} ${product.category}`.toLowerCase();
    return searchableText.includes(searchTerm);
  });

  return (
    <div className="tech-page">
      <p className="mb-3 text-xs font-extrabold tracking-[.18em] text-cyan-300">
        NEXTECH / KATALOG
      </p>
      <h1 className="tech-heading">Gadget Pilihan</h1>
      <p className="tech-muted mb-6">
        Temukan laptop, audio, dan smart device untuk mendukung aktivitasmu.
      </p>

      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="tech-input mb-5 max-w-md"
        placeholder="Cari nama, merek, atau kategori..."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <p className="tech-muted mt-4">Produk tidak ditemukan.</p>
      )}
    </div>
  );
}

export default ProductList;
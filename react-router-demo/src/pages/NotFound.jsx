import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="tech-page flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 className="mb-[-1rem] text-8xl font-extrabold text-cyan-300/30">404</h1>
      <h2 className="tech-heading mb-4">Halaman Tidak Ditemukan</h2>
      <p className="tech-muted mb-8">
        Halaman yang kamu cari tidak tersedia di NexTech.
      </p>
      <Link to="/products" className="tech-button">
        Kembali ke Katalog
      </Link>
    </div>
  );
}

export default NotFound;

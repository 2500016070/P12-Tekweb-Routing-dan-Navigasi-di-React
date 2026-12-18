import { NavLink } from 'react-router-dom';

const navbarClassName = [
  'sticky top-0 z-20 flex min-h-[68px] flex-wrap',
  'items-center justify-between gap-2.5 border-b border-slate-400/10',
  'bg-[#080d1a]/95 px-4 backdrop-blur-lg sm:px-10',
].join(' ');

function Navbar() {
  const linkClass = ({ isActive }) => {
    const activeStyles = isActive
      ? 'border-cyan-400/20 bg-cyan-400/10 text-cyan-300'
      : 'border-transparent text-slate-400 hover:text-cyan-300';

    return `rounded-lg border px-3 py-2 text-sm font-semibold transition-colors duration-200 ${activeStyles}`;
  };

  return (
    <nav className={navbarClassName}>
      <NavLink
        to="/"
        className="text-[1.15rem] font-extrabold tracking-widest text-cyan-300"
      >
        NEX<span className="text-slate-100">TECH</span>
      </NavLink>

      <div className="flex flex-wrap gap-1">
        <NavLink to="/" end className={linkClass}>
          Beranda
        </NavLink>
        <NavLink to="/products" className={linkClass}>
          Katalog
        </NavLink>
        <NavLink to="/users" className={linkClass}>
          Data Demo
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          Tentang
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          Kontak
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
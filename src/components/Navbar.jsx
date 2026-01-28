import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  console.log('Navbar render');
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Dashboard', icon: '🏠' },
    { path: '/create-order', label: 'Crear Orden', icon: '➕' },
    { path: '/orders', label: 'Órdenes', icon: '📦' },
  ];

  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-40 border-b-4 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-primary-600 text-white rounded-md p-2 shadow-md">
                <span className="text-xl">📦</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-lg font-bold text-gray-800">LiLi Prueba</div>
                <div className="text-xs text-gray-500">Sistema de Órdenes</div>
              </div>
            </Link>
            <nav className="hidden md:flex md:items-center md:space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${isActive(link.path)
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-700 hover:bg-gray-100'
                    }`}
                >
                  <span className="text-base">{link.icon}</span>
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Search (visual only) */}
            <div className="hidden sm:flex items-center bg-gray-50 border border-gray-200 rounded-md px-3 py-1 gap-2">
              <span className="text-gray-400">🔎</span>
              <input className="bg-transparent outline-none text-sm text-gray-700" placeholder="Buscar..." />
            </div>

            {/* Notifications (visual) */}
            <button className="p-2 rounded-md hover:bg-gray-100 text-gray-600 hidden sm:inline">🔔</button>

            {/* Profile (visual) */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm">A</div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100"
              aria-label="Abrir menú"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-2 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-md text-sm font-medium ${isActive(link.path) ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <span className="mr-2">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

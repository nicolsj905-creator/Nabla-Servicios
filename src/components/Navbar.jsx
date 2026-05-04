import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';

const navLinks = [
  { label: 'Inicio', page: 'Home' },
  { label: 'Servicios', page: 'Servicios' },
  { label: 'Modelo', page: 'Modelo' },
  { label: 'Nosotros', page: 'Nosotros' },
  { label: 'Contacto', page: 'Contacto' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (page) => {
    const route = createPageUrl(page);
    return location.pathname === route;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-indigo-600 flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-base">∇</span>
            </div>
            <span className="text-slate-900 font-bold text-lg">Nabla</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.page}
                to={createPageUrl(link.page)}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.page)
                    ? 'text-emerald-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+528127319983" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">
              <Phone className="w-4 h-4" />
              +52 81 2731 9983
            </a>
            <Link to={createPageUrl('Contacto')}>
              <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg px-5">
                Solicitar cotización
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-slate-700 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4">
            <nav className="flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.page}
                  to={createPageUrl(link.page)}
                  onClick={() => setMenuOpen(false)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.page)
                      ? 'text-emerald-600 bg-emerald-50'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-slate-100">
                <a href="tel:+528127319983" className="flex items-center gap-2 text-slate-600 py-2 px-3 text-sm">
                  <Phone className="w-4 h-4" />
                  +52 81 2731 9983
                </a>
                <Link to={createPageUrl('Contacto')} onClick={() => setMenuOpen(false)}>
                  <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white mt-2">
                    Solicitar cotización
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

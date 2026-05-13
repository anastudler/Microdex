import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FlaskConical, BookOpen, PlusCircle, Search } from 'lucide-react';

export function Navbar() {
  const { pathname } = useLocation();

  const navLinks = [
    { to: '/organismos', label: 'Galería', icon: <BookOpen size={16} /> },
    { to: '/organismos/nuevo', label: 'Nuevo', icon: <PlusCircle size={16} /> },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40" style={{ background: 'rgba(5,12,20,0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#14b8a6,#06b6d4)', boxShadow: '0 0 12px rgba(45,212,191,0.4)' }}>
            <FlaskConical size={16} className="text-base-950" style={{ color: '#050c14' }} />
          </div>
          <span className="font-bold text-lg tracking-tight" style={{ background: 'linear-gradient(90deg,#2dd4bf,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Microdex
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navLinks.map((l) => {
            const active = pathname.startsWith(l.to) && !(l.to === '/organismos' && pathname === '/organismos/nuevo');
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
                  ${active
                    ? 'text-teal-400 bg-teal-500/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {l.icon}
                <span className="hidden sm:inline">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Search shortcut hint */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-gray-600" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <Search size={12} />
          <span>Buscar en galería</span>
        </div>
      </div>
    </header>
  );
}

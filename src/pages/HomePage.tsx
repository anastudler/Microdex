import React from 'react';
import { Link } from 'react-router-dom';
import { FlaskConical, Plus, TrendingUp, Microscope } from 'lucide-react';
import { useOrganismContext } from '../context/OrganismContext';

export function HomePage() {
  const { organisms, loading } = useOrganismContext();

  const bacteriaCount = organisms.filter((o) => o.dominio === 'Bacteria').length;
  const fungiCount = organisms.filter((o) => o.dominio === 'Fungi').length;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(45,212,191,0.12) 0%, transparent 70%)' }} />

      {/* Hero */}
      <div className="text-center max-w-2xl mx-auto animate-fade-in">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium text-teal-400 mb-6"
          style={{ background: 'rgba(45,212,191,0.08)', border: '1px solid rgba(45,212,191,0.2)' }}>
          <FlaskConical size={12} />
          Enciclopedia de Microbiología
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4"
          style={{ background: 'linear-gradient(135deg, #f1f5f9 30%, #2dd4bf 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Microdex
        </h1>

        <p className="text-lg text-gray-400 leading-relaxed mb-10">
          Tu Pokédex de microbiología. Registrá y estudiá bacterias y hongos con toda la información clínica, morfológica y veterinaria en un solo lugar.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-16">
          <Link to="/organismos/nuevo" id="btn-nuevo-organismo"
            className="btn-primary inline-flex items-center justify-center gap-2 text-base py-3 px-6">
            <Plus size={18} />
            Agregar microorganismo
          </Link>
          <Link to="/organismos" id="btn-ver-galeria"
            className="btn-secondary inline-flex items-center justify-center gap-2 text-base py-3 px-6">
            <Microscope size={18} />
            Ver galería
          </Link>
        </div>

        {/* Stats */}
        {!loading && (
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto animate-slide-up">
            {[
              { label: 'Total', value: organisms.length, color: 'text-white' },
              { label: 'Bacterias', value: bacteriaCount, color: 'text-green-400' },
              { label: 'Hongos', value: fungiCount, color: 'text-purple-400' },
            ].map((s) => (
              <div key={s.label} className="card p-4 text-center">
                <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating microbe decorations */}
      <div className="absolute bottom-8 left-8 text-6xl opacity-5 select-none pointer-events-none animate-pulse-slow">🦠</div>
      <div className="absolute top-32 right-12 text-5xl opacity-5 select-none pointer-events-none animate-pulse-slow" style={{ animationDelay: '1s' }}>🍄</div>
      <div className="absolute bottom-24 right-8 text-4xl opacity-5 select-none pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }}>🔬</div>
    </div>
  );
}

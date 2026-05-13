import React from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, Microscope } from 'lucide-react';
import { Microorganism } from '../../types';
import { getDisplayName, getDomainEmoji, truncate } from '../../utils/helpers';

interface OrganismCardProps {
  organism: Microorganism;
  onDelete?: (id: string) => void;
}

export function OrganismCard({ organism, onDelete }: OrganismCardProps) {
  const name = getDisplayName(organism);
  const isBacteria = organism.dominio === 'Bacteria';

  return (
    <div className="group card flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{ '--tw-shadow': '0 4px 24px rgba(0,0,0,0.4)' } as React.CSSProperties}
    >
      {/* Image / placeholder */}
      <div className="relative h-40 overflow-hidden flex items-center justify-center"
        style={{ background: isBacteria ? 'linear-gradient(135deg,rgba(74,222,128,0.08),rgba(5,12,20,0.9))' : 'linear-gradient(135deg,rgba(192,132,252,0.08),rgba(5,12,20,0.9))' }}
      >
        {organism.imagenes?.microscopiaURL ? (
          <img
            src={organism.imagenes.microscopiaURL}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 opacity-30">
            <Microscope size={40} />
            <span className="text-xs">Sin imagen</span>
          </div>
        )}

        {/* Domain badge */}
        <span className={`absolute top-2 left-2 ${isBacteria ? 'badge-bacteria' : 'badge-fungi'}`}>
          {getDomainEmoji(organism.dominio)} {organism.dominio}
        </span>

        {/* Action buttons - appear on hover */}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Link
            to={`/organismos/${organism.id}/editar`}
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 rounded-lg bg-black/60 text-gray-300 hover:text-white hover:bg-black/80 backdrop-blur-sm transition-all"
            title="Editar"
          >
            <Edit2 size={13} />
          </Link>
          {onDelete && (
            <button
              onClick={(e) => { e.preventDefault(); onDelete(organism.id); }}
              className="p-1.5 rounded-lg bg-black/60 text-red-400 hover:text-red-300 hover:bg-black/80 backdrop-blur-sm transition-all"
              title="Eliminar"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <Link to={`/organismos/${organism.id}`} className="flex-1 flex flex-col p-4 gap-2">
        <div>
          <h3 className="font-semibold text-white italic leading-tight">{name}</h3>
          {organism.nombreComun && (
            <p className="text-xs text-gray-500 mt-0.5 not-italic">{organism.nombreComun}</p>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mt-auto pt-2">
          {organism.familia && (
            <span className="text-xs px-2 py-0.5 rounded-md text-gray-400"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {organism.familia}
            </span>
          )}
          {organism.asociacionBiologica?.relacion && (
            <span className="text-xs px-2 py-0.5 rounded-md text-amber-400"
              style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}>
              {organism.asociacionBiologica.relacion}
            </span>
          )}
        </div>

        {organism.morfologia && (
          <p className="text-xs text-gray-500 leading-relaxed border-t border-white/5 pt-2">
            {truncate(organism.morfologia, 100)}
          </p>
        )}
      </Link>
    </div>
  );
}

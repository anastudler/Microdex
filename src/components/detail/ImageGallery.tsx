import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

interface ImageGalleryProps {
  urls: string[];
  label?: string;
}

export function ImageGallery({ urls, label }: ImageGalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!urls || urls.length === 0) return null;

  const prev = () => setLightbox((i) => (i! > 0 ? i! - 1 : urls.length - 1));
  const next = () => setLightbox((i) => (i! < urls.length - 1 ? i! + 1 : 0));

  return (
    <div className="mt-4">
      {label && <p className="label mb-2">{label}</p>}

      <div className="flex gap-2 flex-wrap">
        {urls.map((url, idx) => (
          <button
            key={idx}
            onClick={() => setLightbox(idx)}
            className="relative group rounded-xl overflow-hidden w-24 h-24 flex-shrink-0 transition-all duration-200 hover:scale-105"
            style={{ border: '1px solid rgba(45,212,191,0.2)' }}
            aria-label={`Ver imagen ${idx + 1}`}
          >
            <img src={url} alt={`Imagen ${idx + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <ZoomIn size={18} className="text-white" />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all" onClick={() => setLightbox(null)}>
            <X size={20} />
          </button>

          {urls.length > 1 && (
            <>
              <button className="absolute left-4 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all z-10"
                onClick={(e) => { e.stopPropagation(); prev(); }}>
                <ChevronLeft size={24} />
              </button>
              <button className="absolute right-4 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all z-10"
                onClick={(e) => { e.stopPropagation(); next(); }}>
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <img
            src={urls[lightbox]}
            alt={`Imagen ${lightbox + 1}`}
            className="max-w-full max-h-full object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-400">
            {lightbox + 1} / {urls.length}
          </span>
        </div>
      )}
    </div>
  );
}

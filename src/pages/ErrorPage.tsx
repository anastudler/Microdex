import React from 'react';
import { Link, useRouteError, isRouteErrorResponse } from 'react-router-dom';
import { Home, RotateCcw } from 'lucide-react';

export function ErrorPage() {
  const error = useRouteError();
  const is404 = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md animate-fade-in">
        <div className="text-8xl mb-6 select-none animate-pulse-slow">
          {is404 ? '🔬' : '⚠️'}
        </div>
        <h1 className="text-5xl font-extrabold mb-2" style={{ background: 'linear-gradient(135deg,#f1f5f9,#2dd4bf)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {is404 ? '404' : 'Error'}
        </h1>
        <p className="text-lg font-medium text-gray-300 mb-2">
          {is404 ? 'Muestra no encontrada' : 'Algo salió mal'}
        </p>
        <p className="text-sm text-gray-500 mb-8">
          {is404
            ? 'La página que buscás no existe o fue eliminada del laboratorio.'
            : 'Ocurrió un error inesperado. Intentá recargar la página.'}
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/" id="btn-volver-inicio" className="btn-primary inline-flex items-center gap-2 text-sm">
            <Home size={15} /> Inicio
          </Link>
          <button id="btn-recargar" onClick={() => window.location.reload()}
            className="btn-secondary inline-flex items-center gap-2 text-sm">
            <RotateCcw size={15} /> Recargar
          </button>
        </div>
      </div>
    </div>
  );
}

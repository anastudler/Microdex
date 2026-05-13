import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Filter, Loader2, AlertTriangle, SlidersHorizontal } from 'lucide-react';
import { useOrganismContext } from '../context/OrganismContext';
import { OrganismCard } from '../components/cards/OrganismCard';
import { useToast } from '../components/ui/Toast';
import { Modal } from '../components/ui/Modal';
import { Dominio, Relacion } from '../types';

export function GalleryPage() {
  const { organisms, loading, error, remove } = useOrganismContext();
  const toast = useToast();

  const [search, setSearch] = useState('');
  const [dominio, setDominio] = useState<Dominio | ''>('');
  const [relacion, setRelacion] = useState<Relacion>('');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    return organisms.filter((o) => {
      const q = search.toLowerCase();
      const matchSearch = !q ||
        `${o.genero} ${o.especie} ${o.nombreComun} ${o.familia} ${o.phylum}`.toLowerCase().includes(q);
      const matchDominio = !dominio || o.dominio === dominio;
      const matchRelacion = !relacion || o.asociacionBiologica?.relacion === relacion;
      return matchSearch && matchDominio && matchRelacion;
    });
  }, [organisms, search, dominio, relacion]);

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await remove(deleteTarget);
      toast('Microorganismo eliminado correctamente', 'success');
    } catch {
      toast('Error al eliminar el microorganismo', 'error');
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <Loader2 size={32} className="animate-spin text-teal-500" />
          <p className="text-sm">Cargando microorganismos…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="card p-8 max-w-md text-center flex flex-col items-center gap-3">
          <AlertTriangle size={32} className="text-red-400" />
          <p className="text-gray-300">{error}</p>
          <p className="text-xs text-gray-600">Verificá tu configuración de Firebase en el archivo <code className="text-teal-400">.env</code></p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Galería</h1>
          <p className="text-sm text-gray-500 mt-0.5">{organisms.length} microorganismo{organisms.length !== 1 ? 's' : ''} registrado{organisms.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/organismos/nuevo" id="btn-nuevo-galeria"
          className="btn-primary inline-flex items-center gap-2 text-sm">
          <Plus size={16} />
          <span className="hidden sm:inline">Nuevo</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            id="search-input"
            type="text"
            placeholder="Buscar por género, especie, familia…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <SlidersHorizontal size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            <select
              id="filter-dominio"
              value={dominio}
              onChange={(e) => setDominio(e.target.value as Dominio | '')}
              className="input-field pl-8 pr-8 appearance-none cursor-pointer min-w-[130px]"
            >
              <option value="">Todos</option>
              <option value="Bacteria">Bacteria</option>
              <option value="Fungi">Fungi</option>
            </select>
          </div>
          <div className="relative">
            <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            <select
              id="filter-relacion"
              value={relacion}
              onChange={(e) => setRelacion(e.target.value as Relacion)}
              className="input-field pl-8 pr-8 appearance-none cursor-pointer min-w-[140px]"
            >
              <option value="">Relación</option>
              <option value="Comensal">Comensal</option>
              <option value="Mutualismo">Mutualismo</option>
              <option value="Parásito">Parásito</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-5xl mb-4">🔬</span>
          <p className="text-gray-400 font-medium">
            {organisms.length === 0 ? 'No hay microorganismos todavía' : 'Ningún resultado para esos filtros'}
          </p>
          {organisms.length === 0 && (
            <Link to="/organismos/nuevo" className="btn-primary mt-4 inline-flex items-center gap-2 text-sm">
              <Plus size={15} /> Agregar el primero
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((o) => (
            <OrganismCard key={o.id} organism={o} onDelete={(id) => setDeleteTarget(id)} />
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Confirmar eliminación" size="sm">
        <p className="text-gray-400 text-sm mb-5">¿Estás seguro de que querés eliminar este microorganismo? Esta acción no se puede deshacer.</p>
        <div className="flex gap-2 justify-end">
          <button className="btn-secondary text-sm" onClick={() => setDeleteTarget(null)}>Cancelar</button>
          <button className="btn-danger text-sm inline-flex items-center gap-2" onClick={handleDelete} disabled={deleting}>
            {deleting && <Loader2 size={14} className="animate-spin" />}
            Eliminar
          </button>
        </div>
      </Modal>
    </div>
  );
}

import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Edit2, Trash2, Download, FileJson, Loader2,
  Microscope, FlaskConical, Thermometer, Bug, TreePine,
  Shield, Stethoscope, BookOpen, AlertTriangle
} from 'lucide-react';
import { useOrganismContext } from '../context/OrganismContext';
import { InfoField, InfoGrid } from '../components/detail/InfoField';
import { SectionHeader } from '../components/detail/SectionHeader';
import { ImageGallery } from '../components/detail/ImageGallery';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { exportPDF, exportJSON } from '../utils/export';
import { getDisplayName, getDomainEmoji, formatDate } from '../utils/helpers';

const TABS = [
  { id: 'taxonomia', label: 'Taxonomía', icon: <BookOpen size={14} /> },
  { id: 'morfologia', label: 'Morfología', icon: <Microscope size={14} /> },
  { id: 'fisiologia', label: 'Fisiología', icon: <Thermometer size={14} /> },
  { id: 'cultivo', label: 'Cultivo', icon: <FlaskConical size={14} /> },
  { id: 'macroscopicas', label: 'Macroscópicas', icon: <TreePine size={14} /> },
  { id: 'patogenia', label: 'Patogenia', icon: <Bug size={14} /> },
  { id: 'veterinaria', label: 'Veterinaria', icon: <Stethoscope size={14} /> },
  { id: 'bioseguridad', label: 'Bioseguridad', icon: <Shield size={14} /> },
];

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { organisms, remove } = useOrganismContext();
  const [activeTab, setActiveTab] = useState('taxonomia');
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const organism = organisms.find((o) => o.id === id);

  if (!organism) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="card p-8 text-center flex flex-col items-center gap-3">
          <AlertTriangle size={32} className="text-yellow-400" />
          <p className="text-gray-300">Microorganismo no encontrado</p>
          <Link to="/organismos" className="btn-secondary text-sm">Volver a la galería</Link>
        </div>
      </div>
    );
  }

  const name = getDisplayName(organism);
  const isBacteria = organism.dominio === 'Bacteria';

  async function handleDelete() {
    setDeleting(true);
    try {
      await remove(organism!.id);
      toast('Eliminado correctamente', 'success');
      navigate('/organismos');
    } catch {
      toast('Error al eliminar', 'error');
      setDeleting(false);
      setDeleteOpen(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      {/* Back */}
      <Link to="/organismos" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-teal-400 transition-colors mb-6">
        <ArrowLeft size={15} /> Galería
      </Link>

      {/* Hero header */}
      <div className="card overflow-hidden mb-6">
        <div className="flex flex-col sm:flex-row gap-0">
          {/* Image panel */}
          <div className="sm:w-56 h-48 sm:h-auto flex-shrink-0 flex items-center justify-center relative overflow-hidden"
            style={{ background: isBacteria ? 'linear-gradient(135deg,rgba(74,222,128,0.1),rgba(5,12,20,0.95))' : 'linear-gradient(135deg,rgba(192,132,252,0.1),rgba(5,12,20,0.95))' }}>
            {organism.imagenes?.microscopiaURL ? (
              <img src={organism.imagenes.microscopiaURL} alt={name} className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center gap-2 opacity-20">
                <Microscope size={48} />
                <span className="text-xs">Sin imagen</span>
              </div>
            )}
          </div>

          {/* Info panel */}
          <div className="flex-1 p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={isBacteria ? 'badge-bacteria' : 'badge-fungi'}>
                  {getDomainEmoji(organism.dominio)} {organism.dominio}
                </span>
                {organism.asociacionBiologica?.relacion && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                    style={{ background: 'rgba(245,158,11,0.1)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.2)' }}>
                    {organism.asociacionBiologica.relacion}
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-white italic">{name}</h1>
              {organism.nombreComun && <p className="text-gray-500 text-sm not-italic mt-0.5">{organism.nombreComun}</p>}
              <p className="text-xs text-gray-600 mt-2">
                {organism.familia && `Familia: ${organism.familia}`}
                {organism.orden && ` · Orden: ${organism.orden}`}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              <Link to={`/organismos/${organism.id}/editar`} id="btn-editar"
                className="btn-secondary inline-flex items-center gap-1.5 text-sm">
                <Edit2 size={14} /> Editar
              </Link>
              <button id="btn-exportar-pdf" onClick={() => exportPDF(organism)}
                className="btn-secondary inline-flex items-center gap-1.5 text-sm">
                <Download size={14} /> PDF
              </button>
              <button id="btn-exportar-json" onClick={() => exportJSON(organism)}
                className="btn-secondary inline-flex items-center gap-1.5 text-sm">
                <FileJson size={14} /> JSON
              </button>
              <button id="btn-eliminar" onClick={() => setDeleteOpen(true)}
                className="btn-danger inline-flex items-center gap-1.5 text-sm ml-auto">
                <Trash2 size={14} /> Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 overflow-x-auto mb-6 border-b border-white/5">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-200 ${activeTab === tab.id ? 'tab-active' : 'tab-inactive'}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="card p-6 animate-fade-in" key={activeTab}>
        {activeTab === 'taxonomia' && (
          <>
            <SectionHeader icon={<BookOpen size={18} />} title="Taxonomía" />
            <InfoGrid cols={2}>
              <InfoField label="Dominio" value={organism.dominio} />
              <InfoField label="Phylum" value={organism.phylum} />
              <InfoField label="Clase" value={organism.clase} />
              <InfoField label="Orden" value={organism.orden} />
              <InfoField label="Familia" value={organism.familia} />
              <InfoField label="Género" value={organism.genero} />
              <InfoField label="Especie" value={organism.especie} mono />
              <InfoField label="Nombre común" value={organism.nombreComun} />
            </InfoGrid>
            <p className="text-xs text-gray-600 mt-6">Registrado: {formatDate(organism.creadoEn as Date)}</p>
          </>
        )}

        {activeTab === 'morfologia' && (
          <>
            <SectionHeader icon={<Microscope size={18} />} title="Morfología" />
            <div className="flex flex-col gap-4">
              <InfoField label="Morfología" value={organism.morfologia} />
              <InfoField label="Tinción" value={organism.tincion} />
              <InfoField label="Estructuras no comunes" value={organism.estructurasNoComunes} />
            </div>
          </>
        )}

        {activeTab === 'fisiologia' && (
          <>
            <SectionHeader icon={<Thermometer size={18} />} title="Fisiología" />
            <InfoGrid cols={2}>
              <InfoField label="Metabolismo respiratorio" value={organism.fisiologia?.metabolismoRespiratorio} />
              <InfoField label="Nutrición" value={organism.fisiologia?.nutricion} />
              <InfoField label="Temperatura" value={organism.fisiologia?.temperatura} />
              <InfoField label="pH" value={organism.fisiologia?.pH} />
              <InfoField label="Tiempo de crecimiento" value={organism.fisiologia?.tiempoCrecimiento} />
              <InfoField label="Tiempo de incubación" value={organism.fisiologia?.tiempoIncubacion} />
              <InfoField label="Atmósfera" value={organism.fisiologia?.atmosfera} className="sm:col-span-2" />
            </InfoGrid>
          </>
        )}

        {activeTab === 'cultivo' && (
          <>
            <SectionHeader icon={<FlaskConical size={18} />} title="Cultivo" />
            <InfoField label="Descripción del cultivo" value={organism.cultivo} />
            <ImageGallery urls={organism.imagenes?.cultivoURLs ?? []} label="Imágenes de cultivo" />
          </>
        )}

        {activeTab === 'macroscopicas' && (
          <>
            <SectionHeader icon={<TreePine size={18} />} title="Características macroscópicas" />
            <div className="flex flex-col gap-4">
              <InfoField label="Morfología macroscópica" value={organism.caracteristicasMacroscopicas?.morfologia} />
              <InfoField label="Color" value={organism.caracteristicasMacroscopicas?.color} />
              <InfoField label="Características diferenciales" value={organism.caracteristicasMacroscopicas?.caracteristicasDiferenciales} />
            </div>
            <ImageGallery urls={organism.imagenes?.macroscopicasURLs ?? []} label="Imágenes macroscópicas" />
          </>
        )}

        {activeTab === 'patogenia' && (
          <>
            <SectionHeader icon={<Bug size={18} />} title="Patogenia" />
            <div className="flex flex-col gap-4">
              <InfoField label="Mecanismo patógeno y factores de virulencia" value={organism.mecanismoPatogeno} />
              <InfoField label="Factores de virulencia" value={organism.factoresVirulencia} />
              <InfoGrid cols={3}>
                <InfoField label="Adherencia" value={organism.adherencia} />
                <InfoField label="Invasión" value={organism.invasion} />
                <InfoField label="Toxinas" value={organism.toxinas} />
              </InfoGrid>
              <InfoField label="Principales enfermedades" value={organism.principalesEnfermedades} />
            </div>
          </>
        )}

        {activeTab === 'veterinaria' && (
          <>
            <SectionHeader icon={<Stethoscope size={18} />} title="Importancia veterinaria" />
            {organism.agentesVeterinaria?.length ? (
              <div className="flex flex-col gap-4">
                {organism.agentesVeterinaria.map((a, i) => (
                  <div key={i} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <p className="text-xs font-semibold text-teal-400 mb-3">Agente {i + 1}</p>
                    <InfoGrid cols={3}>
                      <InfoField label="Agente" value={a.agente} />
                      <InfoField label="Hospedador" value={a.hospedador} />
                      <InfoField label="Cuadro de enfermedad" value={a.cuadroEnfermedad} />
                    </InfoGrid>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-600">Sin datos veterinarios registrados.</p>
            )}
          </>
        )}

        {activeTab === 'bioseguridad' && (
          <>
            <SectionHeader icon={<Shield size={18} />} title="Bioseguridad y tratamiento" />
            <div className="flex flex-col gap-4">
              <InfoGrid cols={2}>
                <InfoField label="Grupo de riesgo" value={organism.grupoRiesgo} />
                <InfoField label="Laboratorio de bioseguridad" value={organism.laboratorioBioseguridad} />
                <InfoField label="Clasificación frente a agentes clínicos" value={organism.clasificacionAgentesClinicos} />
                <InfoField label="Hábitat" value={organism.asociacionBiologica?.habitat} />
              </InfoGrid>
              <InfoField label="Antisépticos y desinfectantes" value={organism.antisepticosDesinfectantes} />
              <InfoField label="Métodos apropiados" value={organism.metodosApropiados} />
              <InfoField label="Pruebas de susceptibilidad antimicrobiana" value={organism.pruebasSusceptibilidadAntimicrobiana} />
              <ImageGallery urls={organism.imagenes?.susceptibilidadURLs ?? []} label="Imágenes de susceptibilidad antimicrobiana" />
            </div>
          </>
        )}
      </div>

      {/* Delete modal */}
      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Eliminar microorganismo" size="sm">
        <p className="text-sm text-gray-400 mb-5">¿Seguro querés eliminar <span className="text-white italic">{name}</span>? Esta acción no se puede deshacer.</p>
        <div className="flex gap-2 justify-end">
          <button className="btn-secondary text-sm" onClick={() => setDeleteOpen(false)}>Cancelar</button>
          <button className="btn-danger text-sm inline-flex items-center gap-2" onClick={handleDelete} disabled={deleting}>
            {deleting && <Loader2 size={14} className="animate-spin" />} Eliminar
          </button>
        </div>
      </Modal>
    </div>
  );
}

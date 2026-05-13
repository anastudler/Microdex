import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import {
  ChevronRight, ChevronLeft, Check, Loader2, Plus, Trash2,
  BookOpen, Microscope, Thermometer, FlaskConical,
  TreePine, Bug, Stethoscope, Shield
} from 'lucide-react';
import { useOrganismContext } from '../context/OrganismContext';
import { useToast } from '../components/ui/Toast';
import { UrlListInput } from '../components/form/UrlListInput';
import { MicroorganismInput } from '../types';

const STEPS = [
  { id: 0, label: 'Taxonomía', icon: <BookOpen size={15} /> },
  { id: 1, label: 'Morfología', icon: <Microscope size={15} /> },
  { id: 2, label: 'Fisiología', icon: <Thermometer size={15} /> },
  { id: 3, label: 'Cultivo', icon: <FlaskConical size={15} /> },
  { id: 4, label: 'Macroscópicas', icon: <TreePine size={15} /> },
  { id: 5, label: 'Patogenia', icon: <Bug size={15} /> },
  { id: 6, label: 'Veterinaria', icon: <Stethoscope size={15} /> },
  { id: 7, label: 'Bioseguridad', icon: <Shield size={15} /> },
];

const DEFAULT_VALUES: MicroorganismInput = {
  dominio: 'Bacteria', phylum: '', clase: '', orden: '', familia: '',
  genero: '', especie: '', nombreComun: '',
  imagenes: { microscopiaURL: '', cultivoURLs: [], macroscopicasURLs: [], susceptibilidadURLs: [] },
  morfologia: '', tincion: '', estructurasNoComunes: '',
  fisiologia: { metabolismoRespiratorio: '', nutricion: '', temperatura: '', pH: '', tiempoCrecimiento: '', tiempoIncubacion: '', atmosfera: '' },
  cultivo: '',
  caracteristicasMacroscopicas: { morfologia: '', color: '', caracteristicasDiferenciales: '' },
  asociacionBiologica: { habitat: '', relacion: '' },
  mecanismoPatogeno: '', factoresVirulencia: '', adherencia: '', invasion: '', toxinas: '',
  agentesVeterinaria: [],
  principalesEnfermedades: '', grupoRiesgo: '', laboratorioBioseguridad: '',
  clasificacionAgentesClinicos: '', antisepticosDesinfectantes: '', metodosApropiados: '',
  pruebasSusceptibilidadAntimicrobiana: '',
};

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}

function Textarea({ className = '', ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={3} className={`input-field resize-none ${className}`} {...props} />;
}

export function FormPage() {
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();
  const { organisms, add, update } = useOrganismContext();

  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  const existing = isEdit ? organisms.find((o) => o.id === id) : undefined;

  const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm<MicroorganismInput>({
    defaultValues: existing
      ? { ...DEFAULT_VALUES, ...existing, imagenes: { ...DEFAULT_VALUES.imagenes, ...existing.imagenes } }
      : DEFAULT_VALUES,
  });

  const { fields: agentFields, append: appendAgent, remove: removeAgent } = useFieldArray({ control, name: 'agentesVeterinaria' });

  const watchedImagenes = watch('imagenes');

  const onSubmit = async (data: MicroorganismInput) => {
    setSaving(true);
    try {
      if (isEdit && id) {
        await update(id, data);
        toast('Microorganismo actualizado', 'success');
        navigate(`/organismos/${id}`);
      } else {
        const newId = await add(data);
        toast('Microorganismo creado correctamente', 'success');
        navigate(`/organismos/${newId}`);
      }
    } catch {
      toast('Error al guardar', 'error');
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-1">{isEdit ? 'Editar microorganismo' : 'Nuevo microorganismo'}</h1>
      <p className="text-sm text-gray-500 mb-6">Paso {step + 1} de {STEPS.length} — {STEPS[step].label}</p>

      {/* Step indicator */}
      <div className="flex gap-1 mb-8 overflow-x-auto pb-1">
        {STEPS.map((s, i) => (
          <button key={s.id} onClick={() => setStep(i)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0
              ${i === step ? 'text-teal-400 bg-teal-500/10 border border-teal-500/30' :
                i < step ? 'text-green-400 bg-green-500/10' : 'text-gray-500 hover:text-gray-300'}`}>
            {i < step ? <Check size={12} /> : s.icon}
            <span className="hidden sm:inline">{s.label}</span>
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-1 rounded-full bg-white/5 mb-8 overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500"
          style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="card p-6 mb-6">

          {/* Step 0: Taxonomía */}
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <Field label="Dominio *" error={errors.dominio?.message}>
                <select id="field-dominio" className="input-field" {...register('dominio', { required: 'Requerido' })}>
                  <option value="Bacteria">🦠 Bacteria</option>
                  <option value="Fungi">🍄 Fungi</option>
                </select>
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Phylum"><input id="field-phylum" className="input-field" placeholder="Ej: Proteobacteria" {...register('phylum')} /></Field>
                <Field label="Clase"><input id="field-clase" className="input-field" placeholder="Ej: Gammaproteobacteria" {...register('clase')} /></Field>
                <Field label="Orden"><input id="field-orden" className="input-field" placeholder="Ej: Enterobacterales" {...register('orden')} /></Field>
                <Field label="Familia"><input id="field-familia" className="input-field" placeholder="Ej: Enterobacteriaceae" {...register('familia')} /></Field>
                <Field label="Género *" error={errors.genero?.message}>
                  <input id="field-genero" className="input-field italic" placeholder="Ej: Escherichia" {...register('genero', { required: 'Requerido' })} />
                </Field>
                <Field label="Especie"><input id="field-especie" className="input-field italic" placeholder="Ej: coli" {...register('especie')} /></Field>
              </div>
              <Field label="Nombre común"><input id="field-nombre-comun" className="input-field" placeholder="Ej: E. coli" {...register('nombreComun')} /></Field>
              <UrlListInput label="URL de imagen de microscopía"
                urls={watchedImagenes.microscopiaURL ? [watchedImagenes.microscopiaURL] : []}
                onChange={(urls) => setValue('imagenes.microscopiaURL', urls[0] || '')} />
            </div>
          )}

          {/* Step 1: Morfología */}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <Field label="Morfología"><Textarea id="field-morfologia" placeholder="Describí la forma, tamaño, agrupación..." {...register('morfologia')} /></Field>
              <Field label="Tinción"><Textarea id="field-tincion" placeholder="Gram positivo/negativo, Ziehl-Neelsen, etc." {...register('tincion')} /></Field>
              <Field label="Estructuras no comunes"><Textarea id="field-estructuras" placeholder="Esporas, cápsulas, flagelos, pili..." {...register('estructurasNoComunes')} /></Field>
            </div>
          )}

          {/* Step 2: Fisiología */}
          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Metabolismo respiratorio"><input id="field-metabolismo" className="input-field" placeholder="Aerobio, anaerobio, facultativo..." {...register('fisiologia.metabolismoRespiratorio')} /></Field>
              <Field label="Nutrición"><input id="field-nutricion" className="input-field" placeholder="Heterótrofo, autótrofo..." {...register('fisiologia.nutricion')} /></Field>
              <Field label="Temperatura"><input id="field-temperatura" className="input-field" placeholder="Ej: 37°C (psicró/meso/termó)" {...register('fisiologia.temperatura')} /></Field>
              <Field label="pH"><input id="field-ph" className="input-field" placeholder="Ej: 6.5 – 7.5" {...register('fisiologia.pH')} /></Field>
              <Field label="Tiempo de crecimiento"><input id="field-tcrecimiento" className="input-field" placeholder="Ej: 18–24 hs" {...register('fisiologia.tiempoCrecimiento')} /></Field>
              <Field label="Tiempo de incubación"><input id="field-tincubacion" className="input-field" placeholder="Ej: 24–48 hs" {...register('fisiologia.tiempoIncubacion')} /></Field>
              <Field label="Atmósfera" error={undefined} ><input id="field-atmosfera" className="input-field sm:col-span-2" placeholder="Ej: aerobia, microaerófila, 5% CO₂" {...register('fisiologia.atmosfera')} /></Field>
            </div>
          )}

          {/* Step 3: Cultivo */}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <Field label="Descripción del cultivo">
                <Textarea id="field-cultivo" rows={5} placeholder="Medios de cultivo, condiciones, características de crecimiento..." {...register('cultivo')} />
              </Field>
              <UrlListInput label="URLs de imágenes del cultivo" multiple
                urls={watchedImagenes.cultivoURLs ?? []}
                onChange={(urls) => setValue('imagenes.cultivoURLs', urls)} />
            </div>
          )}

          {/* Step 4: Macroscópicas */}
          {step === 4 && (
            <div className="flex flex-col gap-4">
              <Field label="Morfología macroscópica">
                <Textarea id="field-macro-morfologia" placeholder="Forma de la colonia, borde, elevación..." {...register('caracteristicasMacroscopicas.morfologia')} />
              </Field>
              <Field label="Color">
                <input id="field-color" className="input-field" placeholder="Ej: blanco cremoso, amarillo azufre..." {...register('caracteristicasMacroscopicas.color')} />
              </Field>
              <Field label="Características diferenciales">
                <Textarea id="field-macro-dif" placeholder="Beta-hemólisis, pigmento, olor..." {...register('caracteristicasMacroscopicas.caracteristicasDiferenciales')} />
              </Field>
              <Field label="Hábitat / Asociación biológica">
                <input id="field-habitat" className="input-field" placeholder="Suelo, mucosa intestinal, agua..." {...register('asociacionBiologica.habitat')} />
              </Field>
              <Field label="Tipo de relación biológica">
                <select id="field-relacion" className="input-field" {...register('asociacionBiologica.relacion')}>
                  <option value="">— Seleccioná —</option>
                  <option value="Comensal">Comensal</option>
                  <option value="Mutualismo">Mutualismo</option>
                  <option value="Parásito">Parásito</option>
                </select>
              </Field>
              <UrlListInput label="URLs de imágenes macroscópicas" multiple
                urls={watchedImagenes.macroscopicasURLs ?? []}
                onChange={(urls) => setValue('imagenes.macroscopicasURLs', urls)} />
            </div>
          )}

          {/* Step 5: Patogenia */}
          {step === 5 && (
            <div className="flex flex-col gap-4">
              <Field label="Mecanismo de acción patógena">
                <Textarea id="field-mecanismo" rows={4} placeholder="Describí el mecanismo de patogenicidad..." {...register('mecanismoPatogeno')} />
              </Field>
              <Field label="Factores de virulencia">
                <Textarea id="field-virulencia" placeholder="Listá y describí los factores de virulencia..." {...register('factoresVirulencia')} />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label="Adherencia"><Textarea id="field-adherencia" rows={2} placeholder="Mecanismos de adhesión..." {...register('adherencia')} /></Field>
                <Field label="Invasión"><Textarea id="field-invasion" rows={2} placeholder="Mecanismos de invasión..." {...register('invasion')} /></Field>
                <Field label="Toxinas"><Textarea id="field-toxinas" rows={2} placeholder="Endotoxinas, exotoxinas..." {...register('toxinas')} /></Field>
              </div>
              <Field label="Principales enfermedades">
                <Textarea id="field-enfermedades" placeholder="Enfermedades que causa en humanos/animales..." {...register('principalesEnfermedades')} />
              </Field>
            </div>
          )}

          {/* Step 6: Veterinaria */}
          {step === 6 && (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-gray-400">Agentes de importancia veterinaria. Podés agregar múltiples.</p>
              {agentFields.map((field, idx) => (
                <div key={field.id} className="p-4 rounded-xl relative" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <button type="button" onClick={() => removeAgent(idx)}
                    className="absolute top-3 right-3 p-1 rounded text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all">
                    <Trash2 size={14} />
                  </button>
                  <p className="text-xs font-semibold text-teal-400 mb-3">Agente {idx + 1}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Field label="Agente"><input className="input-field" placeholder="Nombre del agente" {...register(`agentesVeterinaria.${idx}.agente`)} /></Field>
                    <Field label="Hospedador"><input className="input-field" placeholder="Animal hospedador" {...register(`agentesVeterinaria.${idx}.hospedador`)} /></Field>
                    <Field label="Cuadro de enfermedad"><input className="input-field" placeholder="Cuadro clínico" {...register(`agentesVeterinaria.${idx}.cuadroEnfermedad`)} /></Field>
                  </div>
                </div>
              ))}
              <button type="button" id="btn-agregar-agente"
                onClick={() => appendAgent({ agente: '', hospedador: '', cuadroEnfermedad: '' })}
                className="btn-secondary inline-flex items-center gap-2 text-sm self-start">
                <Plus size={14} /> Agregar agente
              </button>
            </div>
          )}

          {/* Step 7: Bioseguridad */}
          {step === 7 && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Grupo de riesgo"><input id="field-grupo-riesgo" className="input-field" placeholder="Ej: Grupo 2" {...register('grupoRiesgo')} /></Field>
                <Field label="Laboratorio de bioseguridad"><input id="field-lab-bioseguridad" className="input-field" placeholder="Ej: BSL-2" {...register('laboratorioBioseguridad')} /></Field>
              </div>
              <Field label="Clasificación frente a agentes clínicos">
                <Textarea id="field-clasificacion" placeholder="Clasificación según normas nacionales/internacionales..." {...register('clasificacionAgentesClinicos')} />
              </Field>
              <Field label="Antisépticos y desinfectantes">
                <Textarea id="field-antisepticos" placeholder="Agentes efectivos, concentraciones..." {...register('antisepticosDesinfectantes')} />
              </Field>
              <Field label="Métodos apropiados">
                <Textarea id="field-metodos" placeholder="Métodos de diagnóstico, cultivo, identificación..." {...register('metodosApropiados')} />
              </Field>
              <Field label="Pruebas de susceptibilidad antimicrobiana">
                <Textarea id="field-susceptibilidad" rows={4} placeholder="Antibiograma, CIM, resistencias conocidas..." {...register('pruebasSusceptibilidadAntimicrobiana')} />
              </Field>
              <UrlListInput label="URLs de imágenes de susceptibilidad" multiple
                urls={watchedImagenes.susceptibilidadURLs ?? []}
                onChange={(urls) => setValue('imagenes.susceptibilidadURLs', urls)} />
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button type="button" id="btn-anterior"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="btn-secondary inline-flex items-center gap-2 text-sm">
            <ChevronLeft size={15} /> Anterior
          </button>

          {step < STEPS.length - 1 ? (
            <button type="button" id="btn-siguiente"
              onClick={() => setStep((s) => s + 1)}
              className="btn-primary inline-flex items-center gap-2 text-sm">
              Siguiente <ChevronRight size={15} />
            </button>
          ) : (
            <button type="submit" id="btn-guardar"
              disabled={saving}
              className="btn-primary inline-flex items-center gap-2 text-sm">
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
              {isEdit ? 'Guardar cambios' : 'Crear microorganismo'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

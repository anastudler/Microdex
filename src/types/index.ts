import { Timestamp } from 'firebase/firestore';

export type Dominio = 'Bacteria' | 'Fungi';
export type Relacion = 'Comensal' | 'Mutualismo' | 'Parásito' | '';

export interface AgenteVeterinaria {
  agente: string;
  hospedador: string;
  cuadroEnfermedad: string;
}

export interface Imagenes {
  microscopiaURL?: string;
  cultivoURLs?: string[];
  macroscopicasURLs?: string[];
  susceptibilidadURLs?: string[];
}

export interface Fisiologia {
  metabolismoRespiratorio: string;
  nutricion: string;
  temperatura: string;
  pH: string;
  tiempoCrecimiento: string;
  tiempoIncubacion: string;
  atmosfera: string;
}

export interface CaracteristicasMacroscopicas {
  morfologia: string;
  color: string;
  caracteristicasDiferenciales: string;
}

export interface AsociacionBiologica {
  habitat: string;
  relacion: Relacion;
}

export interface Microorganism {
  id: string;
  creadoEn: Date | Timestamp;
  actualizadoEn: Date | Timestamp;

  // Taxonomía
  dominio: Dominio;
  phylum: string;
  clase: string;
  orden: string;
  familia: string;
  genero: string;
  especie: string;
  nombreComun: string;

  // Imágenes
  imagenes: Imagenes;

  // Morfología
  morfologia: string;
  tincion: string;
  estructurasNoComunes: string;

  // Fisiología
  fisiologia: Fisiologia;

  // Cultivo
  cultivo: string;

  // Características macroscópicas
  caracteristicasMacroscopicas: CaracteristicasMacroscopicas;

  // Asociación biológica
  asociacionBiologica: AsociacionBiologica;

  // Patogenia
  mecanismoPatogeno: string;
  factoresVirulencia: string;
  adherencia: string;
  invasion: string;
  toxinas: string;

  // Veterinaria
  agentesVeterinaria: AgenteVeterinaria[];

  // Clínica y bioseguridad
  principalesEnfermedades: string;
  grupoRiesgo: string;
  laboratorioBioseguridad: string;
  clasificacionAgentesClinicos: string;

  // Tratamiento y control
  antisepticosDesinfectantes: string;
  metodosApropiados: string;
  pruebasSusceptibilidadAntimicrobiana: string;
}

export type MicroorganismInput = Omit<Microorganism, 'id' | 'creadoEn' | 'actualizadoEn'>;

export interface FilterState {
  search: string;
  dominio: Dominio | '';
  relacion: Relacion;
}

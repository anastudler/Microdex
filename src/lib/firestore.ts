import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { Microorganism, MicroorganismInput } from '../types';

const COLLECTION = 'microorganismos';

function docToMicroorganism(id: string, data: Record<string, unknown>): Microorganism {
  return {
    ...(data as Omit<Microorganism, 'id' | 'creadoEn' | 'actualizadoEn'>),
    id,
    creadoEn: data.creadoEn instanceof Timestamp ? data.creadoEn.toDate() : new Date(),
    actualizadoEn: data.actualizadoEn instanceof Timestamp ? data.actualizadoEn.toDate() : new Date(),
    imagenes: (data.imagenes as Microorganism['imagenes']) ?? {},
    fisiologia: (data.fisiologia as Microorganism['fisiologia']) ?? {
      metabolismoRespiratorio: '',
      nutricion: '',
      temperatura: '',
      pH: '',
      tiempoCrecimiento: '',
      tiempoIncubacion: '',
      atmosfera: '',
    },
    caracteristicasMacroscopicas: (data.caracteristicasMacroscopicas as Microorganism['caracteristicasMacroscopicas']) ?? {
      morfologia: '',
      color: '',
      caracteristicasDiferenciales: '',
    },
    asociacionBiologica: (data.asociacionBiologica as Microorganism['asociacionBiologica']) ?? {
      habitat: '',
      relacion: '',
    },
    agentesVeterinaria: (data.agentesVeterinaria as Microorganism['agentesVeterinaria']) ?? [],
  };
}

export async function getAllOrganisms(): Promise<Microorganism[]> {
  const q = query(collection(db, COLLECTION), orderBy('creadoEn', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => docToMicroorganism(d.id, d.data() as Record<string, unknown>));
}

export async function getOrganismById(id: string): Promise<Microorganism | null> {
  const ref = doc(db, COLLECTION, id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return docToMicroorganism(snap.id, snap.data() as Record<string, unknown>);
}

export async function createOrganism(data: MicroorganismInput): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTION), {
    ...data,
    creadoEn: serverTimestamp(),
    actualizadoEn: serverTimestamp(),
  });
  return ref.id;
}

export async function updateOrganism(id: string, data: Partial<MicroorganismInput>): Promise<void> {
  const ref = doc(db, COLLECTION, id);
  await updateDoc(ref, {
    ...data,
    actualizadoEn: serverTimestamp(),
  });
}

export async function deleteOrganism(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}

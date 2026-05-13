import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { Microorganism, MicroorganismInput } from '../types';
import {
  getAllOrganisms,
  createOrganism,
  updateOrganism,
  deleteOrganism,
} from '../lib/firestore';

// ─── State ────────────────────────────────────────────────────────────────────
interface State {
  organisms: Microorganism[];
  loading: boolean;
  error: string | null;
}

const initialState: State = {
  organisms: [],
  loading: true,
  error: null,
};

// ─── Actions ──────────────────────────────────────────────────────────────────
type Action =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ORGANISMS'; payload: Microorganism[] }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'ADD'; payload: Microorganism }
  | { type: 'UPDATE'; payload: Microorganism }
  | { type: 'REMOVE'; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ORGANISMS':
      return { ...state, organisms: action.payload, loading: false, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'ADD':
      return { ...state, organisms: [action.payload, ...state.organisms] };
    case 'UPDATE':
      return {
        ...state,
        organisms: state.organisms.map((o) =>
          o.id === action.payload.id ? action.payload : o,
        ),
      };
    case 'REMOVE':
      return {
        ...state,
        organisms: state.organisms.filter((o) => o.id !== action.payload),
      };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
interface OrganismContextValue extends State {
  refresh: () => Promise<void>;
  add: (data: MicroorganismInput) => Promise<string>;
  update: (id: string, data: Partial<MicroorganismInput>) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

const OrganismContext = createContext<OrganismContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function OrganismProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const refresh = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const data = await getAllOrganisms();
      dispatch({ type: 'SET_ORGANISMS', payload: data });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al cargar los microorganismos';
      dispatch({ type: 'SET_ERROR', payload: msg });
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (data: MicroorganismInput): Promise<string> => {
    const id = await createOrganism(data);
    const organism: Microorganism = {
      ...data,
      id,
      creadoEn: new Date(),
      actualizadoEn: new Date(),
    };
    dispatch({ type: 'ADD', payload: organism });
    return id;
  }, []);

  const update = useCallback(async (id: string, data: Partial<MicroorganismInput>): Promise<void> => {
    await updateOrganism(id, data);
    const existing = state.organisms.find((o) => o.id === id);
    if (existing) {
      dispatch({ type: 'UPDATE', payload: { ...existing, ...data, actualizadoEn: new Date() } });
    }
  }, [state.organisms]);

  const remove = useCallback(async (id: string): Promise<void> => {
    await deleteOrganism(id);
    dispatch({ type: 'REMOVE', payload: id });
  }, []);

  return (
    <OrganismContext.Provider value={{ ...state, refresh, add, update, remove }}>
      {children}
    </OrganismContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useOrganismContext() {
  const ctx = useContext(OrganismContext);
  if (!ctx) throw new Error('useOrganismContext must be used inside OrganismProvider');
  return ctx;
}

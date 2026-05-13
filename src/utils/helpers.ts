import { Microorganism } from '../types';

export function formatDate(date: Date | { toDate?: () => Date } | string | undefined): string {
  if (!date) return '—';
  const d = date instanceof Date ? date : typeof date === 'object' && date.toDate ? date.toDate() : new Date(date as string);
  return d.toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function getDisplayName(o: Microorganism): string {
  const parts = [o.genero, o.especie].filter(Boolean);
  return parts.length ? parts.join(' ') : o.nombreComun || 'Sin nombre';
}

export function getDomainEmoji(dominio: string) {
  return dominio === 'Bacteria' ? '🦠' : '🍄';
}

export function truncate(str: string, max = 120): string {
  if (!str || str.length <= max) return str;
  return str.slice(0, max).trimEnd() + '…';
}

export function isEmpty(val: unknown): boolean {
  if (val === null || val === undefined) return true;
  if (typeof val === 'string') return val.trim() === '';
  if (Array.isArray(val)) return val.length === 0;
  return false;
}

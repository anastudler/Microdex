import React from 'react';
import { isEmpty } from '../../utils/helpers';

interface InfoFieldProps {
  label: string;
  value?: string | null;
  mono?: boolean;
  className?: string;
}

export function InfoField({ label, value, mono = false, className = '' }: InfoFieldProps) {
  if (isEmpty(value)) return null;
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <span className="label">{label}</span>
      <p className={`text-sm text-gray-200 leading-relaxed whitespace-pre-wrap ${mono ? 'font-mono text-teal-300' : ''}`}>
        {value}
      </p>
    </div>
  );
}

interface InfoGridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3;
}

export function InfoGrid({ children, cols = 2 }: InfoGridProps) {
  const colClass = { 1: 'grid-cols-1', 2: 'grid-cols-1 sm:grid-cols-2', 3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' }[cols];
  return <div className={`grid ${colClass} gap-4`}>{children}</div>;
}

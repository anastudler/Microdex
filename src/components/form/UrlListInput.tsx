import React, { useState } from 'react';
import { Plus, X, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';

interface UrlListInputProps {
  label?: string;
  multiple?: boolean;
  urls: string[];
  onChange: (urls: string[]) => void;
}

export function UrlListInput({ label, multiple = false, urls, onChange }: UrlListInputProps) {
  const [input, setInput] = useState('');

  function handleAdd() {
    if (!input.trim()) return;
    if (multiple) {
      onChange([...urls, input.trim()]);
    } else {
      onChange([input.trim()]);
    }
    setInput('');
  }

  function handleRemove(idx: number) {
    const next = [...urls];
    next.splice(idx, 1);
    onChange(next);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {label && <span className="label">{label}</span>}

      {/* Input row */}
      {(!urls.length || multiple) && (
        <div className="flex gap-2">
          <div className="relative flex-1">
            <LinkIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="url"
              placeholder="Pegá la URL de la imagen acá..."
              className="input-field pl-9"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!input.trim()}
            className="btn-secondary px-3 flex items-center justify-center shrink-0"
            title="Agregar URL"
          >
            <Plus size={16} />
          </button>
        </div>
      )}

      {/* URL List / Previews */}
      {urls.length > 0 && (
        <div className="flex flex-col gap-2 mt-2">
          {urls.map((url, idx) => (
            <div key={idx} className="flex items-center gap-3 p-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {/* Thumbnail */}
              <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-black/40 flex items-center justify-center border border-white/10">
                {url ? (
                  <img src={url} alt="preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                ) : (
                  <ImageIcon size={14} className="text-gray-500" />
                )}
              </div>
              
              {/* URL Text */}
              <p className="flex-1 text-xs text-gray-400 truncate" title={url}>{url}</p>
              
              {/* Remove */}
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="p-1.5 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-colors shrink-0"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

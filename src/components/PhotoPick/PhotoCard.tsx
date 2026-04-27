"use client";

import React from 'react';
import { Check, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PhotoCardProps {
  photo: any;
  onSelect: (id: string) => void;
  onNoteChange: (id: string, note: string) => void;
  disabled: boolean;
}

// Menggunakan React.memo agar komponen tidak re-render jika props tidak berubah
const PhotoCard = React.memo(({ photo, onSelect, onNoteChange, disabled }: PhotoCardProps) => {
  // Gunakan thumbnailUrl jika tersedia, jika tidak gunakan url standar
  const displayUrl = photo.thumbnailUrl || photo.url;

  return (
    <div className="group relative aspect-[2/3] overflow-hidden bg-[#1a1a1a] rounded-sm transition-all duration-500 hover:shadow-2xl">
      <img 
        src={displayUrl} 
        alt={photo.filename}
        loading="lazy" // Browser hanya memuat saat akan terlihat
        decoding="async"
        className={cn(
          "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
          photo.isSelected ? "opacity-60 scale-95" : "opacity-100"
        )}
      />
      
      {/* Overlay Selection */}
      <div 
        onClick={() => !disabled || photo.isSelected ? onSelect(photo.id) : null}
        className={cn(
          "absolute inset-0 cursor-pointer transition-colors duration-300",
          photo.isSelected ? "bg-stone-900/40" : "bg-transparent hover:bg-black/20"
        )}
      >
        <div className={cn(
          "absolute top-4 right-4 h-6 w-6 rounded-full border border-stone-400 flex items-center justify-center transition-all",
          photo.isSelected ? "bg-stone-100 border-stone-100" : "bg-transparent"
        )}>
          {photo.isSelected && <Check className="h-4 w-4 text-stone-900" />}
        </div>
      </div>

      {/* Filename & Note Input */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-2">{photo.filename}</p>
        <div className="relative">
          <MessageSquare className="absolute left-0 top-1/2 -translate-y-1/2 h-3 w-3 text-stone-500" />
          <input 
            type="text"
            placeholder="Tambah catatan..."
            className="w-full bg-transparent border-none text-[11px] pl-5 focus:ring-0 text-stone-200 placeholder:text-stone-600"
            value={photo.note || ''}
            onChange={(e) => onNoteChange(photo.id, e.target.value)}
          />
        </div>
      </div>
    </div>
  );
});

PhotoCard.displayName = 'PhotoCard';

export default PhotoCard;
import React from 'react';
import { X, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PhotoLightboxProps {
  photo: any;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSelect: (id: string) => void;
}

const PhotoLightbox = ({ photo, onClose, onNext, onPrev, onSelect }: PhotoLightboxProps) => {
  if (!photo) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center animate-in fade-in duration-300">
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 text-stone-500 hover:text-white transition-colors"
      >
        <X className="h-8 w-8" />
      </button>

      <div className="relative w-full max-w-5xl aspect-[3/2] px-4">
        <img 
          src={photo.url} 
          alt={photo.filename}
          className="w-full h-full object-contain"
        />
        
        {/* Navigation */}
        <button 
          onClick={onPrev}
          className="absolute left-8 top-1/2 -translate-y-1/2 p-4 text-stone-500 hover:text-white transition-colors"
        >
          <ChevronLeft className="h-10 w-10" />
        </button>
        <button 
          onClick={onNext}
          className="absolute right-8 top-1/2 -translate-y-1/2 p-4 text-stone-500 hover:text-white transition-colors"
        >
          <ChevronRight className="h-10 w-10" />
        </button>
      </div>

      <div className="mt-12 flex flex-col items-center gap-6">
        <div className="text-center">
          <p className="text-stone-500 text-[10px] uppercase tracking-[0.3em] mb-2">{photo.filename}</p>
          <Button 
            onClick={() => onSelect(photo.id)}
            className={cn(
              "rounded-none px-12 py-6 uppercase tracking-widest text-xs transition-all duration-500",
              photo.isSelected 
                ? "bg-green-600 text-white hover:bg-green-700" 
                : "bg-stone-100 text-stone-900 hover:bg-white"
            )}
          >
            {photo.isSelected ? (
              <><Check className="mr-2 h-4 w-4" /> Terpilih</>
            ) : 'Pilih Foto Ini'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PhotoLightbox;
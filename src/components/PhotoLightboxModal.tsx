import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';

interface PhotoLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  photos: string[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  title: string;
  subtitle?: string;
  locationName?: string;
}

export const PhotoLightboxModal: React.FC<PhotoLightboxModalProps> = ({
  isOpen,
  onClose,
  photos,
  currentIndex,
  onIndexChange,
  title,
  subtitle,
  locationName,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndexChange((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onIndexChange((currentIndex - 1 + photos.length) % photos.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, photos.length, onClose, onIndexChange]);

  if (!isOpen || !photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex] || photos[0];

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col justify-between animate-in fade-in duration-200 select-none"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full px-4 sm:px-8 py-4 flex items-center justify-between text-white border-b border-white/10 bg-black/40 backdrop-blur-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Foto Real Verificada</span>
          </div>
          {locationName && (
            <div className="hidden sm:flex items-center space-x-1 text-xs text-stone-300 font-mono">
              <MapPin className="w-3.5 h-3.5 text-stone-400" />
              <span>{locationName}</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-xs font-mono text-stone-400">
            {currentIndex + 1} / {photos.length}
          </span>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar vista completa"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Viewport */}
      <div
        className="relative flex-1 flex items-center justify-center p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={currentPhoto}
          alt={title}
          className="max-h-[75vh] max-w-[90vw] object-contain rounded-lg shadow-2xl transition-all duration-300"
        />

        {/* Prev Button */}
        {photos.length > 1 && (
          <button
            onClick={() => onIndexChange((currentIndex - 1 + photos.length) % photos.length)}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Next Button */}
        {photos.length > 1 && (
          <button
            onClick={() => onIndexChange((currentIndex + 1) % photos.length)}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
            aria-label="Foto siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Caption & Thumbnails */}
      <div
        className="w-full px-4 sm:px-8 py-4 bg-black/60 border-t border-white/10 text-white flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center sm:text-left">
          <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">{title}</h4>
          {subtitle && <p className="text-xs text-stone-400 mt-0.5">{subtitle}</p>}
        </div>

        {/* Thumbnails */}
        {photos.length > 1 && (
          <div className="flex items-center space-x-2 overflow-x-auto py-1">
            {photos.map((p, idx) => (
              <button
                key={idx}
                onClick={() => onIndexChange(idx)}
                className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                  currentIndex === idx ? 'border-emerald-400 scale-105' : 'border-white/20 opacity-50 hover:opacity-100'
                }`}
              >
                <img src={p} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

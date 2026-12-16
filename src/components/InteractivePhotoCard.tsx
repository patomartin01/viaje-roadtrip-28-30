import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';

interface InteractivePhotoCardProps {
  images: string[];
  alt: string;
  badge?: string;
  subBadge?: React.ReactNode;
  heightClass?: string;
}

export const InteractivePhotoCard: React.FC<InteractivePhotoCardProps> = ({
  images,
  alt,
  badge,
  subBadge,
  heightClass = 'h-52 sm:h-56',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const safeImages = images && images.length > 0 ? images : ['/placeholder.jpg'];
  const total = safeImages.length;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  return (
    <div className={`relative w-full ${heightClass} overflow-hidden bg-stone-950 group select-none`}>
      {/* Active Photo */}
      <img
        src={safeImages[currentIndex]}
        alt={`${alt} - Foto ${currentIndex + 1} de ${total}`}
        className="w-full h-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-105"
        loading="lazy"
      />

      {/* Subtle Bottom Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-stone-950/20 pointer-events-none" />

      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
        {badge && (
          <span className="px-2.5 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-semibold border border-white/10 shadow-xs">
            {badge}
          </span>
        )}

        {subBadge && <div className="pointer-events-auto">{subBadge}</div>}
      </div>

      {/* Multi-Photo Carousel Controls (Only when > 1 image) */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stone-950/80 hover:bg-stone-900 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md active:scale-90"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto siguiente"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-stone-950/80 hover:bg-stone-900 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md active:scale-90"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Bottom Thumbnails / Dots + Count Indicator */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
            {/* Dots */}
            <div className="flex items-center space-x-1.5 pointer-events-auto">
              {safeImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx
                      ? 'w-4 bg-white'
                      : 'w-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Ver foto ${idx + 1}`}
                />
              ))}
            </div>

            {/* Photo Counter Pill */}
            <span className="px-2 py-0.5 rounded-md bg-stone-950/80 backdrop-blur-md text-[10px] font-mono font-bold text-white/90 border border-white/10 flex items-center space-x-1">
              <Camera className="w-2.5 h-2.5 text-stone-400" />
              <span>
                {currentIndex + 1}/{total}
              </span>
            </span>
          </div>
        </>
      )}
    </div>
  );
};

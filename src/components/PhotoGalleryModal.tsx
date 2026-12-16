import React, { useState } from 'react';
import type { RouteOption } from '../types/trip';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PhotoGalleryModalProps {
  route: RouteOption;
  isOpen: boolean;
  onClose: () => void;
}

export const PhotoGalleryModal: React.FC<PhotoGalleryModalProps> = ({
  route,
  isOpen,
  onClose,
}) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  if (!isOpen) return null;

  const allPhotos = [
    { url: route.heroImage, caption: `${route.destination} - Vista general del destino` },
    ...route.gallery,
    ...route.itinerary.map((w) => ({ url: w.image, caption: `${w.title} (${w.location})` })),
  ];

  const currentPhoto = allPhotos[activePhotoIndex] || allPhotos[0];

  const nextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % allPhotos.length);
  };

  const prevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/90 backdrop-blur-md overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-5xl h-[90vh] flex flex-col justify-between text-white"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between p-4 z-10">
            <div className="flex items-center space-x-2">
              <Camera className="w-5 h-5 text-emerald-400" />
              <span className="font-extrabold text-sm sm:text-base">
                Fotografías Reales: {route.destination} ({activePhotoIndex + 1}/{allPhotos.length})
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Photo Container */}
          <div className="relative flex-1 flex items-center justify-center px-4 overflow-hidden">
            <motion.img
              key={currentPhoto.url}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={currentPhoto.url}
              alt={currentPhoto.caption}
              className="max-h-[68vh] max-w-full object-contain rounded-2xl shadow-2xl"
            />

            {/* Left Nav Arrow */}
            <button
              onClick={prevPhoto}
              className="absolute left-2 sm:left-4 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Nav Arrow */}
            <button
              onClick={nextPhoto}
              className="absolute right-2 sm:right-4 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption and Thumbnails Bottom Bar */}
          <div className="p-4 space-y-3 z-10 bg-black/40 backdrop-blur-sm rounded-2xl border border-white/10">
            <p className="text-center text-xs sm:text-sm text-gray-200 font-semibold">
              {currentPhoto.caption}
            </p>

            {/* Thumbnails row */}
            <div className="flex items-center justify-center space-x-2 overflow-x-auto py-1">
              {allPhotos.map((photo, pIdx) => (
                <button
                  key={pIdx}
                  onClick={() => setActivePhotoIndex(pIdx)}
                  className={`relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    pIdx === activePhotoIndex ? 'border-emerald-400 scale-105' : 'border-transparent opacity-50'
                  }`}
                >
                  <img src={photo.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

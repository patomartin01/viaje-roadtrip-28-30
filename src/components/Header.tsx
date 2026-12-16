import React from 'react';
import { Sparkles, Calendar, Users, Bike, Car, Share2, Layers } from 'lucide-react';
import type { TransportMode } from '../types/trip';

interface HeaderProps {
  transportMode: TransportMode;
  setTransportMode: (mode: TransportMode) => void;
  onOpenComparison: () => void;
  onShare: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  transportMode,
  setTransportMode,
  onOpenComparison,
  onShare,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-black flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-lg tracking-tight text-gray-950">mindtrip</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200/60">
                Roadtrip 28-30
              </span>
            </div>
            <p className="text-[11px] text-gray-400 font-medium hidden sm:block">
              Patricio (Cocoyoc) & Mich + Diego (Interlomas)
            </p>
          </div>
        </div>

        {/* Center Pill Filters (Mindtrip Style) */}
        <div className="hidden md:flex items-center space-x-1 bg-gray-100/80 p-1 rounded-full border border-gray-200/60 text-xs font-medium text-gray-700">
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white shadow-2xs text-gray-900 font-semibold">
            <Calendar className="w-3.5 h-3.5 text-emerald-600" />
            <span>28 – 30 Ene / Dic</span>
          </div>

          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-gray-600 hover:text-gray-900 transition-colors">
            <Users className="w-3.5 h-3.5 text-gray-400" />
            <span>3 Viajeros</span>
          </div>

          {/* Transport Mode Toggle */}
          <div className="flex items-center space-x-1 pl-2 border-l border-gray-200">
            <button
              onClick={() => setTransportMode('car')}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-full transition-all ${
                transportMode === 'car'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              title="Modo Coche / Camioneta"
            >
              <Car className="w-3.5 h-3.5" />
              <span>Coche</span>
            </button>
            <button
              onClick={() => setTransportMode('moto')}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-full transition-all ${
                transportMode === 'moto'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              title="Modo Moto"
            >
              <Bike className="w-3.5 h-3.5" />
              <span>Moto</span>
            </button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-2">
          {/* Mobile Transport Toggle */}
          <div className="flex md:hidden items-center bg-gray-100 p-0.5 rounded-full border border-gray-200 text-xs">
            <button
              onClick={() => setTransportMode('car')}
              className={`p-1.5 rounded-full ${
                transportMode === 'car' ? 'bg-black text-white' : 'text-gray-500'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTransportMode('moto')}
              className={`p-1.5 rounded-full ${
                transportMode === 'moto' ? 'bg-emerald-600 text-white' : 'text-gray-500'
              }`}
            >
              <Bike className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={onOpenComparison}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-gray-50 text-gray-800 text-xs font-semibold border border-gray-200 shadow-2xs transition-all"
          >
            <Layers className="w-3.5 h-3.5 text-gray-500" />
            <span className="hidden sm:inline">Matriz Comparativa</span>
          </button>

          <button
            onClick={onShare}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
            title="Compartir ruta o enlace"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

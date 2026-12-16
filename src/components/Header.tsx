import React from 'react';
import { Compass, Car, Bike, MapPin, Layers, Share2, Check } from 'lucide-react';
import type { TransportMode, OriginPoint } from '../types/trip';

interface HeaderProps {
  origin: OriginPoint;
  setOrigin: (origin: OriginPoint) => void;
  transportMode: TransportMode;
  setTransportMode: (mode: TransportMode) => void;
  onOpenMatrix: () => void;
  onShare: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  origin,
  setOrigin,
  transportMode,
  setTransportMode,
  onOpenMatrix,
  onShare,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#fbfbfa]/95 backdrop-blur-md border-b border-stone-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3">
        {/* Brand / Title */}
        <div className="flex items-center space-x-3.5">
          <div className="w-9 h-9 rounded-xl bg-stone-900 text-stone-50 flex items-center justify-center shadow-xs font-black tracking-tighter text-sm">
            28
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-base tracking-tight text-stone-950 uppercase font-sans">
                Travesía
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 font-semibold border border-stone-200">
                28 · 30 Dic/Ene
              </span>
            </div>
            <p className="text-[11px] text-stone-500 font-medium hidden sm:block">
              Expedición de Fin de Año · Patricio, Mich & Diego
            </p>
          </div>
        </div>

        {/* Center: Origin & Transport Switches */}
        <div className="flex items-center space-x-2">
          {/* Origin Selector */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200/70 text-xs font-semibold text-stone-600">
            <button
              onClick={() => setOrigin('interlomas')}
              className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                origin === 'interlomas'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
              title="Salida desde Interlomas, Huixquilucan / CDMX"
            >
              <MapPin className="w-3.5 h-3.5 text-stone-700" />
              <span className="hidden xs:inline">Desde</span>
              <span>Interlomas</span>
            </button>

            <button
              onClick={() => setOrigin('cocoyoc')}
              className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                origin === 'cocoyoc'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
              title="Salida desde Hacienda Cocoyoc, Morelos"
            >
              <MapPin className="w-3.5 h-3.5 text-stone-700" />
              <span className="hidden xs:inline">Desde</span>
              <span>Cocoyoc</span>
            </button>

            <button
              onClick={() => setOrigin('dual')}
              className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                origin === 'dual'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
              title="Salida Bipunto con punto de encuentro"
            >
              <span className="text-xs">⇄</span>
              <span>Bipunto</span>
            </button>
          </div>

          {/* Transport Mode Switch (Car vs Moto) */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200/70 text-xs font-semibold text-stone-600">
            <button
              onClick={() => setTransportMode('car')}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                transportMode === 'car'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'text-stone-400 hover:text-stone-700'
              }`}
              title="Coche / Camioneta"
            >
              <Car className="w-3.5 h-3.5 text-stone-800" />
              <span className="hidden md:inline">Coche</span>
            </button>
            <button
              onClick={() => setTransportMode('moto')}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                transportMode === 'moto'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'text-stone-400 hover:text-stone-700'
              }`}
              title="Motocicleta (50% descuento en casetas)"
            >
              <Bike className="w-3.5 h-3.5 text-stone-800" />
              <span className="hidden md:inline">Moto</span>
            </button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenMatrix}
            className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-stone-300" />
            <span>Matriz de Costos</span>
          </button>

          <button
            onClick={onShare}
            className="p-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-stone-700 transition-all cursor-pointer shadow-2xs"
            title="Compartir"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import { Compass, Car, Bike, MapPin, Layers, Share2, Check, ArrowRightLeft } from 'lucide-react';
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
    <header className="sticky top-0 z-40 bg-[#fcfbf9]/90 backdrop-blur-xl border-b border-stone-200/70 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-stone-950 text-white flex items-center justify-center font-mono font-bold text-xs tracking-tight shadow-xs">
            28
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-sm tracking-tight text-stone-950 uppercase font-sans">
                Travesía
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-700 font-mono font-semibold border border-stone-200/80">
                28·30 DIC
              </span>
            </div>
            <p className="text-[10px] text-stone-500 font-medium hidden sm:block">
              Patricio, Mich & Diego
            </p>
          </div>
        </div>

        {/* Center: Origin & Transport Controls */}
        <div className="flex items-center space-x-2">
          {/* Origin Segmented Switcher */}
          <div className="flex items-center bg-stone-100/80 p-0.5 rounded-lg border border-stone-200/80 text-[11px] font-semibold text-stone-600">
            <button
              onClick={() => setOrigin('interlomas')}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                origin === 'interlomas'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
            >
              <MapPin className="w-3 h-3 text-stone-600" />
              <span>Interlomas</span>
            </button>

            <button
              onClick={() => setOrigin('cocoyoc')}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                origin === 'cocoyoc'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
            >
              <MapPin className="w-3 h-3 text-stone-600" />
              <span>Cocoyoc</span>
            </button>

            <button
              onClick={() => setOrigin('dual')}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                origin === 'dual'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
              title="Punto medio de convergencia"
            >
              <ArrowRightLeft className="w-3 h-3 text-stone-600" />
              <span className="hidden xs:inline">Bipunto</span>
            </button>
          </div>

          {/* Transport Mode Switcher */}
          <div className="flex items-center bg-stone-100/80 p-0.5 rounded-lg border border-stone-200/80 text-[11px] font-semibold text-stone-600">
            <button
              onClick={() => setTransportMode('car')}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                transportMode === 'car'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'text-stone-400 hover:text-stone-700'
              }`}
              title="Coche o camioneta"
            >
              <Car className="w-3 h-3 text-stone-700" />
              <span className="hidden md:inline">Coche</span>
            </button>

            <button
              onClick={() => setTransportMode('moto')}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                transportMode === 'moto'
                  ? 'bg-white text-stone-950 shadow-2xs font-bold'
                  : 'text-stone-400 hover:text-stone-700'
              }`}
              title="Motocicleta (50% en casetas)"
            >
              <Bike className="w-3 h-3 text-stone-700" />
              <span className="hidden md:inline">Moto</span>
            </button>
          </div>
        </div>

        {/* Right Action Tools */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenMatrix}
            className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold shadow-2xs transition-all cursor-pointer"
          >
            <Layers className="w-3 h-3 text-stone-300" />
            <span>Matriz</span>
          </button>

          <button
            onClick={onShare}
            className="p-1.5 rounded-lg bg-white hover:bg-stone-50 border border-stone-200 text-stone-700 transition-all cursor-pointer shadow-2xs"
            title="Compartir enlace"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};

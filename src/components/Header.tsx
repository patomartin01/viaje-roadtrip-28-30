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
  selectedRouteId?: string | null;
  onBackToGrid?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  origin,
  setOrigin,
  transportMode,
  setTransportMode,
  onOpenMatrix,
  onShare,
  selectedRouteId,
  onBackToGrid,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#fcfbf9]/95 backdrop-blur-xl border-b border-stone-200/80 transition-all shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Primary Top Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand or Back to catalog */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {selectedRouteId && onBackToGrid ? (
            <button
              onClick={onBackToGrid}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-stone-100 active:bg-stone-200 text-stone-900 text-xs font-bold transition-transform active:scale-95 cursor-pointer border border-stone-200"
              title="Volver a los 5 destinos"
            >
              <Compass className="w-3.5 h-3.5 text-stone-700" strokeWidth={1.5} />
              <span>Catálogo</span>
            </button>
          ) : (
            <div
              onClick={onBackToGrid}
              className={`flex items-center space-x-2.5 ${onBackToGrid ? 'cursor-pointer' : ''}`}
            >
              <div className="w-8 h-8 rounded-xl bg-stone-950 text-white flex items-center justify-center font-mono font-bold text-xs tracking-tight shadow-xs">
                28
              </div>
              <div>
                <div className="flex items-center space-x-1.5 sm:space-x-2">
                  <span className="font-bold text-sm tracking-tight text-stone-950 uppercase font-sans">
                    Travesía
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-700 font-mono font-semibold border border-stone-200/80">
                    28·30 ENE
                  </span>
                </div>
                <p className="text-[10px] text-stone-500 font-medium hidden md:block">
                  Patricio, Mich & Diego
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Center: Desktop Origin & Transport Controls (hidden on mobile, shown in sub-bar) */}
        <div className="hidden md:flex items-center space-x-2.5">
          {/* Origin Segmented Switcher */}
          <div className="flex items-center bg-stone-100/90 p-0.5 rounded-xl border border-stone-200/80 text-[11px] font-semibold text-stone-600 shadow-2xs">
            <button
              onClick={() => setOrigin('interlomas')}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                origin === 'interlomas'
                  ? 'bg-white text-stone-950 shadow-xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
              title="Salida desde Interlomas (Huixquilucan / CDMX)"
            >
              <MapPin className="w-3 h-3 text-stone-600" strokeWidth={1.5} />
              <span>Interlomas</span>
            </button>

            <button
              onClick={() => setOrigin('cocoyoc')}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                origin === 'cocoyoc'
                  ? 'bg-white text-stone-950 shadow-xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
              title="Salida desde Cocoyoc (Yautepec / Morelos)"
            >
              <MapPin className="w-3 h-3 text-stone-600" strokeWidth={1.5} />
              <span>Cocoyoc</span>
            </button>

            <button
              onClick={() => setOrigin('dual')}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                origin === 'dual'
                  ? 'bg-white text-stone-950 shadow-xs font-bold'
                  : 'hover:text-stone-900 text-stone-500'
              }`}
              title="Punto medio de convergencia para ambos"
            >
              <ArrowRightLeft className="w-3 h-3 text-stone-600" strokeWidth={1.5} />
              <span>Bipunto</span>
            </button>
          </div>

          {/* Transport Mode Switcher */}
          <div className="flex items-center bg-stone-100/90 p-0.5 rounded-xl border border-stone-200/80 text-[11px] font-semibold text-stone-600 shadow-2xs">
            <button
              onClick={() => setTransportMode('car')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                transportMode === 'car'
                  ? 'bg-white text-stone-950 shadow-xs font-bold'
                  : 'text-stone-400 hover:text-stone-700'
              }`}
              title="Coche / SUV"
            >
              <Car className="w-3.5 h-3.5 text-stone-800" strokeWidth={1.5} />
              <span>Coche</span>
            </button>

            <button
              onClick={() => setTransportMode('moto')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                transportMode === 'moto'
                  ? 'bg-white text-stone-950 shadow-xs font-bold'
                  : 'text-stone-400 hover:text-stone-700'
              }`}
              title="Motocicleta (50% en casetas)"
            >
              <Bike className="w-3.5 h-3.5 text-stone-800" strokeWidth={1.5} />
              <span>Moto</span>
            </button>
          </div>
        </div>

        {/* Right Action Tools */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenMatrix}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-stone-950 active:bg-stone-800 text-white text-xs font-bold shadow-2xs transition-transform active:scale-95 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
            <span className="hidden xs:inline">Matriz</span>
          </button>

          <button
            onClick={onShare}
            className="p-2 rounded-xl bg-white active:bg-stone-100 border border-stone-200 text-stone-700 transition-transform active:scale-95 cursor-pointer shadow-2xs"
            title="Compartir enlace"
          >
            <Share2 className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile-Exclusive Floating Segmented Controls Bar (ALWAYS AT HAND ON MOBILE) */}
      <div className="md:hidden px-3 pb-2.5 pt-0.5 border-t border-stone-100 flex items-center gap-2">
        {/* Mobile Origin Selector */}
        <div className="flex-1 grid grid-cols-3 bg-stone-100/90 p-0.5 rounded-xl border border-stone-200/80 text-[11px] font-semibold text-stone-600 shadow-2xs">
          <button
            onClick={() => setOrigin('interlomas')}
            className={`py-1.5 text-center rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1 ${
              origin === 'interlomas'
                ? 'bg-white text-stone-950 shadow-xs font-bold'
                : 'text-stone-500 active:bg-stone-200/50'
            }`}
          >
            <MapPin className="w-2.5 h-2.5" />
            <span className="truncate">Interlomas</span>
          </button>

          <button
            onClick={() => setOrigin('cocoyoc')}
            className={`py-1.5 text-center rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1 ${
              origin === 'cocoyoc'
                ? 'bg-white text-stone-950 shadow-xs font-bold'
                : 'text-stone-500 active:bg-stone-200/50'
            }`}
          >
            <MapPin className="w-2.5 h-2.5" />
            <span className="truncate">Cocoyoc</span>
          </button>

          <button
            onClick={() => setOrigin('dual')}
            className={`py-1.5 text-center rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1 ${
              origin === 'dual'
                ? 'bg-white text-stone-950 shadow-xs font-bold'
                : 'text-stone-500 active:bg-stone-200/50'
            }`}
          >
            <ArrowRightLeft className="w-2.5 h-2.5" />
            <span className="truncate">Bipunto</span>
          </button>
        </div>

        {/* Mobile Transport Selector */}
        <div className="w-[110px] grid grid-cols-2 bg-stone-100/90 p-0.5 rounded-xl border border-stone-200/80 text-[11px] font-semibold text-stone-600 shadow-2xs shrink-0">
          <button
            onClick={() => setTransportMode('car')}
            className={`py-1.5 text-center rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1 ${
              transportMode === 'car'
                ? 'bg-white text-stone-950 shadow-xs font-bold'
                : 'text-stone-400 active:bg-stone-200/50'
            }`}
          >
            <Car className="w-3 h-3 text-stone-800" />
            <span>Auto</span>
          </button>

          <button
            onClick={() => setTransportMode('moto')}
            className={`py-1.5 text-center rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1 ${
              transportMode === 'moto'
                ? 'bg-white text-stone-950 shadow-xs font-bold'
                : 'text-stone-400 active:bg-stone-200/50'
            }`}
          >
            <Bike className="w-3 h-3 text-stone-800" />
            <span>Moto</span>
          </button>
        </div>
      </div>
    </header>
  );
};

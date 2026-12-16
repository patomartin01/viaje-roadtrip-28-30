import React from 'react';
import type { RouteOption } from '../types/trip';
import { MapPin, Navigation, ExternalLink, Flag, Compass } from 'lucide-react';

interface InteractiveMapProps {
  route: RouteOption;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ route }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black text-gray-950">
              Trazo de Ruta y Puntos de Encuentro
            </h3>
            <p className="text-xs text-gray-500">
              Convergencia desde Cocoyoc e Interlomas hacia {route.destination}
            </p>
          </div>
        </div>

        <a
          href={`https://www.google.com/maps/dir/?api=1&origin=Hacienda+Cocoyoc+Morelos&destination=${encodeURIComponent(
            route.destination + ' ' + route.state
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-black hover:bg-gray-800 text-white text-xs font-bold transition-all shadow-xs"
        >
          <span>Abrir Ruta en Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Visual Flow Diagram of Route */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gray-900 text-white relative overflow-hidden">
        {/* Subtle background grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          {/* Node 1: Patricio Origin */}
          <div className="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1">
            <span className="text-[10px] font-bold text-emerald-400 uppercase block">Origen 1 (Patricio)</span>
            <span className="font-extrabold text-sm block">Hacienda Cocoyoc</span>
            <span className="text-xs text-gray-300 block">Morelos (~{route.logistics.patricioOrigin.distanceKm} km)</span>
          </div>

          {/* Node 2: Mich & Diego Origin */}
          <div className="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1">
            <span className="text-[10px] font-bold text-blue-400 uppercase block">Origen 2 (Mich & Diego)</span>
            <span className="font-extrabold text-sm block">Interlomas, CDMX</span>
            <span className="text-xs text-gray-300 block">Huixquilucan (~{route.logistics.michDiegoOrigin.distanceKm} km)</span>
          </div>

          {/* Node 3: Meeting Point */}
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/30 space-y-1">
            <div className="flex items-center space-x-1 text-[10px] font-bold text-emerald-300 uppercase">
              <Flag className="w-3 h-3" />
              <span>Encuentro en Convoy</span>
            </div>
            <span className="font-extrabold text-sm text-emerald-200 block truncate">
              {route.logistics.meetingPoint.name.split('(')[0]}
            </span>
            <span className="text-xs text-emerald-300 block">{route.logistics.meetingPoint.time}</span>
          </div>

          {/* Node 4: Final Destination */}
          <div className="p-3 rounded-xl bg-white text-gray-950 space-y-1 shadow-md">
            <span className="text-[10px] font-bold text-gray-500 uppercase block">Destino Final</span>
            <span className="font-extrabold text-sm block">{route.destination}</span>
            <span className="text-xs text-emerald-700 font-bold block">{route.state}</span>
          </div>
        </div>

        {/* Highway description */}
        <div className="mt-4 pt-3 border-t border-white/10 text-xs text-gray-300 leading-relaxed">
          <span className="font-bold text-white">Trazo seguro recomendado: </span>
          <span>{route.logistics.patricioOrigin.routeSummary}</span>
        </div>
      </div>
    </div>
  );
};

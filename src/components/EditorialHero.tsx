import React, { useState } from 'react';
import { ArrowUpDown, Info, Compass, ShieldCheck, Sun, Bike, Waves, Mountain, Check } from 'lucide-react';
import type { OriginPoint, TransportMode } from '../types/trip';

interface EditorialHeroProps {
  origin: OriginPoint;
  setOrigin: (origin: OriginPoint) => void;
  transportMode: TransportMode;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  onOpenMatrix: () => void;
}

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  origin,
  setOrigin,
  transportMode,
  activeFilter,
  setActiveFilter,
  onOpenMatrix,
}) => {
  const [showOriginComparison, setShowOriginComparison] = useState(false);

  const FILTERS = [
    { id: 'all', label: 'Los 5 Destinos' },
    { id: 'moto', label: '🏆 Asfalto Top Moto' },
    { id: 'calor', label: '☀️ Clima Cálido (28°C)' },
    { id: 'turquesa', label: '🌊 Pozas Turquesa' },
    { id: 'montana', label: '🌲 Bosque & Cabañas' },
  ];

  return (
    <section className="pt-8 pb-6 border-b border-stone-200/80 bg-gradient-to-b from-[#fcfbf9] to-[#f7f6f2]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Badges & Context */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 text-xs font-semibold text-stone-500 uppercase tracking-wider">
              <span>Ruta de Fin de Año</span>
              <span>•</span>
              <span className="text-stone-800 font-bold">28 – 30 Dic / Ene</span>
              <span>•</span>
              <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60 font-semibold lowercase">
                3 viajeros
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-950 tracking-tight font-sans">
              5 destinos. 3 días.{' '}
              <span className="text-stone-400 font-normal">Dos puntos de partida.</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
              Evaluación ejecutiva y opciones reales para Patricio, Mich y Diego.
              Cotizaciones exactas de casetas, combustible y hospedaje con Wi-Fi para trabajar por las mañanas.
            </p>
          </div>

          {/* Quick Comparison Drawer Trigger */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <button
              onClick={() => setShowOriginComparison(!showOriginComparison)}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200/80 text-stone-800 text-xs font-bold border border-stone-200 transition-all cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-600" />
              <span>{showOriginComparison ? 'Ocultar Comparativa de Origen' : '¿Salir de Interlomas o de Cocoyoc?'}</span>
            </button>

            <button
              onClick={onOpenMatrix}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-stone-950 text-white text-xs font-bold hover:bg-stone-800 transition-all cursor-pointer shadow-xs"
            >
              <span>Ver Matriz Comparativa</span>
            </button>
          </div>
        </div>

        {/* Dynamic Context Banner based on selected origin */}
        <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-stone-100 text-stone-700 flex items-center justify-center shrink-0 font-bold">
              {origin === 'interlomas' && 'CDMX'}
              {origin === 'cocoyoc' && 'MOR'}
              {origin === 'dual' && '⇄'}
            </div>
            <div>
              <p className="font-bold text-stone-900">
                {origin === 'interlomas' && 'Calculando desde Interlomas (Huixquilucan / CDMX):'}
                {origin === 'cocoyoc' && 'Calculando desde Hacienda Cocoyoc (Morelos):'}
                {origin === 'dual' && 'Esquema Bipunto (Patricio desde Cocoyoc + Mich y Diego desde Interlomas):'}
              </p>
              <p className="text-stone-500 text-[11px] mt-0.5">
                {origin === 'interlomas' &&
                  'Ventaja para destinos Norte/Noreste: Xicotepec/Necaxa (2h 45m), Hidalgo (2h 45m) y Querétaro vía Chamapa-Lechería y Autopista 57.'}
                {origin === 'cocoyoc' &&
                  'Ventaja para destinos Oriente: Jalcomulco (3h 45m) y Cuetzalan (3h 30m) vía Autopista Siglo XXI saltándose todo el tráfico del Valle de México.'}
                {origin === 'dual' &&
                  'Ambos grupos convergen en caseta estratégica (Amozoc, Pirámides, Palmillas o Pachuca) a las 8:30–9:30 AM para rodar juntos el resto del camino.'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
            <span className="text-[11px] text-stone-400 font-medium">Modo activo:</span>
            <span className="px-2.5 py-1 rounded-md bg-stone-100 text-stone-800 font-bold text-[11px] border border-stone-200">
              {transportMode === 'car' ? '🚗 Coche (Gasolina + Casetas completas)' : '🏍️ Moto (50% en Casetas Federales)'}
            </span>
          </div>
        </div>

        {/* Collapsible Origin Deep-Dive Comparison */}
        {showOriginComparison && (
          <div className="p-5 sm:p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-4 text-xs animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center justify-between pb-2 border-b border-stone-200/80">
              <h3 className="font-bold text-stone-950 text-sm">
                Evaluación Estratégica: ¿Dónde conviene que inicie el viaje?
              </h3>
              <span className="text-[11px] text-stone-500">Patricio en Cocoyoc · Mich & Diego en Interlomas</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Option A: Interlomas */}
              <div
                onClick={() => setOrigin('interlomas')}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  origin === 'interlomas'
                    ? 'bg-white border-stone-900 shadow-xs ring-1 ring-stone-900'
                    : 'bg-white/60 border-stone-200 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-stone-900 mb-1.5">
                  <span>A. Salir todos de Interlomas</span>
                  {origin === 'interlomas' && <Check className="w-3.5 h-3.5 text-stone-900" />}
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed">
                  Patricio sube a CDMX la noche previa (27 de diciembre). Salen juntos desde Interlomas a las 6:30 AM.
                </p>
                <div className="mt-3 pt-2.5 border-t border-stone-100 text-[11px] space-y-1">
                  <div className="text-emerald-700 font-semibold">✓ Ideal para: Xicotepec, Hidalgo o Bucareli</div>
                  <div className="text-stone-500">• Bajan directo por Chamapa a México-Tuxpan o Autopista 57</div>
                </div>
              </div>

              {/* Option B: Cocoyoc */}
              <div
                onClick={() => setOrigin('cocoyoc')}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  origin === 'cocoyoc'
                    ? 'bg-white border-stone-900 shadow-xs ring-1 ring-stone-900'
                    : 'bg-white/60 border-stone-200 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-stone-900 mb-1.5">
                  <span>B. Salir todos de Cocoyoc</span>
                  {origin === 'cocoyoc' && <Check className="w-3.5 h-3.5 text-stone-900" />}
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed">
                  Mich y Diego bajan a Hacienda Cocoyoc a dormir o llegan temprano. Arrancan desde Morelos.
                </p>
                <div className="mt-3 pt-2.5 border-t border-stone-100 text-[11px] space-y-1">
                  <div className="text-emerald-700 font-semibold">✓ Ideal para: Jalcomulco o Cuetzalan</div>
                  <div className="text-stone-500">• Conectan por la Siglo XXI (Cuautla-Puebla) en 35 min sin semáforos</div>
                </div>
              </div>

              {/* Option C: Dual */}
              <div
                onClick={() => setOrigin('dual')}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  origin === 'dual'
                    ? 'bg-white border-stone-900 shadow-xs ring-1 ring-stone-900'
                    : 'bg-white/60 border-stone-200 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-stone-900 mb-1.5">
                  <span>C. Salida Bipunto (Punto Medio)</span>
                  {origin === 'dual' && <Check className="w-3.5 h-3.5 text-stone-900" />}
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed">
                  Cada vehículo arranca desde su casa a las 6:30 AM y se encuentran en una caseta o parador seguro.
                </p>
                <div className="mt-3 pt-2.5 border-t border-stone-100 text-[11px] space-y-1">
                  <div className="text-emerald-700 font-semibold">✓ Cero traslados previos innecesarios</div>
                  <div className="text-stone-500">• Cada quien descansa en su cama la noche del 27</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === f.id
                  ? 'bg-stone-900 text-white shadow-2xs'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

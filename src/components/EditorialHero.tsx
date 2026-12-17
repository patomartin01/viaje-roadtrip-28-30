import React, { useState } from 'react';
import {
  ArrowUpDown,
  Gauge,
  Sun,
  Waves,
  Trees,
  Layers,
  MapPin,
  Clock,
  ShieldCheck,
  Check,
  ArrowRight,
  X,
} from 'lucide-react';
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
    { id: 'all', label: 'Todos los Destinos', icon: Layers },
    { id: 'moto', label: 'Asfalto Top Moto', icon: Gauge },
    { id: 'calor', label: 'Clima Cálido 28°C', icon: Sun },
    { id: 'turquesa', label: 'Pozas & Cañón', icon: Waves },
    { id: 'montana', label: 'Bosque & Niebla', icon: Trees },
  ];

  return (
    <section className="pt-3 pb-3 sm:pt-8 sm:pb-8 border-b border-stone-200/70 bg-gradient-to-b from-[#fcfbf9] to-[#f7f6f2]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 sm:space-y-6">
        {/* Mobile-Only Compact Masthead */}
        <div className="sm:hidden space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5 text-[10px] font-mono font-bold text-stone-500 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Expedición 28·30 Ene 2026</span>
            </div>
            <button
              onClick={onOpenMatrix}
              className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-stone-900 text-stone-100 text-[10px] font-bold shadow-xs active:scale-95 transition-transform cursor-pointer"
            >
              <Layers className="w-3 h-3 text-emerald-400" />
              <span>Matriz</span>
            </button>
          </div>

          <h1 className="text-2xl font-black text-stone-950 tracking-[-0.02em] leading-tight">
            Cinco rutas.{' '}
            <span className="font-serif font-normal italic text-stone-600">Tres días.</span>
          </h1>
        </div>

        {/* Desktop-Only Expansive Heading */}
        <div className="hidden sm:flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center space-x-2 text-[11px] font-mono font-bold text-stone-500 uppercase tracking-widest">
              <span>Expedición 2026</span>
              <span>/</span>
              <span className="text-stone-900">28 al 30 de Enero</span>
              <span>/</span>
              <span className="text-stone-900">Patricio · Mich · Diego</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-stone-950 tracking-[-0.03em] leading-[1.08]">
              Cinco rutas.{' '}
              <span className="font-serif font-normal italic text-stone-600">Tres días.</span>
              <br />
              Dos puntos de partida.
            </h1>

            <p className="text-sm text-stone-600 leading-relaxed font-normal max-w-xl">
              Catálogo curado para Patricio, Mich y Diego. Costos reales de casetas oficiales CAPUFE,
              combustible a $24.80/L y conectividad matutina para trabajar de 8:30 AM a 1:30 PM.
            </p>
          </div>

          {/* Quick Origin & Matrix Triggers */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <button
              onClick={() => setShowOriginComparison(!showOriginComparison)}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-white hover:bg-stone-100 text-stone-800 text-xs font-semibold border border-stone-200 transition-all cursor-pointer shadow-2xs"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-500" />
              <span>{showOriginComparison ? 'Ocultar Análisis de Origen' : 'Comparar Interlomas vs Cocoyoc'}</span>
            </button>

            <button
              onClick={onOpenMatrix}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-stone-950 text-white text-xs font-semibold hover:bg-stone-800 transition-all cursor-pointer shadow-xs"
            >
              <Layers className="w-3.5 h-3.5 text-stone-300" />
              <span>Matriz Completa</span>
            </button>
          </div>
        </div>

        {/* Dynamic Context Bar (Desktop only, mobile has sticky dock in header) */}
        <div className="hidden sm:flex p-3.5 rounded-xl bg-white border border-stone-200/80 shadow-2xs flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="text-stone-600">
              Punto activo:{' '}
              <strong className="text-stone-950">
                {origin === 'interlomas'
                  ? 'Interlomas / CDMX (Autopista Chamapa-Lechería)'
                  : origin === 'cocoyoc'
                  ? 'Cocoyoc / Morelos (Autopista Siglo XXI hacia Atlixco)'
                  : 'Salida Bipunto (Puntos de encuentro estratégicos en casetas)'}
              </strong>
            </span>
          </div>

          <div className="flex items-center space-x-3 text-stone-500 text-[11px]">
            <span>
              Vehículo: <strong className="text-stone-800">{transportMode === 'car' ? 'Coche (100% casetas)' : 'Moto (50% casetas)'}</strong>
            </span>
          </div>
        </div>

        {/* Expandable Origin Comparison Analysis */}
        {showOriginComparison && (
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200/90 shadow-sm space-y-4 text-xs animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <h3 className="font-extrabold text-sm text-stone-950">
                  Evaluación Estratégica: ¿De dónde conviene salir?
                </h3>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Análisis de tiempos, tráfico metropolitano y fluidez de casetas
                </p>
              </div>
              <button
                onClick={() => setShowOriginComparison(false)}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
                aria-label="Cerrar comparación"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Option Interlomas */}
              <div
                onClick={() => setOrigin('interlomas')}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  origin === 'interlomas'
                    ? 'border-stone-950 bg-stone-50/50 shadow-xs'
                    : 'border-stone-200 hover:border-stone-400 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-stone-950 text-xs">Salida Interlomas</span>
                  {origin === 'interlomas' && <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Activo</span>}
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed mb-3">
                  Salida norte/oriente expedita vía Chamapa. Evita todo el tráfico urbano de CDMX hacia la autopista 132D y Arco Norte.
                </p>
                <div className="text-[11px] text-stone-900 font-medium">
                  Rutas recomendadas: <strong>Necaxa (2h 45m)</strong> o <strong>Tolantongo (2h 40m)</strong>.
                </div>
              </div>

              {/* Option Cocoyoc */}
              <div
                onClick={() => setOrigin('cocoyoc')}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  origin === 'cocoyoc'
                    ? 'border-stone-950 bg-stone-50/50 shadow-xs'
                    : 'border-stone-200 hover:border-stone-400 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-stone-950 text-xs">Salida Cocoyoc</span>
                  {origin === 'cocoyoc' && <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Activo</span>}
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed mb-3">
                  Conexión directa vía Autopista Siglo XXI (Cuautla–Atlixco–Puebla). Cero semáforos y cero paso por la zona metropolitana.
                </p>
                <div className="text-[11px] text-stone-900 font-medium">
                  Rutas recomendadas: <strong>Jalcomulco (3h 30m)</strong> o <strong>Cuetzalan (3h 30m)</strong>.
                </div>
              </div>

              {/* Option Bipunto */}
              <div
                onClick={() => setOrigin('dual')}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  origin === 'dual'
                    ? 'border-stone-950 bg-stone-50/50 shadow-xs'
                    : 'border-stone-200 hover:border-stone-400 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-stone-950 text-xs">Salida Bipunto (Convergencia)</span>
                  {origin === 'dual' && <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Activo</span>}
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed mb-3">
                  Patricio sale desde Morelos y Mich/Diego desde Interlomas. Se encuentran en una caseta clave con servicio y café.
                </p>
                <div className="text-[11px] text-stone-900 font-medium">
                  Convergencias: Caseta Amozoc (Ruta 1 y 3) o Caseta Pirámides (Ruta 2).
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Pills with crisp SVG Icons (Zero Emojis, smooth horizontal swipe on mobile) */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-1.5 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {FILTERS.map((f) => {
            const Icon = f.icon;
            const isSelected = activeFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-transform active:scale-95 cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-stone-950 text-white shadow-2xs font-bold'
                    : 'bg-white hover:bg-stone-100 text-stone-600 border border-stone-200/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-400' : 'text-stone-400'}`} />
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

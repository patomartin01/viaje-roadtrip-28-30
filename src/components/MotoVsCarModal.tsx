import React, { useState } from 'react';
import type { RouteOption } from '../types/trip';
import { Bike, Car, ShieldCheck, AlertTriangle, CloudFog, Fuel, Laptop, X, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MotoVsCarModalProps {
  routes: RouteOption[];
  currentRouteId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const MotoVsCarModal: React.FC<MotoVsCarModalProps> = ({
  routes,
  currentRouteId,
  isOpen,
  onClose,
}) => {
  const [selectedRouteId, setSelectedRouteId] = useState<string>(currentRouteId);

  if (!isOpen) return null;

  const route = routes.find((r) => r.id === selectedRouteId) || routes[0];
  const moto = route.motoVsCar;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-gray-950 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <Bike className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold tracking-wider uppercase text-emerald-400">
                  Dilema Central · Coche vs Moto
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Comparativa Técnica de Ruta: {route.destination}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Route Switcher Pills inside Modal */}
          <div className="px-5 sm:px-6 py-3 bg-gray-100 border-b border-gray-200 flex items-center space-x-2 overflow-x-auto shrink-0">
            <span className="text-xs font-bold text-gray-500 shrink-0">Cambiar Ruta:</span>
            {routes.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRouteId(r.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  r.id === selectedRouteId
                    ? 'bg-black text-white shadow-xs'
                    : 'bg-white text-gray-700 hover:bg-gray-200'
                }`}
              >
                Ruta {r.number}: {r.destination}
              </button>
            ))}
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Score Comparison Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Moto Score Card */}
              <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                moto.recommendedMode === 'moto'
                  ? 'bg-emerald-50/70 border-emerald-300 ring-2 ring-emerald-500/20'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Bike className="w-5 h-5 text-emerald-700" />
                    <span className="font-extrabold text-sm text-gray-950">Viabilidad en Moto</span>
                  </div>
                  <span className="text-xl font-black text-emerald-700">{moto.motoScore}/100</span>
                </div>
                <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full transition-all duration-700"
                    style={{ width: `${moto.motoScore}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-2 font-medium">
                  {moto.recommendedMode === 'moto'
                    ? '🏆 Modo altamente recomendado para este destino.'
                    : 'Aceptable, pero con restricciones técnicas o de clima.'}
                </p>
              </div>

              {/* Car Score Card */}
              <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                moto.recommendedMode === 'car'
                  ? 'bg-blue-50/70 border-blue-300 ring-2 ring-blue-500/20'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Car className="w-5 h-5 text-blue-700" />
                    <span className="font-extrabold text-sm text-gray-950">Viabilidad en Coche / Camioneta</span>
                  </div>
                  <span className="text-xl font-black text-blue-700">{moto.carScore}/100</span>
                </div>
                <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-700"
                    style={{ width: `${moto.carScore}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-2 font-medium">
                  {moto.recommendedMode === 'car'
                    ? '🏆 Modo rey: seguridad total para laptops y terracería.'
                    : 'Ruta cómoda y segura para todo el grupo.'}
                </p>
              </div>
            </div>

            {/* Verdict Callout */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gray-900 text-white space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Veredicto del Asistente para Patricio, Mich & Diego:</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-medium">
                {moto.verdictSummary}
              </p>
            </div>

            {/* Technical Parameters Breakdown */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Parámetros Técnicos de Rodada
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* 1. Asfalto y Terracería */}
                <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">Calidad de Asfalto & Terracería</span>
                    <span className="px-2 py-0.5 rounded-md bg-white border font-bold text-gray-800">
                      {moto.asphaltCondition.score}/5 estrellas
                    </span>
                  </div>
                  <p className="text-gray-600">{moto.asphaltCondition.description}</p>
                  {moto.asphaltCondition.unpavedKm > 0 && (
                    <div className="text-amber-800 font-bold flex items-center space-x-1 pt-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{moto.asphaltCondition.unpavedKm} km de terracería con piedra suelta</span>
                    </div>
                  )}
                </div>

                {/* 2. Curvas y Niebla */}
                <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">Curvas & Tecnicidad</span>
                    <span className="px-2 py-0.5 rounded-md bg-white border font-bold text-gray-800">
                      {moto.curvesAndTechnicality.level}
                    </span>
                  </div>
                  <p className="text-gray-600">{moto.curvesAndTechnicality.description}</p>
                  <div className="text-gray-700 font-medium flex items-center space-x-1 pt-1">
                    <CloudFog className="w-3.5 h-3.5 text-blue-500" />
                    <span>Riesgo de niebla: {moto.curvesAndTechnicality.fogRisk}</span>
                  </div>
                </div>

                {/* 3. Casetas y Gasolina */}
                <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">Ahorro en Peajes & Gas</span>
                    <Fuel className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-semibold">
                    <div className="p-2 rounded-xl bg-white border border-gray-200">
                      <span className="block text-[10px] text-gray-400">Casetas Moto (50% desc.)</span>
                      <span className="text-emerald-700 font-black">${moto.gasStationsAndTolls.tollsMotoMXN} MXN</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white border border-gray-200">
                      <span className="block text-[10px] text-gray-400">Casetas Coche</span>
                      <span className="text-gray-900 font-black">${moto.gasStationsAndTolls.tollsCarMXN} MXN</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 pt-1">
                    Gasolina estimada ida y vuelta: Moto ~${moto.gasStationsAndTolls.fuelMotoMXN} MXN vs Coche ~${moto.gasStationsAndTolls.fuelCarMXN} MXN
                  </p>
                </div>

                {/* 4. Resguardo de Laptops para Chamba */}
                <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">Protección de Laptops & Trabajo</span>
                    <Laptop className="w-4 h-4 text-blue-600" />
                  </div>
                  <p className="text-gray-600">{moto.cargoAndWorkSuitability.laptopProtection}</p>
                  <p className="text-gray-600 pt-1">{moto.cargoAndWorkSuitability.campingGearCapacity}</p>
                </div>
              </div>
            </div>

            {/* Pros & Cons Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
              {/* Moto Column */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-2.5">
                <div className="flex items-center space-x-1.5 text-emerald-900 font-extrabold text-sm">
                  <Bike className="w-4 h-4" />
                  <span>Pros y Contras en Moto</span>
                </div>
                <div className="space-y-1.5">
                  {moto.prosMoto.map((pro, pIdx) => (
                    <div key={pIdx} className="flex items-start space-x-2 text-emerald-950 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </div>
                  ))}
                  {moto.consMoto.map((con, cIdx) => (
                    <div key={cIdx} className="flex items-start space-x-2 text-amber-900 font-medium">
                      <X className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{con}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Car Column */}
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200/80 space-y-2.5">
                <div className="flex items-center space-x-1.5 text-blue-900 font-extrabold text-sm">
                  <Car className="w-4 h-4" />
                  <span>Pros y Contras en Coche</span>
                </div>
                <div className="space-y-1.5">
                  {moto.prosCar.map((pro, pIdx) => (
                    <div key={pIdx} className="flex items-start space-x-2 text-blue-950 font-medium">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </div>
                  ))}
                  {moto.consCar.map((con, cIdx) => (
                    <div key={cIdx} className="flex items-start space-x-2 text-red-900 font-medium">
                      <X className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                      <span>{con}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between shrink-0">
            <span className="text-xs text-gray-500 font-medium">
              Autopistas evaluadas con tarifas de CAPUFE y peajes estatales actualizados
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-black hover:bg-gray-800 text-white text-xs font-bold transition-colors"
            >
              Entendido
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

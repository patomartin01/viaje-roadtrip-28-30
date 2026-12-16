import React from 'react';
import type { RouteOption } from '../types/trip';
import { Layers, X, Bike, Car, Check, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ComparisonMatrixProps {
  routes: RouteOption[];
  isOpen: boolean;
  onClose: () => void;
  onSelectRoute: (id: string) => void;
}

export const ComparisonMatrix: React.FC<ComparisonMatrixProps> = ({
  routes,
  isOpen,
  onClose,
  onSelectRoute,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="relative w-full max-w-6xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-gray-950 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold tracking-wider uppercase text-emerald-400">
                  Resumen Ejecutivo
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Matriz Comparativa de las 5 Rutas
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

          {/* Table Container */}
          <div className="flex-1 overflow-x-auto p-4 sm:p-6 text-xs">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-gray-200 text-gray-400 uppercase tracking-wider text-[11px]">
                  <th className="p-3 font-extrabold">Ruta & Destino</th>
                  <th className="p-3 font-extrabold">Traslado (Cocoyoc / Interlomas)</th>
                  <th className="p-3 font-extrabold">Clima Dic / Ene</th>
                  <th className="p-3 font-extrabold">Moto vs Coche</th>
                  <th className="p-3 font-extrabold">Terracería</th>
                  <th className="p-3 font-extrabold">Presupuesto / Pers</th>
                  <th className="p-3 font-extrabold">Punto Cumbre</th>
                  <th className="p-3 font-extrabold text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-800">
                {routes.map((r) => {
                  const isMotoRec = r.motoVsCar.recommendedMode === 'moto';
                  return (
                    <tr key={r.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="p-3">
                        <span className="font-bold text-gray-950 block text-sm">
                          Ruta {r.number}: {r.destination}
                        </span>
                        <span className="text-gray-500 text-[11px]">{r.state}</span>
                      </td>

                      <td className="p-3">
                        <span className="block font-bold text-gray-900">
                          ~{r.logistics.patricioOrigin.drivingTime.split('–')[0]} (Cocoyoc)
                        </span>
                        <span className="text-gray-500 text-[11px]">
                          ~{r.logistics.michDiegoOrigin.drivingTime.split('–')[0]} (Interlomas)
                        </span>
                      </td>

                      <td className="p-3">
                        <span className="font-bold text-gray-900 block">{r.weatherSummary.dayTemp}</span>
                        <span className="text-gray-500 text-[11px]">Noche: {r.weatherSummary.nightTemp}</span>
                      </td>

                      <td className="p-3">
                        <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          isMotoRec
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {isMotoRec ? <Bike className="w-3 h-3" /> : <Car className="w-3 h-3" />}
                          <span>{isMotoRec ? 'Top Moto (96%)' : 'Mejor Coche'}</span>
                        </span>
                      </td>

                      <td className="p-3">
                        {r.motoVsCar.asphaltCondition.unpavedKm > 0 ? (
                          <span className="font-bold text-amber-800">
                            {r.motoVsCar.asphaltCondition.unpavedKm} km
                          </span>
                        ) : (
                          <span className="text-emerald-700 font-bold">0 km (100% asfalto)</span>
                        )}
                      </td>

                      <td className="p-3 font-bold text-gray-950">
                        ${(r.budget.lodgingPerPerson2Nights.hotel + r.budget.foodEstimatePerPerson + r.budget.activitiesPerPerson + 400).toLocaleString()} MXN
                      </td>

                      <td className="p-3 text-gray-600 text-[11px] max-w-xs">
                        {r.itinerary[1]?.title || r.tagline}
                      </td>

                      <td className="p-3 text-right">
                        <button
                          onClick={() => {
                            onSelectRoute(r.id);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-xl bg-black hover:bg-gray-800 text-white font-bold transition-all shadow-2xs"
                        >
                          Elegir
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between shrink-0">
            <span className="text-xs text-gray-500">
              Todas las rutas parten de Hacienda Cocoyoc e Interlomas con puntos de encuentro equidistantes
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-black hover:bg-gray-800 text-white text-xs font-bold transition-colors"
            >
              Cerrar
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

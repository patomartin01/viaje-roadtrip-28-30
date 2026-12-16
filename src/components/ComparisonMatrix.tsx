import React from 'react';
import type { RouteOption } from '../types/trip';
import { Layers, X, Bike, Car } from 'lucide-react';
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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="relative w-full max-w-6xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-stone-950 text-white flex items-center justify-between shrink-0">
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
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Table Container */}
          <div className="flex-1 overflow-x-auto p-4 sm:p-6 text-xs">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-stone-200 text-stone-400 uppercase tracking-wider text-[11px]">
                  <th className="p-3 font-extrabold">Ruta & Destino</th>
                  <th className="p-3 font-extrabold">Desde Interlomas</th>
                  <th className="p-3 font-extrabold">Desde Cocoyoc</th>
                  <th className="p-3 font-extrabold">Clima Enero 2026</th>
                  <th className="p-3 font-extrabold">Moto vs Coche</th>
                  <th className="p-3 font-extrabold">Terracería</th>
                  <th className="p-3 font-extrabold">Presupuesto / Pers</th>
                  <th className="p-3 font-extrabold text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium text-stone-800">
                {routes.map((r) => {
                  const isMotoRec = r.motoVsCar.recommendedMode === 'moto';
                  const estPerPerson = Math.round(
                    r.costBaseline.hotel2NightsAvgPerPerson +
                    r.costBaseline.food3DaysPerPerson +
                    r.costBaseline.activitiesAvgPerPerson +
                    (r.logistics.interlomas.tollsOneWayCar * 2 + r.logistics.interlomas.fuelRoundtripCar) / 3
                  );

                  return (
                    <tr key={r.id} className="hover:bg-stone-50/80 transition-colors">
                      <td className="p-3">
                        <span className="font-bold text-stone-950 block text-sm">
                          Ruta {r.number}: {r.destination}
                        </span>
                        <span className="text-stone-500 text-[11px]">{r.state}</span>
                      </td>

                      <td className="p-3">
                        <span className="block font-bold text-stone-900">
                          {r.logistics.interlomas.drivingTime}
                        </span>
                        <span className="text-stone-500 text-[11px]">
                          {r.logistics.interlomas.distanceKm} km
                        </span>
                      </td>

                      <td className="p-3">
                        <span className="block font-bold text-stone-900">
                          {r.logistics.cocoyoc.drivingTime}
                        </span>
                        <span className="text-stone-500 text-[11px]">
                          {r.logistics.cocoyoc.distanceKm} km
                        </span>
                      </td>

                      <td className="p-3">
                        <span className="font-bold text-stone-900 block">{r.weatherSummary.dayTemp}</span>
                        <span className="text-stone-500 text-[11px]">Noche: {r.weatherSummary.nightTemp}</span>
                      </td>

                      <td className="p-3">
                        <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          isMotoRec
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-stone-100 text-stone-800'
                        }`}>
                          {isMotoRec ? <Bike className="w-3 h-3" /> : <Car className="w-3 h-3" />}
                          <span>{isMotoRec ? 'Moto' : 'Coche'}</span>
                        </span>
                      </td>

                      <td className="p-3">
                        {r.motoVsCar.asphaltCondition.unpavedKm > 0 ? (
                          <span className="text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded">
                            {r.motoVsCar.asphaltCondition.unpavedKm} km terracería
                          </span>
                        ) : (
                          <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                            100% Pavimento
                          </span>
                        )}
                      </td>

                      <td className="p-3">
                        <span className="font-bold text-stone-950 block text-sm">
                          ${estPerPerson.toLocaleString()} MXN
                        </span>
                      </td>

                      <td className="p-3 text-right">
                        <button
                          onClick={() => {
                            onSelectRoute(r.id);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold transition-all shadow-sm cursor-pointer"
                        >
                          Ver
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

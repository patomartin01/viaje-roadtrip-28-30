import React from 'react';
import type { RouteOption, OriginPoint, TransportMode } from '../types/trip';
import { Layers, X, Bike, Car, MapPin, Wifi, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CostLogisticsMatrixProps {
  routes: RouteOption[];
  isOpen: boolean;
  onClose: () => void;
  onSelectRoute: (id: string) => void;
  currentOrigin: OriginPoint;
  currentTransport: TransportMode;
}

export const CostLogisticsMatrix: React.FC<CostLogisticsMatrixProps> = ({
  routes,
  isOpen,
  onClose,
  onSelectRoute,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-stone-950/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-6xl bg-[#fbfbfa] rounded-2xl sm:rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-2 sm:my-4 max-h-[96vh] flex flex-col text-stone-900"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-stone-950 text-stone-100 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded-2xl bg-stone-800 border border-stone-700 flex items-center justify-center text-stone-200 font-bold text-sm">
                28·30
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-emerald-400">
                    Matriz Ejecutiva de Decisión
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-stone-800 text-stone-300 font-mono">
                    3 personas · 3 días
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  Comparativa de las 5 Opciones de Ruta
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white transition-colors cursor-pointer border border-stone-800"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Subheader info bar */}
          <div className="bg-stone-100/90 border-b border-stone-200 px-3 sm:px-6 py-2 text-xs text-stone-600 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center space-x-3 text-[10px] sm:text-xs">
              <span className="flex items-center space-x-1">
                <MapPin className="w-3 h-3 text-stone-700" strokeWidth={1.5} />
                <span><strong>Interlomas:</strong> Huixquilucan / CDMX</span>
              </span>
              <span className="flex items-center space-x-1">
                <MapPin className="w-3 h-3 text-stone-700" strokeWidth={1.5} />
                <span><strong>Cocoyoc:</strong> Morelos</span>
              </span>
            </div>
            <div className="text-[10px] text-stone-500 hidden sm:block">
              * Casetas y combustible calculados ida y vuelta oficial CAPUFE / México-Tuxpan / Arco Norte
            </div>
          </div>

          {/* Matrix Table Container (Unified Desktop & Mobile with Sticky First Column) */}
          <div className="flex-1 overflow-auto p-2 sm:p-6 relative">
            {/* Mobile Scroll Indicator */}
            <div className="md:hidden flex items-center justify-between px-2.5 py-1.5 mb-2 bg-stone-100/90 rounded-xl text-[10px] text-stone-600 font-medium border border-stone-200/60">
              <span className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Tabla comparativa completa: desliza horizontalmente</span>
              </span>
              <span className="font-mono text-stone-500 font-bold">↔</span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-2xs">
              <table className="min-w-[860px] w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#f5f4f0] text-stone-700 uppercase tracking-wider text-[10px] sm:text-[11px] font-bold border-b border-stone-200">
                    <th className="p-3 sm:p-3.5 sticky left-0 z-20 bg-[#f5f4f0] shadow-[2px_0_6px_-2px_rgba(0,0,0,0.08)] min-w-[170px]">
                      Destino & Estado
                    </th>
                    <th className="p-3 sm:p-3.5 min-w-[110px]">Interlomas</th>
                    <th className="p-3 sm:p-3.5 min-w-[110px]">Cocoyoc</th>
                    <th className="p-3 sm:p-3.5 min-w-[130px]">Casetas I/V</th>
                    <th className="p-3 sm:p-3.5 min-w-[130px]">Gasolina I/V</th>
                    <th className="p-3 sm:p-3.5 min-w-[120px]">Wi-Fi Matutino</th>
                    <th className="p-3 sm:p-3.5 min-w-[110px]">Recomendación</th>
                    <th className="p-3 sm:p-3.5 min-w-[130px]">Presupuesto / Pers</th>
                    <th className="p-3 sm:p-3.5 text-right min-w-[85px] sticky right-0 z-20 bg-[#f5f4f0] shadow-[-2px_0_6px_-2px_rgba(0,0,0,0.08)]">
                      Ver
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/80 font-medium">
                  {routes.map((r) => {
                    const isMotoRec = r.motoVsCar.recommendedMode === 'moto';
                    const tollsCarRound = r.logistics.interlomas.tollsOneWayCar * 2;
                    const tollsMotoRound = r.logistics.interlomas.tollsOneWayMoto * 2;
                    const fuelCar = r.logistics.interlomas.fuelRoundtripCar;
                    const fuelMoto = r.logistics.interlomas.fuelRoundtripMoto;
                    const recommendedLodging = r.options?.lodgings?.[0];

                    const totalEstPerPerson = Math.round(
                      r.costBaseline.hotel2NightsAvgPerPerson +
                      r.costBaseline.food3DaysPerPerson +
                      r.costBaseline.activitiesAvgPerPerson +
                      (tollsCarRound + fuelCar) / 3
                    );
                    const groupTotalEst = totalEstPerPerson * 3;

                    return (
                      <tr key={r.id} className="hover:bg-stone-50/90 transition-colors group">
                        {/* Sticky Left Column: Destination */}
                        <td className="p-3 sm:p-3.5 sticky left-0 z-10 bg-white group-hover:bg-stone-50 shadow-[2px_0_6px_-2px_rgba(0,0,0,0.08)]">
                          <div className="flex items-center space-x-2">
                            <span className="w-6 h-6 rounded-lg bg-stone-900 text-stone-50 flex items-center justify-center font-bold text-[10px] sm:text-[11px] shrink-0 font-mono">
                              0{r.number}
                            </span>
                            <div className="min-w-0">
                              <span className="font-extrabold text-stone-950 block text-xs sm:text-sm truncate">
                                {r.destination}
                              </span>
                              <span className="text-stone-500 text-[10px] sm:text-[11px] block">{r.state}</span>
                            </div>
                          </div>
                        </td>

                        {/* Interlomas Driving Time */}
                        <td className="p-3 sm:p-3.5">
                          <span className="block font-bold text-stone-900">
                            {r.logistics.interlomas.drivingTime}
                          </span>
                          <span className="text-stone-500 text-[10px] sm:text-[11px]">
                            {r.logistics.interlomas.distanceKm} km (Autopista)
                          </span>
                        </td>

                        {/* Cocoyoc Driving Time */}
                        <td className="p-3 sm:p-3.5">
                          <span className="block font-bold text-stone-900">
                            {r.logistics.cocoyoc.drivingTime}
                          </span>
                          <span className="text-stone-500 text-[10px] sm:text-[11px]">
                            {r.logistics.cocoyoc.distanceKm} km
                          </span>
                        </td>

                        {/* Tolls */}
                        <td className="p-3 sm:p-3.5">
                          <div className="space-y-0.5">
                            <div className="flex items-center space-x-1 text-stone-800">
                              <Car className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                              <span>${tollsCarRound.toLocaleString()} MXN</span>
                            </div>
                            <div className="flex items-center space-x-1 text-stone-600 text-[11px]">
                              <Bike className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                              <span>${tollsMotoRound.toLocaleString()} MXN</span>
                            </div>
                          </div>
                        </td>

                        {/* Fuel */}
                        <td className="p-3 sm:p-3.5">
                          <div className="space-y-0.5">
                            <div className="flex items-center space-x-1 text-stone-800">
                              <Car className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                              <span>${fuelCar.toLocaleString()} MXN</span>
                            </div>
                            <div className="flex items-center space-x-1 text-stone-600 text-[11px]">
                              <Bike className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                              <span>${fuelMoto.toLocaleString()} MXN</span>
                            </div>
                          </div>
                        </td>

                        {/* Wi-Fi & Starlink */}
                        <td className="p-3 sm:p-3.5">
                          <div className="flex items-center space-x-1.5">
                            <Wifi className={`w-3.5 h-3.5 shrink-0 ${recommendedLodging?.hasStarlink ? 'text-emerald-600' : 'text-stone-500'}`} />
                            <div>
                              <span className="font-semibold text-stone-900 block text-xs">
                                {recommendedLodging ? recommendedLodging.wifiSpeed : 'Estable'}
                              </span>
                              <span className="text-[10px] text-stone-500 block">
                                {recommendedLodging?.hasStarlink ? 'Starlink verificado' : 'Apto mañanas'}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Recommendation */}
                        <td className="p-3 sm:p-3.5">
                          <span
                            className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                              isMotoRec
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-stone-100 text-stone-800 border-stone-300'
                            }`}
                          >
                            {isMotoRec ? <Bike className="w-3 h-3 text-amber-600" /> : <Car className="w-3 h-3 text-sky-600" />}
                            <span>{isMotoRec ? 'Top Moto' : 'Top Coche'}</span>
                          </span>
                        </td>

                        {/* Estimated Budget */}
                        <td className="p-3 sm:p-3.5">
                          <span className="font-bold text-stone-950 block text-xs sm:text-sm font-mono">
                            ${totalEstPerPerson.toLocaleString()} MXN
                          </span>
                          <span className="text-stone-500 text-[10px] block">
                            Grupo: ${groupTotalEst.toLocaleString()} MXN
                          </span>
                        </td>

                        {/* Sticky Right Column: Action Button */}
                        <td className="p-3 sm:p-3.5 text-right sticky right-0 z-10 bg-white group-hover:bg-stone-50 shadow-[-2px_0_6px_-2px_rgba(0,0,0,0.08)]">
                          <button
                            onClick={() => {
                              onSelectRoute(r.id);
                              onClose();
                            }}
                            className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-semibold transition-colors cursor-pointer text-xs inline-flex items-center space-x-1 shadow-xs active:scale-95"
                          >
                            <span>Ver</span>
                            <ArrowRight className="w-3 h-3 text-emerald-400" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer note */}
          <div className="p-4 bg-stone-100 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-600 gap-2">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-stone-900">Conclusión ejecutiva:</span>
              <span>
                Para salir de Interlomas, <strong>Necaxa (Ruta 2)</strong> o <strong>Bucareli (Ruta 4)</strong> minimizan tiempo en carretera y maximizan autopista de cuota segura.
              </span>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-stone-800 font-semibold cursor-pointer shrink-0"
            >
              Cerrar Resumen
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

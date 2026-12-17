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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-6xl bg-[#fbfbfa] rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-4 max-h-[92vh] flex flex-col text-stone-900"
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
          <div className="bg-stone-100/90 border-b border-stone-200 px-6 py-2.5 text-xs text-stone-600 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-stone-700" strokeWidth={1.5} />
                <span><strong>Interlomas:</strong> Huixquilucan / Poniente CDMX</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-stone-700" strokeWidth={1.5} />
                <span><strong>Cocoyoc:</strong> Yautepec / Morelos</span>
              </span>
            </div>
            <div className="text-[11px] text-stone-500">
              * Casetas y combustible calculados ida y vuelta oficial CAPUFE / México-Tuxpan / Arco Norte
            </div>
          </div>

          {/* Table Container (Desktop view) */}
          <div className="hidden md:block flex-1 overflow-x-auto p-4 sm:p-6">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-stone-300 text-stone-500 uppercase tracking-wider text-[11px] font-bold">
                  <th className="p-3">Destino & Estado</th>
                  <th className="p-3">Desde Interlomas</th>
                  <th className="p-3">Desde Cocoyoc</th>
                  <th className="p-3">Casetas (Car / Moto)</th>
                  <th className="p-3">Gasolina (Car / Moto)</th>
                  <th className="p-3">Wi-Fi / Starlink</th>
                  <th className="p-3">Recomendación</th>
                  <th className="p-3">Presupuesto / Pers</th>
                  <th className="p-3 text-right">Ver</th>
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
                    <tr key={r.id} className="hover:bg-stone-50/80 transition-colors group">
                      <td className="p-3">
                        <div className="flex items-center space-x-2">
                          <span className="w-6 h-6 rounded-lg bg-stone-900 text-stone-50 flex items-center justify-center font-bold text-[11px]">
                            {r.number}
                          </span>
                          <div>
                            <span className="font-extrabold text-stone-950 block text-sm">
                              {r.destination}
                            </span>
                            <span className="text-stone-500 text-[11px]">{r.state}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3">
                        <span className="block font-bold text-stone-900">
                          {r.logistics.interlomas.drivingTime}
                        </span>
                        <span className="text-stone-500 text-[11px]">
                          {r.logistics.interlomas.distanceKm} km (Autopista)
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
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-1 text-stone-800">
                            <Car className="w-3.5 h-3.5 text-stone-500" />
                            <span>${tollsCarRound.toLocaleString()} MXN</span>
                          </div>
                          <div className="flex items-center space-x-1 text-stone-600 text-[11px]">
                            <Bike className="w-3.5 h-3.5 text-stone-400" />
                            <span>${tollsMotoRound.toLocaleString()} MXN</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-1 text-stone-800">
                            <Car className="w-3.5 h-3.5 text-stone-500" />
                            <span>${fuelCar.toLocaleString()} MXN</span>
                          </div>
                          <div className="flex items-center space-x-1 text-stone-600 text-[11px]">
                            <Bike className="w-3.5 h-3.5 text-stone-400" />
                            <span>${fuelMoto.toLocaleString()} MXN</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3">
                        <div className="flex items-center space-x-1.5">
                          <Wifi className={`w-3.5 h-3.5 ${recommendedLodging?.hasStarlink ? 'text-emerald-600' : 'text-stone-500'}`} />
                          <div>
                            <span className="font-semibold text-stone-900 block">
                              {recommendedLodging ? recommendedLodging.wifiSpeed : 'Estable'}
                            </span>
                            <span className="text-[10px] text-stone-500">
                              {recommendedLodging?.hasStarlink ? 'Starlink verificado' : 'Apto mañanas'}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3">
                        <span
                          className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                            isMotoRec
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-stone-100 text-stone-800 border-stone-300'
                          }`}
                        >
                          {isMotoRec ? <Bike className="w-3 h-3" /> : <Car className="w-3 h-3" />}
                          <span>{isMotoRec ? 'Top Moto' : 'Top Coche/SUV'}</span>
                        </span>
                      </td>

                      <td className="p-3">
                        <span className="font-bold text-stone-950 block text-sm">
                          ${totalEstPerPerson.toLocaleString()} MXN
                        </span>
                        <span className="text-stone-500 text-[10px]">
                          Grupo: ${groupTotalEst.toLocaleString()} MXN
                        </span>
                      </td>

                      <td className="p-3 text-right">
                        <button
                          onClick={() => {
                            onSelectRoute(r.id);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-semibold transition-colors cursor-pointer text-xs inline-flex items-center space-x-1"
                        >
                          <span>Explorar</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile-Exclusive Executive Cards (No Horizontal Scroll on Phones) */}
          <div className="md:hidden flex-1 overflow-y-auto p-3.5 space-y-3.5">
            {routes.map((r) => {
              const isMotoRec = r.motoVsCar.recommendedMode === 'moto';
              const tollsCarRound = r.logistics.interlomas.tollsOneWayCar * 2;
              const fuelCar = r.logistics.interlomas.fuelRoundtripCar;
              const recommendedLodging = r.options?.lodgings?.[0];

              const totalEstPerPerson = Math.round(
                r.costBaseline.hotel2NightsAvgPerPerson +
                r.costBaseline.food3DaysPerPerson +
                r.costBaseline.activitiesAvgPerPerson +
                (tollsCarRound + fuelCar) / 3
              );

              return (
                <div
                  key={r.id}
                  onClick={() => {
                    onSelectRoute(r.id);
                    onClose();
                  }}
                  className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-3 cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="w-7 h-7 rounded-xl bg-stone-900 text-stone-50 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                        0{r.number}
                      </span>
                      <div>
                        <h3 className="font-extrabold text-sm text-stone-950 leading-tight">
                          {r.destination}
                        </h3>
                        <p className="text-[11px] text-stone-500 font-medium">{r.state}</p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-md text-[10px] font-bold border shrink-0 ${
                        isMotoRec
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-stone-100 text-stone-800 border-stone-300'
                      }`}
                    >
                      {isMotoRec ? <Bike className="w-3 h-3 text-amber-600" /> : <Car className="w-3 h-3 text-sky-600" />}
                      <span>{isMotoRec ? 'Moto' : 'Coche'}</span>
                    </span>
                  </div>

                  {/* Interlomas vs Cocoyoc Timings */}
                  <div className="grid grid-cols-2 gap-2 text-xs bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-stone-400 block">Interlomas</span>
                      <span className="font-bold text-stone-900">{r.logistics.interlomas.drivingTime}</span>
                      <span className="text-[10px] text-stone-500 block">{r.logistics.interlomas.distanceKm} km</span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold text-stone-400 block">Cocoyoc</span>
                      <span className="font-bold text-stone-900">{r.logistics.cocoyoc.drivingTime}</span>
                      <span className="text-[10px] text-stone-500 block">{r.logistics.cocoyoc.distanceKm} km</span>
                    </div>
                  </div>

                  {/* Budget & Starlink */}
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-100">
                    <div>
                      <span className="text-[10px] text-stone-400 block uppercase font-bold">Por persona</span>
                      <span className="text-base font-black text-emerald-700 font-mono">
                        ${totalEstPerPerson.toLocaleString()} MXN
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-stone-400 block uppercase font-bold">Wi-Fi</span>
                      <span className="text-xs font-semibold text-stone-800 flex items-center justify-end space-x-1">
                        <Wifi className="w-3 h-3 text-emerald-600" />
                        <span>{recommendedLodging?.hasStarlink ? 'Starlink 180M' : 'Apto'}</span>
                      </span>
                    </div>
                  </div>

                  {/* CTA Tap */}
                  <div className="w-full py-2 px-3 rounded-xl bg-stone-950 active:bg-stone-800 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-xs">
                    <span>Abrir Expediente Completo</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                </div>
              );
            })}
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

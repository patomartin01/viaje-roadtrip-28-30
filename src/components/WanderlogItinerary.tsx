import React, { useState } from 'react';
import type { RouteOption } from '../types/trip';
import { Calendar, Clock, MapPin, Navigation, Wifi, DollarSign, Lightbulb, ExternalLink, X, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface WanderlogItineraryProps {
  route: RouteOption;
  isOpen: boolean;
  onClose: () => void;
}

export const WanderlogItinerary: React.FC<WanderlogItineraryProps> = ({
  route,
  isOpen,
  onClose,
}) => {
  const [activeDay, setActiveDay] = useState<number>(0); // 0 = all days, 1 = Day 1, 2 = Day 2, 3 = Day 3

  if (!isOpen) return null;

  const filteredWaypoints = activeDay === 0
    ? route.itinerary
    : route.itinerary.filter((w) => w.day === activeDay);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="p-5 sm:p-6 bg-gray-950 text-white flex items-center justify-between shrink-0 border-b border-gray-800">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <Navigation className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-extrabold tracking-wider uppercase text-emerald-400">
                    Wanderlog Itinerario Detallado · Ruta {route.number}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  {route.title}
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

          {/* Logistics Summary Banner */}
          <div className="bg-gray-50 px-5 sm:px-6 py-3 border-b border-gray-200/80 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-gray-900">Punto de Encuentro:</span>
              <span className="text-gray-600">{route.logistics.meetingPoint.name}</span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                {route.logistics.meetingPoint.time}
              </span>
            </div>

            <div className="flex items-center space-x-4 text-gray-500">
              <span>Cocoyoc: ~{route.logistics.patricioOrigin.distanceKm} km ({route.logistics.patricioOrigin.drivingTime.split('–')[0]})</span>
              <span>•</span>
              <span>Interlomas: ~{route.logistics.michDiegoOrigin.distanceKm} km ({route.logistics.michDiegoOrigin.drivingTime.split('–')[0]})</span>
            </div>
          </div>

          {/* Day Navigation Tabs (Wanderlog Style) */}
          <div className="px-5 sm:px-6 pt-4 pb-2 border-b border-gray-100 flex items-center space-x-2 overflow-x-auto shrink-0 bg-white">
            <button
              onClick={() => setActiveDay(0)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeDay === 0
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Vista Completa (3 Días)
            </button>
            <button
              onClick={() => setActiveDay(1)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                activeDay === 1
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Día 1 · 28 Ene / Dic</span>
            </button>
            <button
              onClick={() => setActiveDay(2)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                activeDay === 2
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Día 2 · 29 Ene / Dic (Chamba + Aventura)</span>
            </button>
            <button
              onClick={() => setActiveDay(3)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                activeDay === 3
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Día 3 · 30 Ene / Dic (Retorno)</span>
            </button>
          </div>

          {/* Timeline Content List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            <div className="relative pl-6 sm:pl-8 border-l-2 border-gray-200 space-y-8">
              {filteredWaypoints.map((waypoint, idx) => (
                <div key={waypoint.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-white border-2 border-gray-950 flex items-center justify-center text-[10px] font-black text-gray-950 shadow-xs">
                    {idx + 1}
                  </div>

                  {/* Distance / Drive pill if from previous */}
                  {waypoint.distanceFromPrev && (
                    <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-gray-100 text-[11px] font-semibold text-gray-600 mb-2.5">
                      <Navigation className="w-3 h-3 text-emerald-600" />
                      <span>Tramo: {waypoint.distanceFromPrev} (~{waypoint.driveTimeFromPrev})</span>
                    </div>
                  )}

                  {/* Waypoint Card */}
                  <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-gray-950 text-white text-[10px] font-extrabold tracking-wider uppercase">
                          Día {waypoint.day}
                        </span>
                        <div className="flex items-center space-x-1 text-xs font-bold text-gray-500">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          <span>{waypoint.time}</span>
                        </div>
                      </div>

                      {waypoint.workFriendly && (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-xs border border-blue-200">
                          <Wifi className="w-3 h-3" />
                          <span>Punto para Chamba Matutina</span>
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                      {/* Waypoint Image */}
                      <div className="sm:col-span-4 h-36 rounded-xl overflow-hidden bg-gray-100 relative group/img">
                        <img
                          src={waypoint.image}
                          alt={waypoint.title}
                          className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-[10px] text-white font-medium">
                          Foto real
                        </div>
                      </div>

                      {/* Waypoint Details */}
                      <div className="sm:col-span-8 space-y-2">
                        <h3 className="text-base sm:text-lg font-black text-gray-950">
                          {waypoint.title}
                        </h3>

                        <div className="flex items-center space-x-1 text-xs text-emerald-700 font-semibold">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{waypoint.location}</span>
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {waypoint.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {waypoint.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded-md bg-gray-100 text-[11px] font-medium text-gray-600"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        {/* Tips & Cost */}
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 text-xs">
                          {waypoint.costEstimate ? (
                            <div className="flex items-center space-x-1 font-bold text-gray-900">
                              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Costo estimado: ${waypoint.costEstimate} MXN</span>
                            </div>
                          ) : (
                            <span className="text-gray-400">Acceso libre</span>
                          )}

                          <a
                            href={waypoint.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-xs font-bold text-gray-900 hover:text-emerald-600 transition-colors"
                          >
                            <span>Abrir en Google Maps</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        {/* Pro Tips Callout */}
                        {waypoint.tips && waypoint.tips.length > 0 && (
                          <div className="mt-2 p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/60 text-xs text-amber-900 flex items-start space-x-2">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold">Tip de local: </span>
                              <span>{waypoint.tips.join(' ')}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Bar */}
          <div className="p-4 bg-gray-50 border-t border-gray-200/80 flex items-center justify-between shrink-0">
            <span className="text-xs text-gray-500">
              Total de paradas: {route.itinerary.length} puntos verificados
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-black hover:bg-gray-800 text-white text-xs font-bold transition-colors"
            >
              Cerrar Itinerario
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

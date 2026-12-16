import React from 'react';
import type { RouteOption, TransportMode } from '../types/trip';
import { MapPin, Thermometer, Clock, Bike, Car, ArrowRight, DollarSign, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface RouteCardProps {
  route: RouteOption;
  transportMode: TransportMode;
  isSelected: boolean;
  onSelect: () => void;
  onOpenItinerary: () => void;
  onOpenBudget: () => void;
  onOpenMotoModal: () => void;
}

export const RouteCard: React.FC<RouteCardProps> = ({
  route,
  transportMode,
  isSelected,
  onSelect,
  onOpenItinerary,
  onOpenBudget,
  onOpenMotoModal,
}) => {
  const isMotoMode = transportMode === 'moto';
  const score = isMotoMode ? route.motoVsCar.motoScore : route.motoVsCar.carScore;
  const isRecommended = route.motoVsCar.recommendedMode === transportMode;

  // Approximate total budget per person with hotel option
  const avgCostPerPerson =
    Math.round(
      (isMotoMode ? route.budget.tolls.moto : route.budget.tolls.car) / 3 +
      (isMotoMode ? route.budget.fuelEstimate.moto : route.budget.fuelEstimate.car) / 3 +
      route.budget.lodgingPerPerson2Nights.hotel +
      route.budget.foodEstimatePerPerson +
      route.budget.activitiesPerPerson
    );

  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className={`group rounded-3xl bg-white border overflow-hidden shadow-2xs hover:shadow-lg transition-all ${
        isSelected
          ? 'border-gray-950 ring-2 ring-gray-950/10'
          : 'border-gray-200/90 hover:border-gray-300'
      }`}
    >
      {/* Top Image Banner with Badges */}
      <div className="relative h-60 sm:h-64 overflow-hidden bg-gray-100 cursor-pointer" onClick={onSelect}>
        <img
          src={route.heroImage}
          alt={route.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-black/70 backdrop-blur-md text-white border border-white/10">
            Ruta {route.number} de 5
          </span>

          <span
            className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border flex items-center space-x-1.5 shadow-xs ${
              isRecommended
                ? 'bg-emerald-500/90 text-white border-emerald-400'
                : 'bg-white/85 text-gray-900 border-white/60'
            }`}
          >
            {isRecommended && <ShieldCheck className="w-3.5 h-3.5" />}
            <span>
              {route.motoVsCar.recommendedMode === 'moto' ? 'Top en Moto 🏍️' : 'Mejor en Coche 🚙'}
            </span>
          </span>
        </div>

        {/* Bottom Title on Image */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
          <div className="flex items-center space-x-1 text-xs text-emerald-300 font-semibold mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{route.destination}, {route.state}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight text-white drop-shadow-xs">
            {route.title}
          </h2>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 sm:p-6 space-y-4">
        {/* Tagline */}
        <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
          {route.tagline}
        </p>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-2 border-y border-gray-100 text-xs">
          {/* Weather */}
          <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
            <div className="flex items-center space-x-1 text-gray-400 font-medium mb-1">
              <Thermometer className="w-3.5 h-3.5 text-amber-500" />
              <span>Clima</span>
            </div>
            <span className="font-bold text-gray-900">{route.weatherSummary.dayTemp}</span>
            <span className="text-[10px] text-gray-500">Noche: {route.weatherSummary.nightTemp}</span>
          </div>

          {/* Drive Time */}
          <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
            <div className="flex items-center space-x-1 text-gray-400 font-medium mb-1">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              <span>Traslado</span>
            </div>
            <span className="font-bold text-gray-900">~{route.logistics.patricioOrigin.drivingTime.split('–')[0]}</span>
            <span className="text-[10px] text-gray-500">desde Cocoyoc</span>
          </div>

          {/* Moto vs Car Score */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              onOpenMotoModal();
            }}
            className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100/80 flex flex-col justify-between cursor-pointer hover:bg-emerald-100/70 transition-colors"
            title="Click para ver análisis técnico"
          >
            <div className="flex items-center space-x-1 text-emerald-700 font-semibold mb-1">
              {isMotoMode ? <Bike className="w-3.5 h-3.5" /> : <Car className="w-3.5 h-3.5" />}
              <span>Score {isMotoMode ? 'Moto' : 'Coche'}</span>
            </div>
            <span className="font-black text-emerald-900 text-sm">{score}/100</span>
            <span className="text-[10px] text-emerald-700 underline font-medium">Ver detalles</span>
          </div>

          {/* Budget Estimate */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              onOpenBudget();
            }}
            className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 flex flex-col justify-between cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center space-x-1 text-gray-400 font-medium mb-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              <span>Presupuesto</span>
            </div>
            <span className="font-black text-gray-900">${avgCostPerPerson.toLocaleString()} MXN</span>
            <span className="text-[10px] text-gray-500">por persona total</span>
          </div>
        </div>

        {/* Meeting Point Box */}
        <div className="p-3 rounded-2xl bg-gray-50/80 border border-gray-200/60 text-xs flex items-start space-x-2.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
          <div className="flex-1 min-w-0">
            <span className="font-bold text-gray-900">Punto de Encuentro 8:00–8:30 AM: </span>
            <span className="text-gray-600">{route.logistics.meetingPoint.name}</span>
          </div>
        </div>

        {/* Action Buttons (Wanderlog & Cotización) */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
          <button
            onClick={onOpenItinerary}
            className="w-full sm:flex-1 py-3 px-4 rounded-2xl bg-black hover:bg-gray-800 text-white text-xs font-bold flex items-center justify-center space-x-2 shadow-xs transition-all"
          >
            <span>Itinerario Día por Día</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenBudget}
            className="w-full sm:w-auto py-3 px-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition-all"
          >
            Cotización & Casetas
          </button>
        </div>
      </div>
    </motion.div>
  );
};

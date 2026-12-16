import React from 'react';
import type { RouteOption, OriginPoint, TransportMode } from '../types/trip';
import { Clock, MapPin, Bike, Car, Wifi, ArrowUpRight, Thermometer } from 'lucide-react';

interface DestinationCardProps {
  route: RouteOption;
  origin: OriginPoint;
  transportMode: TransportMode;
  onSelect: () => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  route,
  origin,
  transportMode,
  onSelect,
}) => {
  const isCocoyoc = origin === 'cocoyoc';
  const isInterlomas = origin === 'interlomas';

  const logistics = isCocoyoc
    ? route.logistics.cocoyoc
    : isInterlomas
    ? route.logistics.interlomas
    : {
        drivingTime: `${route.logistics.interlomas.drivingTime} (CDMX) / ${route.logistics.cocoyoc.drivingTime} (Cocoyoc)`,
        distanceKm: Math.round((route.logistics.interlomas.distanceKm + route.logistics.cocoyoc.distanceKm) / 2),
        tollsOneWayCar: Math.round((route.logistics.interlomas.tollsOneWayCar + route.logistics.cocoyoc.tollsOneWayCar) / 2),
        tollsOneWayMoto: Math.round((route.logistics.interlomas.tollsOneWayMoto + route.logistics.cocoyoc.tollsOneWayMoto) / 2),
        fuelRoundtripCar: Math.round((route.logistics.interlomas.fuelRoundtripCar + route.logistics.cocoyoc.fuelRoundtripCar) / 2),
        fuelRoundtripMoto: Math.round((route.logistics.interlomas.fuelRoundtripMoto + route.logistics.cocoyoc.fuelRoundtripMoto) / 2),
      };

  const isMotoRec = route.motoVsCar.recommendedMode === 'moto';
  const tollsRound = (transportMode === 'moto' ? logistics.tollsOneWayMoto : logistics.tollsOneWayCar) * 2;
  const fuelRound = transportMode === 'moto' ? logistics.fuelRoundtripMoto : logistics.fuelRoundtripCar;
  
  const totalEstPerPerson = Math.round(
    route.costBaseline.hotel2NightsAvgPerPerson +
    route.costBaseline.food3DaysPerPerson +
    route.costBaseline.activitiesAvgPerPerson +
    (tollsRound + fuelRound) / 3
  );

  const starlink = route.workFriendlySummary.hasStarlink;

  return (
    <div
      onClick={onSelect}
      className="group relative bg-white rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-2xl hover:border-stone-400 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col transform hover:-translate-y-1"
    >
      {/* Visual Image Header */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-900">
        <img
          src={route.heroImage}
          alt={route.destination}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        {/* Gradients for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center space-x-2">
            <span className="w-8 h-8 rounded-xl bg-stone-950/80 backdrop-blur-md text-stone-100 font-mono font-black text-xs flex items-center justify-center border border-white/20">
              0{route.number}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-stone-950/70 backdrop-blur-md text-stone-200 text-[11px] font-semibold border border-white/10">
              {route.state}
            </span>
          </div>

          <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-stone-950/70 backdrop-blur-md text-white text-[11px] font-semibold border border-white/10">
            <Thermometer className="w-3.5 h-3.5 text-amber-400" />
            <span>{route.weatherSummary.dayTemp.split('–')[0].trim()}</span>
          </div>
        </div>

        {/* Bottom Image Info */}
        <div className="absolute bottom-4 left-4 right-4 text-white z-10">
          <p className="text-[11px] uppercase tracking-wider font-bold text-emerald-400 mb-1">
            {route.vibe.split(',')[0]}
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
            {route.destination}
          </h3>
        </div>
      </div>

      {/* Card Content & Options Preview */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5 bg-white">
        {/* Subtitle / Tagline */}
        <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed">
          {route.tagline}
        </p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
          {/* Drive Time from Current Origin */}
          <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1">
            <div className="flex items-center space-x-1.5 text-stone-500 font-medium text-[11px]">
              <Clock className="w-3.5 h-3.5 text-stone-700" />
              <span>{isCocoyoc ? 'Desde Cocoyoc' : isInterlomas ? 'Desde Interlomas' : 'Punto Medio'}</span>
            </div>
            <p className="font-extrabold text-stone-950 text-sm">
              {logistics.drivingTime}
            </p>
            <p className="text-[10px] text-stone-400 font-mono">
              {logistics.distanceKm} km por cuota
            </p>
          </div>

          {/* Vehicle Suitability */}
          <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1">
            <div className="flex items-center space-x-1.5 text-stone-500 font-medium text-[11px]">
              {isMotoRec ? <Bike className="w-3.5 h-3.5 text-emerald-600" /> : <Car className="w-3.5 h-3.5 text-stone-700" />}
              <span>Veredicto</span>
            </div>
            <p className="font-extrabold text-stone-950 text-sm truncate">
              {isMotoRec ? 'Pista Top Moto' : 'Coche / Camioneta'}
            </p>
            <p className="text-[10px] text-emerald-700 font-bold">
              Score {isMotoRec ? route.motoVsCar.motoScore : route.motoVsCar.carScore}/100
            </p>
          </div>
        </div>

        {/* Highlights Pills */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
            Opciones principales:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {route.options.mustDoHighlights.slice(0, 3).map((opt) => (
              <span
                key={opt.id}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 font-medium border border-stone-200/60"
              >
                {opt.title.split('(')[0].trim()}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom CTA & Price */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between mt-auto">
          <div>
            <span className="text-[10px] text-stone-400 uppercase font-semibold block">
              Costo Est. / Persona
            </span>
            <span className="text-base font-black text-stone-950">
              ${totalEstPerPerson.toLocaleString()} <span className="text-xs font-normal text-stone-500">MXN</span>
            </span>
          </div>

          <div className="flex items-center space-x-1 text-xs font-bold text-stone-950 group-hover:text-emerald-700 transition-colors bg-stone-100 group-hover:bg-emerald-50 px-3.5 py-2 rounded-xl border border-stone-200/80 group-hover:border-emerald-200">
            <span>Ver Expediente</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};

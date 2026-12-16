import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Thermometer,
  Car,
  Bike,
  Wifi,
  ExternalLink,
  ShieldCheck,
  DollarSign,
  Utensils,
  Home,
  Compass,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { RouteOption, OriginPoint, TransportMode } from '../types/trip';

interface DestinationDossierProps {
  route: RouteOption;
  origin: OriginPoint;
  transportMode: TransportMode;
}

export const DestinationDossier: React.FC<DestinationDossierProps> = ({
  route,
  origin,
  transportMode,
}) => {
  const [activeTab, setActiveTab] = useState<'highlights' | 'lodging' | 'gastronomy' | 'motoCar' | 'budget'>('highlights');
  const [isExpanded, setIsExpanded] = useState(true);

  // Dynamic Logistics according to origin
  const isInterlomas = origin === 'interlomas';
  const isCocoyoc = origin === 'cocoyoc';
  const isDual = origin === 'dual';

  const logistics = isCocoyoc
    ? route.logistics.cocoyoc
    : isInterlomas
    ? route.logistics.interlomas
    : {
        // Dual: average distance / specific meeting point
        distanceKm: Math.round((route.logistics.interlomas.distanceKm + route.logistics.cocoyoc.distanceKm) / 2),
        drivingTime: `${route.logistics.interlomas.drivingTime} (CDMX) / ${route.logistics.cocoyoc.drivingTime} (Cocoyoc)`,
        routeSummary: `Punto de encuentro: ${route.logistics.dualConvergencia.meetingPointName} (${route.logistics.dualConvergencia.estimatedHour})`,
        tollsOneWayCar: Math.round((route.logistics.interlomas.tollsOneWayCar + route.logistics.cocoyoc.tollsOneWayCar) / 2),
        tollsOneWayMoto: Math.round((route.logistics.interlomas.tollsOneWayMoto + route.logistics.cocoyoc.tollsOneWayMoto) / 2),
        fuelRoundtripCar: Math.round((route.logistics.interlomas.fuelRoundtripCar + route.logistics.cocoyoc.fuelRoundtripCar) / 2),
        fuelRoundtripMoto: Math.round((route.logistics.interlomas.fuelRoundtripMoto + route.logistics.cocoyoc.fuelRoundtripMoto) / 2),
      };

  const tollsRoundtrip =
    (transportMode === 'moto' ? logistics.tollsOneWayMoto : logistics.tollsOneWayCar) * 2;

  const fuelRoundtrip =
    transportMode === 'moto' ? logistics.fuelRoundtripMoto : logistics.fuelRoundtripCar;

  // Real Cost Calculations (for 3 people, 3 days / 2 nights)
  const numTravelers = 3;
  const lodgingCostPerPerson = route.costBaseline.hotel2NightsAvgPerPerson;
  const foodCostPerPerson = route.costBaseline.food3DaysPerPerson;
  const activitiesCostPerPerson = route.costBaseline.activitiesAvgPerPerson;
  const transportPerPerson = Math.round((tollsRoundtrip + fuelRoundtrip) / numTravelers);

  const totalPerPerson =
    lodgingCostPerPerson + foodCostPerPerson + activitiesCostPerPerson + transportPerPerson;

  const totalGroup = totalPerPerson * numTravelers;

  // Moto vs Car verdict
  const motoScore = route.motoVsCar.motoScore;
  const carScore = route.motoVsCar.carScore;
  const recommendedMode = route.motoVsCar.recommendedMode;

  return (
    <article className="rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-sm transition-all duration-300">
      {/* Destination Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-stone-200/80">
        {/* Left: Image with Real Vibe */}
        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[320px] overflow-hidden bg-stone-900 group">
          <img
            src={route.heroImage}
            alt={route.destination}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.92]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />

          {/* Badges on Image */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-white text-xs font-bold border border-white/10">
              Ruta {route.number}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-stone-900 text-xs font-bold shadow-xs">
              {route.state}
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
            <div className="flex items-center space-x-2 text-xs text-stone-200 font-medium">
              <Thermometer className="w-3.5 h-3.5 text-amber-300" />
              <span>{route.weatherSummary.dayTemp} · {route.weatherSummary.condition}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              {route.destination}
            </h2>
            <p className="text-xs text-stone-300 line-clamp-1">
              {route.tagline}
            </p>
          </div>
        </div>

        {/* Right: Key Facts, Origins & Moto vs Car Quick Scorecard */}
        <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5 bg-[#fcfbf9]/50">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                {route.subtitle}
              </p>
              {route.workFriendlySummary.hasStarlink ? (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200">
                  <Wifi className="w-3 h-3 text-emerald-600" />
                  <span>Starlink Verificado</span>
                </span>
              ) : (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 text-[11px] font-semibold border border-stone-200">
                  <Wifi className="w-3 h-3 text-stone-500" />
                  <span>Wi-Fi 35+ Mbps</span>
                </span>
              )}
            </div>

            {/* Logistics & Timing metrics row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/80 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">Distancia</span>
                <p className="font-extrabold text-stone-900 mt-0.5 text-sm">{logistics.distanceKm} km</p>
                <span className="text-[10px] text-stone-500">solo ida</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">Tiempo de Manejo</span>
                <p className="font-extrabold text-stone-900 mt-0.5 text-sm">{logistics.drivingTime}</p>
                <span className="text-[10px] text-stone-500">estimado</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">Casetas I/V</span>
                <p className="font-extrabold text-stone-900 mt-0.5 text-sm">${tollsRoundtrip} MXN</p>
                <span className="text-[10px] text-stone-500">{transportMode === 'moto' ? 'Tarifa Moto (50%)' : 'Tarifa Coche'}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">Costo Estimado</span>
                <p className="font-extrabold text-emerald-700 mt-0.5 text-sm">~${totalPerPerson.toLocaleString()} MXN</p>
                <span className="text-[10px] text-stone-500">por persona total</span>
              </div>
            </div>

            {/* Highway Route Summary */}
            <div className="p-3 rounded-xl bg-stone-100/70 border border-stone-200/60 text-xs text-stone-700 flex items-start space-x-2">
              <Compass className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-stone-900">Trazo carretero: </span>
                <span>{logistics.routeSummary}</span>
              </div>
            </div>

            {/* Moto vs Car Verdict Badge */}
            <div className="p-3.5 rounded-2xl bg-stone-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
                    ¿Coche o Moto?
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                    recommendedMode === 'moto' ? 'bg-blue-500 text-white' : 'bg-emerald-500 text-white'
                  }`}>
                    {recommendedMode === 'moto' ? '🏆 Ideal en Moto' : '🚙 Mejor en Coche / SUV'}
                  </span>
                </div>
                <p className="text-stone-300 text-xs leading-relaxed">
                  {route.motoVsCar.verdictSummary}
                </p>
              </div>

              <div className="flex items-center space-x-3 shrink-0 self-end sm:self-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800">
                <div className="text-center">
                  <span className="text-[10px] text-stone-400 uppercase block">Coche</span>
                  <span className="text-sm font-black text-white">{carScore}/100</span>
                </div>
                <div className="h-6 w-px bg-stone-800" />
                <div className="text-center">
                  <span className="text-[10px] text-stone-400 uppercase block">Moto</span>
                  <span className="text-sm font-black text-blue-400">{motoScore}/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curated Options Tabs (KISS - Opciones, no itinerario cerrado) */}
      <div className="p-6 sm:p-7 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-stone-200/80 pb-3 gap-2 overflow-x-auto scrollbar-none">
          <div className="flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveTab('highlights')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'highlights'
                  ? 'bg-stone-900 text-white shadow-2xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              🏔️ Qué Hacer ({route.options.mustDoHighlights.length})
            </button>

            <button
              onClick={() => setActiveTab('lodging')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'lodging'
                  ? 'bg-stone-900 text-white shadow-2xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              🏨 Dónde Dormir & Wi-Fi
            </button>

            <button
              onClick={() => setActiveTab('gastronomy')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'gastronomy'
                  ? 'bg-stone-900 text-white shadow-2xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              🍲 Qué y Dónde Comer
            </button>

            <button
              onClick={() => setActiveTab('budget')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'budget'
                  ? 'bg-stone-900 text-white shadow-2xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              💰 Cotización Real MXN
            </button>

            <button
              onClick={() => setActiveTab('motoCar')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'motoCar'
                  ? 'bg-stone-900 text-white shadow-2xs'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              🏍️ Análisis Coche vs Moto
            </button>
          </div>
        </div>

        {/* Tab 1: Highlights & Must-Do Activities */}
        {activeTab === 'highlights' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-in fade-in">
            {route.options.mustDoHighlights.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-stone-200/80 bg-[#fbfbfa] overflow-hidden flex flex-col justify-between hover:border-stone-300 transition-all"
              >
                <div className="relative h-44 overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md bg-stone-950/80 text-white text-[10px] font-bold backdrop-blur-xs">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="px-2 py-0.5 rounded-md bg-white/90 text-stone-900 text-[11px] font-extrabold shadow-2xs">
                      ~${item.costEstimate} MXN
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-stone-400 font-semibold mb-1">
                      <span>Duración: {item.duration}</span>
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.highlightNote && (
                    <div className="mt-3 p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/60 text-[11px] text-amber-900 font-medium">
                      💡 {item.highlightNote}
                    </div>
                  )}

                  <div className="pt-2">
                    <a
                      href={item.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-[11px] font-bold text-stone-800 hover:text-stone-950"
                    >
                      <span>Abrir ubicación en Google Maps</span>
                      <ExternalLink className="w-3 h-3 text-stone-400" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Lodgings & Starlink Work setup */}
        {activeTab === 'lodging' && (
          <div className="space-y-5 animate-in fade-in">
            {/* Work connectivity summary banner */}
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Wifi className="w-4 h-4 text-emerald-700" />
                  <span className="font-bold text-emerald-950">
                    Conectividad para la chamba de Patricio (8:30 AM – 1:30 PM):
                  </span>
                </div>
                <p className="text-emerald-800 text-xs">
                  {route.workFriendlySummary.scheduleFitNote}
                </p>
              </div>
              <div className="shrink-0 px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-emerald-900 font-bold text-xs">
                {route.workFriendlySummary.speedMbps}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {route.options.lodgings.map((lodging) => (
                <div
                  key={lodging.id}
                  className="rounded-2xl border border-stone-200/80 bg-white p-5 space-y-4 hover:border-stone-300 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-stone-400">
                        {lodging.type}
                      </span>
                      <h4 className="text-base font-bold text-stone-950">{lodging.name}</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-stone-900">
                        ${lodging.pricePerNightTotal} MXN
                      </span>
                      <span className="block text-[10px] text-stone-400">noche total (para los 3)</span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    {lodging.description}
                  </p>

                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/60 text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-stone-700">
                      <span className="font-semibold">Velocidad Wi-Fi:</span>
                      <span className="font-bold text-stone-950">{lodging.wifiSpeed}</span>
                    </div>
                    <div className="flex items-center justify-between text-stone-700">
                      <span className="font-semibold">Apto para videollamadas:</span>
                      <span className="font-bold text-emerald-700">★★★★★ ({lodging.workFriendlyRating}/5)</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {lodging.amenities.map((a, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md bg-stone-100 text-stone-700 text-[11px] font-medium"
                      >
                        {a}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-500">
                    💡 <strong>Tip de reserva:</strong> {lodging.bookingTip}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Gastronomy */}
        {activeTab === 'gastronomy' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-in fade-in">
            {route.options.gastronomy.map((dish, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200/80 bg-white p-5 space-y-3 hover:border-stone-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-bold text-stone-400 uppercase">
                      Especialidad Local
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-900 font-extrabold text-xs">
                      ~${dish.avgPriceMXN} MXN
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-stone-950 leading-snug">
                    {dish.name}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span className="font-medium">📍 Dónde probarlo:</span>
                  <span className="font-bold text-stone-800">{dish.spot}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Real Budget Breakdown */}
        {activeTab === 'budget' && (
          <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
              <div>
                <h4 className="text-base font-extrabold text-stone-950">
                  Cotización Real Desglosada (3 Personas · 3 Días / 2 Noches)
                </h4>
                <p className="text-xs text-stone-500 mt-0.5">
                  Calculado para salida desde{' '}
                  <strong>
                    {isInterlomas ? 'Interlomas (CDMX)' : isCocoyoc ? 'Hacienda Cocoyoc' : 'Esquema Bipunto'}
                  </strong>{' '}
                  en <strong>{transportMode === 'car' ? 'Coche / Camioneta' : 'Motocicleta'}</strong>.
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-stone-400 uppercase font-bold block">Total p/p</span>
                <span className="text-2xl font-black text-emerald-700">
                  ${totalPerPerson.toLocaleString()} MXN
                </span>
              </div>
            </div>

            {/* Cost Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1">
                <span className="text-stone-400 font-semibold uppercase text-[10px]">1. Casetas I/V</span>
                <p className="text-base font-bold text-stone-900">${tollsRoundtrip} MXN</p>
                <p className="text-[11px] text-stone-500">
                  ${Math.round(tollsRoundtrip / 3)} MXN por persona
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1">
                <span className="text-stone-400 font-semibold uppercase text-[10px]">2. Gasolina I/V</span>
                <p className="text-base font-bold text-stone-900">${fuelRoundtrip} MXN</p>
                <p className="text-[11px] text-stone-500">
                  ${Math.round(fuelRoundtrip / 3)} MXN por persona
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1">
                <span className="text-stone-400 font-semibold uppercase text-[10px]">3. Hospedaje (2 noches)</span>
                <p className="text-base font-bold text-stone-900">${lodgingCostPerPerson} MXN</p>
                <p className="text-[11px] text-stone-500">promedio hotel/cabaña p/p</p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1">
                <span className="text-stone-400 font-semibold uppercase text-[10px]">4. Alimentos (3 días)</span>
                <p className="text-base font-bold text-stone-900">${foodCostPerPerson} MXN</p>
                <p className="text-[11px] text-stone-500">3 comidas diarias p/p</p>
              </div>
            </div>

            {/* Summary Box */}
            <div className="p-4 rounded-xl bg-stone-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-white text-sm">Gasto Total del Grupo (3 personas):</span>
                <p className="text-stone-400 text-xs">
                  Incluye casetas completas, tanque de gasolina lleno, hospedaje de 2 noches y comidas para los 3.
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xl font-black text-emerald-400">${totalGroup.toLocaleString()} MXN</span>
                <span className="block text-[10px] text-stone-400">(${(totalGroup / 3).toFixed(0)} MXN cada uno)</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Moto vs Car Technical Deep Dive */}
        {activeTab === 'motoCar' && (
          <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-5 text-xs animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-200">
              <h4 className="text-sm font-bold text-stone-950">
                Evaluación Técnica de Pavimento y Condiciones para {route.destination}
              </h4>
              <span className="text-stone-500 text-[11px]">
                Asfalto: {route.motoVsCar.asphaltCondition.score}/5 · Curvas: {route.motoVsCar.curvesAndTechnicality.level}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pros / Cons Moto */}
              <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-2.5">
                <div className="flex items-center space-x-1.5 font-bold text-blue-900">
                  <Bike className="w-4 h-4 text-blue-600" />
                  <span>En Motocicleta (Score: {motoScore}/100)</span>
                </div>
                <ul className="space-y-1.5 text-stone-600 text-xs">
                  {route.motoVsCar.prosMoto.map((pro, i) => (
                    <li key={i} className="flex items-start space-x-1.5">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                  {route.motoVsCar.consMoto.map((con, i) => (
                    <li key={i} className="flex items-start space-x-1.5">
                      <span className="text-amber-600 font-bold shrink-0">⚠</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pros / Cons Car */}
              <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-2.5">
                <div className="flex items-center space-x-1.5 font-bold text-stone-900">
                  <Car className="w-4 h-4 text-stone-700" />
                  <span>En Coche / Camioneta (Score: {carScore}/100)</span>
                </div>
                <ul className="space-y-1.5 text-stone-600 text-xs">
                  {route.motoVsCar.prosCar.map((pro, i) => (
                    <li key={i} className="flex items-start space-x-1.5">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                  {route.motoVsCar.consCar.map((con, i) => (
                    <li key={i} className="flex items-start space-x-1.5">
                      <span className="text-stone-400 font-bold shrink-0">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Laptop & Work Gear Alert */}
            <div className="p-3.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-700 space-y-1">
              <span className="font-bold text-stone-900">Seguridad para laptops y monitores de trabajo:</span>
              <p className="text-stone-600">
                {route.motoVsCar.cargoAndWorkSuitability.laptopProtection}
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

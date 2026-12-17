import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Thermometer,
  Car,
  Bike,
  Wifi,
  DollarSign,
  Utensils,
  Home,
  Compass,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Check,
  AlertTriangle,
  Sun,
  Sparkles,
} from 'lucide-react';
import type { RouteOption, OriginPoint, TransportMode } from '../types/trip';
import { InteractivePhotoCard } from './InteractivePhotoCard';

interface DestinationDetailViewProps {
  route: RouteOption;
  origin: OriginPoint;
  setOrigin: (origin: OriginPoint) => void;
  transportMode: TransportMode;
  setTransportMode: (mode: TransportMode) => void;
  onBack: () => void;
  onNextRoute: () => void;
  onPrevRoute: () => void;
  currentIndex: number;
  totalRoutes: number;
}

export const DestinationDetailView: React.FC<DestinationDetailViewProps> = ({
  route,
  origin,
  setOrigin,
  transportMode,
  setTransportMode,
  onBack,
  onNextRoute,
  onPrevRoute,
  currentIndex,
  totalRoutes,
}) => {
  const [activeTab, setActiveTab] = useState<'highlights' | 'lodging' | 'gastronomy' | 'budget' | 'motoCar'>('lodging');

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      } else if (e.key === 'ArrowRight') {
        onNextRoute();
      } else if (e.key === 'ArrowLeft') {
        onPrevRoute();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack, onNextRoute, onPrevRoute]);

  // Dynamic Logistics according to origin
  const isCocoyoc = origin === 'cocoyoc';
  const isInterlomas = origin === 'interlomas';

  const logistics = isCocoyoc
    ? route.logistics.cocoyoc
    : isInterlomas
    ? route.logistics.interlomas
    : {
        distanceKm: Math.round((route.logistics.interlomas.distanceKm + route.logistics.cocoyoc.distanceKm) / 2),
        drivingTime: `${route.logistics.interlomas.drivingTime} (CDMX) / ${route.logistics.cocoyoc.drivingTime} (Cocoyoc)`,
        routeSummary: `Convergencia: ${route.logistics.dualConvergencia.meetingPointName} (${route.logistics.dualConvergencia.estimatedHour})`,
        tollsOneWayCar: Math.round((route.logistics.interlomas.tollsOneWayCar + route.logistics.cocoyoc.tollsOneWayCar) / 2),
        tollsOneWayMoto: Math.round((route.logistics.interlomas.tollsOneWayMoto + route.logistics.cocoyoc.tollsOneWayMoto) / 2),
        fuelRoundtripCar: Math.round((route.logistics.interlomas.fuelRoundtripCar + route.logistics.cocoyoc.fuelRoundtripCar) / 2),
        fuelRoundtripMoto: Math.round((route.logistics.interlomas.fuelRoundtripMoto + route.logistics.cocoyoc.fuelRoundtripMoto) / 2),
      };

  const tollsRoundtrip =
    (transportMode === 'moto' ? logistics.tollsOneWayMoto : logistics.tollsOneWayCar) * 2;

  const fuelRoundtrip =
    transportMode === 'moto' ? logistics.fuelRoundtripMoto : logistics.fuelRoundtripCar;

  const totalTransportation = tollsRoundtrip + fuelRoundtrip;
  const transportationPerPerson = Math.round(totalTransportation / 3);

  const totalPerPerson =
    route.costBaseline.hotel2NightsAvgPerPerson +
    route.costBaseline.food3DaysPerPerson +
    route.costBaseline.activitiesAvgPerPerson +
    transportationPerPerson;

  const groupTotal = totalPerPerson * 3;
  const recommendedMode = route.motoVsCar.recommendedMode;

  return (
    <div className="min-h-screen bg-[#fbfbfa] text-stone-900 pb-20 animate-in fade-in duration-300">
      {/* Sub-Navigation Bar docked right below sticky header with immediate tabs visible without scrolling */}
      <div className="sticky top-16 z-30 bg-[#fbfbfa]/95 backdrop-blur-md border-b border-stone-200/90 shadow-2xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          {/* Top Row: Back | Destination Index & Title | Prev & Next */}
          <div className="h-11 flex items-center justify-between gap-2 border-b border-stone-200/60">
            {/* Back Button */}
            <button
              onClick={onBack}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-200 text-stone-900 text-xs font-bold transition-all shadow-2xs cursor-pointer group shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span className="hidden xs:inline">Volver a</span>
              <span>5 Destinos</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-stone-100 text-stone-500 rounded border border-stone-200 ml-1">
                ESC
              </kbd>
            </button>

            {/* Destination Index & Title */}
            <div className="flex items-center space-x-2 text-xs min-w-0">
              <span className="font-mono text-stone-400 font-bold text-[11px] shrink-0">
                0{currentIndex + 1} / 0{totalRoutes}
              </span>
              <span className="font-extrabold text-stone-950 truncate max-w-[130px] sm:max-w-xs md:max-w-md">
                {route.destination}
              </span>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center space-x-1 shrink-0">
              <button
                onClick={onPrevRoute}
                className="p-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 transition-colors cursor-pointer"
                title="Destino Anterior (Flecha Izquierda)"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onNextRoute}
                className="p-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 transition-colors cursor-pointer"
                title="Siguiente Destino (Flecha Derecha)"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Section Tabs - VISIBLE IMMEDIATELY AT THE TOP WITHOUT SCROLLING */}
          <div className="py-2 flex items-center space-x-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'lodging', label: 'Dónde Dormir', icon: Home, count: route.options.lodgings.length },
              { id: 'gastronomy', label: 'Qué Comer', icon: Utensils, count: route.options.gastronomy.length },
              { id: 'budget', label: 'Presupuesto Real', icon: DollarSign },
              { id: 'highlights', label: 'Qué Hacer', icon: Compass, count: route.options.mustDoHighlights.length },
              { id: 'motoCar', label: 'Coche vs Moto', icon: recommendedMode === 'moto' ? Bike : Car },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-stone-950 text-white shadow-xs font-bold'
                      : 'bg-white hover:bg-stone-100 text-stone-600 border border-stone-200/80 hover:text-stone-950'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-stone-400'}`} strokeWidth={1.5} />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className={`text-[10px] font-mono px-1 py-0.2 rounded-sm ${isActive ? 'bg-stone-800 text-emerald-300' : 'bg-stone-100 text-stone-500'}`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Destination Hero Banner (Streamlined) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-stone-950 text-white min-h-[200px] sm:min-h-[250px] flex flex-col justify-between p-4 sm:p-7 shadow-xl border border-stone-800">
          <img
            src={route.heroImage}
            alt={route.destination}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-35 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/65 to-transparent" />

          {/* Top Pill Badges */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md text-stone-200 text-xs font-mono font-bold border border-white/15">
                Ruta 0{route.number}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                {route.state}
              </span>
            </div>

            {/* Quick Origin & Vehicle Switcher */}
            <div className="flex items-center space-x-1.5 bg-stone-900/80 backdrop-blur-md p-1 rounded-xl border border-white/10 text-xs">
              <button
                onClick={() => setOrigin(origin === 'interlomas' ? 'cocoyoc' : 'interlomas')}
                className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer flex items-center space-x-1"
              >
                <MapPin className="w-3 h-3 text-stone-300" />
                <span>Desde {isCocoyoc ? 'Cocoyoc' : 'Interlomas'}</span>
              </button>

              <button
                onClick={() => setTransportMode(transportMode === 'car' ? 'moto' : 'car')}
                className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer flex items-center space-x-1"
              >
                {transportMode === 'moto' ? <Bike className="w-3 h-3" /> : <Car className="w-3 h-3" />}
                <span className="capitalize">{transportMode === 'moto' ? 'Moto' : 'Coche'}</span>
              </button>
            </div>
          </div>

          {/* Main Hero Content */}
          <div className="relative z-10 space-y-1.5 max-w-3xl pt-4 sm:pt-6">
            <p className="text-[11px] sm:text-xs uppercase tracking-widest text-emerald-400 font-bold">
              {route.subtitle}
            </p>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif tracking-tight text-white leading-tight font-normal">
              {route.destination}
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-normal line-clamp-2 sm:line-clamp-none">
              {route.tagline}
            </p>
          </div>

          {/* Bottom Stats Grid */}
          <div className="relative z-10 pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs border-t border-white/10 mt-4">
            <div className="p-2 sm:p-2.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Tiempo de Traslado</span>
              <span className="font-extrabold text-white text-xs sm:text-sm">{logistics.drivingTime}</span>
              <span className="text-[10px] text-stone-400 block">{logistics.distanceKm} km</span>
            </div>

            <div className="p-2 sm:p-2.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Casetas + Gasolina I/V</span>
              <span className="font-extrabold text-white text-xs sm:text-sm">${totalTransportation.toLocaleString()} MXN</span>
              <span className="text-[10px] text-stone-400 block">${transportationPerPerson.toLocaleString()} / pers</span>
            </div>

            <div className="p-2 sm:p-2.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Wi-Fi Matutino</span>
              <span className="font-extrabold text-white text-xs sm:text-sm">{route.workFriendlySummary.speedMbps}</span>
              <span className="text-[10px] text-stone-300 flex items-center space-x-1 mt-0.5 truncate">
                <Wifi className="w-2.5 h-2.5 text-stone-300 shrink-0" strokeWidth={1.5} />
                <span className="truncate">{route.workFriendlySummary.hasStarlink ? 'Starlink 180 Mbps' : 'Apto para trabajo'}</span>
              </span>
            </div>

            <div className="p-2 sm:p-2.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Presupuesto Estimado</span>
              <span className="font-extrabold text-emerald-400 text-xs sm:text-sm">${totalPerPerson.toLocaleString()} MXN</span>
              <span className="text-[10px] text-stone-400 block">Grupo: ${groupTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* TAB 1: HIGHLIGHTS */}
        {activeTab === 'highlights' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-stone-950 tracking-tight">
                  Opciones Principales en {route.destination}
                </h3>
                <p className="text-xs text-stone-500">
                  Elige las que más se acomoden al ritmo del grupo. Sin horarios forzados.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {route.options.mustDoHighlights.map((hl) => (
                <div
                  key={hl.id}
                  className="rounded-3xl bg-white border border-stone-200/90 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
                >
                  <InteractivePhotoCard
                    images={hl.gallery && hl.gallery.length > 0 ? hl.gallery : [hl.image]}
                    alt={hl.title}
                    badge={hl.category}
                    heightClass="h-52"
                  />

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-stone-500 font-medium">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-stone-400" />
                          <span>{hl.duration}</span>
                        </span>
                        <span className="font-extrabold text-stone-900 bg-stone-100 px-2.5 py-0.5 rounded-full text-xs">
                          {hl.costEstimate === 0 ? 'Acceso Libre' : `$${hl.costEstimate} MXN`}
                        </span>
                      </div>

                      <h4 className="font-extrabold text-lg text-stone-950 leading-snug tracking-tight">
                        {hl.title}
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {hl.description}
                      </p>
                    </div>

                    {/* Rich Visual Details for What to Expect, Best Time & Gear */}
                    <div className="space-y-2 pt-1 text-[11px]">
                      {hl.whatToExpect && (
                        <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/60 text-stone-700 flex items-start space-x-2">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-stone-900">Qué esperar: </span>
                            <span>{hl.whatToExpect}</span>
                          </div>
                        </div>
                      )}

                      {hl.bestTime && (
                        <div className="p-2 rounded-xl bg-stone-50/80 border border-stone-200/50 text-stone-600 flex items-center space-x-2">
                          <Sun className="w-3 h-3 text-amber-500 shrink-0" />
                          <div>
                            <span className="font-semibold text-stone-800">Mejor horario: </span>
                            <span>{hl.bestTime}</span>
                          </div>
                        </div>
                      )}

                      {hl.gearNeeded && (
                        <div className="p-2 rounded-xl bg-stone-50/80 border border-stone-200/50 text-stone-600 flex items-center space-x-2">
                          <CheckCircle2 className="w-3 h-3 text-sky-600 shrink-0" />
                          <div>
                            <span className="font-semibold text-stone-800">Equipo sugerido: </span>
                            <span>{hl.gearNeeded}</span>
                          </div>
                        </div>
                      )}

                      {hl.highlightNote && !hl.whatToExpect && (
                        <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/60 text-stone-700">
                          <span className="font-bold text-stone-900">Tip: </span>
                          <span>{hl.highlightNote}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-[11px] text-stone-400 font-medium">Fotos reales verificadas</span>
                      <a
                        href={hl.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs font-bold text-stone-900 hover:text-emerald-700 transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Abrir en Google Maps</span>
                        <ExternalLink className="w-3 h-3 text-stone-400" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: LODGING & WI-FI */}
        {activeTab === 'lodging' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start space-x-3">
              <Wifi className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Ventana de trabajo remoto de Patricio (8:30 AM – 1:30 PM): </span>
                <span>{route.workFriendlySummary.scheduleFitNote}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {route.options.lodgings.map((lodging) => (
                <div
                  key={lodging.id}
                  className="rounded-3xl bg-white border border-stone-200/90 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
                >
                  <InteractivePhotoCard
                    images={lodging.gallery && lodging.gallery.length > 0 ? lodging.gallery : [lodging.image]}
                    alt={lodging.name}
                    badge={lodging.type}
                    subBadge={
                      lodging.hasStarlink ? (
                        <span className="px-2.5 py-1 rounded-full bg-stone-950/90 text-white text-[10px] font-mono uppercase tracking-wider border border-white/20 inline-flex items-center space-x-1 shadow-xs">
                          <Wifi className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
                          <span>Starlink Verificado</span>
                        </span>
                      ) : undefined
                    }
                    heightClass="h-60"
                  />

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-extrabold text-lg text-stone-950 tracking-tight">{lodging.name}</h4>
                          {lodging.roomType && (
                            <p className="text-[11px] text-stone-500 font-medium">{lodging.roomType}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-black text-stone-950 block">
                            ${lodging.pricePerNightTotal.toLocaleString()} MXN
                          </span>
                          <span className="text-[10px] text-stone-500 block">por noche total</span>
                        </div>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {lodging.description}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 font-bold text-stone-900">
                          <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Velocidad: {lodging.wifiSpeed}</span>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          Apto para juntas 8:30–13:30
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-600 font-normal">
                        <strong>Tip de reserva:</strong> {lodging.bookingTip}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {lodging.amenities.map((am, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 font-medium inline-flex items-center space-x-1 border border-stone-200/60"
                        >
                          <Check className="w-3 h-3 text-stone-500" strokeWidth={2} />
                          <span>{am}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GASTRONOMY */}
        {activeTab === 'gastronomy' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-stone-950 tracking-tight">
                Dónde y Qué Comer
              </h3>
              <p className="text-xs text-stone-500">
                Selección de gastronomía auténtica regional y lugares recomendados.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {route.options.gastronomy.map((g, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-white border border-stone-200/90 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
                >
                  <InteractivePhotoCard
                    images={g.gallery && g.gallery.length > 0 ? g.gallery : [g.image]}
                    alt={g.name}
                    badge={g.spot}
                    heightClass="h-48"
                  />

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-extrabold text-base text-stone-950 leading-snug">{g.name}</h4>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 shrink-0">
                          ~${g.avgPriceMXN} MXN
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">{g.description}</p>
                    </div>

                    {g.specialties && g.specialties.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-2 border-t border-stone-100">
                        {g.specialties.map((spec, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10px] px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 font-semibold"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: BUDGET REAL */}
        {activeTab === 'budget' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-3xl bg-white border border-stone-200/90 shadow-sm space-y-6">
              <div>
                <h3 className="text-xl font-extrabold text-stone-950 tracking-tight">
                  Cotización Real en Pesos Mexicanos (MXN)
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Cálculo basado en tarifas oficiales CAPUFE 2026 y combustible promedio de $24.80/L.
                </p>
              </div>

              <div className="divide-y divide-stone-100 text-xs sm:text-sm">
                <div className="py-3 flex items-center justify-between">
                  <span className="text-stone-600">Casetas de cuota (Ida y Vuelta):</span>
                  <span className="font-bold text-stone-950">${tollsRoundtrip.toLocaleString()} MXN</span>
                </div>

                <div className="py-3 flex items-center justify-between">
                  <span className="text-stone-600">Combustible estimado (Ida y Vuelta):</span>
                  <span className="font-bold text-stone-950">${fuelRoundtrip.toLocaleString()} MXN</span>
                </div>

                <div className="py-3 flex items-center justify-between">
                  <span className="text-stone-600">Hospedaje promedio (2 noches x persona):</span>
                  <span className="font-bold text-stone-950">${route.costBaseline.hotel2NightsAvgPerPerson.toLocaleString()} MXN</span>
                </div>

                <div className="py-3 flex items-center justify-between">
                  <span className="text-stone-600">Alimentos y bebidas (3 días x persona):</span>
                  <span className="font-bold text-stone-950">${route.costBaseline.food3DaysPerPerson.toLocaleString()} MXN</span>
                </div>

                <div className="py-3 flex items-center justify-between">
                  <span className="text-stone-600">Actividades y accesos turísticos (x persona):</span>
                  <span className="font-bold text-stone-950">${route.costBaseline.activitiesAvgPerPerson.toLocaleString()} MXN</span>
                </div>

                <div className="pt-5 flex items-center justify-between text-base sm:text-lg font-black text-stone-950">
                  <span>Total Estimado Por Persona:</span>
                  <span className="text-emerald-700">${totalPerPerson.toLocaleString()} MXN</span>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-stone-500">
                  <span>Total consolidado para el grupo de 3 viajeros:</span>
                  <span className="font-extrabold text-stone-800">${groupTotal.toLocaleString()} MXN</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MOTO VS CAR TECHNICAL VERDICT */}
        {activeTab === 'motoCar' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
                <div>
                  <h3 className="text-xl font-extrabold text-stone-950 tracking-tight">
                    Análisis Técnico: ¿Coche o Moto?
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Evaluación de asfalto, curvas, terracería y seguridad para el equipaje de cómputo.
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-center px-4 py-2 rounded-2xl bg-stone-50 border border-stone-200">
                    <span className="text-[10px] text-stone-400 uppercase font-bold block">Score Moto</span>
                    <span className="text-lg font-black text-stone-900">{route.motoVsCar.motoScore}/100</span>
                  </div>
                  <div className="text-center px-4 py-2 rounded-2xl bg-stone-50 border border-stone-200">
                    <span className="text-[10px] text-stone-400 uppercase font-bold block">Score Coche</span>
                    <span className="text-lg font-black text-stone-900">{route.motoVsCar.carScore}/100</span>
                  </div>
                </div>
              </div>

              {/* Verdict Summary Box */}
              <div className="p-4 rounded-2xl bg-stone-900 text-white text-xs sm:text-sm leading-relaxed">
                <span className="font-bold text-emerald-400">Veredicto Oficial: </span>
                <span>{route.motoVsCar.verdictSummary}</span>
              </div>

              {/* Asphalt & Technical Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
                  <span className="font-bold text-stone-900 text-sm block">Estado del Asfalto</span>
                  <p className="text-stone-600 leading-relaxed">
                    {route.motoVsCar.asphaltCondition.description}
                  </p>
                  {route.motoVsCar.asphaltCondition.unpavedKm > 0 && (
                    <div className="flex items-center space-x-2 font-medium text-stone-900 bg-stone-100 p-2.5 rounded-xl border border-stone-200 text-xs">
                      <AlertTriangle className="w-4 h-4 text-stone-700 shrink-0" strokeWidth={1.5} />
                      <span>Atención: {route.motoVsCar.asphaltCondition.unpavedKm} km de terracería con piedra suelta.</span>
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
                  <span className="font-bold text-stone-900 text-sm block">Curvas y Trazado</span>
                  <p className="text-stone-600 leading-relaxed">
                    Nivel: <strong>{route.motoVsCar.curvesAndTechnicality.level}</strong>. {route.motoVsCar.curvesAndTechnicality.description}
                  </p>
                  <p className="text-stone-500">
                    Riesgo de niebla: <strong>{route.motoVsCar.curvesAndTechnicality.fogRisk}</strong>
                  </p>
                </div>
              </div>

              {/* Pros & Cons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 space-y-2">
                  <span className="font-extrabold text-emerald-900 text-sm block">Ventajas en Moto</span>
                  <ul className="space-y-1 text-stone-800">
                    {route.motoVsCar.prosMoto.map((pro, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-stone-900 shrink-0 mt-0.5" strokeWidth={2} />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-stone-100 border border-stone-200 space-y-2">
                  <span className="font-extrabold text-stone-900 text-sm block">Ventajas en Coche / SUV</span>
                  <ul className="space-y-1 text-stone-700">
                    {route.motoVsCar.prosCar.map((pro, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-stone-900 shrink-0 mt-0.5" strokeWidth={2} />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Floating Back Nav Button (Hidden on mobile) */}
      <div className="hidden md:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-6 py-3 rounded-full bg-stone-950 hover:bg-stone-800 text-stone-50 text-xs sm:text-sm font-bold shadow-2xl border border-stone-800 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 text-stone-300 group-hover:-translate-x-0.5 transition-transform" />
          <span>Volver al Catálogo de Destinos</span>
        </button>
      </div>

      {/* Mobile-Exclusive Floating Action Dock (Apple Style Clean Navigation) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#fcfbf9]/95 backdrop-blur-xl border-t border-stone-200/90 p-2.5 pb-safe shadow-[0_-8px_30px_rgba(0,0,0,0.12)] flex items-center justify-between gap-2.5">
        {/* Cost & Time Summary */}
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
            Costo est. / pers
          </span>
          <div className="flex items-baseline space-x-1">
            <span className="text-base font-black text-stone-950 font-mono">
              ${totalPerPerson.toLocaleString()}
            </span>
            <span className="text-[10px] text-stone-500 font-medium">MXN</span>
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold flex items-center space-x-1 truncate max-w-[140px]">
            <Clock className="w-2.5 h-2.5 shrink-0" />
            <span>{logistics.drivingTime} ({isCocoyoc ? 'Cocoyoc' : 'Interlomas'})</span>
          </span>
        </div>

        {/* Action Buttons: Volver & Next/Prev */}
        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 rounded-xl bg-stone-900 active:bg-stone-800 text-white font-bold text-xs flex items-center space-x-1.5 shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver</span>
          </button>

          <div className="flex items-center bg-stone-100 p-0.5 rounded-xl border border-stone-200">
            <button
              onClick={onPrevRoute}
              className="p-2 rounded-lg text-stone-700 active:bg-stone-200 transition-colors"
              aria-label="Destino anterior"
              title="Destino anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={onNextRoute}
              className="p-2 rounded-lg text-stone-700 active:bg-stone-200 transition-colors"
              aria-label="Siguiente destino"
              title="Siguiente destino"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

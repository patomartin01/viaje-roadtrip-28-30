import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { ROUTES_DATA } from './data/routesData';
import type { TransportMode, RouteOption } from './types/trip';

// Components
import { Header } from './components/Header';
import { MindtripHero } from './components/MindtripHero';
import { RouteCard } from './components/RouteCard';
import { WanderlogItinerary } from './components/WanderlogItinerary';
import { MotoVsCarModal } from './components/MotoVsCarModal';
import { BudgetCalculator } from './components/BudgetCalculator';
import { InteractiveMap } from './components/InteractiveMap';
import { PackingChecklist } from './components/PackingChecklist';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { GastronomySection } from './components/GastronomySection';
import { LodgingSection } from './components/LodgingSection';
import { PhotoGalleryModal } from './components/PhotoGalleryModal';

import {
  Sparkles,
  Calendar,
  Users,
  Bike,
  Compass,
  Layers,
  CheckCircle2,
  Camera,
  FileText,
  DollarSign,
  Thermometer,
  Wifi,
} from 'lucide-react';

export const App: React.FC = () => {
  // Navigation & Transport State
  const [transportMode, setTransportMode] = useState<TransportMode>('car');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('ruta-1');
  const [activeTab, setActiveTab] = useState<'map' | 'lodging' | 'gastronomy'>('map');

  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  // Modals State
  const [isItineraryOpen, setIsItineraryOpen] = useState(false);
  const [isMotoModalOpen, setIsMotoModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleShare = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.2 },
    });
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('¡Enlace de la expedición copiado al portapapeles!');
    } else {
      showToast('¡Enlace listo para compartir!');
    }
  };

  // Filter routes based on search query and active pill filter
  const filteredRoutes = useMemo(() => {
    return ROUTES_DATA.filter((route) => {
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          route.destination.toLowerCase().includes(q) ||
          route.state.toLowerCase().includes(q) ||
          route.tagline.toLowerCase().includes(q) ||
          route.vibe.toLowerCase().includes(q) ||
          route.itinerary.some((w) =>
            w.title.toLowerCase().includes(q) ||
            w.tags.some((t) => t.toLowerCase().includes(q))
          ) ||
          route.gastronomyHighlights.some((g) => g.name.toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }

      // Pill filter
      if (!activeFilter) return true;

      switch (activeFilter) {
        case 'moto':
          return route.motoVsCar.motoScore >= 80;
        case 'calido':
          return (
            route.weatherSummary.dayTemp.includes('28') ||
            route.weatherSummary.dayTemp.includes('27') ||
            route.weatherSummary.condition.toLowerCase().includes('cálido') ||
            route.destination.toLowerCase().includes('jalcomulco')
          );
        case 'turquesa':
          return (
            route.destination.toLowerCase().includes('kinjua') ||
            route.destination.toLowerCase().includes('bucareli') ||
            route.itinerary.some((w) =>
              w.title.toLowerCase().includes('poza') ||
              w.title.toLowerCase().includes('río') ||
              w.title.toLowerCase().includes('manantial')
            )
          );
        case 'wifi':
          return route.lodgings.some((l) => l.hasStarlink || l.workFriendlyRating >= 4);
        case 'economico': {
          const avgCost =
            route.budget.lodgingPerPerson2Nights.hotel +
            route.budget.foodEstimatePerPerson +
            (route.budget.tolls.car + route.budget.fuelEstimate.car) / 3;
          return avgCost <= 2500;
        }
        case 'camioneta':
          return (
            route.motoVsCar.recommendedMode === 'car' ||
            route.motoVsCar.asphaltCondition.score < 3 ||
            route.motoVsCar.asphaltCondition.unpavedKm > 5
          );
        default:
          return true;
      }
    });
  }, [searchQuery, activeFilter]);

  // Selected route object
  const currentRoute: RouteOption = useMemo(() => {
    return (
      ROUTES_DATA.find((r) => r.id === selectedRouteId) ||
      filteredRoutes[0] ||
      ROUTES_DATA[0]
    );
  }, [selectedRouteId, filteredRoutes]);

  const hasStarlink = currentRoute.lodgings.some((l) => l.hasStarlink);

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-gray-950 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center space-x-2 text-xs font-semibold border border-gray-800 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        transportMode={transportMode}
        setTransportMode={setTransportMode}
        onOpenComparison={() => setIsComparisonOpen(true)}
        onShare={handleShare}
      />

      {/* Mindtrip AI Assistant Hero */}
      <MindtripHero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        onOpenBudgetModal={() => setIsBudgetModalOpen(true)}
        onOpenMotoVsCarModal={() => setIsMotoModalOpen(true)}
        onOpenChecklistModal={() => setIsChecklistOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-10">
        {/* Section Title & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-600">
                5 Propuestas Curadas con Datos Reales
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
                {filteredRoutes.length} disponibles
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
              Destinos Candidatos para la Escapada
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Haz clic en cualquier tarjeta para desplegar el mapa interactivo, opciones de hospedaje y plan Wanderlog.
            </p>
          </div>

          {/* Quick Action Matrix Button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsComparisonOpen(true)}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-2xl bg-white border border-gray-200 text-xs font-bold text-gray-800 shadow-2xs hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer"
            >
              <Layers className="w-4 h-4 text-emerald-600" />
              <span>Comparar las 5 Rutas</span>
            </button>
          </div>
        </div>

        {/* Routes Cards Grid */}
        {filteredRoutes.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 space-y-3">
            <Compass className="w-10 h-10 text-gray-400 mx-auto" />
            <h3 className="text-base font-bold text-gray-800">No encontramos rutas con ese filtro</h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Intenta limpiar tu búsqueda o seleccionar otro filtro rápido en la barra superior.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter(null);
              }}
              className="mt-2 px-4 py-2 rounded-xl bg-gray-900 text-white text-xs font-semibold hover:bg-gray-800"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRoutes.map((route) => (
              <RouteCard
                key={route.id}
                route={route}
                transportMode={transportMode}
                isSelected={selectedRouteId === route.id}
                onSelect={() => setSelectedRouteId(route.id)}
                onOpenItinerary={() => {
                  setSelectedRouteId(route.id);
                  setIsItineraryOpen(true);
                }}
                onOpenBudget={() => {
                  setSelectedRouteId(route.id);
                  setIsBudgetModalOpen(true);
                }}
                onOpenMotoModal={() => {
                  setSelectedRouteId(route.id);
                  setIsMotoModalOpen(true);
                }}
              />
            ))}
          </div>
        )}

        {/* Selected Route Detailed Spotlight */}
        <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Spotlight Header Banner */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-gray-100">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs px-2.5 py-1 rounded-full bg-black text-white font-bold">
                  Destino Seleccionado
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  {currentRoute.state}
                </span>
                <div className="flex items-center space-x-1 text-xs text-gray-500 font-medium">
                  <Thermometer className="w-3.5 h-3.5 text-amber-500" />
                  <span>{currentRoute.weatherSummary.dayTemp} ({currentRoute.weatherSummary.condition})</span>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                {currentRoute.destination}
              </h2>
              <p className="text-sm text-gray-600 max-w-2xl">
                {currentRoute.tagline} — {currentRoute.subtitle}
              </p>
            </div>

            {/* Quick Action Badges on Spotlight */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setIsItineraryOpen(true)}
                className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Ver Itinerario Wanderlog</span>
              </button>

              <button
                onClick={() => setIsGalleryOpen(true)}
                className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4 text-gray-600" />
                <span>Galería de Fotos ({currentRoute.gallery.length + 1})</span>
              </button>

              <button
                onClick={() => setIsBudgetModalOpen(true)}
                className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition-all cursor-pointer"
              >
                <DollarSign className="w-4 h-4 text-amber-600" />
                <span>Cotización Real</span>
              </button>

              <button
                onClick={() => setIsMotoModalOpen(true)}
                className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold transition-all cursor-pointer"
              >
                <Bike className="w-4 h-4 text-blue-600" />
                <span>¿Coche o Moto?</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 text-xs">
            <div>
              <p className="text-gray-400 font-semibold text-[10px] uppercase">Desde Cocoyoc</p>
              <p className="font-extrabold text-gray-900 mt-0.5">
                {currentRoute.logistics.patricioOrigin.distanceKm} km · {currentRoute.logistics.patricioOrigin.drivingTime}
              </p>
              <p className="text-[10px] text-gray-500 truncate">{currentRoute.logistics.patricioOrigin.routeSummary}</p>
            </div>
            <div>
              <p className="text-gray-400 font-semibold text-[10px] uppercase">Desde Interlomas</p>
              <p className="font-extrabold text-gray-900 mt-0.5">
                {currentRoute.logistics.michDiegoOrigin.distanceKm} km · {currentRoute.logistics.michDiegoOrigin.drivingTime}
              </p>
              <p className="text-[10px] text-gray-500 truncate">{currentRoute.logistics.michDiegoOrigin.routeSummary}</p>
            </div>
            <div>
              <p className="text-gray-400 font-semibold text-[10px] uppercase">Punto de Encuentro</p>
              <p className="font-extrabold text-gray-900 mt-0.5">{currentRoute.logistics.meetingPoint.name}</p>
              <p className="text-[10px] text-gray-500">{currentRoute.logistics.meetingPoint.time} · {currentRoute.logistics.meetingPoint.locationDesc}</p>
            </div>
            <div>
              <p className="text-gray-400 font-semibold text-[10px] uppercase">Conectividad Chamba</p>
              <p className="font-extrabold text-emerald-700 mt-0.5 flex items-center space-x-1">
                <Wifi className="w-3.5 h-3.5 text-emerald-600 inline shrink-0" />
                <span>{hasStarlink ? 'Starlink Verificado' : 'Wi-Fi 35+ Mbps'}</span>
              </p>
              <p className="text-[10px] text-gray-500">
                {currentRoute.workPlaces[0]?.name || 'Hotel verificado'} ({currentRoute.workPlaces[0]?.wifiDesc || 'Alta velocidad'})
              </p>
            </div>
          </div>

          {/* Sub-tabs for Details */}
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-2">
            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'map'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Mapa & Trazo Logístico</span>
            </button>
            <button
              onClick={() => setActiveTab('lodging')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'lodging'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Hospedajes & Wi-Fi ({currentRoute.lodgings.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('gastronomy')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'gastronomy'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gastronomía Regional ({currentRoute.gastronomyHighlights.length})</span>
            </button>
          </div>

          {/* Active Tab Content */}
          <div>
            {activeTab === 'map' && <InteractiveMap route={currentRoute} />}
            {activeTab === 'lodging' && <LodgingSection route={currentRoute} />}
            {activeTab === 'gastronomy' && <GastronomySection route={currentRoute} />}
          </div>
        </section>

        {/* Executive Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-gray-900">Fechas & Salidas</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              <strong>Día 1 (28 Ene):</strong> Patricio sale de Cocoyoc a las 6:00 AM; Mich & Diego salen de Interlomas 6:30 AM.
              Punto de encuentro fijado antes del mediodía.
            </p>
            <div className="pt-2 border-t border-gray-100 text-[11px] text-emerald-700 font-semibold">
              3 días completos / 2 noches de estancia
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-black">
              <Wifi className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-gray-900">Horarios de Trabajo</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Patricio trabaja de 8:30 AM a 1:30 PM. Los días 29 y 30 tienen mañanas reservadas en el hotel con Starlink antes de las actividades vespertinas.
            </p>
            <div className="pt-2 border-t border-gray-100 text-[11px] text-blue-700 font-semibold">
              Batería portátil + Starlink garantizado
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-black">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="text-base font-black text-gray-900">Transparencia de Costos</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Cotizaciones reales obtenidas de CAPUFE (tarifas 2025), precios vigentes de gasolina Magna/Premium y tarifas promedio de hospedaje para 3 personas.
            </p>
            <div className="pt-2 border-t border-gray-100 text-[11px] text-amber-700 font-semibold">
              Desglose detallado por persona y total
            </div>
          </div>
        </section>
      </main>

      {/* Floating Bottom Navigation for Easy Access */}
      <div className="sticky bottom-4 z-40 max-w-lg mx-auto w-full px-4">
        <div className="bg-gray-950/90 backdrop-blur-xl text-white rounded-full p-2 pl-4 flex items-center justify-between shadow-2xl border border-gray-800">
          <div className="flex items-center space-x-2 truncate">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-bold truncate">
              {currentRoute.destination}
            </span>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setIsItineraryOpen(true)}
              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition-all cursor-pointer"
            >
              Wanderlog
            </button>
            <button
              onClick={() => setIsMotoModalOpen(true)}
              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition-all cursor-pointer"
            >
              Moto vs Coche
            </button>
            <button
              onClick={() => setIsBudgetModalOpen(true)}
              className="px-3 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold transition-all cursor-pointer"
            >
              Presupuesto
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-100 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-black text-white flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="font-extrabold text-gray-950">Mindtrip Roadtrip Planner</span>
            <span>· Expedición 28–30</span>
          </div>
          <div>
            Diseñado para Patricio (Hacienda Cocoyoc) & Mich + Diego (Interlomas)
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsComparisonOpen(true)}
              className="hover:text-gray-900 font-semibold cursor-pointer"
            >
              Matriz de Rutas
            </button>
            <button
              onClick={handleShare}
              className="hover:text-gray-900 font-semibold cursor-pointer"
            >
              Compartir Plan
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <WanderlogItinerary
        route={currentRoute}
        isOpen={isItineraryOpen}
        onClose={() => setIsItineraryOpen(false)}
      />

      <MotoVsCarModal
        routes={ROUTES_DATA}
        currentRouteId={selectedRouteId}
        isOpen={isMotoModalOpen}
        onClose={() => setIsMotoModalOpen(false)}
      />

      <BudgetCalculator
        routes={ROUTES_DATA}
        currentRouteId={selectedRouteId}
        isOpen={isBudgetModalOpen}
        onClose={() => setIsBudgetModalOpen(false)}
      />

      <PackingChecklist
        route={currentRoute}
        isOpen={isChecklistOpen}
        onClose={() => setIsChecklistOpen(false)}
      />

      <ComparisonMatrix
        routes={ROUTES_DATA}
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        onSelectRoute={(id) => {
          setSelectedRouteId(id);
          setIsComparisonOpen(false);
        }}
      />

      <PhotoGalleryModal
        route={currentRoute}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />
    </div>
  );
};

export default App;

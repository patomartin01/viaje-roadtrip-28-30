import React, { useState, useMemo, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ROUTES_DATA } from './data/routesData';
import type { TransportMode, OriginPoint } from './types/trip';

// Components
import { Header } from './components/Header';
import { EditorialHero } from './components/EditorialHero';
import { DestinationCard } from './components/DestinationCard';
import { DestinationFanDeck } from './components/DestinationFanDeck';
import { DestinationDetailView } from './components/DestinationDetailView';
import { CostLogisticsMatrix } from './components/CostLogisticsMatrix';

import {
  Layers,
  CheckCircle2,
  Sparkles,
  LayoutGrid,
  Disc3,
} from 'lucide-react';

export const App: React.FC = () => {
  // Origin & Transport State (persistent and sticky at top)
  const [origin, setOrigin] = useState<OriginPoint>('interlomas');
  const [transportMode, setTransportMode] = useState<TransportMode>('car');

  // Selected Destination ID (null = Main Hub, string = Detail View)
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);

  // View Mode for Hub: Fan Deck vs Classic Grid
  const [hubViewMode, setHubViewMode] = useState<'fan' | 'grid'>('fan');

  // Filter Pill for Main Grid
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Matrix Modal State
  const [isMatrixOpen, setIsMatrixOpen] = useState<boolean>(false);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sync with URL Hash on Mount & Popstate
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ROUTES_DATA.some((r) => r.id === hash)) {
        setSelectedRouteId(hash);
      } else if (!hash) {
        setSelectedRouteId(null);
      }
    };

    syncFromHash();
    window.addEventListener('popstate', syncFromHash);
    return () => window.removeEventListener('popstate', syncFromHash);
  }, []);

  const handleSelectRoute = (routeId: string) => {
    setSelectedRouteId(routeId);
    window.location.hash = routeId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToGrid = () => {
    setSelectedRouteId(null);
    window.history.pushState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.15 },
    });
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('¡Enlace de la expedición copiado al portapapeles!');
    } else {
      showToast('¡Enlace listo para compartir!');
    }
  };

  // Filter routes for main grid
  const filteredRoutes = useMemo(() => {
    return ROUTES_DATA.filter((route) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'moto') return route.motoVsCar.recommendedMode === 'moto' || route.motoVsCar.motoScore >= 80;
      if (activeFilter === 'calor') return route.weatherSummary.dayTemp.includes('26') || route.weatherSummary.dayTemp.includes('28') || route.weatherSummary.dayTemp.includes('30');
      if (activeFilter === 'turquesa') return route.vibe.toLowerCase().includes('turquesa') || route.vibe.toLowerCase().includes('río') || route.destination.includes('Tolantongo') || route.destination.includes('Jalcomulco') || route.destination.includes('Bucareli');
      if (activeFilter === 'montana') return route.vibe.toLowerCase().includes('bosque') || route.vibe.toLowerCase().includes('alpina') || route.destination.includes('Cuetzalan') || route.destination.includes('Necaxa');
      return true;
    });
  }, [activeFilter]);

  // Current selected route object & index for Next/Prev
  const currentRoute = useMemo(() => {
    return ROUTES_DATA.find((r) => r.id === selectedRouteId) || null;
  }, [selectedRouteId]);

  const currentIndex = useMemo(() => {
    return ROUTES_DATA.findIndex((r) => r.id === selectedRouteId);
  }, [selectedRouteId]);

  const handleNextRoute = () => {
    if (currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % ROUTES_DATA.length;
    handleSelectRoute(ROUTES_DATA[nextIdx].id);
  };

  const handlePrevRoute = () => {
    if (currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + ROUTES_DATA.length) % ROUTES_DATA.length;
    handleSelectRoute(ROUTES_DATA[prevIdx].id);
  };

  return (
    <div className="min-h-screen bg-[#fbfbfa] text-stone-900 font-sans selection:bg-stone-900 selection:text-stone-50 flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-950 text-stone-100 px-4 py-3 rounded-2xl shadow-2xl border border-stone-800 text-xs font-semibold flex items-center space-x-2 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Sticky Header with live controls (ALWAYS FIXED AT TOP) */}
      <Header
        origin={origin}
        setOrigin={setOrigin}
        transportMode={transportMode}
        setTransportMode={setTransportMode}
        onOpenMatrix={() => setIsMatrixOpen(true)}
        onShare={handleShare}
        selectedRouteId={selectedRouteId}
        onBackToGrid={handleBackToGrid}
      />

      {/* Main View Router: Detail View vs Hub Catalog */}
      {currentRoute ? (
        <DestinationDetailView
          route={currentRoute}
          origin={origin}
          setOrigin={setOrigin}
          transportMode={transportMode}
          setTransportMode={setTransportMode}
          onBack={handleBackToGrid}
          onNextRoute={handleNextRoute}
          onPrevRoute={handlePrevRoute}
          currentIndex={currentIndex}
          totalRoutes={ROUTES_DATA.length}
        />
      ) : (
        <>
          {/* Minimalist Editorial Hero with Origin Evaluator */}
          <main className="flex-1">
            <EditorialHero
              origin={origin}
              setOrigin={setOrigin}
              transportMode={transportMode}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              onOpenMatrix={() => setIsMatrixOpen(true)}
            />

            {/* The 5 Destinations Showcase Section */}
            <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-10 space-y-3 sm:space-y-8">
              <div className="flex items-end justify-between gap-3 border-b border-stone-200/80 pb-3 sm:pb-4">
                <div>
                  <div className="hidden sm:flex items-center space-x-2 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Catálogo de Expedición</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <h2 className="text-xl sm:text-3xl font-black text-stone-950 tracking-tight">
                      Destinos Candidatos
                    </h2>
                    <span className="sm:hidden text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                      5 rutas
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    {hubViewMode === 'fan' ? (
                      <>
                        <span className="hidden sm:inline">Pasa el cursor sobre cada tarjeta flotante para desplegar detalles en tiempo real o haz clic para entrar.</span>
                        <span className="sm:hidden">Desliza las tarjetas para explorar o toca para ver la ficha completa.</span>
                      </>
                    ) : (
                      'Opciones directas con cálculo de ruta, hospedaje y conectividad para trabajar.'
                    )}
                  </p>
                </div>

                {/* Switcher: 3D Fan Deck vs Grid */}
                <div className="flex items-center space-x-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200 shrink-0">
                  <button
                    type="button"
                    onClick={() => setHubViewMode('fan')}
                    className={`flex items-center space-x-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      hubViewMode === 'fan'
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    <Disc3 className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="hidden sm:inline">Abanico 3D</span>
                    <span className="sm:hidden">3D</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setHubViewMode('grid')}
                    className={`flex items-center space-x-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      hubViewMode === 'grid'
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5 text-stone-600" />
                    <span className="hidden sm:inline">Cuadrícula</span>
                    <span className="sm:hidden">Lista</span>
                  </button>
                </div>
              </div>

              {/* Conditional Display: 3D Fan Deck or Classic Grid */}
              {hubViewMode === 'fan' ? (
                <div className="py-1 sm:py-4">
                  <DestinationFanDeck
                    routes={filteredRoutes}
                    origin={origin}
                    transportMode={transportMode}
                    onSelectRoute={handleSelectRoute}
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredRoutes.map((route) => (
                    <DestinationCard
                      key={route.id}
                      route={route}
                      origin={origin}
                      transportMode={transportMode}
                      onSelect={() => handleSelectRoute(route.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Floating Quick Action: Open Executive Matrix */}
            <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30">
              <button
                onClick={() => setIsMatrixOpen(true)}
                className="flex items-center space-x-1.5 px-4 py-2 sm:px-5 sm:py-3 rounded-full bg-stone-950/95 hover:bg-stone-900 text-stone-50 text-xs sm:text-sm font-bold shadow-2xl border border-stone-800/80 backdrop-blur-md active:scale-95 transition-all cursor-pointer group"
              >
                <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 group-hover:rotate-6 transition-transform" />
                <span>Matriz Comparativa</span>
                <span className="hidden sm:inline">(5 Rutas)</span>
              </button>
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-stone-200 bg-white/70 py-12 text-stone-600 text-xs mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <span className="w-7 h-7 rounded-lg bg-stone-900 text-stone-50 flex items-center justify-center font-bold text-xs">
                  28
                </span>
                <div>
                  <p className="font-bold text-stone-900 text-sm">Travesía 28 · 30 Enero</p>
                  <p className="text-stone-500 text-[11px]">Patricio, Mich & Diego · Salidas: Huixquilucan / Cocoyoc · 28 al 30 de Enero 2026</p>
                </div>
              </div>

              <div className="text-center md:text-right text-[11px] text-stone-500 space-y-1">
                <p>Cotizaciones basadas en tarifas oficiales CAPUFE 2026 y combustible promedio de $24.80/L.</p>
                <p>Conectividad validada para Patricio: 8:30 AM a 1:30 PM.</p>
              </div>
            </div>
          </footer>
        </>
      )}

      {/* Side-by-Side Comparison Modal */}
      <CostLogisticsMatrix
        routes={ROUTES_DATA}
        isOpen={isMatrixOpen}
        onClose={() => setIsMatrixOpen(false)}
        onSelectRoute={handleSelectRoute}
        currentOrigin={origin}
        currentTransport={transportMode}
      />
    </div>
  );
};

export default App;

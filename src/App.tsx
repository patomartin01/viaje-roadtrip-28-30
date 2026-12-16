import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { ROUTES_DATA } from './data/routesData';
import type { TransportMode, OriginPoint } from './types/trip';

// High-end Editorial Components
import { Header } from './components/Header';
import { EditorialHero } from './components/EditorialHero';
import { DestinationDossier } from './components/DestinationDossier';
import { CostLogisticsMatrix } from './components/CostLogisticsMatrix';

import {
  Compass,
  MapPin,
  Calendar,
  Users,
  ShieldCheck,
  Bike,
  Car,
  Layers,
  ArrowUp,
  Share2,
  CheckCircle2,
} from 'lucide-react';

export const App: React.FC = () => {
  // Primary Origin: 'interlomas' | 'cocoyoc' | 'dual'
  const [origin, setOrigin] = useState<OriginPoint>('interlomas');

  // Transport Mode: 'car' | 'moto'
  const [transportMode, setTransportMode] = useState<TransportMode>('car');

  // Filter Pill
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Modal State
  const [isMatrixOpen, setIsMatrixOpen] = useState<boolean>(false);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleShare = () => {
    confetti({
      particleCount: 65,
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

  // Filter routes based on filter pill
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

  const scrollToRoute = (routeId: string) => {
    const el = document.getElementById(routeId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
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

      {/* Global Minimalist Header */}
      <Header
        origin={origin}
        setOrigin={setOrigin}
        transportMode={transportMode}
        setTransportMode={setTransportMode}
        onOpenMatrix={() => setIsMatrixOpen(true)}
        onShare={handleShare}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Editorial Hero & Origin Evaluator */}
        <EditorialHero
          origin={origin}
          setOrigin={setOrigin}
          transportMode={transportMode}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          onOpenMatrix={() => setIsMatrixOpen(true)}
        />

        {/* Dossiers of Options: The 5 Destinations */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
          <div className="flex items-center justify-between border-b border-stone-200/80 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-950 tracking-tight">
                Expedientes & Opciones Curadas
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 font-normal">
                Explora cada destino según sus actividades, hospedajes con Wi-Fi mañanero, comida y costo real.
              </p>
            </div>

            <div className="text-xs font-semibold text-stone-500 hidden sm:flex items-center space-x-2">
              <span>Mostrando {filteredRoutes.length} de {ROUTES_DATA.length} destinos</span>
            </div>
          </div>

          <div className="space-y-10">
            {filteredRoutes.map((route) => (
              <div key={route.id} id={route.id}>
                <DestinationDossier
                  route={route}
                  origin={origin}
                  transportMode={transportMode}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Floating Quick Action: Open Executive Matrix */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
          <button
            onClick={() => setIsMatrixOpen(true)}
            className="flex items-center space-x-2 px-5 py-3 rounded-full bg-stone-950 hover:bg-stone-800 text-stone-50 text-xs sm:text-sm font-bold shadow-xl border border-stone-800 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group"
          >
            <Layers className="w-4 h-4 text-emerald-400 group-hover:rotate-6 transition-transform" />
            <span>Ver Matriz Comparativa (5 Rutas)</span>
          </button>
        </div>
      </main>

      {/* Side-by-Side Comparison Modal */}
      <CostLogisticsMatrix
        routes={ROUTES_DATA}
        isOpen={isMatrixOpen}
        onClose={() => setIsMatrixOpen(false)}
        onSelectRoute={scrollToRoute}
        currentOrigin={origin}
        currentTransport={transportMode}
      />

      {/* Editorial Footer */}
      <footer className="border-t border-stone-200 bg-white/70 py-12 text-stone-600 text-xs mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-7 h-7 rounded-lg bg-stone-900 text-stone-50 flex items-center justify-center font-bold text-xs">
              28
            </span>
            <div>
              <p className="font-bold text-stone-900 text-sm">Travesía 28 · 30</p>
              <p className="text-stone-500 text-[11px]">Expedición de Fin de Año · Huixquilucan / Cocoyoc / México</p>
            </div>
          </div>

          <div className="text-center md:text-right text-[11px] text-stone-500 space-y-1">
            <p>Cotizaciones basadas en tarifas oficiales CAPUFE 2026 y combustible promedio de $24.80/L.</p>
            <p>Verificación de conectividad: Patricio (8:30 AM – 1:30 PM).</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;


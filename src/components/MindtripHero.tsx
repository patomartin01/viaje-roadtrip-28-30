import React, { useState } from 'react';
import { Sparkles, Search, ArrowRight, Bike, Sun, Waves, Wifi, DollarSign, ShieldAlert, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

interface MindtripHeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilter: string | null;
  setActiveFilter: (filter: string | null) => void;
  onOpenBudgetModal: () => void;
  onOpenMotoVsCarModal: () => void;
  onOpenChecklistModal: () => void;
}

export const MindtripHero: React.FC<MindtripHeroProps> = ({
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
  onOpenBudgetModal,
  onOpenMotoVsCarModal,
  onOpenChecklistModal,
}) => {
  const [localInput, setLocalInput] = useState(searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localInput);
  };

  const PROMPT_PILLS = [
    { id: 'moto', label: 'Curvas Top en Moto', icon: Bike, query: 'moto' },
    { id: 'calido', label: 'Clima Cálido (28°C)', icon: Sun, query: 'cálido' },
    { id: 'turquesa', label: 'Pozas Turquesa', icon: Waves, query: 'turquesa' },
    { id: 'wifi', label: 'Chamba Remota & Starlink', icon: Wifi, query: 'wifi' },
    { id: 'economico', label: 'Económica (<$1,800)', icon: DollarSign, query: 'económica' },
    { id: 'camioneta', label: 'Indispensable Coche', icon: ShieldAlert, query: 'camioneta' },
  ];

  return (
    <section className="pt-8 pb-6 border-b border-gray-100 bg-gradient-to-b from-white to-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Main Column: Mindtrip Chat & AI Prompt Assistant */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Expedición 28 al 30 · Planes Reales & Cotizaciones</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-950 leading-[1.1]">
              ¿A dónde rodamos hoy,{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-950 via-gray-800 to-emerald-700">
                Patricio, Mich & Diego?
              </span>
            </h1>

            <div className="flex items-start space-x-3 text-sm text-gray-600">
              <div className="mt-1 w-6 h-6 rounded-full bg-black flex items-center justify-center text-white shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <p className="leading-relaxed">
                Revisamos las 5 propuestas de Gemini y las completamos con <strong>fotografías reales</strong>, logística minuto a minuto, <strong>cotizaciones exactas en pesos mexicanos</strong> y el análisis técnico definitivo: <strong>¿conviene ir en coche o en moto?</strong>
              </p>
            </div>

            {/* Mindtrip Interactive Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative pt-2">
              <div className="relative flex items-center shadow-sm rounded-2xl bg-white border border-gray-200 focus-within:border-gray-950 focus-within:ring-2 focus-within:ring-gray-950/5 transition-all">
                <div className="pl-4 text-gray-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={localInput}
                  onChange={(e) => {
                    setLocalInput(e.target.value);
                    setSearchQuery(e.target.value);
                  }}
                  placeholder="Pregunta o busca: 'río', 'cabaña con chimenea', 'rafting', 'cascada'..."
                  className="w-full py-3.5 pl-3 pr-24 text-sm text-gray-900 placeholder:text-gray-400 bg-transparent focus:outline-none"
                />
                <div className="absolute right-2 flex items-center space-x-1">
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setLocalInput('');
                        setSearchQuery('');
                        setActiveFilter(null);
                      }}
                      className="px-2 py-1 text-xs text-gray-400 hover:text-gray-600"
                    >
                      Limpiar
                    </button>
                  )}
                  <button
                    type="submit"
                    className="p-2 rounded-xl bg-black hover:bg-gray-800 text-white transition-colors shadow-xs"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>

            {/* Interactive Filter Pills */}
            <div className="pt-1">
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Filtros rápidos de decisión:
              </p>
              <div className="flex flex-wrap gap-2">
                {PROMPT_PILLS.map((pill) => {
                  const Icon = pill.icon;
                  const isSelected = activeFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      onClick={() => {
                        if (isSelected) {
                          setActiveFilter(null);
                          setSearchQuery('');
                          setLocalInput('');
                        } else {
                          setActiveFilter(pill.id);
                          setSearchQuery(pill.query);
                          setLocalInput(pill.query);
                        }
                      }}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        isSelected
                          ? 'bg-black text-white border-black shadow-xs scale-102'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-400' : 'text-gray-500'}`} />
                      <span>{pill.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: "Get Started" Quick Action Hub (Mindtrip Style) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Herramientas del Viaje
              </span>
              <span className="text-xs text-emerald-700 font-semibold">3 Expedicionarios</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {/* Card 1: Moto vs Coche */}
              <motion.div
                whileHover={{ y: -2 }}
                onClick={onOpenMotoVsCarModal}
                className="group cursor-pointer p-3.5 rounded-2xl bg-white border border-gray-200/80 hover:border-gray-400/80 shadow-2xs hover:shadow-sm transition-all flex items-center space-x-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
                  <Bike className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                      Dilema: ¿Moto o Coche?
                    </h2>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 font-bold">
                      Técnico
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">
                    Asfalto, curvas, neblina, casetas y laptops
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Calculadora de Cotizaciones */}
              <motion.div
                whileHover={{ y: -2 }}
                onClick={onOpenBudgetModal}
                className="group cursor-pointer p-3.5 rounded-2xl bg-white border border-gray-200/80 hover:border-gray-400/80 shadow-2xs hover:shadow-sm transition-all flex items-center space-x-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors shrink-0">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-gray-900 group-hover:text-amber-700 transition-colors">
                      Calculadora de Cotizaciones
                    </h2>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold">
                      MXN Real
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">
                    Casetas, gasolina, cabañas y comidas
                  </p>
                </div>
              </motion.div>

              {/* Card 3: Checklist & Chamba */}
              <motion.div
                whileHover={{ y: -2 }}
                onClick={onOpenChecklistModal}
                className="group cursor-pointer p-3.5 rounded-2xl bg-white border border-gray-200/80 hover:border-gray-400/80 shadow-2xs hover:shadow-sm transition-all flex items-center space-x-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200/60 flex items-center justify-center text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                  <Wifi className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                      Checklist & Chamba Remota
                    </h2>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold">
                      Starlink
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">
                    Lugares con Wi-Fi matutino y equipo sugerido
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import type { RouteOption, TransportMode, LodgingTier } from '../types/trip';
import { DollarSign, Users, Bike, Car, Tent, Home, Sparkles, Check, Copy, X, Fuel, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BudgetCalculatorProps {
  routes: RouteOption[];
  currentRouteId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const BudgetCalculator: React.FC<BudgetCalculatorProps> = ({
  routes,
  currentRouteId,
  isOpen,
  onClose,
}) => {
  const [selectedRouteId, setSelectedRouteId] = useState<string>(currentRouteId);
  const [transportMode, setTransportMode] = useState<TransportMode>('car');
  const [lodgingTier, setLodgingTier] = useState<LodgingTier>('hotel');
  const [numTravelers, setNumTravelers] = useState<number>(3);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const route = routes.find((r) => r.id === selectedRouteId) || routes[0];

  // Calculations
  const isMoto = transportMode === 'moto';
  const totalTolls = isMoto ? route.budget.tolls.moto : route.budget.tolls.car;
  const totalFuel = isMoto ? route.budget.fuelEstimate.moto : route.budget.fuelEstimate.car;

  const lodgingCostPerPerson = route.budget.lodgingPerPerson2Nights[lodgingTier];
  const foodPerPerson = route.budget.foodEstimatePerPerson;
  const activitiesPerPerson = route.budget.activitiesPerPerson;
  const emergencyPerPerson = route.budget.emergencyFundPerPerson;

  // Shared vehicle costs (split between travelers)
  const vehicleCostPerPerson = Math.round((totalTolls + totalFuel) / numTravelers);
  const totalPerPerson = vehicleCostPerPerson + lodgingCostPerPerson + foodPerPerson + activitiesPerPerson + emergencyPerPerson;
  const grandTotalGroup = totalPerPerson * numTravelers;

  const handleCopy = () => {
    const text = `Cotización Real - ${route.title} (${numTravelers} personas en ${isMoto ? 'Moto' : 'Coche'})\n` +
      `• Casetas: $${totalTolls} MXN\n` +
      `• Gasolina estimada: $${totalFuel} MXN\n` +
      `• Hospedaje 2 noches (${lodgingTier}): $${lodgingCostPerPerson} MXN/persona\n` +
      `• Alimentos & bebidas: $${foodPerPerson} MXN/persona\n` +
      `• Actividades & guías: $${activitiesPerPerson} MXN/persona\n` +
      `• Fondo imprevistos: $${emergencyPerPerson} MXN/persona\n` +
      `========================\n` +
      `TOTAL POR PERSONA: $${totalPerPerson.toLocaleString()} MXN\n` +
      `TOTAL GRUPO (${numTravelers}): $${grandTotalGroup.toLocaleString()} MXN`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-gray-950 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold tracking-wider uppercase text-amber-400">
                  Calculadora Dinámica en Pesos Mexicanos (MXN)
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Cotización Real: {route.destination}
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

          {/* Route Switcher Pills */}
          <div className="px-5 sm:px-6 py-3 bg-gray-100 border-b border-gray-200 flex items-center space-x-2 overflow-x-auto shrink-0">
            <span className="text-xs font-bold text-gray-500 shrink-0">Ruta:</span>
            {routes.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRouteId(r.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  r.id === selectedRouteId
                    ? 'bg-black text-white shadow-xs'
                    : 'bg-white text-gray-700 hover:bg-gray-200'
                }`}
              >
                Ruta {r.number}: {r.destination}
              </button>
            ))}
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Interactive Controls Bar */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {/* Transport Mode Switcher */}
              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">Medio de Transporte:</label>
                <div className="grid grid-cols-2 gap-1.5 bg-gray-200/80 p-1 rounded-xl">
                  <button
                    onClick={() => setTransportMode('car')}
                    className={`py-1.5 rounded-lg font-bold flex items-center justify-center space-x-1 transition-all ${
                      transportMode === 'car' ? 'bg-white text-gray-950 shadow-2xs' : 'text-gray-600'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>Coche / Cam.</span>
                  </button>
                  <button
                    onClick={() => setTransportMode('moto')}
                    className={`py-1.5 rounded-lg font-bold flex items-center justify-center space-x-1 transition-all ${
                      transportMode === 'moto' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-gray-600'
                    }`}
                  >
                    <Bike className="w-3.5 h-3.5" />
                    <span>Moto</span>
                  </button>
                </div>
              </div>

              {/* Lodging Tier Switcher */}
              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">Categoría de Hospedaje:</label>
                <div className="grid grid-cols-3 gap-1 bg-gray-200/80 p-1 rounded-xl text-[11px]">
                  <button
                    onClick={() => setLodgingTier('camping')}
                    className={`py-1.5 rounded-lg font-bold transition-all ${
                      lodgingTier === 'camping' ? 'bg-white text-gray-950 shadow-2xs' : 'text-gray-600'
                    }`}
                  >
                    Camping
                  </button>
                  <button
                    onClick={() => setLodgingTier('hotel')}
                    className={`py-1.5 rounded-lg font-bold transition-all ${
                      lodgingTier === 'hotel' ? 'bg-white text-gray-950 shadow-2xs' : 'text-gray-600'
                    }`}
                  >
                    Cabaña/Hotel
                  </button>
                  <button
                    onClick={() => setLodgingTier('glamping')}
                    className={`py-1.5 rounded-lg font-bold transition-all ${
                      lodgingTier === 'glamping' ? 'bg-white text-gray-950 shadow-2xs' : 'text-gray-600'
                    }`}
                  >
                    Glamping
                  </button>
                </div>
              </div>

              {/* Number of Travelers */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-gray-700">Viajeros que dividen gastos:</label>
                  <span className="font-black text-gray-900">{numTravelers} personas</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={numTravelers}
                  onChange={(e) => setNumTravelers(Number(e.target.value))}
                  className="w-full accent-gray-950 cursor-pointer"
                />
                <span className="text-[10px] text-gray-400 block text-right">
                  Patricio, Mich, Diego (3 personas)
                </span>
              </div>
            </div>

            {/* Total Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Cost Per Person */}
              <div className="p-5 rounded-3xl bg-emerald-500 text-white shadow-md flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-100 block">
                    Cotización Total por Persona
                  </span>
                  <div className="text-3xl sm:text-4xl font-black mt-1">
                    ${totalPerPerson.toLocaleString()} <span className="text-sm font-semibold">MXN</span>
                  </div>
                  <span className="text-xs text-emerald-100 mt-1 block">
                    Incluye transporte, hospedaje (2 noches), comidas y tours
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              {/* Grand Total Group */}
              <div className="p-5 rounded-3xl bg-gray-950 text-white shadow-md flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                    Presupuesto Total Grupo ({numTravelers} personas)
                  </span>
                  <div className="text-3xl sm:text-4xl font-black mt-1 text-emerald-400">
                    ${grandTotalGroup.toLocaleString()} <span className="text-sm font-semibold text-white">MXN</span>
                  </div>
                  <span className="text-xs text-gray-400 mt-1 block">
                    Gasto consolidado del viaje para el grupo completo
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <Users className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Line Items Breakdown Table */}
            <div className="rounded-2xl border border-gray-200 overflow-hidden text-xs">
              <div className="p-3.5 bg-gray-50 border-b border-gray-200 font-bold text-gray-900 flex items-center justify-between">
                <span>Concepto de Gasto (Tarifas Reales)</span>
                <span>Costo por Persona</span>
              </div>

              <div className="divide-y divide-gray-100 bg-white">
                {/* 1. Casetas */}
                <div className="p-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Peajes y Casetas (Ida y Vuelta)
                    </span>
                    <span className="text-gray-500 text-[11px]">
                      {isMoto ? 'Tarifa de moto (50% de descuento federal)' : 'Tarifa completa automóvil'} · Total vehículo: ${totalTolls} MXN
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${Math.round(totalTolls / numTravelers)} MXN
                  </span>
                </div>

                {/* 2. Gasolina */}
                <div className="p-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Gasolina Estimada (Rendimiento Real)
                    </span>
                    <span className="text-gray-500 text-[11px]">
                      Cálculo a $24.80/L Magna / Premium · Total vehículo: ${totalFuel} MXN
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${Math.round(totalFuel / numTravelers)} MXN
                  </span>
                </div>

                {/* 3. Hospedaje */}
                <div className="p-3.5 flex items-center justify-between bg-emerald-50/20">
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Hospedaje por 2 Noches ({lodgingTier.toUpperCase()})
                    </span>
                    <span className="text-gray-500 text-[11px]">
                      {route.lodgings[0]?.name || 'Cabaña / Hotel Verificado'}
                    </span>
                  </div>
                  <span className="font-bold text-emerald-800">
                    ${lodgingCostPerPerson} MXN
                  </span>
                </div>

                {/* 4. Alimentos */}
                <div className="p-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Alimentos, Bebidas y Café de Altura (3 días)
                    </span>
                    <span className="text-gray-500 text-[11px]">
                      Desayunos tradicionales, comidas regionales completas y cenas
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${foodPerPerson} MXN
                  </span>
                </div>

                {/* 5. Actividades */}
                <div className="p-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Accesos, Guías Locales y Actividades de Aventura
                    </span>
                    <span className="text-gray-500 text-[11px]">
                      Tirolesas, rafting, grutas, chalecos o pozas termales
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${activitiesPerPerson} MXN
                  </span>
                </div>

                {/* 6. Fondo de emergencias */}
                <div className="p-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Fondo Preventivo de Imprevistos
                    </span>
                    <span className="text-gray-500 text-[11px]">
                      Ponchaduras, propinas, estacionamientos o leña para fogata
                    </span>
                  </div>
                  <span className="font-bold text-gray-900">
                    ${emergencyPerPerson} MXN
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between shrink-0">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-800 hover:bg-gray-100 transition-all shadow-2xs"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-500" />}
              <span>{copied ? '¡Cotización Copiada!' : 'Copiar Cotización'}</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-black hover:bg-gray-800 text-white text-xs font-bold transition-colors"
            >
              Listo
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

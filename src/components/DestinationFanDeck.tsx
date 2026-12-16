import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { RouteOption, OriginPoint, TransportMode } from '../types/trip';
import {
  Clock,
  Fuel,
  Wifi,
  Car,
  Bike,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface DestinationFanDeckProps {
  routes: RouteOption[];
  origin: OriginPoint;
  transportMode: TransportMode;
  onSelectRoute: (routeId: string) => void;
}

export const DestinationFanDeck: React.FC<DestinationFanDeckProps> = ({
  routes,
  origin,
  transportMode,
  onSelectRoute,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(2); // Center card (Jalcomulco) by default
  const shouldReduceMotion = useReducedMotion();

  // The focused card is either currently hovered, or the selected card
  const activeIndex = hoveredIndex !== null ? hoveredIndex : selectedIndex;

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + routes.length) % routes.length);
    setHoveredIndex(null);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % routes.length);
    setHoveredIndex(null);
  };

  return (
    <div className="w-full relative select-none">
      {/* Interactive Deck Container */}
      <div className="relative w-full h-[520px] sm:h-[560px] md:h-[600px] flex items-center justify-center overflow-visible px-4">
        {/* Ambient Subtle Backlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] h-[300px] bg-stone-200/50 rounded-full blur-3xl pointer-events-none" />

        {/* 3D Cards Deck */}
        <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
          {routes.map((route, idx) => {
            const isSelected = activeIndex === idx;
            const distance = idx - activeIndex;

            // Mathematical fan curvature parameters
            // When not hovered, cards fan out along an arc
            const baseRotations = [-14, -7, 0, 7, 14];
            const baseXOffsets = [-240, -120, 0, 120, 240];
            const baseYOffsets = [18, 6, 0, 6, 18];

            // Dynamic offsets relative to active card
            let targetRotate = isSelected ? 0 : baseRotations[idx] || 0;
            let targetX = baseXOffsets[idx] || 0;
            let targetY = isSelected ? -24 : (baseYOffsets[idx] || 0);
            let targetScale = isSelected ? 1.06 : 0.95;
            let targetZ = isSelected ? 40 : 20 - Math.abs(distance) * 2;

            // Push flank cards slightly further when a card is actively lifted
            if (!isSelected) {
              if (idx < activeIndex) {
                targetX -= 25;
              } else if (idx > activeIndex) {
                targetX += 25;
              }
            }

            // Quick live values from selected origin
            const logistics =
              origin === 'cocoyoc'
                ? route.logistics.cocoyoc
                : route.logistics.interlomas;

            const driveTime = logistics.drivingTime;
            const distanceKm = `${logistics.distanceKm} km`;
            const costTolls =
              transportMode === 'moto'
                ? logistics.tollsOneWayMoto * 2
                : logistics.tollsOneWayCar * 2;
            const costGas =
              transportMode === 'moto'
                ? logistics.fuelRoundtripMoto
                : logistics.fuelRoundtripCar;

            return (
              <motion.div
                key={route.id}
                className="absolute top-1/2 left-1/2 cursor-pointer touch-pan-y"
                style={{
                  width: 'min(310px, 82vw)',
                  height: '430px',
                  marginLeft: 'max(-155px, -41vw)',
                  marginTop: '-215px',
                  zIndex: targetZ,
                }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        x: targetX,
                        y: targetY,
                        rotate: targetRotate,
                        scale: targetScale,
                        zIndex: targetZ,
                      }
                }
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 24,
                  mass: 0.8,
                }}
                onHoverStart={() => setHoveredIndex(idx)}
                onHoverEnd={() => setHoveredIndex(null)}
                onClick={() => {
                  if (isSelected) {
                    onSelectRoute(route.id);
                  } else {
                    setSelectedIndex(idx);
                  }
                }}
              >
                {/* Floating Gentle Idle Physics wrapper */}
                <motion.div
                  className="w-full h-full rounded-2xl overflow-hidden bg-stone-900 text-stone-100 shadow-2xl border border-stone-800/80 group flex flex-col relative"
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: isSelected ? [0, -6, 0] : [0, -3, 0],
                        }
                  }
                  transition={{
                    duration: 3.2 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {/* Real Destination Photo with Vignette */}
                  <div className="absolute inset-0">
                    <img
                      src={route.heroImage}
                      alt={route.destination}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 to-stone-950/20" />
                  </div>

                  {/* Top Badges */}
                  <div className="relative z-10 p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-800 text-[11px] font-semibold tracking-wide text-stone-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>Ruta 0{idx + 1}</span>
                      <span className="text-stone-500">·</span>
                      <span className="text-stone-300">{route.state}</span>
                    </div>

                    <div className="flex items-center space-x-1 px-2 py-1 rounded-full bg-stone-900/80 backdrop-blur-md border border-stone-800 text-[11px] font-medium text-stone-300">
                      {route.motoVsCar.recommendedMode === 'moto' ? (
                        <>
                          <Bike className="w-3.5 h-3.5 text-amber-400" />
                          <span className="text-amber-300 font-semibold text-[10px]">Moto Ideal</span>
                        </>
                      ) : (
                        <>
                          <Car className="w-3.5 h-3.5 text-sky-400" />
                          <span className="text-sky-300 font-semibold text-[10px]">Coche Ideal</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Middle Spacer */}
                  <div className="flex-1" />

                  {/* Bottom Content Area */}
                  <div className="relative z-10 p-4 space-y-3 bg-gradient-to-t from-stone-950 via-stone-950/90 to-transparent pt-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        {route.tagline}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-black text-stone-50 tracking-tight leading-snug">
                        {route.destination}
                      </h3>
                      <p className="text-xs text-stone-300 font-serif italic mt-0.5 line-clamp-1">
                        {route.vibe}
                      </p>
                    </div>

                    {/* Live Logistics Row */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] bg-stone-900/80 backdrop-blur-sm p-2 rounded-xl border border-stone-800/80">
                      <div className="flex items-center space-x-1.5 text-stone-300">
                        <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <div>
                          <span className="font-bold text-stone-100">{driveTime}</span>
                          <span className="text-stone-500 block text-[9px]">{distanceKm}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1.5 text-stone-300">
                        <Fuel className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <div>
                          <span className="font-bold text-stone-100">${costTolls + costGas}</span>
                          <span className="text-stone-500 block text-[9px]">Gas + Casetas</span>
                        </div>
                      </div>
                    </div>

                    {/* Starlink connectivity micro-badge */}
                    <div className="flex items-center justify-between text-[11px] text-stone-400 pt-0.5">
                      <span className="flex items-center space-x-1">
                        <Wifi className="w-3 h-3 text-emerald-400" />
                        <span className="text-stone-300 truncate max-w-[170px]">{route.workFriendlySummary.bestSpot}</span>
                      </span>
                      <span className="text-[10px] text-emerald-400 font-semibold shrink-0">
                        {route.workFriendlySummary.speedMbps}
                      </span>
                    </div>

                    {/* Click Action Prompt */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectRoute(route.id);
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-stone-100 hover:bg-white text-stone-950 font-bold text-xs flex items-center justify-center space-x-1.5 shadow-lg hover:shadow-xl transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <span>Abrir Expediente</span>
                      <ArrowRight className="w-3.5 h-3.5 text-stone-900" />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Prev / Next Deck Arrow Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Destino anterior"
          className="absolute left-2 sm:left-6 z-40 w-10 h-10 rounded-full bg-stone-950/80 hover:bg-stone-900 text-stone-100 backdrop-blur-md border border-stone-800 flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Destino siguiente"
          className="absolute right-2 sm:right-6 z-40 w-10 h-10 rounded-full bg-stone-950/80 hover:bg-stone-900 text-stone-100 backdrop-blur-md border border-stone-800 flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Selector Pills / Indicators */}
      <div className="flex items-center justify-center gap-2 mt-2 px-4 flex-wrap">
        {routes.map((route, idx) => {
          const isSelected = activeIndex === idx;
          return (
            <button
              key={route.id}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                setHoveredIndex(null);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 border ${
                isSelected
                  ? 'bg-stone-900 text-stone-50 border-stone-900 shadow-md scale-105'
                  : 'bg-stone-100 hover:bg-stone-200/80 text-stone-600 border-stone-200/80'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isSelected ? 'bg-emerald-400' : 'bg-stone-400'
                }`}
              />
              <span>{route.destination.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

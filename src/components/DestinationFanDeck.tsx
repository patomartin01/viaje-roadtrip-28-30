import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, type PanInfo } from 'framer-motion';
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
  MoveHorizontal,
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
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();
  const isTransitioningRef = useRef<boolean>(false);
  const hasDraggedRef = useRef<boolean>(false);

  // Detect mobile width for physical fan curvature
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Ensure selectedIndex is always within valid range when filtered routes change
  useEffect(() => {
    if (selectedIndex >= routes.length) {
      setSelectedIndex(0);
    }
  }, [routes.length, selectedIndex]);

  // Keyboard navigation for desktop (Arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [routes.length]);

  const triggerStep = (direction: 'next' | 'prev') => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    setSelectedIndex((prev) => {
      if (direction === 'next') {
        return (prev + 1) % routes.length;
      } else {
        return (prev - 1 + routes.length) % routes.length;
      }
    });
    setHoveredIndex(null);

    setTimeout(() => {
      isTransitioningRef.current = false;
    }, 400);
  };

  const handlePrev = () => triggerStep('prev');
  const handleNext = () => triggerStep('next');

  const handleDragEnd = (_: any, info: PanInfo) => {
    // Intentional swipe thresholds: requires at least 35px displacement AND substantial velocity OR 65px displacement
    const isQuickFlick = Math.abs(info.velocity.x) > 400 && Math.abs(info.offset.x) > 35;
    const isSolidDrag = Math.abs(info.offset.x) > 65;

    if (info.offset.x > 0 && (isQuickFlick || isSolidDrag)) {
      handlePrev();
    } else if (info.offset.x < 0 && (isQuickFlick || isSolidDrag)) {
      handleNext();
    }

    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 150);
  };

  if (!routes || routes.length === 0) {
    return null;
  }

  return (
    <div className="w-full relative select-none">
      {/* Interactive Deck Container */}
      <div className="relative w-full h-[435px] sm:h-[540px] flex items-center justify-center overflow-hidden sm:overflow-visible px-2 sm:px-4">
        {/* Ambient Subtle Backlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[500px] h-[260px] sm:h-[300px] bg-emerald-500/5 sm:bg-stone-200/50 rounded-full blur-3xl pointer-events-none" />

        {/* 3D Dynamic Cards Deck */}
        <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
          {routes.map((route, idx) => {
            const isSelected = selectedIndex === idx;
            const isHovered = hoveredIndex === idx;
            const distance = idx - selectedIndex;

            // Mathematical relative positioning
            let targetX = 0;
            let targetY = 0;
            let targetRotate = 0;
            let targetScale = 1;
            let targetZ = 30;
            let targetOpacity = 1;

            if (isMobile) {
              // Mobile Fluid Coverflow Stage
              if (distance === 0) {
                targetX = 0;
                targetY = 0;
                targetRotate = 0;
                targetScale = 1;
                targetZ = 30;
                targetOpacity = 1;
              } else if (distance === -1) {
                targetX = -230;
                targetY = 10;
                targetRotate = -4;
                targetScale = 0.88;
                targetZ = 20;
                targetOpacity = 0.75;
              } else if (distance === 1) {
                targetX = 230;
                targetY = 10;
                targetRotate = 4;
                targetScale = 0.88;
                targetZ = 20;
                targetOpacity = 0.75;
              } else {
                targetX = distance > 0 ? 330 : -330;
                targetY = 20;
                targetRotate = distance > 0 ? 8 : -8;
                targetScale = 0.75;
                targetZ = 10;
                targetOpacity = 0;
              }
            } else {
              // Desktop Arc Fan Deck - STABLY ANCHORED to selectedIndex
              targetX = distance * 175;
              targetRotate = distance * 5;
              targetY = Math.abs(distance) * 14 + (isSelected ? -16 : 0) + (isHovered && !isSelected ? -14 : 0);
              targetScale = isSelected ? (isHovered ? 1.05 : 1.03) : (isHovered ? 0.96 : 0.92);
              targetZ = isSelected ? 40 : 25 - Math.abs(distance) * 2 + (isHovered ? 10 : 0);
              targetOpacity = Math.abs(distance) > 2 ? 0.35 : 1;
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
                drag={isMobile && isSelected ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragStart={() => {
                  hasDraggedRef.current = true;
                }}
                onDragEnd={handleDragEnd}
                className="absolute top-1/2 left-1/2 cursor-pointer touch-pan-y"
                style={{
                  width: isMobile ? 'min(300px, 84vw)' : 'min(315px, 80vw)',
                  height: isMobile ? '405px' : '435px',
                  marginLeft: isMobile ? 'max(-150px, -42vw)' : 'max(-157px, -40vw)',
                  marginTop: isMobile ? '-202px' : '-217px',
                  zIndex: targetZ,
                  pointerEvents: isMobile && Math.abs(distance) > 1 ? 'none' : 'auto',
                }}
                animate={
                  shouldReduceMotion
                    ? { opacity: targetOpacity }
                    : {
                        x: targetX,
                        y: targetY,
                        rotate: targetRotate,
                        scale: targetScale,
                        zIndex: targetZ,
                        opacity: targetOpacity,
                      }
                }
                transition={{
                  type: 'spring',
                  stiffness: isMobile ? 220 : 250,
                  damping: isMobile ? 26 : 24,
                  mass: 0.8,
                }}
                onHoverStart={() => !isMobile && setHoveredIndex(idx)}
                onHoverEnd={() => !isMobile && setHoveredIndex(null)}
                onClick={() => {
                  if (hasDraggedRef.current) return;
                  if (isSelected) {
                    onSelectRoute(route.id);
                  } else {
                    setSelectedIndex(idx);
                  }
                }}
              >
                {/* Visual Card Container */}
                <div
                  className={`w-full h-full rounded-3xl overflow-hidden bg-stone-900 text-stone-100 shadow-2xl border transition-colors flex flex-col relative ${
                    isSelected
                      ? 'border-emerald-500/50 shadow-[0_12px_40px_rgba(0,0,0,0.45)] ring-1 ring-emerald-500/20'
                      : 'border-stone-800/80 shadow-md'
                  }`}
                >
                  {/* Real Destination Photo with Vignette */}
                  <div className="absolute inset-0">
                    <img
                      src={route.heroImage}
                      alt={route.destination}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-stone-950/25" />
                  </div>

                  {/* Top Badges */}
                  <div className="relative z-10 p-3 sm:p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-800 text-[11px] font-semibold tracking-wide text-stone-200 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>Ruta 0{idx + 1}</span>
                      <span className="text-stone-500">·</span>
                      <span className="text-stone-300">{route.state}</span>
                    </div>

                    <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-stone-900/80 backdrop-blur-md border border-stone-800 text-[11px] font-medium text-stone-300 shadow-sm">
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
                  <div className="relative z-10 p-3.5 sm:p-4 space-y-2 bg-gradient-to-t from-stone-950 via-stone-950/95 to-transparent pt-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        {route.tagline}
                      </p>
                      <h3 className="text-lg sm:text-2xl font-black text-stone-50 tracking-tight leading-snug">
                        {route.destination}
                      </h3>
                      <p className="text-xs text-stone-300 font-serif italic mt-0.5 line-clamp-1">
                        {route.vibe}
                      </p>
                    </div>

                    {/* Live Logistics Row */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] bg-stone-900/85 backdrop-blur-sm p-2 rounded-2xl border border-stone-800/80">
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
                      <span className="flex items-center space-x-1 truncate max-w-[170px]">
                        <Wifi className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="text-stone-300 truncate">{route.workFriendlySummary.bestSpot}</span>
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
                      className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-stone-100 active:bg-stone-200 text-stone-950 font-bold text-xs flex items-center justify-center space-x-1.5 shadow-lg active:scale-[0.98] transition-transform cursor-pointer"
                    >
                      <span>Abrir Ficha Completa</span>
                      <ArrowRight className="w-3.5 h-3.5 text-stone-900" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Prev / Next Deck Arrow Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Destino anterior"
          className="absolute left-1 sm:left-6 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-stone-950/80 active:bg-stone-900 text-stone-100 backdrop-blur-md border border-stone-800 flex items-center justify-center shadow-xl active:scale-90 transition-transform cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Destino siguiente"
          className="absolute right-1 sm:right-6 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-stone-950/80 active:bg-stone-900 text-stone-100 backdrop-blur-md border border-stone-800 flex items-center justify-center shadow-xl active:scale-90 transition-transform cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Modern iOS Dots Indicator + Route Title */}
      <div className="flex flex-col items-center justify-center space-y-1.5 mt-2 px-4">
        <div className="flex items-center space-x-1.5">
          {routes.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setSelectedIndex(i);
                setHoveredIndex(null);
              }}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === selectedIndex
                  ? 'w-7 bg-stone-950'
                  : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
              aria-label={`Ir a ruta ${i + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center space-x-1.5 text-[11px] text-stone-500 font-medium">
          <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-mono text-[10px] font-bold">
            0{selectedIndex + 1} / 0{routes.length}
          </span>
          <span className="text-stone-900 font-bold truncate max-w-[240px]">
            {routes[selectedIndex]?.destination}
          </span>
        </div>
      </div>
    </div>
  );
};

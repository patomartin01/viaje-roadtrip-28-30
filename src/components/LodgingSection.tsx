import React from 'react';
import type { RouteOption } from '../types/trip';
import { Home, Wifi, Star, Check, Sparkles } from 'lucide-react';

interface LodgingSectionProps {
  route: RouteOption;
}

export const LodgingSection: React.FC<LodgingSectionProps> = ({ route }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
          <Home className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm sm:text-base font-black text-gray-950">
            Opciones de Hospedaje & Conectividad para Trabajar
          </h3>
          <p className="text-xs text-gray-500">
            Cabañas, glamping y hoteles verificados con Wi-Fi para la chamba matutina de Patricio
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
        {route.lodgings.map((lodging) => (
          <div
            key={lodging.id}
            className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="h-40 overflow-hidden bg-gray-100 relative">
              <img
                src={lodging.image}
                alt={lodging.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-xs text-white text-[10px] font-extrabold tracking-wider uppercase">
                {lodging.type}
              </div>

              {lodging.hasStarlink && (
                <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold shadow-xs">
                  Starlink
                </div>
              )}

              <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-xl bg-white/90 backdrop-blur-xs text-gray-950 text-xs font-black shadow-xs">
                ${lodging.pricePerNightTotal} MXN / noche
              </div>
            </div>

            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <h4 className="text-sm font-black text-gray-950 leading-tight">
                  {lodging.name}
                </h4>

                {/* Wi-Fi & Work Friendly Score */}
                <div className="flex items-center space-x-2 text-xs">
                  <div className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 font-bold text-[11px]">
                    <Wifi className="w-3 h-3 text-blue-600" />
                    <span>{lodging.wifiSpeed.split('(')[0]}</span>
                  </div>
                  <div className="flex items-center text-amber-500 text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold ml-1 text-gray-800">{lodging.workFriendlyRating}/5 trabajo</span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed pt-1">
                  {lodging.description}
                </p>

                {/* Amenities pills */}
                <div className="flex flex-wrap gap-1 pt-1.5">
                  {lodging.amenities.map((amenity, aIdx) => (
                    <span
                      key={aIdx}
                      className="px-2 py-0.5 rounded-md bg-gray-100 text-[10px] font-medium text-gray-700"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              {/* Booking Tip */}
              <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-500 italic">
                <span className="font-bold text-gray-700 not-italic">Consejo: </span>
                {lodging.bookingTip}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

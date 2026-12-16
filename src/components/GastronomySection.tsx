import React from 'react';
import type { RouteOption } from '../types/trip';
import { Utensils, DollarSign, MapPin } from 'lucide-react';

interface GastronomySectionProps {
  route: RouteOption;
}

export const GastronomySection: React.FC<GastronomySectionProps> = ({ route }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
          <Utensils className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm sm:text-base font-black text-gray-950">
            Gastronomía Regional & Paradas Culinarias
          </h3>
          <p className="text-xs text-gray-500">
            Platillos locales imperdibles en {route.destination}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
        {route.gastronomyHighlights.map((dish, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-gray-100 bg-gray-50/60 overflow-hidden hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div className="h-32 overflow-hidden bg-gray-200 relative">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-xs text-white text-[11px] font-bold">
                ~${dish.avgPriceMXN} MXN
              </div>
            </div>

            <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-xs sm:text-sm font-extrabold text-gray-950 leading-snug">
                  {dish.name}
                </h4>
                <div className="flex items-center space-x-1 text-[11px] text-emerald-700 font-semibold mt-0.5">
                  <MapPin className="w-3 h-3" />
                  <span>{dish.spot}</span>
                </div>
                <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

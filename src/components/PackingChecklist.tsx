import React, { useState } from 'react';
import type { RouteOption } from '../types/trip';
import { CheckSquare, Square, X, Wifi, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PackingChecklistProps {
  route: RouteOption;
  isOpen: boolean;
  onClose: () => void;
}

export const PackingChecklist: React.FC<PackingChecklistProps> = ({
  route,
  isOpen,
  onClose,
}) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const toggleItem = (item: string) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-6 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-gray-950 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-400">
                <CheckSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold tracking-wider uppercase text-blue-400">
                  Checklist Interactivo
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Qué Llevar a {route.destination}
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

          {/* Work Friendly Highlights */}
          <div className="p-4 bg-blue-50/70 border-b border-blue-100 shrink-0 text-xs">
            <div className="flex items-center space-x-2 font-bold text-blue-900 mb-1">
              <Wifi className="w-4 h-4 text-blue-700" />
              <span>Conectividad Confirmada para Patricio:</span>
            </div>
            <p className="text-blue-800">
              {route.workPlaces[0]?.name}: {route.workPlaces[0]?.wifiDesc} ({route.workPlaces[0]?.openHours}).
            </p>
          </div>

          {/* Checklist Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {route.packingChecklist.map((cat, idx) => (
              <div key={idx} className="space-y-2.5">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">
                  {cat.category}
                </h3>

                <div className="space-y-2">
                  {cat.items.map((item, itemIdx) => {
                    const isChecked = !!checkedItems[item];
                    return (
                      <div
                        key={itemIdx}
                        onClick={() => toggleItem(item)}
                        className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center space-x-3 text-xs ${
                          isChecked
                            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                            : 'bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-800'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 border ${
                          isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-gray-300'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className={`flex-1 font-medium ${isChecked ? 'line-through opacity-70' : ''}`}>
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between shrink-0">
            <span className="text-xs text-gray-500">
              {Object.values(checkedItems).filter(Boolean).length} elementos empacados
            </span>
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

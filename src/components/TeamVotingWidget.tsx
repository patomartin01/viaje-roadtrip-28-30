import React, { useState } from 'react';
import { Users, CheckCircle2, MessageCircle, Share2, Trophy, ThumbsUp } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { RouteOption, Participant, TeamVotes } from '../types/trip';

interface TeamVotingWidgetProps {
  routes: RouteOption[];
  onSelectRoute: (routeId: string) => void;
  activeParticipant: Participant;
  setActiveParticipant: (p: Participant) => void;
  votes: TeamVotes;
  onCastVote: (participant: Participant, routeId: string) => void;
}

const STORAGE_KEY = 'travesia_team_votes_2026';

export const INITIAL_VOTES: TeamVotes = {
  Patricio: 'ruta-5', // Diego Mateo & Mineral del Chico
  Mich: 'ruta-3',     // Jalcomulco Rafting & Veracruz
  Diego: 'ruta-3',    // Jalcomulco Rafting & Veracruz
};

export const TeamVotingWidget: React.FC<TeamVotingWidgetProps> = ({
  routes,
  onSelectRoute,
  activeParticipant,
  setActiveParticipant,
  votes,
  onCastVote,
}) => {
  const [copied, setCopied] = useState(false);

  // Compute vote tallies
  const voteCounts: Record<string, { count: number; voters: Participant[] }> = {};
  routes.forEach((r) => {
    voteCounts[r.id] = { count: 0, voters: [] };
  });

  (Object.keys(votes) as Participant[]).forEach((p) => {
    const rId = votes[p];
    if (voteCounts[rId]) {
      voteCounts[rId].count += 1;
      voteCounts[rId].voters.push(p);
    }
  });

  // Find leader
  const sortedRoutes = [...routes].sort(
    (a, b) => (voteCounts[b.id]?.count || 0) - (voteCounts[a.id]?.count || 0)
  );
  const leaderRoute = sortedRoutes[0];
  const leaderVotes = voteCounts[leaderRoute.id]?.count || 0;

  const handleVote = (routeId: string) => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
    });
    onCastVote(activeParticipant, routeId);
  };

  const getWhatsAppMessage = () => {
    const r1 = routes.find((r) => r.id === votes.Patricio)?.destination || votes.Patricio;
    const r2 = routes.find((r) => r.id === votes.Mich)?.destination || votes.Mich;
    const r3 = routes.find((r) => r.id === votes.Diego)?.destination || votes.Diego;

    return `¡Oigan Mich y Diego! Les armé la plataforma del roadtrip (28-30 Enero 2026) con fotos reales, costos desglosados saliendo desde Cocoyoc e Interlomas, y comparativa moto vs coche.

Votación actual del equipo:
- Patricio: ${r1}
- Mich: ${r2}
- Diego: ${r3}

Entren a revisar los 5 expedientes completos y cambiar su voto si quieren:
https://viaje-roadtrip-28-30.vercel.app`;
  };

  const handleShareWhatsApp = () => {
    const msg = encodeURIComponent(getWhatsAppMessage());
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(getWhatsAppMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-800">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>Veredicto del Equipo · 28 al 30 de Enero 2026</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Votación de Patricio, Mich & Diego
          </h3>
          <p className="text-xs sm:text-sm text-stone-400 mt-1">
            Selecciona tu nombre, vota por tu ruta favorita y envía el resumen consensuado directamente al grupo de WhatsApp.
          </p>
        </div>

        {/* Participant Switcher */}
        <div className="flex items-center bg-stone-950 p-1 rounded-2xl border border-stone-800 self-start md:self-auto shrink-0">
          {(['Patricio', 'Mich', 'Diego'] as Participant[]).map((p) => (
            <button
              key={p}
              onClick={() => setActiveParticipant(p)}
              className={`flex items-center space-x-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeParticipant === p
                  ? 'bg-emerald-500 text-stone-950 shadow-md font-black'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              <span>{p}</span>
              {votes[p] && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-950"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Routes Grid with Live Vote Cast Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {routes.map((route) => {
          const count = voteCounts[route.id]?.count || 0;
          const voters = voteCounts[route.id]?.voters || [];
          const isVotedByActive = votes[activeParticipant] === route.id;

          return (
            <div
              key={route.id}
              className={`relative rounded-2xl p-4 flex flex-col justify-between transition-all border ${
                isVotedByActive
                  ? 'bg-stone-800/90 border-emerald-500/80 ring-2 ring-emerald-500/30'
                  : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
              }`}
            >
              <div>
                {/* Route Header */}
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="text-[10px] font-mono font-bold text-stone-400 px-1.5 py-0.5 rounded bg-stone-900 border border-stone-800">
                    Ruta {route.number}
                  </span>
                  {count > 0 && (
                    <span className="flex items-center space-x-1 text-[11px] font-black text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded-full">
                      <ThumbsUp className="w-3 h-3" />
                      <span>{count} {count === 1 ? 'voto' : 'votos'}</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectRoute(route.id)}
                  className="text-left group cursor-pointer"
                >
                  <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
                    {route.destination}
                  </h4>
                  <p className="text-[11px] text-stone-400 line-clamp-1 mt-0.5">
                    {route.state} · {route.logistics.interlomas.distanceKm} km
                  </p>
                </button>

                {/* Voters Badges */}
                <div className="flex flex-wrap gap-1 mt-3 min-h-[24px]">
                  {voters.map((v) => (
                    <span
                      key={v}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-800 text-stone-200 border border-stone-700"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              {/* Vote Cast CTA */}
              <div className="mt-4 pt-3 border-t border-stone-800/80">
                <button
                  type="button"
                  onClick={() => handleVote(route.id)}
                  className={`w-full py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    isVotedByActive
                      ? 'bg-emerald-500 text-stone-950 hover:bg-emerald-400 shadow-sm'
                      : 'bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white'
                  }`}
                >
                  <CheckCircle2 className={`w-3.5 h-3.5 ${isVotedByActive ? 'text-stone-950' : 'text-stone-500'}`} />
                  <span>{isVotedByActive ? 'Votado' : `Votar`}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Consensus Bar & Share Tools */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-800 text-xs">
        <div className="flex items-center space-x-3 text-stone-300">
          <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <span className="font-bold text-white">
              {leaderVotes >= 2 ? `Tendencia de Consenso: ` : `Votación Activa: `}
            </span>
            <span className="text-emerald-400 font-semibold">{leaderRoute.destination}</span>
            <span className="text-stone-400 ml-1">({leaderVotes} {leaderVotes === 1 ? 'voto' : 'votos'})</span>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition-colors cursor-pointer border border-stone-700"
          >
            <Share2 className="w-3.5 h-3.5 text-stone-400" />
            <span>{copied ? '¡Copiado!' : 'Copiar Texto'}</span>
          </button>

          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-black shadow-lg shadow-emerald-500/10 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-stone-950 text-stone-950" />
            <span>Enviar a Mich y Diego por WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
};

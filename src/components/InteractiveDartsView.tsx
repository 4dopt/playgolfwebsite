import React, { useState } from 'react';
import { Target, Trophy, Flame, Sparkles, Check, Users, Clock, ShieldCheck, ChevronRight, Utensils } from 'lucide-react';
import { DARTS_GAMES, DARTS_PACKAGES } from '../siteData';

interface InteractiveDartsViewProps {
  onOpenQuickBook: (activity?: 'range' | 'majors' | 'putt' | 'darts') => void;
}

export default function InteractiveDartsView({ onOpenQuickBook }: InteractiveDartsViewProps) {
  const [selectedGameId, setSelectedGameId] = useState<string>('killer');
  const [selectedDuration, setSelectedDuration] = useState<30 | 60 | 90>(30);
  const [playerCount, setPlayerCount] = useState<number>(2);
  const [addFoodDeal, setAddFoodDeal] = useState<boolean>(true);

  const selectedGame = DARTS_GAMES.find(g => g.id === selectedGameId) || DARTS_GAMES[0];

  // Price estimate: £10 for 2 people for half hour (30 mins)
  const baseOcheRate = selectedDuration === 30 ? 10.00 : selectedDuration === 60 ? 20.00 : 30.00;
  const foodRate = addFoodDeal ? 26.50 : 0; // 2 stone-baked pizzas + 2 draught or bottled beers
  const totalEstimated = baseOcheRate + foodRate;

  return (
    <div className="space-y-14 animate-fade-in">
      
      {/* 1. Header Hero Banner */}
      <div className="bg-gradient-to-br from-red-950 via-slate-900 to-amber-950 text-white border-4 border-slate-950 rounded-3xl p-6 sm:p-10 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Target className="w-3.5 h-3.5" />
              Gran Darts Electronic Smart Boards
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display uppercase tracking-tight text-white leading-tight">
              Interactive Darts at Playgolf
            </h1>

            <p className="text-slate-200 text-sm md:text-base leading-relaxed">
              Social darts meets next-gen technology! Our smart electronic Gran Darts oches calculate every score automatically on overhead screens, offering animated party games, tournament brackets, and food & cold beers delivered straight to your booth.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => onOpenQuickBook('darts')}
                className="px-6 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
              >
                🎯 Reserve an Oche Lane
              </button>
              
              <div className="flex items-center gap-2 text-xs font-mono text-amber-200">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                £10 for 2 People (30 Mins) · Up to 6 Players
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border-3 border-slate-950 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)] aspect-[16/10] sm:aspect-[4/3] bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&w=1000&q=80"
                alt="Electronic smart darts board in a sports lounge"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-xs font-bold font-display uppercase tracking-wider block text-yellow-300">
                  Gran Darts Smart Oches
                </span>
                <span className="text-[10px] text-slate-300 font-mono">
                  Auto-Scoring · Multi-Game Modes · Dedicated Booths
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Key Tech Highlights Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-sans">
        
        <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-red-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-red-800">
            <Sparkles className="w-5 h-5 text-red-600" />
          </div>
          <h3 className="font-display font-black text-sm uppercase text-slate-950">100% Automated Scoring</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Forget chalkboards and mental subtraction. Electronic Gran Darts sensors track every dart and update the scoreboard instantly.
          </p>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-yellow-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-amber-900">
            <Trophy className="w-5 h-5 text-amber-700" />
          </div>
          <h3 className="font-display font-black text-sm uppercase text-slate-950">10+ Party Game Modes</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            From beginner-friendly 'Killer' and 'Shanghai' to tactical 'Cricket' and traditional '501 Checkout', there's a game for every skill level.
          </p>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-emerald-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-emerald-800">
            <Users className="w-5 h-5 text-emerald-700" />
          </div>
          <h3 className="font-display font-black text-sm uppercase text-slate-950">Up to 6 Players Per Oche</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Spacious private oche lanes with luxury booth seating, drink shelves, and precision darts provided for all players.
          </p>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-orange-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-orange-800">
            <Utensils className="w-5 h-5 text-orange-600" />
          </div>
          <h3 className="font-display font-black text-sm uppercase text-slate-950">Food & Beer to Your Lane</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Order stone-baked pizzas, Indo-Italian fusion bites, and cold beers from Blue Zenzer & Anthem Sports Bar delivered straight to your oche.
          </p>
        </div>

      </div>

      {/* 3. Interactive Game Mode Explorer */}
      <div className="bg-white border-4 border-slate-950 rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] space-y-6">
        <div>
          <span className="text-xs font-mono font-black uppercase text-red-700 bg-red-100 border border-red-800 px-3 py-1 rounded-full">
            Game Mode Selection
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
            Explore Interactive Game Modes
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Select a game mode to see how the automated Gran Darts smart boards enhance play.
          </p>
        </div>

        {/* Game Mode Tabs */}
        <div className="flex flex-wrap gap-2">
          {DARTS_GAMES.map(game => (
            <button
              key={game.id}
              onClick={() => setSelectedGameId(game.id)}
              className={`px-4 py-2.5 rounded-xl border-2 font-display font-black text-xs uppercase tracking-wider transition-all ${
                selectedGameId === game.id
                  ? 'bg-red-600 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] scale-105'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              }`}
            >
              {game.name}
            </button>
          ))}
        </div>

        {/* Selected Game Details Spotlight Card */}
        <div className="bg-slate-50 border-3 border-slate-950 rounded-2xl p-6 md:p-8 space-y-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] font-sans">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-red-600">{selectedGame.badge}</span>
              <h3 className="text-2xl font-black font-display text-slate-950 uppercase tracking-tight">
                {selectedGame.name}
              </h3>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="bg-white border border-slate-300 px-2.5 py-1 rounded-lg text-slate-700">
                👥 {selectedGame.players}
              </span>
              <span className="bg-white border border-slate-300 px-2.5 py-1 rounded-lg text-slate-700">
                🎯 Difficulty: {selectedGame.difficulty}
              </span>
            </div>
          </div>

          <p className="text-slate-700 text-sm leading-relaxed font-medium">
            {selectedGame.description}
          </p>

          <div className="p-4 bg-white border-2 border-slate-950 rounded-xl space-y-1">
            <span className="text-xs font-mono font-black uppercase text-slate-900 block">
              How It Works on Gran Darts:
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedGame.howToPlay}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Packages & Pricing */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-black uppercase text-red-700 bg-red-100 border border-red-800 px-3 py-1 rounded-full">
            Transparent Rates
          </span>
          <h2 className="text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
            Oche Hire Packages
          </h2>
          <p className="text-slate-600 text-sm">
            All hires include precision darts and unlimited game modes for up to 6 players per lane.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
          {DARTS_PACKAGES.map(pkg => (
            <div
              key={pkg.id}
              className={`bg-white border-4 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] relative ${
                pkg.isPopular ? 'border-red-600 ring-2 ring-red-400' : 'border-slate-950'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-3.5 right-6 bg-red-600 text-white border-2 border-slate-950 px-3 py-0.5 rounded-full text-xs font-mono font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  ⭐ Top Social Deal
                </div>
              )}

              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-mono font-bold uppercase text-slate-500">
                    {pkg.duration} · Max {pkg.maxPlayers}
                  </span>
                  <span className="text-3xl font-black font-display text-red-700">
                    £{pkg.price.toFixed(2)}
                  </span>
                </div>

                <h3 className="text-xl font-black font-display text-slate-950 uppercase tracking-tight mb-2">
                  {pkg.title}
                </h3>

                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  {pkg.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 mb-6">
                  {pkg.includes.map((inc, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onOpenQuickBook('darts')}
                className={`w-full py-3 rounded-xl font-display font-black text-xs uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-[1.02] ${
                  pkg.isPopular ? 'bg-yellow-400 hover:bg-yellow-500 text-slate-950' : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                Book This Oche
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { Flag, Trophy, Compass, ShieldCheck, Check, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';
import { MAJORS_HOLES } from '../siteData';

interface MajorsCourseViewProps {
  onOpenQuickBook: (activity?: 'range' | 'majors' | 'putt') => void;
}

export default function MajorsCourseView({ onOpenQuickBook }: MajorsCourseViewProps) {
  const [selectedHoleNum, setSelectedHoleNum] = useState<number>(3); // Default to Augusta 12th!

  const currentHole = MAJORS_HOLES.find(h => h.holeNumber === selectedHoleNum) || MAJORS_HOLES[0];

  const handlePrevHole = () => {
    setSelectedHoleNum(prev => prev > 1 ? prev - 1 : 9);
  };

  const handleNextHole = () => {
    setSelectedHoleNum(prev => prev < 9 ? prev + 1 : 1);
  };

  return (
    <div className="space-y-14 animate-fade-in">
      
      {/* 1. Hero Header */}
      <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white border-4 border-slate-950 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-yellow-400 text-slate-950 px-3 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Trophy className="w-3.5 h-3.5 fill-slate-950" />
            A Unique Concept in World Golf
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black font-display uppercase tracking-tight text-white leading-tight">
            The Majors 9-Hole Tribute Course
          </h1>

          <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
            Walk in the footsteps of legends right here in Harrow. Each hole on our 9-hole course is an architectural tribute to one of the most famous holes in golf history — from Augusta National’s Amen Corner to St Andrews' Swilcan Bridge and Royal Troon’s Postage Stamp.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={() => onOpenQuickBook('majors')}
              className="px-6 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              ⛳ Book a Tee Time
            </button>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-200">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
              9 Holes from £12.50 &bull; 18 Holes from £14.00 &bull; No Handicap Required
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Hole-by-Hole Guide */}
      <div className="bg-white border-4 border-slate-950 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-4">
          <div>
            <span className="text-xs font-mono font-black uppercase text-emerald-700 bg-emerald-100 border border-emerald-800 px-3 py-1 rounded-full">
              Interactive Yardage & Strategy Guide
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
              Explore The 9 Replica Holes
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevHole}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 border-2 border-slate-950 rounded-xl font-mono text-xs font-bold flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <button
              onClick={handleNextHole}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 border-2 border-slate-950 rounded-xl font-mono text-xs font-bold flex items-center gap-1"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hole Number Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {MAJORS_HOLES.map((hole) => (
            <button
              key={hole.holeNumber}
              onClick={() => setSelectedHoleNum(hole.holeNumber)}
              className={`flex-1 min-w-[70px] py-2.5 px-2 rounded-xl border-2 font-mono font-black text-xs uppercase transition-all ${
                selectedHoleNum === hole.holeNumber
                  ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] scale-105'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              }`}
            >
              Hole {hole.holeNumber}
              <span className="block text-[10px] font-sans font-normal opacity-75">
                Par {hole.par}
              </span>
            </button>
          ))}
        </div>

        {/* Selected Hole Feature Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 border-3 border-slate-950 rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-emerald-800 text-white font-mono font-black text-xs px-3 py-1 rounded-lg">
                Hole {currentHole.holeNumber}
              </span>
              <span className="bg-amber-100 text-amber-900 border border-amber-400 font-mono font-bold text-xs px-2.5 py-0.5 rounded-lg">
                {currentHole.featureBadge}
              </span>
            </div>

            <div>
              <h3 className="text-3xl font-black font-display text-slate-950 uppercase tracking-tight">
                {currentHole.name}
              </h3>
              <p className="text-emerald-800 font-bold text-sm font-sans mt-0.5">
                Replica of: {currentHole.replicaOf} ({currentHole.courseOrigin})
              </p>
            </div>

            {/* Hole Telemetry metrics */}
            <div className="grid grid-cols-3 gap-3 py-3 border-y border-slate-200 font-mono">
              <div className="bg-white p-2.5 rounded-xl border border-slate-300 text-center">
                <span className="text-[10px] text-slate-500 uppercase block">Par</span>
                <span className="text-xl font-black text-slate-950">{currentHole.par}</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-300 text-center">
                <span className="text-[10px] text-slate-500 uppercase block">Yardage</span>
                <span className="text-xl font-black text-emerald-700">{currentHole.yards} Yds</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-300 text-center">
                <span className="text-[10px] text-slate-500 uppercase block">Stroke Index</span>
                <span className="text-xl font-black text-slate-950">{currentHole.strokeIndex}</span>
              </div>
            </div>

            <p className="text-slate-700 text-sm leading-relaxed">
              {currentHole.description}
            </p>

            <div className="p-4 bg-emerald-50 border-2 border-emerald-600 rounded-xl space-y-1">
              <div className="text-xs font-mono font-black text-emerald-900 uppercase flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-emerald-700" />
                PGA Pro Strategy & Tip
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed font-sans">
                {currentHole.proTip}
              </p>
            </div>
          </div>

          {/* Visual Hole Stylized Diagram Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-emerald-900 to-emerald-950 rounded-2xl p-6 text-white border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between min-h-[320px]">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">Playgolf Majors</span>
                <h4 className="font-display font-black text-lg text-white">Hole #{currentHole.holeNumber}</h4>
              </div>
              <span className="text-2xl font-black text-yellow-300 font-display">
                {currentHole.yards} YDS
              </span>
            </div>

            {/* Stylized Vector Course Graphic */}
            <div className="my-6 relative flex items-center justify-center">
              <div className="w-48 h-48 border-2 border-emerald-700/60 rounded-full flex items-center justify-center relative bg-emerald-800/40">
                <div className="w-32 h-32 border border-emerald-600/60 rounded-full flex items-center justify-center bg-emerald-700/50">
                  <div className="w-16 h-16 bg-emerald-500/80 rounded-full flex items-center justify-center shadow-inner">
                    <Flag className="w-8 h-8 text-yellow-300 animate-bounce" />
                  </div>
                </div>
                {/* Sand trap visuals */}
                <div className="absolute top-4 right-6 w-8 h-5 bg-amber-200/80 rounded-full blur-[0.5px]"></div>
                <div className="absolute bottom-6 left-6 w-10 h-6 bg-amber-200/80 rounded-full blur-[0.5px]"></div>
              </div>
            </div>

            <div className="text-center pt-2 border-t border-emerald-800 text-xs font-mono text-emerald-200">
              {currentHole.replicaOf}
            </div>
          </div>

        </div>
      </div>

      {/* 3. Green Fees & Rates */}
      <div className="bg-slate-50 border-4 border-slate-950 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] space-y-6">
        <div>
          <span className="text-xs font-mono font-black uppercase text-emerald-700 bg-emerald-100 border border-emerald-800 px-3 py-1 rounded-full">
            Transparent Pricing
          </span>
          <h2 className="text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
            Green Fees & Equipment Hire
          </h2>
          <p className="text-slate-600 text-sm">
            Tee times available 7 days a week. Walk-ins subject to availability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
          
          <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Quick Loop</span>
              <h3 className="font-display font-black text-2xl uppercase text-slate-950 mt-1">9-Hole Round</h3>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Monday – Friday</span>
                  <span className="font-mono font-black text-slate-900">£12.50</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Saturday – Sunday</span>
                  <span className="font-mono font-black text-slate-900">£14.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Juniors (Under 16)</span>
                  <span className="font-mono font-black text-emerald-700">£10.00</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onOpenQuickBook('majors')}
              className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Book 9 Holes
            </button>
          </div>

          <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Full Championship</span>
              <h3 className="font-display font-black text-2xl uppercase text-slate-950 mt-1">18-Hole Double Loop</h3>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Monday – Friday</span>
                  <span className="font-mono font-black text-slate-900">£14.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Saturday – Sunday</span>
                  <span className="font-mono font-black text-slate-900">£18.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Twilight (After 4pm)</span>
                  <span className="font-mono font-black text-emerald-700">£12.00</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onOpenQuickBook('majors')}
              className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Book 18 Holes
            </button>
          </div>

          <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Rentals</span>
              <h3 className="font-display font-black text-2xl uppercase text-slate-950 mt-1">Equipment Hire</h3>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Full Bag Rental</span>
                  <span className="font-mono font-black text-slate-900">£12.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Pull Trolley</span>
                  <span className="font-mono font-black text-slate-900">£4.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Electric Powakaddy</span>
                  <span className="font-mono font-black text-slate-900">£10.00</span>
                </div>
              </div>
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              American Golf superstore on site if you require balls, tees, gloves, or apparel.
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

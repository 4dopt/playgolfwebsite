import React from 'react';
import { Target, Flag, Sparkles, Utensils, Award, Users, ChevronRight, Clock, MapPin, Car, ShieldCheck, Flame, Compass } from 'lucide-react';
import { VENUE_INFO } from '../siteData';
import HeroSlider from './HeroSlider';

interface HomeViewProps {
  onNavigate: (tab: 'home' | 'driving-range' | 'majors-course' | 'putt-crazy' | 'interactive-darts' | 'kitchen-bar' | 'kids-parties' | 'events') => void;
  onOpenQuickBook: (activity?: 'range' | 'majors' | 'putt' | 'darts') => void;
}

export default function HomeView({ onNavigate, onOpenQuickBook }: HomeViewProps) {
  return (
    <div className="space-y-16 animate-fade-in">
      
      {/* 1. Interactive Hero Slider */}
      <HeroSlider 
        onNavigate={onNavigate} 
        onOpenQuickBook={onOpenQuickBook} 
      />

      {/* Trust & Venue Highlights Bar */}
      <div className="bg-white border-4 border-slate-950 rounded-2xl p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center font-mono">
          <div className="border-r border-slate-200 last:border-none p-2">
            <span className="text-emerald-800 font-black text-2xl md:text-3xl font-display block">56 BAYS</span>
            <span className="text-slate-600 text-xs font-bold uppercase">2 Tiers · Covered & Floodlit</span>
          </div>
          <div className="md:border-r border-slate-200 last:border-none p-2">
            <span className="text-emerald-800 font-black text-2xl md:text-3xl font-display block">9 MAJORS</span>
            <span className="text-slate-600 text-xs font-bold uppercase">Augusta & Troon Replicas</span>
          </div>
          <div className="border-r border-slate-200 last:border-none p-2">
            <span className="text-emerald-800 font-black text-2xl md:text-3xl font-display block">250+ CARS</span>
            <span className="text-slate-600 text-xs font-bold uppercase">Free On-Site Parking</span>
          </div>
          <div className="p-2">
            <span className="text-amber-500 font-black text-2xl md:text-3xl font-display block">4.6 ★</span>
            <span className="text-slate-600 text-xs font-bold uppercase">1,200+ Google Reviews</span>
          </div>
        </div>
      </div>

      {/* 2. Key Attractions Bento Grid */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-black uppercase tracking-widest text-emerald-700 bg-emerald-100 border border-emerald-800 px-3 py-1 rounded-full">
              Everything Under One Roof
            </span>
            <h2 className="text-3xl md:text-4xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
              Explore Playgolf Northwick Park
            </h2>
          </div>
          <p className="text-slate-600 text-sm max-w-md">
            Whether you’re grinding your swing, playing legendary replica greens, challenging friends on crazy golf, or enjoying stone-baked pizza with live sports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Driving Range */}
          <div 
            onClick={() => onNavigate('driving-range')}
            className="group cursor-pointer bg-white border-4 border-slate-950 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:translate-y-[-3px] hover:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-emerald-100 border-2 border-slate-950 rounded-2xl flex items-center justify-center text-emerald-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold bg-slate-100 border border-slate-300 px-2.5 py-1 rounded-lg text-slate-700">
                  from £10 / bay
                </span>
              </div>
              <h3 className="text-2xl font-black font-display text-slate-950 uppercase tracking-tight mb-2 group-hover:text-emerald-700 transition-colors">
                Two-Tier Driving Range
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4">
                56 floodlit bays across 2 tiers with Power Tee auto-feed, shelter from rain and sun shade, and targets from 50 to 300+ yards.
              </p>
            </div>
            <div className="flex items-center text-xs font-black font-display uppercase tracking-wider text-emerald-700 gap-1 group-hover:gap-2 transition-all">
              <span>View Bays & Pricing</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 2: The Majors Course */}
          <div 
            onClick={() => onNavigate('majors-course')}
            className="group cursor-pointer bg-white border-4 border-slate-950 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:translate-y-[-3px] hover:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-yellow-100 border-2 border-slate-950 rounded-2xl flex items-center justify-center text-amber-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Flag className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold bg-yellow-100 border border-yellow-400 px-2.5 py-1 rounded-lg text-yellow-900">
                  Unique in the UK
                </span>
              </div>
              <h3 className="text-2xl font-black font-display text-slate-950 uppercase tracking-tight mb-2 group-hover:text-amber-800 transition-colors">
                The Majors 9-Hole Course
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4">
                Play replica holes inspired by Augusta’s Amen Corner, Royal Troon’s Postage Stamp, and St Andrews’ Swilcan Bridge.
              </p>
            </div>
            <div className="flex items-center text-xs font-black font-display uppercase tracking-wider text-amber-800 gap-1 group-hover:gap-2 transition-all">
              <span>Hole-by-Hole Guide</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 3: Putt Crazy Adventure Golf */}
          <div 
            onClick={() => onNavigate('putt-crazy')}
            className="group cursor-pointer bg-white border-4 border-slate-950 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:translate-y-[-3px] hover:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-blue-100 border-2 border-slate-950 rounded-2xl flex items-center justify-center text-blue-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold bg-blue-100 border border-blue-400 px-2.5 py-1 rounded-lg text-blue-900">
                  18 Neon Holes
                </span>
              </div>
              <h3 className="text-2xl font-black font-display text-slate-950 uppercase tracking-tight mb-2 group-hover:text-blue-700 transition-colors">
                Putt Crazy Adventure Golf
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4">
                Winding loops, tunnels, bridges, and glowing obstacles. Fun for friends, date nights, family outings, and kids celebrations.
              </p>
            </div>
            <div className="flex items-center text-xs font-black font-display uppercase tracking-wider text-blue-700 gap-1 group-hover:gap-2 transition-all">
              <span>Explore Adventure Golf</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 4: Gran Darts Interactive Darts */}
          <div 
            onClick={() => onNavigate('interactive-darts')}
            className="group cursor-pointer bg-white border-4 border-slate-950 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:translate-y-[-3px] hover:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-red-100 border-2 border-slate-950 rounded-2xl flex items-center justify-center text-red-700 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold bg-red-100 border border-red-400 px-2.5 py-1 rounded-lg text-red-900">
                  Auto-Scoring
                </span>
              </div>
              <h3 className="text-2xl font-black font-display text-slate-950 uppercase tracking-tight mb-2 group-hover:text-red-700 transition-colors">
                Interactive Gran Darts
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4">
                Smart electronic boards with automatic scoring, digital overhead brackets, 10+ animated games (Killer, Cricket, 501), and booth service.
              </p>
            </div>
            <div className="flex items-center text-xs font-black font-display uppercase tracking-wider text-red-700 gap-1 group-hover:gap-2 transition-all">
              <span>Explore Smart Darts</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 5: Blue Zenzer & Anthem Sports Bar */}
          <div 
            onClick={() => onNavigate('kitchen-bar')}
            className="group cursor-pointer bg-white border-4 border-slate-950 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:translate-y-[-3px] hover:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-orange-100 border-2 border-slate-950 rounded-2xl flex items-center justify-center text-orange-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Utensils className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold bg-orange-100 border border-orange-400 px-2.5 py-1 rounded-lg text-orange-900">
                  Massive Live Screen
                </span>
              </div>
              <h3 className="text-2xl font-black font-display text-slate-950 uppercase tracking-tight mb-2 group-hover:text-orange-700 transition-colors">
                Blue Zenzer & Anthem Sports Bar
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4">
                An exceptional Indo-Italian fusion restaurant & Anthem Sports Bar featuring a massive live screen for live sports, stone-baked pizzas, and beers on draught and in bottles.
              </p>
            </div>
            <div className="flex items-center text-xs font-black font-display uppercase tracking-wider text-orange-700 gap-1 group-hover:gap-2 transition-all">
              <span>View Full Menu</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 6: Kids Birthday Parties (The existing flagship feature) */}
          <div 
            onClick={() => onNavigate('kids-parties')}
            className="group cursor-pointer bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-400 border-4 border-slate-950 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:translate-y-[-3px] hover:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-white border-2 border-slate-950 rounded-2xl flex items-center justify-center text-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  🎈
                </div>
                <span className="text-xs font-mono font-black bg-slate-950 text-yellow-300 px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  Complete Planner
                </span>
              </div>
              <h3 className="text-2xl font-black font-display text-slate-950 uppercase tracking-tight mb-2">
                Kids Birthday Parties
              </h3>
              <p className="text-slate-900 text-xs md:text-sm font-medium leading-relaxed mb-4">
                Driving range or Putt Crazy parties with fresh hot meals, unlimited squash, custom party bags & printable booking inquiry.
              </p>
            </div>
            <div className="flex items-center text-xs font-black font-display uppercase tracking-wider text-slate-950 gap-1 group-hover:gap-2 transition-all bg-white border-2 border-slate-950 py-2 px-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] w-fit">
              <span>Open Kids Party Brochure & Planner</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

        </div>
      </section>

      {/* 3. Popular Package Spotlight: "Drive, Dine & Unwind" (Inspiration from competitor Just Golf) */}
      <section className="bg-white border-4 border-slate-950 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-orange-100 border border-orange-400 text-orange-900 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase">
              <Flame className="w-4 h-4 text-orange-600" />
              London’s Best Golf Social Deal
            </div>
            
            <h2 className="text-3xl md:text-4xl font-black font-display text-slate-950 uppercase tracking-tight">
              Drink & Driving Range Offer
            </h2>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Take the stress out of planning your evening. Enjoy 1 full hour of floodlit driving range fun for 2 people with 100 balls to share, plus 1 artisan stone-baked pizza with 2 toppings and 2 cold pints of beer or soft drinks at Blue Zenzer & Anthem Sports Bar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                60 Mins Range Bay Hire (2 People)
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                100 Balls to Share (Power Tee)
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                1 Pizza with Choice of 2 Toppings
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                2 Pints of Beer or Soft Drinks
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 sm:col-span-2 text-emerald-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                £5 for each additional player
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenQuickBook('range')}
                className="px-6 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all hover:scale-105"
              >
                Book This Deal (£40.00 For Two)
              </button>
              <button
                onClick={() => onNavigate('kitchen-bar')}
                className="text-xs font-bold font-display uppercase tracking-wider text-slate-700 hover:text-slate-950 underline"
              >
                See Blue Zenzer Menu & Anthem Drinks →
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-xs font-mono uppercase bg-white/20 px-2 py-0.5 rounded font-bold">
                Special Offer
              </span>
              <div className="text-right">
                <span className="text-3xl font-black font-display">£40.00</span>
                <span className="block text-[10px] text-amber-100 uppercase tracking-widest font-mono">Total For Two</span>
              </div>
            </div>
            
            <div className="p-4 bg-slate-950/20 rounded-xl space-y-2 border border-white/20">
              <div className="text-xs font-bold uppercase tracking-wider text-yellow-200">
                What’s Included:
              </div>
              <ul className="text-xs space-y-1.5 opacity-95">
                <li>&bull; 1 Hour Upper or Lower Bay for 2 People</li>
                <li>&bull; 100 Balls to share</li>
                <li>&bull; 1 Freshly baked pizza with 2 toppings</li>
                <li>&bull; 2 Pints of beer or refreshing soft drinks</li>
                <li>&bull; £5 for each additional player</li>
              </ul>
            </div>

            <p className="text-[11px] text-amber-100 font-medium">
              Available 7 days a week. Book online or walk in.
            </p>
          </div>

        </div>
      </section>

      {/* 4. Plan Your Visit & Location Details */}
      <section className="bg-slate-100 border-4 border-slate-950 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-mono font-black uppercase text-slate-600 tracking-wider">
            Getting Here
          </span>
          <h2 className="text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-1">
            Easy Access from Central London & Middlesex
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Located adjacent to Northwick Park underground station with extensive free on-site parking for over 250 vehicles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
          
          <div className="bg-white border-2 border-slate-950 rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
            <div className="w-9 h-9 bg-emerald-100 border border-slate-950 rounded-xl flex items-center justify-center text-emerald-800">
              <MapPin className="w-5 h-5" />
            </div>
            <h4 className="font-display font-black text-sm uppercase text-slate-950">Address</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {VENUE_INFO.address}
            </p>
            <p className="text-[11px] font-mono text-emerald-800 font-bold">
              Near Harrow-on-the-Hill & Wembley
            </p>
          </div>

          <div className="bg-white border-2 border-slate-950 rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
            <div className="w-9 h-9 bg-blue-100 border border-slate-950 rounded-xl flex items-center justify-center text-blue-800">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="font-display font-black text-sm uppercase text-slate-950">Public Transit</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Metropolitan Line:</strong> Northwick Park (2 mins walk). 20 mins direct from Baker Street.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Bakerloo & Overground:</strong> South Kenton (7 mins walk).
            </p>
          </div>

          <div className="bg-white border-2 border-slate-950 rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
            <div className="w-9 h-9 bg-yellow-100 border border-slate-950 rounded-xl flex items-center justify-center text-amber-900">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-display font-black text-sm uppercase text-slate-950">Opening Hours</h4>
            <div className="text-xs text-slate-600 space-y-1">
              <p><strong>Mon–Fri:</strong> 8:00 AM – 10:00 PM</p>
              <p><strong>Sat–Sun:</strong> 8:00 AM – 9:00 PM</p>
              <p className="text-[11px] text-slate-500 font-mono">Last balls sold 45 mins before close</p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

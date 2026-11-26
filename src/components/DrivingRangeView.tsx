import React, { useState } from 'react';
import { Target, Zap, Umbrella, Clock, Sparkles, Check, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { RANGE_PACKAGES, RANGE_TARIFFS } from '../siteData';
import RangeBayMap, { DeckTier, getReservedBaysForSlot } from './RangeBayMap';
import type { QuickBookOptions } from './QuickBookModal';

interface DrivingRangeViewProps {
  onOpenQuickBook: (activity?: 'range' | 'majors' | 'putt' | 'darts', options?: QuickBookOptions) => void;
  getSessionBookedBays?: (date: string, timeSlot: string) => number[];
}

export default function DrivingRangeView({ onOpenQuickBook, getSessionBookedBays }: DrivingRangeViewProps) {
  const [timeBand, setTimeBand] = useState<'mon-fri-day' | 'mon-fri-eve' | 'weekend'>('mon-fri-day');
  const [selectedTier, setSelectedTier] = useState<'downstairs' | 'upstairs'>('downstairs');
  const [playerCount, setPlayerCount] = useState<number>(2);
  const [includeDriveAndDine, setIncludeDriveAndDine] = useState<boolean>(false);
  const [needClubLoan, setNeedClubLoan] = useState<boolean>(false);
  const [mapTier, setMapTier] = useState<DeckTier>('lower');
  const [mapSelectedBay, setMapSelectedBay] = useState<number | null>(null);
  const [mapDate] = useState<string>(() => new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [mapTimeSlot, setMapTimeSlot] = useState<string>('18:30');

  // Dynamic calculation based on user specifications:
  // Mon-Fri (9am-5pm): £10 downstairs, £12.50 upstairs
  // Mon-Fri (5pm-9pm): £12.50 downstairs, £15 upstairs
  // Sat-Sun (9am-9pm): £15 downstairs, £17.50 upstairs
  // Additional players: £5 each (base includes 1 player)
  // All packages are for 1 Hour & 100 balls (not unlimited)
  // Drink & Driving Range offer: £40 for 2 people (1 hour, 100 balls to share, 1 pizza with 2 toppings + 2 pints)
  let baseRate = 10.00;
  if (timeBand === 'mon-fri-day') {
    baseRate = selectedTier === 'downstairs' ? 10.00 : 12.50;
  } else if (timeBand === 'mon-fri-eve') {
    baseRate = selectedTier === 'downstairs' ? 12.50 : 15.00;
  } else {
    // weekend
    baseRate = selectedTier === 'downstairs' ? 15.00 : 17.50;
  }

  // Extra player fee: £5 per additional player
  const extraPlayersCount = Math.max(0, playerCount - 1);
  const extraPlayersFee = extraPlayersCount * 5.00;

  // Drink & Range offer calculation: £40 for 2 people (+ £5 per additional player beyond 2)
  const drinkAndRangeOfferBase = 40.00;
  const drinkAndRangeExtraPlayers = Math.max(0, playerCount - 2) * 5.00;
  const drinkAndRangeTotal = drinkAndRangeOfferBase + drinkAndRangeExtraPlayers;

  const clubRate = needClubLoan ? (3.00 * playerCount) : 0;
  const estimatedTotal = includeDriveAndDine
    ? drinkAndRangeTotal + clubRate
    : baseRate + extraPlayersFee + clubRate;

  return (
    <div className="space-y-14 animate-fade-in">
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white border-4 border-slate-950 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-yellow-400 text-slate-950 px-3 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Target className="w-3.5 h-3.5 text-slate-950" />
            North West London’s Premier Range
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-display uppercase tracking-tight text-white">
            56 Two-Tier Floodlit Driving Range
          </h1>
          <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
            Practice in covered comfort. Featuring automated Power Tee ball delivery, two-tier covered bays providing shelter from rain and shade from the sun, laser-surveyed target greens, and food & drinks served to your bay.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={() => onOpenQuickBook('range')}
              className="px-6 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              ⚡ Reserve a Bay Online
            </button>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-200">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Bays Available Today &bull; Walk-Ins Always Welcome
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Driving Range Bay Map Explorer */}
      <div className="bg-white border-4 border-slate-950 rounded-3xl p-4 sm:p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] md:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] space-y-4 sm:space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
              Interactive Bay Selector · Two-Tier Deck
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-1">
              Explore & Choose Your Driving Range Bay
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Switch between Ground Floor (Bays 106–123) and First Floor (Bays 204–225), tap any open bay to preview its sightline, and reserve it directly.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-2 shrink-0">
            <label htmlFor="range-map-slot" className="text-xs font-mono font-bold text-slate-600 whitespace-nowrap">
              Preview Slot:
            </label>
            <select
              id="range-map-slot"
              value={mapTimeSlot}
              onChange={(e) => {
                const nextSlot = e.target.value;
                setMapTimeSlot(nextSlot);
                if (mapSelectedBay !== null) {
                  const floor: DeckTier = mapSelectedBay >= 200 ? 'upper' : 'lower';
                  const sessionBooked = getSessionBookedBays ? getSessionBookedBays(mapDate, nextSlot) : [];
                  if (getReservedBaysForSlot(mapDate, nextSlot, floor, sessionBooked).has(mapSelectedBay)) {
                    setMapSelectedBay(null);
                  }
                }
              }}
              className="flex-1 sm:flex-none bg-slate-50 border-2 border-slate-950 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 min-h-[42px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="09:00">09:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="13:30">01:30 PM</option>
              <option value="15:30">03:30 PM</option>
              <option value="17:00">05:00 PM</option>
              <option value="18:30">06:30 PM</option>
              <option value="20:00">08:00 PM</option>
            </select>
          </div>
        </div>

        <RangeBayMap
          selectedTier={mapTier}
          selectedBay={mapSelectedBay}
          onSelectTier={(tier) => setMapTier(tier)}
          onSelectBay={(bay, tier) => {
            setMapSelectedBay(bay);
            setMapTier(tier);
          }}
          selectedDate={mapDate}
          timeSlot={mapTimeSlot}
          lowerPriceLabel="from £10.00"
          upperPriceLabel="from £12.50"
          sessionBookedBays={getSessionBookedBays ? getSessionBookedBays(mapDate, mapTimeSlot) : []}
        />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
          <div className="text-xs font-mono text-slate-600 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              {mapSelectedBay !== null
                ? `Ready to book Bay ${mapSelectedBay} (${mapSelectedBay >= 200 ? 'First Floor · Upstairs' : 'Ground Floor · Lower'})`
                : 'Pick a bay above or continue to choose your bay inside the booking popup.'}
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenQuickBook('range', {
                tier: mapSelectedBay !== null ? (mapSelectedBay >= 200 ? 'upper' : 'lower') : mapTier,
                bay: mapSelectedBay,
                startOnBayMap: mapSelectedBay === null,
              })
            }
            className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)] transition-transform hover:scale-[1.02] active:scale-95 inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>{mapSelectedBay !== null ? `Reserve Bay ${mapSelectedBay}` : 'Open Bay Booking Map'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. Official Pricing Tariffs (Tier & Time Matrix) */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-black uppercase text-emerald-700 bg-emerald-100 border border-emerald-800 px-3 py-1 rounded-full">
            Standard Bay Pricing
          </span>
          <h2 className="text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
            Two-Tier Bay Hire Rates
          </h2>
          <p className="text-slate-600 text-sm">
            All bay packages are for 1 hour and 100 balls. £5 for each additional player. Choose lower deck with automated Power Tee or upper deck for panoramic views.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RANGE_TARIFFS.map((tariff, idx) => (
            <div
              key={idx}
              className="bg-white border-4 border-slate-950 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] relative"
            >
              {tariff.badge && (
                <div className="absolute -top-3.5 right-6 bg-yellow-400 text-slate-950 border-2 border-slate-950 px-3 py-0.5 rounded-full text-xs font-mono font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  {tariff.badge}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                    {tariff.days}
                  </span>
                  <h3 className="text-xl font-black font-display text-slate-950 uppercase tracking-tight mt-1">
                    {tariff.period}
                  </h3>
                  <div className="text-xs font-mono font-semibold text-emerald-800 mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {tariff.times}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                  {/* Downstairs */}
                  <div className="bg-slate-50 border-2 border-slate-950 rounded-2xl p-3.5 text-center">
                    <span className="text-[10px] font-mono font-black uppercase text-slate-500 block">
                      Downstairs Tier
                    </span>
                    <span className="text-2xl font-black font-display text-slate-950 block my-1">
                      £{tariff.downstairs.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-bold block">
                      Power Tee Auto
                    </span>
                  </div>

                  {/* Upstairs */}
                  <div className="bg-emerald-50 border-2 border-emerald-800 rounded-2xl p-3.5 text-center">
                    <span className="text-[10px] font-mono font-black uppercase text-emerald-800 block">
                      Upstairs Tier
                    </span>
                    <span className="text-2xl font-black font-display text-emerald-900 block my-1">
                      £{tariff.upstairs.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-bold block">
                      Panoramic View
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {tariff.notes}
                </p>

                <div className="space-y-1.5 text-xs text-slate-700 font-medium pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                    <span>1 Hour bay & 100 balls included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                    <span>£5 for each additional player</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                    <span>Covered bay · Rain & sun shade</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenQuickBook('range')}
                className="w-full mt-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-[1.02]"
              >
                Book This Time Band
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Key Technology & Facilities Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-emerald-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-emerald-800">
            <Zap className="w-5 h-5 text-emerald-700" />
          </div>
          <h3 className="font-display font-black text-sm uppercase text-slate-950">Power Tee Automated</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            No more bending down to place golf balls. Power Tee serves your ball directly at your chosen tee height automatically after every swing.
          </p>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-sky-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-sky-800">
            <Umbrella className="w-5 h-5 text-sky-700" />
          </div>
          <h3 className="font-display font-black text-sm uppercase text-slate-950">Rain & Sun Covered</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Overhead roof canopy provides shelter from rain and shade from the sun across both tiers. Please note bays are open-air and not heated or protected from wind.
          </p>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-blue-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-blue-800">
            <Target className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="font-display font-black text-sm uppercase text-slate-950">Target Greens & 300+ Yds</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Laser-measured illuminated target greens with flagsticks starting at 50 yards out to the 300+ yard back netting for big hitters.
          </p>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-yellow-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-amber-900">
            <Sparkles className="w-5 h-5 text-amber-700" />
          </div>
          <h3 className="font-display font-black text-sm uppercase text-slate-950">Food & Drinks to Bay</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Order stone-baked pizzas, Indo-Italian fusion dishes, and ice-cold beers from Blue Zenzer & Anthem Sports Bar delivered straight to your bay table.
          </p>
        </div>

      </div>

      {/* 4. Range Packages Showcase Grid */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-black uppercase text-emerald-700 bg-emerald-100 border border-emerald-800 px-3 py-1 rounded-full">
            Featured Packages
          </span>
          <h2 className="text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
            Social Deals & Combos
          </h2>
          <p className="text-slate-600 text-sm">
            Combine your practice session with Blue Zenzer Indo-Italian dining and Anthem Sports Bar favorites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RANGE_PACKAGES.map((pkg) => (
            <div 
              key={pkg.id}
              className={`bg-white border-4 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] relative transition-all ${
                pkg.isBestValue ? 'border-amber-500 ring-2 ring-amber-400' : 'border-slate-950'
              }`}
            >
              {pkg.isBestValue && (
                <div className="absolute -top-3.5 right-6 bg-amber-400 text-slate-950 border-2 border-slate-950 px-3 py-0.5 rounded-full text-xs font-mono font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  ⭐ Most Popular Social Deal
                </div>
              )}

              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-mono font-bold uppercase text-slate-500">
                    {pkg.duration} &bull; Up to {pkg.maxPeople} Guests
                  </span>
                  <div className="text-right">
                    <span className="text-2xl font-black font-display text-emerald-800 leading-none">
                      £{pkg.price.toFixed(2)}
                    </span>
                    <span className="block text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                      {pkg.priceLabel}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl md:text-2xl font-black font-display text-slate-950 uppercase tracking-tight mb-2">
                  {pkg.name}
                </h3>
                
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4">
                  {pkg.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 mb-6">
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onOpenQuickBook('range')}
                className={`w-full py-3 rounded-xl font-display font-black text-xs uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-[1.02] ${
                  pkg.isBestValue ? 'bg-amber-400 hover:bg-amber-500 text-slate-950' : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                Select & Book Bay
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Interactive Live Bay Calculator */}
      <div className="bg-slate-50 border-4 border-slate-950 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
        <div className="max-w-xl mb-6">
          <span className="text-xs font-mono font-black uppercase text-emerald-700 tracking-wider">
            Custom Calculator
          </span>
          <h2 className="text-2xl md:text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-1">
            Build Your Range Visit
          </h2>
          <p className="text-slate-600 text-xs md:text-sm">
            Select your visiting time band, deck tier, golfers, and optional pizza & drink combos to calculate your exact trip total.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-7 space-y-5">
            {/* Visiting Time Band */}
            <div>
              <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-2">
                1. Visiting Day & Time Band
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setTimeBand('mon-fri-day')}
                  className={`p-3 rounded-2xl border-2 text-left transition-all ${
                    timeBand === 'mon-fri-day'
                      ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <span className="text-xs font-display font-black uppercase block">
                    Mon – Fri (9am – 5pm)
                  </span>
                  <span className="text-[11px] opacity-85 block mt-0.5">
                    £10 Down / £12.50 Up
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setTimeBand('mon-fri-eve')}
                  className={`p-3 rounded-2xl border-2 text-left transition-all ${
                    timeBand === 'mon-fri-eve'
                      ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <span className="text-xs font-display font-black uppercase block">
                    Mon – Fri (5pm – 9pm)
                  </span>
                  <span className="text-[11px] opacity-85 block mt-0.5">
                    £12.50 Down / £15 Up
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setTimeBand('weekend')}
                  className={`p-3 rounded-2xl border-2 text-left transition-all ${
                    timeBand === 'weekend'
                      ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <span className="text-xs font-display font-black uppercase block">
                    Sat – Sun (9am – 9pm)
                  </span>
                  <span className="text-[11px] opacity-85 block mt-0.5">
                    £15 Down / £17.50 Up
                  </span>
                </button>
              </div>
            </div>

            {/* Deck Tier */}
            <div>
              <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-2">
                2. Deck Level Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedTier('downstairs')}
                  className={`p-3 rounded-2xl border-2 font-display font-bold text-xs uppercase tracking-wider text-center transition-all ${
                    selectedTier === 'downstairs'
                      ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Downstairs Deck (Power Tee Auto-Feed)
                  <span className="block text-[11px] font-mono normal-case mt-0.5 opacity-90">
                    £{timeBand === 'mon-fri-day' ? '10.00' : timeBand === 'mon-fri-eve' ? '12.50' : '15.00'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTier('upstairs')}
                  className={`p-3 rounded-2xl border-2 font-display font-bold text-xs uppercase tracking-wider text-center transition-all ${
                    selectedTier === 'upstairs'
                      ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Upstairs Deck (Elevated Panoramic)
                  <span className="block text-[11px] font-mono normal-case mt-0.5 opacity-90">
                    £{timeBand === 'mon-fri-day' ? '12.50' : timeBand === 'mon-fri-eve' ? '15.00' : '17.50'}
                  </span>
                </button>
              </div>
            </div>

            {/* Number of Players */}
            <div>
              <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-2">
                3. Number of Golfers in Bay (Max 4)
              </label>
              <div className="flex items-center gap-3">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPlayerCount(num)}
                    className={`flex-1 py-2.5 rounded-xl border-2 font-mono font-bold text-sm transition-all ${
                      playerCount === num
                        ? 'bg-slate-950 text-white border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {num} {num === 1 ? 'Player' : 'Players'}
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons checkboxes */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <label 
                onClick={() => setIncludeDriveAndDine(!includeDriveAndDine)}
                className={`p-3 rounded-2xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                  includeDriveAndDine ? 'bg-amber-50 border-amber-500 shadow-[2px_2px_0px_0px_rgba(245,158,11,1)]' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">🍕</span>
                  <div>
                    <div className="font-display font-bold text-xs text-slate-900 uppercase">
                      Upgrade to "Drink & Driving Range Offer" (£40 for 2 People)
                    </div>
                    <div className="text-[11px] text-slate-600">
                      1 Hour bay hire, 100 balls to share, 1 pizza with 2 toppings + 2 pints of beer or soft drink. (£5 for extra players).
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={includeDriveAndDine}
                  onChange={(e) => setIncludeDriveAndDine(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </label>

              <label 
                onClick={() => setNeedClubLoan(!needClubLoan)}
                className={`p-3 rounded-2xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                  needClubLoan ? 'bg-emerald-50 border-emerald-500 shadow-[2px_2px_0px_0px_rgba(16,185,129,1)]' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">🏌️</span>
                  <div>
                    <div className="font-display font-bold text-xs text-slate-900 uppercase">
                      Add Loan Clubs (+£3.00 per player: £{(3 * playerCount).toFixed(2)})
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Standard set of premium loan irons/drivers provided at your bay.
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={needClubLoan}
                  onChange={(e) => setNeedClubLoan(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </label>
            </div>
          </div>

          {/* Calculator Output Card */}
          <div className="lg:col-span-5 bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-5">
            <h3 className="font-display font-black text-lg uppercase tracking-tight text-slate-950 border-b pb-2">
              Your Customized Visit
            </h3>

            <div className="space-y-2.5 text-xs text-slate-600">
              {includeDriveAndDine ? (
                <>
                  <div className="flex justify-between">
                    <span>Drink & Range Offer (2 Players Base)</span>
                    <span className="font-bold text-slate-900">£40.00</span>
                  </div>
                  <div className="flex justify-between text-amber-800">
                    <span>Includes 1 Pizza (2 toppings) + 2 Pints</span>
                    <span className="font-bold">Included</span>
                  </div>
                  {playerCount > 2 && (
                    <div className="flex justify-between text-slate-700">
                      <span>{playerCount - 2} Extra Player(s) (£5 each)</span>
                      <span className="font-bold text-slate-900">£{((playerCount - 2) * 5).toFixed(2)}</span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span>
                      1 Hour Bay Hire ({selectedTier === 'downstairs' ? 'Downstairs Deck' : 'Upstairs Deck'})
                    </span>
                    <span className="font-bold text-slate-900">£{baseRate.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      {extraPlayersCount > 0 ? `${extraPlayersCount} Extra Player(s) (£5 each)` : 'Extra Players'}
                    </span>
                    <span className="font-bold text-slate-900">
                      {extraPlayersCount > 0 ? `+£${extraPlayersFee.toFixed(2)}` : '£0.00 (1st player incl.)'}
                    </span>
                  </div>
                </>
              )}

              <div className="flex justify-between">
                <span>Golfers in bay</span>
                <span className="font-bold text-slate-900">{playerCount} golfers</span>
              </div>
              <div className="flex justify-between">
                <span>Balls included</span>
                <span className="font-mono font-bold text-emerald-700">100 BALLS (1 HOUR)</span>
              </div>
              {needClubLoan && (
                <div className="flex justify-between">
                  <span>Club loan ({playerCount} players)</span>
                  <span className="font-bold text-slate-900">£{clubRate.toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t-2 border-slate-950 flex justify-between items-baseline">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">Total Price</span>
                <span className="text-3xl font-black font-display text-emerald-800">
                  £{estimatedTotal.toFixed(2)}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                (£{(estimatedTotal / playerCount).toFixed(2)} per golfer)
              </span>
            </div>

            <button
              onClick={() =>
                onOpenQuickBook('range', {
                  tier: selectedTier === 'upstairs' ? 'upper' : 'lower',
                  startOnBayMap: true,
                })
              }
              className="w-full py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              Choose Bay & Reserve This Setup
            </button>
          </div>

        </div>
      </div>

      {/* 5. Range Guidelines & FAQ */}
      <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="font-display font-black text-xl uppercase tracking-tight text-slate-950 mb-4">
          Range Visitor Guidelines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600 leading-relaxed font-sans">
          <div>
            <h4 className="font-bold text-slate-900 uppercase mb-1">Dress Code</h4>
            <p>
              We embrace a modern, relaxed golfing culture. Trainers, gym wear, hoodies, and casual clothes are fully welcome. No golf shoes required.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 uppercase mb-1">Beginners & First-Timers</h4>
            <p>
              Never held a club before? Our staff will happily set you up with the right loan clubs and show you how the Power Tee system works.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 uppercase mb-1">Opening Hours</h4>
            <p>
              Open Monday to Friday 8am – 10pm (last balls 9:15pm) and Weekends 8am – 9pm (last balls 8:15pm). Free parking on site for 250+ cars.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

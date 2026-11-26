import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Calendar,
  Clock,
  Users,
  CheckCircle,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import RangeBayMap, {
  DeckTier,
  getBayFloor,
  getBayZoneLabel,
  getReservedBaysForSlot,
} from './RangeBayMap';

export interface QuickBookOptions {
  tier?: DeckTier;
  bay?: number | null;
  startOnBayMap?: boolean;
}

interface QuickBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialActivity?: 'range' | 'majors' | 'putt' | 'darts' | 'kids';
  initialOptions?: QuickBookOptions;
  onNavigateToKidsParties?: () => void;
  getSessionBookedBays?: (date: string, timeSlot: string) => number[];
  onBayBooked?: (date: string, timeSlot: string, bayNumber: number) => void;
}

export default function QuickBookModal({
  isOpen,
  onClose,
  initialActivity = 'range',
  initialOptions,
  onNavigateToKidsParties,
  getSessionBookedBays,
  onBayBooked,
}: QuickBookModalProps) {
  const [activity, setActivity] = useState<'range' | 'majors' | 'putt' | 'darts'>(
    initialActivity === 'kids' ? 'range' : initialActivity
  );
  const [rangeStep, setRangeStep] = useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [timeSlot, setTimeSlot] = useState<string>('18:30');
  const [players, setPlayers] = useState<number>(2);
  const [tierChoice, setTierChoice] = useState<DeckTier>('lower');
  const [selectedBay, setSelectedBay] = useState<number | null>(null);
  const [baySelectionError, setBaySelectionError] = useState<string | null>(null);
  const [holesChoice, setHolesChoice] = useState<9 | 18>(9);
  const [puttAdults, setPuttAdults] = useState<number>(2);
  const [puttKids, setPuttKids] = useState<number>(1);
  const [dartsDuration, setDartsDuration] = useState<30 | 60>(30);
  const [addFoodCombo, setAddFoodCombo] = useState<boolean>(false);
  const [addClubHire, setAddClubHire] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>('');

  // Sync modal state whenever it opens with new initial props
  useEffect(() => {
    if (isOpen) {
      const nextActivity = initialActivity === 'kids' ? 'range' : initialActivity;
      setActivity(nextActivity);
      setIsSubmitted(false);
      setBaySelectionError(null);

      if (nextActivity === 'range') {
        if (initialOptions?.bay != null) {
          setSelectedBay(initialOptions.bay);
          setTierChoice(getBayFloor(initialOptions.bay));
        } else if (initialOptions?.tier) {
          setTierChoice(initialOptions.tier);
          setSelectedBay(null);
        }
        setRangeStep(initialOptions?.startOnBayMap ? 2 : 1);
      } else {
        setRangeStep(1);
      }
    }
  }, [isOpen, initialActivity, initialOptions]);

  const sessionBookedForSlot = useMemo(
    () => (getSessionBookedBays ? getSessionBookedBays(selectedDate, timeSlot) : []),
    [getSessionBookedBays, selectedDate, timeSlot]
  );

  // If date or time changes and previously selected bay is reserved in the new slot, clear it
  useEffect(() => {
    if (activity === 'range' && selectedBay !== null) {
      const floor = getBayFloor(selectedBay);
      const reserved = getReservedBaysForSlot(selectedDate, timeSlot, floor, sessionBookedForSlot);
      if (reserved.has(selectedBay)) {
        setSelectedBay(null);
      }
    }
  }, [activity, selectedDate, timeSlot, selectedBay, sessionBookedForSlot]);

  if (!isOpen) return null;

  // Determine if selected date is weekend
  const dateObj = new Date(selectedDate);
  const dayOfWeek = isNaN(dateObj.getDay()) ? 1 : dateObj.getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
  const hour = parseInt(timeSlot.split(':')[0], 10);
  const isPeakEvening = !isWeekend && hour >= 17;

  // Effective tier follows the selected bay if one is picked
  const effectiveTier: DeckTier = selectedBay !== null ? getBayFloor(selectedBay) : tierChoice;

  const lowerRate = isWeekend ? 15.0 : isPeakEvening ? 12.5 : 10.0;
  const upperRate = isWeekend ? 17.5 : isPeakEvening ? 15.0 : 12.5;

  // Dynamic pricing calculation
  let basePrice = 0;
  let priceBreakdownLabel = '';

  if (activity === 'range') {
    if (addFoodCombo) {
      const extraGolfers = Math.max(0, players - 2);
      const extraGolfersFee = extraGolfers * 5.0;
      basePrice = 40.0 + extraGolfersFee;
      priceBreakdownLabel = `Drink & Range Offer (£40 for 2 · 100 balls · 1 pizza + 2 pints${
        extraGolfers > 0 ? ` + £${extraGolfersFee.toFixed(2)} extra` : ''
      })`;
    } else {
      const bayRate = effectiveTier === 'upper' ? upperRate : lowerRate;
      const tierText =
        effectiveTier === 'upper'
          ? `First Floor £${upperRate.toFixed(2)}`
          : `Ground Floor £${lowerRate.toFixed(2)}`;
      if (isWeekend) {
        priceBreakdownLabel = `1 Hr Bay (${tierText} · 100 Balls)`;
      } else if (isPeakEvening) {
        priceBreakdownLabel = `1 Hr Midweek Peak (${tierText} · 100 Balls)`;
      } else {
        priceBreakdownLabel = `1 Hr Midweek Day (${tierText} · 100 Balls)`;
      }
      const extraGolfers = Math.max(0, players - 1);
      const extraGolfersFee = extraGolfers * 5.0;
      basePrice = bayRate + extraGolfersFee;
      if (extraGolfers > 0) {
        priceBreakdownLabel += ` + £${extraGolfersFee.toFixed(2)} (${extraGolfers} extra @ £5)`;
      }
    }
  } else if (activity === 'majors') {
    const ratePerPlayer =
      holesChoice === 9 ? (isWeekend ? 14.0 : 12.5) : isWeekend ? 18.0 : 14.0;
    basePrice = ratePerPlayer * players;
    priceBreakdownLabel = `${holesChoice} Holes (${
      isWeekend ? 'Sat–Sun £' : 'Mon–Fri £'
    }${ratePerPlayer.toFixed(2)} × ${players} golfers)`;
  } else if (activity === 'putt') {
    const totalAdults = puttAdults * 9.95;
    const totalKids = puttKids * 6.95;
    basePrice = totalAdults + totalKids;
    priceBreakdownLabel = `Putt Crazy (${puttAdults} Adults @ £9.95 + ${puttKids} Kids @ £6.95)`;
  } else if (activity === 'darts') {
    basePrice = dartsDuration === 30 ? 10.0 : 20.0;
    priceBreakdownLabel =
      dartsDuration === 30
        ? '30 Mins Gran Darts (£10.00 for 2 people)'
        : '60 Mins Gran Darts (£20.00)';
  }

  const foodCost = activity !== 'range' && addFoodCombo ? 27.5 : 0;
  const effectivePlayers = activity === 'putt' ? puttAdults + puttKids : players;
  const clubHireCost = addClubHire ? 3.0 * effectivePlayers : 0;
  const totalPrice = basePrice + foodCost + clubHireCost;

  const isWideBayStep = activity === 'range' && rangeStep === 2 && !isSubmitted;
  const formId = 'quick-book-active-form';

  const handleSelectBayFromMap = (bayNumber: number, floor: DeckTier) => {
    setSelectedBay(bayNumber);
    setTierChoice(floor);
    setBaySelectionError(null);
  };

  const handleContinueToBayMap = () => {
    setBaySelectionError(null);
    setRangeStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activity === 'range' && rangeStep === 1) {
      handleContinueToBayMap();
      return;
    }
    if (activity === 'range' && selectedBay === null) {
      setBaySelectionError('Please select an available bay on the map before confirming.');
      return;
    }
    const generatedRef = `PGN-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(generatedRef);
    if (activity === 'range' && selectedBay !== null && onBayBooked) {
      onBayBooked(selectedDate, timeSlot, selectedBay);
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setRangeStep(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in no-print"
      onClick={onClose}
    >
      <div
        className={`bg-white border-t-4 border-x-0 sm:border-4 border-slate-950 rounded-t-3xl sm:rounded-3xl w-full h-[94dvh] sm:h-auto sm:max-h-[92vh] sm:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative flex flex-col overflow-hidden transition-[max-width] duration-200 ${
          isWideBayStep ? 'max-w-5xl' : 'max-w-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Sheet Grab Indicator */}
        <div className="sm:hidden bg-emerald-800 pt-2 pb-0.5 flex justify-center shrink-0">
          <span className="w-10 h-1 rounded-full bg-emerald-300/60" aria-hidden="true" />
        </div>

        {/* Sticky Top Header Bar */}
        <div className="shrink-0 bg-emerald-800 text-white px-4 py-3 sm:px-5 sm:py-4 border-b-4 border-slate-950 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display font-black text-base sm:text-xl uppercase tracking-tight text-white truncate">
              {activity === 'range' && !isSubmitted
                ? rangeStep === 1
                  ? 'Driving Range · Step 1 of 2'
                  : 'Pick Your Bay · Step 2 of 2'
                : 'Instant Bay & Activity Booking'}
            </h3>
            {activity === 'range' && !isSubmitted && (
              <div className="flex items-center gap-2.5 mt-0.5 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setRangeStep(1)}
                  className={`transition-colors ${
                    rangeStep === 1
                      ? 'text-yellow-300 font-bold underline underline-offset-4'
                      : 'text-emerald-200 hover:text-white'
                  }`}
                >
                  1. Session
                </button>
                <span className="text-emerald-400" aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={handleContinueToBayMap}
                  className={`transition-colors ${
                    rangeStep === 2
                      ? 'text-yellow-300 font-bold underline underline-offset-4'
                      : 'text-emerald-200 hover:text-white'
                  }`}
                >
                  2. Bay Map & Confirm
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="bg-slate-900 hover:bg-slate-950 text-white min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border-2 border-slate-900 transition-colors shrink-0"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-7 space-y-5 sm:space-y-6">
          {isSubmitted ? (
            <div className="text-center py-3 sm:py-4 space-y-5 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-100 border-4 border-emerald-700 rounded-full flex items-center justify-center mx-auto text-emerald-800 shadow-[4px_4px_0px_0px_rgba(4,120,87,1)]">
                <CheckCircle className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                  Booking Reserved · Pay on Arrival
                </p>
                <h4 className="text-2xl sm:text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-1">
                  You’re Booked In!
                </h4>
                <p className="text-slate-600 text-sm mt-1">
                  We have held your reservation and dispatched confirmation to{' '}
                  <span className="font-bold text-slate-900">{customerEmail || 'your email'}</span>.
                </p>
              </div>

              {/* Booking Summary Box */}
              <div className="bg-slate-50 border-3 border-slate-950 rounded-2xl p-4 sm:p-5 text-left space-y-3 font-sans shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">Booking Reference</span>
                  <span className="font-mono font-black text-emerald-700 text-base tabular-nums">{bookingRef}</span>
                </div>
                <div className="flex justify-between items-start gap-3 text-sm">
                  <span className="text-slate-600 shrink-0">Activity</span>
                  <span className="font-bold text-slate-900 text-right">
                    {activity === 'range' &&
                      `Driving Range (${effectiveTier === 'upper' ? 'First Floor · Upstairs' : 'Ground Floor · Power Tee'})`}
                    {activity === 'majors' && `The Majors Course (${holesChoice} Holes)`}
                    {activity === 'putt' && 'Putt Crazy Adventure Golf'}
                    {activity === 'darts' && `Gran Darts (${dartsDuration} Mins)`}
                  </span>
                </div>
                {activity === 'range' && selectedBay !== null && (
                  <div className="flex justify-between items-center gap-3 text-sm bg-yellow-100 border-2 border-slate-950 rounded-xl px-3 py-2">
                    <span className="text-slate-800 font-bold flex items-center gap-1.5 shrink-0">
                      <MapPin className="w-4 h-4 text-emerald-800" />
                      Assigned Bay
                    </span>
                    <div className="text-right">
                      <span className="font-mono font-black text-slate-950 text-base tabular-nums block leading-tight">
                        Bay {selectedBay} ({getBayFloor(selectedBay) === 'upper' ? 'First Floor' : 'Ground Floor'})
                      </span>
                      <span className="text-[11px] font-mono text-slate-700">
                        {getBayZoneLabel(selectedBay)}
                      </span>
                    </div>
                  </div>
                )}
                <div className="flex justify-between items-start gap-3 text-sm">
                  <span className="text-slate-600 shrink-0">Rate Plan</span>
                  <span className="font-mono font-semibold text-emerald-800 text-xs text-right">
                    {priceBreakdownLabel}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Date & Time</span>
                  <span className="font-bold font-mono tabular-nums text-slate-900">
                    {selectedDate} @ {timeSlot}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Guests</span>
                  <span className="font-bold text-slate-900">
                    {activity === 'putt'
                      ? `${puttAdults} Adults, ${puttKids} Kids`
                      : `${players} ${players === 1 ? 'Player' : 'Players'}`}
                  </span>
                </div>
                {addFoodCombo && (
                  <div className="flex justify-between items-start gap-3 text-sm text-emerald-700 font-medium">
                    <span className="shrink-0">{activity === 'range' ? 'Drink & Range Offer' : 'Pizza & Drinks Deal'}</span>
                    <span className="text-right">
                      {activity === 'range' ? '1 Pizza (2 toppings) + 2 Pints + 100 Balls' : '1 Pizza + 2 Pints'}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-2 border-t-2 border-slate-950 font-black text-lg">
                  <span className="font-display">Total on Arrival</span>
                  <span className="text-emerald-700 font-mono tabular-nums">£{totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="p-3.5 bg-yellow-50 border-2 border-yellow-500 rounded-xl text-xs text-slate-700 text-left flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                <span>
                  Please arrive 10 minutes before your tee/bay time at{' '}
                  <strong>280 Watford Road, Harrow HA1 3TZ</strong>. Free on-site parking is available for 250+ cars.
                </span>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full py-3.5 bg-slate-900 hover:bg-slate-950 text-white font-display font-black text-sm uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] min-h-[48px]"
                >
                  Done & Return to Site
                </button>
              </div>
            </div>
          ) : activity === 'range' && rangeStep === 2 ? (
            /* STEP 2 FOR DRIVING RANGE: INTERACTIVE BAY MAP + GUEST DETAILS */
            <form id={formId} onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Compact Session Bar & Mobile-Friendly Date/Time Switchers */}
              <div className="bg-slate-50 border-2 border-slate-950 rounded-2xl p-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                <div className="flex items-center justify-between md:justify-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRangeStep(1)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-100 text-slate-900 font-mono font-bold text-xs rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)] transition-colors whitespace-nowrap min-h-[38px]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>
                  <div className="text-xs font-mono text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 justify-end md:justify-start">
                    <span className="font-bold text-slate-900">
                      {players} {players === 1 ? 'Golfer' : 'Golfers'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>1 Hr · 100 Balls</span>
                    {addFoodCombo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-800 font-bold">Drink & Range</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Live Date & Time Switchers */}
                <div className="grid grid-cols-2 md:flex items-center gap-2">
                  <input
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    aria-label="Booking Date"
                    className="w-full md:w-auto bg-white border-2 border-slate-950 rounded-xl px-2.5 py-2 text-xs font-mono font-bold text-slate-900 min-h-[42px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    aria-label="Booking Time Slot"
                    className="w-full md:w-auto bg-white border-2 border-slate-950 rounded-xl px-2.5 py-2 text-xs font-mono font-bold text-slate-900 min-h-[42px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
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

              {/* Interactive Clickable Driving Range Bay Map */}
              <RangeBayMap
                selectedTier={tierChoice}
                selectedBay={selectedBay}
                onSelectTier={(tier) => setTierChoice(tier)}
                onSelectBay={handleSelectBayFromMap}
                selectedDate={selectedDate}
                timeSlot={timeSlot}
                lowerPriceLabel={addFoodCombo ? 'Incl. £40' : `£${lowerRate.toFixed(2)}`}
                upperPriceLabel={addFoodCombo ? 'Incl. £40' : `£${upperRate.toFixed(2)}`}
                sessionBookedBays={sessionBookedForSlot}
                compact
              />

              {baySelectionError && (
                <div
                  role="alert"
                  className="bg-red-50 border-2 border-red-600 text-red-900 text-xs font-mono font-bold rounded-xl px-4 py-2.5"
                >
                  {baySelectionError}
                </div>
              )}

              {/* Guest Details */}
              <div className="space-y-2.5 pt-2 border-t border-slate-200">
                <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider">
                  Lead Booker Details
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name *"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-white border-2 border-slate-950 rounded-xl px-3 py-2.5 text-sm sm:text-xs text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-white border-2 border-slate-950 rounded-xl px-3 py-2.5 text-sm sm:text-xs text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / Mobile *"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-white border-2 border-slate-950 rounded-xl px-3 py-2.5 text-sm sm:text-xs text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                  />
                  <input
                    type="text"
                    placeholder="Left-handed clubs / notes?"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-white border-2 border-slate-950 rounded-xl px-3 py-2.5 text-sm sm:text-xs text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                  />
                </div>
              </div>
            </form>
          ) : (
            /* STEP 1 (OR FULL FORM FOR MAJORS / PUTT / DARTS) */
            <form id={formId} onSubmit={handleSubmit} className="space-y-5">
              {/* Activity Choice Tabs */}
              <div>
                <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-2">
                  1. Select Facility / Experience
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActivity('range');
                      setRangeStep(1);
                    }}
                    className={`p-3 rounded-2xl border-2 text-left font-display font-black text-xs uppercase tracking-tight transition-all min-h-[72px] ${
                      activity === 'range'
                        ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                    }`}
                  >
                    <div className="text-base mb-1">🏌️‍♂️</div>
                    Driving Range
                    <span className="block text-[10px] font-sans font-medium opacity-85 mt-0.5">
                      Pick Your Bay
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivity('majors')}
                    className={`p-3 rounded-2xl border-2 text-left font-display font-black text-xs uppercase tracking-tight transition-all min-h-[72px] ${
                      activity === 'majors'
                        ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                    }`}
                  >
                    <div className="text-base mb-1">⛳</div>
                    Majors Course
                    <span className="block text-[10px] font-sans font-medium opacity-85 mt-0.5">
                      9 Replicas
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivity('putt')}
                    className={`p-3 rounded-2xl border-2 text-left font-display font-black text-xs uppercase tracking-tight transition-all min-h-[72px] ${
                      activity === 'putt'
                        ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                    }`}
                  >
                    <div className="text-base mb-1">✨</div>
                    Putt Crazy
                    <span className="block text-[10px] font-sans font-medium opacity-85 mt-0.5">
                      18 Holes
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivity('darts')}
                    className={`p-3 rounded-2xl border-2 text-left font-display font-black text-xs uppercase tracking-tight transition-all min-h-[72px] ${
                      activity === 'darts'
                        ? 'bg-red-600 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                    }`}
                  >
                    <div className="text-base mb-1">🎯</div>
                    Gran Darts
                    <span className="block text-[10px] font-sans font-medium opacity-85 mt-0.5">
                      Auto-Scoring
                    </span>
                  </button>
                </div>

                {onNavigateToKidsParties && (
                  <div className="mt-2 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigateToKidsParties();
                      }}
                      className="text-xs text-emerald-700 hover:text-emerald-900 font-bold underline inline-flex items-center gap-1"
                    >
                      Kids Birthday Party? Open the Kids Planner →
                    </button>
                  </div>
                )}
              </div>

              {/* Facility-Specific Configuration Card */}
              {activity === 'range' && (
                <div className="bg-emerald-50/70 border-2 border-emerald-600 rounded-2xl p-3.5 space-y-2.5">
                  <div className="flex flex-wrap justify-between items-baseline gap-1">
                    <label className="block text-xs font-mono font-bold uppercase text-emerald-900 tracking-wider">
                      Preferred Floor Deck
                    </label>
                    <span className="text-[11px] font-mono font-bold text-emerald-800">
                      {isWeekend
                        ? 'Weekend Rate'
                        : isPeakEvening
                        ? 'Mon–Fri Peak (5pm–9pm)'
                        : 'Mon–Fri Day (9am–5pm)'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setTierChoice('lower');
                        if (selectedBay !== null && getBayFloor(selectedBay) !== 'lower') {
                          setSelectedBay(null);
                        }
                      }}
                      className={`p-2.5 rounded-xl border-2 font-display font-bold text-center transition-all min-h-[58px] ${
                        tierChoice === 'lower'
                          ? 'bg-emerald-700 text-white border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      Ground Floor
                      <span className="block text-[10px] font-mono opacity-90">Bays 106–123</span>
                      <span className="block text-[11px] font-mono font-bold mt-0.5 tabular-nums">
                        £{lowerRate.toFixed(2)} · Power Tee
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTierChoice('upper');
                        if (selectedBay !== null && getBayFloor(selectedBay) !== 'upper') {
                          setSelectedBay(null);
                        }
                      }}
                      className={`p-2.5 rounded-xl border-2 font-display font-bold text-center transition-all min-h-[58px] ${
                        tierChoice === 'upper'
                          ? 'bg-emerald-700 text-white border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      First Floor
                      <span className="block text-[10px] font-mono opacity-90">Bays 204–225</span>
                      <span className="block text-[11px] font-mono font-bold mt-0.5 tabular-nums">
                        £{upperRate.toFixed(2)} · Panoramic
                      </span>
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-emerald-900 pt-0.5">
                    <span>1 Hour · 100 Balls Included · £5 extra player</span>
                    {selectedBay !== null && (
                      <span className="font-black text-slate-950 bg-yellow-300 border border-slate-950 px-2 py-0.5 rounded-md">
                        Bay {selectedBay} selected
                      </span>
                    )}
                  </div>
                </div>
              )}

              {activity === 'majors' && (
                <div className="bg-emerald-50/70 border-2 border-emerald-600 rounded-2xl p-3.5 space-y-2">
                  <div className="flex justify-between items-baseline">
                    <label className="block text-xs font-mono font-bold uppercase text-emerald-900 tracking-wider">
                      Course Length
                    </label>
                    <span className="text-[11px] font-mono font-bold text-emerald-800">
                      {isWeekend ? 'Weekend Rate' : 'Midweek Mon–Fri'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setHolesChoice(9)}
                      className={`p-2.5 rounded-xl border-2 font-display font-bold text-center transition-all min-h-[54px] ${
                        holesChoice === 9
                          ? 'bg-emerald-700 text-white border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      9 Holes (Quick Loop)
                      <span className="block text-[11px] font-mono font-bold mt-0.5 tabular-nums">
                        £{isWeekend ? '14.00' : '12.50'} / player
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHolesChoice(18)}
                      className={`p-2.5 rounded-xl border-2 font-display font-bold text-center transition-all min-h-[54px] ${
                        holesChoice === 18
                          ? 'bg-emerald-700 text-white border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      18 Holes (Championship)
                      <span className="block text-[11px] font-mono font-bold mt-0.5 tabular-nums">
                        £{isWeekend ? '18.00' : '14.00'} / player
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {activity === 'darts' && (
                <div className="bg-red-50/70 border-2 border-red-600 rounded-2xl p-3.5 space-y-2">
                  <div className="flex justify-between items-baseline">
                    <label className="block text-xs font-mono font-bold uppercase text-red-900 tracking-wider">
                      Gran Darts Session
                    </label>
                    <span className="text-[11px] font-mono font-bold text-red-700">Auto-Scoring</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setDartsDuration(30)}
                      className={`p-2.5 rounded-xl border-2 font-display font-bold text-center transition-all min-h-[54px] ${
                        dartsDuration === 30
                          ? 'bg-red-600 text-white border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      30 Minutes
                      <span className="block text-[11px] font-mono font-bold mt-0.5">
                        £10.00 (2 People)
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDartsDuration(60)}
                      className={`p-2.5 rounded-xl border-2 font-display font-bold text-center transition-all min-h-[54px] ${
                        dartsDuration === 60
                          ? 'bg-red-600 text-white border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      60 Minutes
                      <span className="block text-[11px] font-mono font-bold mt-0.5">
                        £20.00 (Up to 6)
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Date, Time, Players Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {/* Date */}
                <div>
                  <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-white border-2 border-slate-950 rounded-xl px-2.5 py-2 text-xs font-mono font-bold text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-1.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-700" />
                    Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-white border-2 border-slate-950 rounded-xl px-2.5 py-2 text-xs font-mono font-bold text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="09:00">09:00 AM (Early Bird)</option>
                    <option value="11:00">11:00 AM (Morning)</option>
                    <option value="13:30">01:30 PM (Midday)</option>
                    <option value="15:30">03:30 PM (Afternoon)</option>
                    <option value="17:00">05:00 PM (Twilight)</option>
                    <option value="18:30">06:30 PM (Floodlit)</option>
                    <option value="20:00">08:00 PM (Late)</option>
                  </select>
                </div>

                {/* Players / Guests */}
                {activity === 'putt' ? (
                  <div className="col-span-2 sm:col-span-1 bg-purple-50 border-2 border-purple-400 rounded-xl p-2.5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span>Adults (£9.95)</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={puttAdults <= 0 && puttKids <= 1}
                          onClick={() => setPuttAdults(Math.max(0, puttAdults - 1))}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-950 font-bold"
                        >
                          -
                        </button>
                        <span className="w-5 text-center font-bold text-xs tabular-nums">{puttAdults}</span>
                        <button
                          type="button"
                          disabled={puttAdults >= 10}
                          onClick={() => setPuttAdults(puttAdults + 1)}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-950 font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span>Kids (£6.95)</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={puttKids <= 0 && puttAdults <= 1}
                          onClick={() => setPuttKids(Math.max(0, puttKids - 1))}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-950 font-bold"
                        >
                          -
                        </button>
                        <span className="w-5 text-center font-bold text-xs tabular-nums">{puttKids}</span>
                        <button
                          type="button"
                          disabled={puttKids >= 10}
                          onClick={() => setPuttKids(puttKids + 1)}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-950 font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-1.5 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-emerald-700" />
                      {activity === 'range'
                        ? 'Golfers in Bay'
                        : activity === 'darts'
                        ? 'Players at Oche'
                        : 'Golfers'}
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={players <= 1}
                        onClick={() => setPlayers(Math.max(1, players - 1))}
                        className="w-11 h-11 sm:w-9 sm:h-11 rounded-xl border-2 border-slate-950 bg-slate-100 disabled:opacity-40 font-mono font-bold text-base"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center font-mono font-black text-base text-slate-900 tabular-nums">
                        {players}
                      </span>
                      <button
                        type="button"
                        disabled={players >= (activity === 'range' ? 4 : activity === 'darts' ? 6 : 8)}
                        onClick={() => setPlayers(players + 1)}
                        className="w-11 h-11 sm:w-9 sm:h-11 rounded-xl border-2 border-slate-950 bg-slate-100 disabled:opacity-40 font-mono font-bold text-base"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Add-on Bundles */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-1">
                  Enhance Your Visit
                </label>

                <div
                  onClick={() => setAddFoodCombo(!addFoodCombo)}
                  className={`p-3 rounded-2xl border-2 cursor-pointer flex items-center justify-between gap-3 transition-all ${
                    addFoodCombo
                      ? 'bg-amber-50 border-amber-600 shadow-[2px_2px_0px_0px_rgba(217,119,6,1)]'
                      : 'bg-white border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-amber-100 border border-amber-600 flex items-center justify-center text-lg shrink-0">
                      🍕
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-black text-xs text-slate-950 uppercase tracking-tight">
                        {activity === 'range'
                          ? 'Drink & Driving Range Offer (£40 for 2)'
                          : 'Add Pizza & Drinks Deal (+£27.50)'}
                      </div>
                      <div className="text-[11px] text-slate-600 leading-snug">
                        {activity === 'range'
                          ? '1 Hr bay, 100 balls, 1 pizza (2 toppings) + 2 pints (£5 extra player).'
                          : '1 freshly baked pizza (2 toppings) + 2 pints or soft drinks.'}
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={addFoodCombo}
                    onChange={(e) => setAddFoodCombo(e.target.checked)}
                    onClick={(e) => e.stopPropagation()}
                    className="w-5 h-5 rounded border-slate-950 text-emerald-600 shrink-0"
                  />
                </div>

                <div
                  onClick={() => setAddClubHire(!addClubHire)}
                  className={`p-3 rounded-2xl border-2 cursor-pointer flex items-center justify-between gap-3 transition-all ${
                    addClubHire
                      ? 'bg-emerald-50 border-emerald-600 shadow-[2px_2px_0px_0px_rgba(5,150,105,1)]'
                      : 'bg-white border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 border border-emerald-600 flex items-center justify-center text-lg shrink-0">
                      🏌️
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-black text-xs text-slate-950 uppercase tracking-tight">
                        Loan Club Hire (+£3.00 / player)
                      </div>
                      <div className="text-[11px] text-slate-600 leading-snug">
                        Premium irons and woods ready at your bay or tee.
                      </div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={addClubHire}
                    onChange={(e) => setAddClubHire(e.target.checked)}
                    onClick={(e) => e.stopPropagation()}
                    className="w-5 h-5 rounded border-slate-950 text-emerald-600 shrink-0"
                  />
                </div>
              </div>

              {/* Guest Details for non-range activities */}
              {activity !== 'range' && (
                <div className="space-y-2.5 pt-2 border-t border-slate-200">
                  <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider">
                    Lead Booker Details
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white border-2 border-slate-950 rounded-xl px-3 py-2.5 text-sm sm:text-xs text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-white border-2 border-slate-950 rounded-xl px-3 py-2.5 text-sm sm:text-xs text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / Mobile Number *"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-white border-2 border-slate-950 rounded-xl px-3 py-2.5 text-sm sm:text-xs text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                    />
                    <input
                      type="text"
                      placeholder="Special requests or left-handed clubs?"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-white border-2 border-slate-950 rounded-xl px-3 py-2.5 text-sm sm:text-xs text-slate-900 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                    />
                  </div>
                </div>
              )}
            </form>
          )}
        </div>

        {/* Pinned Thumb-Zone Action Footer Bar (always reachable without scrolling) */}
        {!isSubmitted && (
          <div className="shrink-0 bg-slate-900 text-white px-4 py-3 sm:px-6 sm:py-4 border-t-4 border-slate-950 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] sm:text-[11px] font-mono text-slate-300 truncate">
                {activity === 'range' && rangeStep === 2
                  ? selectedBay !== null
                    ? `Bay ${selectedBay} · ${getBayFloor(selectedBay) === 'upper' ? 'First Floor' : 'Ground Floor'}`
                    : 'Tap an open bay above'
                  : priceBreakdownLabel}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-black font-display text-yellow-400 tabular-nums">
                  £{totalPrice.toFixed(2)}
                </span>
                <span className="hidden sm:inline text-[10px] text-slate-400 font-mono">
                  Pay on arrival
                </span>
              </div>
            </div>

            {activity === 'range' && rangeStep === 1 ? (
              <button
                type="button"
                onClick={handleContinueToBayMap}
                className="px-4 sm:px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform active:scale-95 inline-flex items-center justify-center gap-1.5 min-h-[46px] whitespace-nowrap shrink-0"
              >
                <span>Choose Bay</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form={formId}
                className={`px-4 sm:px-6 py-3 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform active:scale-95 min-h-[46px] whitespace-nowrap shrink-0 ${
                  activity === 'range' && selectedBay === null
                    ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    : 'bg-yellow-400 hover:bg-yellow-300 text-slate-950'
                }`}
              >
                {activity === 'range'
                  ? selectedBay !== null
                    ? `Confirm Bay ${selectedBay}`
                    : 'Pick a Bay'
                  : 'Confirm Booking'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

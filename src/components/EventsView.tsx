import React, { useState } from 'react';
import { Users, Trophy, Sparkles, CheckCircle, ShieldCheck, Check, ChevronRight } from 'lucide-react';

export default function EventsView() {
  const [groupSize, setGroupSize] = useState<number>(12);
  const [selectedEventType, setSelectedEventType] = useState<'corporate' | 'society' | 'social'>('corporate');
  const [selectedCateringTier, setSelectedCateringTier] = useState<'pizza-drinks' | 'bbq-buffet' | 'premium'>('pizza-drinks');
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactCompany, setContactCompany] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Pricing formula
  let basePricePerPerson = 28.00;
  if (selectedEventType === 'corporate') basePricePerPerson = 35.00;
  if (selectedEventType === 'society') basePricePerPerson = 42.00; // includes 9/18 holes

  let cateringAddon = 15.00;
  if (selectedCateringTier === 'bbq-buffet') cateringAddon = 22.00;
  if (selectedCateringTier === 'premium') cateringAddon = 32.00;

  const totalPerPerson = basePricePerPerson + cateringAddon;
  const estimatedGroupTotal = totalPerPerson * groupSize;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="space-y-14 animate-fade-in">
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 text-white border-4 border-slate-950 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-yellow-400 text-slate-950 px-3 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Users className="w-3.5 h-3.5 fill-slate-950" />
            Corporate, Society & Social Events
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black font-display uppercase tracking-tight text-white leading-tight">
            Group Outings, Corporate Days & Society Golf
          </h1>

          <p className="text-slate-200 text-sm md:text-base leading-relaxed">
            Host an unforgettable team social or golf day. From 10 to 200+ guests, we offer dedicated bay takeovers, private tournament leaderboards, 9-hole replica competitions, stone-baked catering, and private bar areas.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href="#group-calculator"
              className="px-6 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105 inline-block"
            >
              📊 Instant Group Pricing Calculator
            </a>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              Dedicated Event Host & Private Function Room Available
            </div>
          </div>
        </div>
      </div>

      {/* 2. Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
        
        <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold uppercase text-slate-500">Corporate & Team Building</span>
            <h3 className="font-display font-black text-xl uppercase text-slate-950 mt-1">The Bay Tournament Takeover</h3>
            <div className="mt-3">
              <span className="text-3xl font-black font-display text-emerald-800">£38.00</span>
              <span className="text-xs text-slate-500 font-mono block">per person + VAT</span>
            </div>
            <ul className="text-xs text-slate-600 mt-4 space-y-2">
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 2 Hours adjacent bays with 100 balls per hour per bay</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Longest drive & nearest-the-pin contests</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Stone-baked pizzas & loaded fries platters</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 2 Drink tokens per attendee</li>
            </ul>
          </div>
          <a
            href="#group-calculator"
            onClick={() => setSelectedEventType('corporate')}
            className="w-full mt-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 text-center block"
          >
            Calculate Corporate Quote
          </a>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border-3 border-emerald-700 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(4,120,87,1)] flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold uppercase text-emerald-800 bg-emerald-200 px-2 py-0.5 rounded">Golf Societies</span>
            <h3 className="font-display font-black text-xl uppercase text-slate-950 mt-1">The Majors Society Day</h3>
            <div className="mt-3">
              <span className="text-3xl font-black font-display text-emerald-900">£45.00</span>
              <span className="text-xs text-emerald-700 font-mono block">per player</span>
            </div>
            <ul className="text-xs text-slate-700 mt-4 space-y-2">
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Warm-up coffee & warm bacon/egg rolls</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 50 Range balls warm-up on driving range</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 18 Holes on The Majors Course</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Post-round 2-course meal in Blue Zenzer Restaurant</li>
            </ul>
          </div>
          <a
            href="#group-calculator"
            onClick={() => setSelectedEventType('society')}
            className="w-full mt-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 text-center block shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            Calculate Society Quote
          </a>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold uppercase text-slate-500">Stag, Hen & Birthdays</span>
            <h3 className="font-display font-black text-xl uppercase text-slate-950 mt-1">The Ultimate Social Mixer</h3>
            <div className="mt-3">
              <span className="text-3xl font-black font-display text-emerald-800">£32.00</span>
              <span className="text-xs text-slate-500 font-mono block">per person</span>
            </div>
            <ul className="text-xs text-slate-600 mt-4 space-y-2">
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 1 Hour floodlit driving range</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> 18 Holes Putt Crazy adventure golf</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Sharing nacho & wings platters</li>
              <li className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> Reserved booth in Anthem Sports Bar</li>
            </ul>
          </div>
          <a
            href="#group-calculator"
            onClick={() => setSelectedEventType('social')}
            className="w-full mt-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 text-center block"
          >
            Calculate Social Quote
          </a>
        </div>

      </div>

      {/* 3. Interactive Instant Group Cost Estimator */}
      <div id="group-calculator" className="bg-slate-50 border-4 border-slate-950 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
        <div className="max-w-xl mb-6">
          <span className="text-xs font-mono font-black uppercase text-emerald-700 tracking-wider">
            Budgeting Tool
          </span>
          <h2 className="text-2xl md:text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-1">
            Group Pricing Estimator
          </h2>
          <p className="text-slate-600 text-xs md:text-sm">
            Adjust the group size and catering tiers to calculate a complete budget estimate for your event.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-7 space-y-5">
            {/* Event Category */}
            <div>
              <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-2">
                Event Format
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'corporate', label: 'Corporate Bays', desc: 'Driving Range & Games' },
                  { id: 'society', label: 'Golf Society', desc: 'Majors Course 18 Holes' },
                  { id: 'social', label: 'Social / Stag', desc: 'Range + Putt Crazy' }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedEventType(item.id as any)}
                    className={`p-3 rounded-2xl border-2 text-left font-display font-bold text-xs uppercase transition-all ${
                      selectedEventType === item.id
                        ? 'bg-emerald-700 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {item.label}
                    <span className="block text-[10px] font-sans font-normal opacity-85 mt-0.5">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Guest Count Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-mono font-black uppercase text-slate-700 tracking-wider">
                  Number of Attendees
                </label>
                <span className="font-mono font-black text-lg text-emerald-800 bg-white border border-slate-300 px-3 py-0.5 rounded-lg">
                  {groupSize} Guests
                </span>
              </div>
              <input
                type="range"
                min="6"
                max="100"
                step="2"
                value={groupSize}
                onChange={(e) => setGroupSize(parseInt(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                <span>6 Guests</span>
                <span>50 Guests</span>
                <span>100+ Guests</span>
              </div>
            </div>

            {/* Catering & Bar Tier */}
            <div>
              <label className="block text-xs font-mono font-black uppercase text-slate-700 tracking-wider mb-2">
                Food & Beverage Package
              </label>
              <div className="space-y-2">
                {[
                  { id: 'pizza-drinks', label: 'Artisan Pizzas, Fries & 2 Drinks (+£15pp)', desc: '12" stone-baked pizzas, skin-on fries, draught/bottled beer or wine' },
                  { id: 'bbq-buffet', label: 'Clubhouse Gourmet Buffet (+£22pp)', desc: 'Smash burgers, fried chicken sliders, loaded nachos, salads & 2 drinks' },
                  { id: 'premium', label: 'Premium Open Tab & 3-Course Dinner (+£32pp)', desc: 'Reserved private dining room, full formal dinner & welcome prosecco' }
                ].map(tier => (
                  <div
                    key={tier.id}
                    onClick={() => setSelectedCateringTier(tier.id as any)}
                    className={`p-3.5 rounded-2xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                      selectedCateringTier === tier.id
                        ? 'bg-emerald-50 border-emerald-600 shadow-[2px_2px_0px_0px_rgba(5,150,105,1)]'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-display font-black text-xs text-slate-900 uppercase">
                        {tier.label}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {tier.desc}
                      </div>
                    </div>
                    <input
                      type="radio"
                      checked={selectedCateringTier === tier.id}
                      onChange={() => setSelectedCateringTier(tier.id as any)}
                      className="w-4 h-4 text-emerald-600"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Output Card & Enquiry Form */}
          <div className="lg:col-span-5 bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-5">
            <h3 className="font-display font-black text-lg uppercase tracking-tight text-slate-950 border-b pb-2">
              Group Estimate Summary
            </h3>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Party Size</span>
                <span className="font-mono font-bold text-slate-900">{groupSize} Attendees</span>
              </div>
              <div className="flex justify-between">
                <span>Event Format</span>
                <span className="font-bold text-slate-900 uppercase">{selectedEventType}</span>
              </div>
              <div className="flex justify-between">
                <span>Price per attendee</span>
                <span className="font-bold text-slate-900">£{totalPerPerson.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-3 border-t-2 border-slate-950 flex justify-between items-baseline">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">Total Group Estimate</span>
                <span className="text-3xl font-black font-display text-emerald-800">
                  £{estimatedGroupTotal.toFixed(2)}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">(Excl. VAT)</span>
            </div>

            {isSubmitted ? (
              <div className="p-4 bg-emerald-50 border border-emerald-600 rounded-xl text-center space-y-2">
                <CheckCircle className="w-6 h-6 text-emerald-700 mx-auto" />
                <p className="text-xs font-bold text-emerald-900">
                  Group Enquiry Received! Our events coordinator will contact you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-slate-200">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-950 rounded-xl px-3 py-2 text-xs text-slate-900"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email *"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-950 rounded-xl px-3 py-2 text-xs text-slate-900"
                />
                <input
                  type="text"
                  placeholder="Company / Group Name (optional)"
                  value={contactCompany}
                  onChange={(e) => setContactCompany(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-950 rounded-xl px-3 py-2 text-xs text-slate-900"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
                >
                  Request Official Group Proposal
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}

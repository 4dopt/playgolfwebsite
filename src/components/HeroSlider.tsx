import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Target, Flag, Sparkles, Utensils, 
  Cake, Clock, ShieldCheck, Trophy, Play, Pause, ArrowRight,
  MapPin, CheckCircle2, Flame, Award, Users, Crosshair
} from 'lucide-react';

interface HeroSliderProps {
  onNavigate: (tab: 'home' | 'driving-range' | 'majors-course' | 'putt-crazy' | 'interactive-darts' | 'kitchen-bar' | 'kids-parties' | 'events') => void;
  onOpenQuickBook: (activity?: 'range' | 'majors' | 'putt' | 'darts') => void;
}

interface SlideData {
  id: string;
  tabTarget: 'driving-range' | 'majors-course' | 'putt-crazy' | 'interactive-darts' | 'kitchen-bar' | 'kids-parties';
  quickBookTarget?: 'range' | 'majors' | 'putt' | 'darts';
  shortLabel: string;
  icon: React.ReactNode;
  category: string;
  title: string;
  titleAccent: string;
  description: string;
  highlightPoints: string[];
  spotlightBadge: {
    title: string;
    subtitle: string;
    metrics: { label: string; value: string }[];
  };
  primaryCtaText: string;
  secondaryCtaText: string;
  imageUrl: string;
  imageAlt: string;
  accentGlow: string;
}

export default function HeroSlider({ onNavigate, onOpenQuickBook }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Touch swipe tracking
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const slides: SlideData[] = [
    {
      id: 'driving-range',
      tabTarget: 'driving-range',
      quickBookTarget: 'range',
      shortLabel: 'Driving Range',
      icon: <Target className="w-4 h-4" />,
      category: 'North West London · 56 Bays',
      title: 'Two-Tier Floodlit',
      titleAccent: 'Driving Range',
      description: '56 covered bays across two tiers with automated Power Tee ball delivery. Shaded from rain and sun (open-air, not wind-protected). Laser-surveyed target greens up to 300+ yards, 1 hour & 100 balls included per session.',
      highlightPoints: [
        '100 balls per 1-hour session',
        '£5 for each additional player',
        'Automated Power Tee auto-feed',
        'Food & drinks delivered to bay'
      ],
      spotlightBadge: {
        title: 'Range Tariffs',
        subtitle: '1 Hour & 100 Balls Included',
        metrics: [
          { label: 'Off-Peak (Mon-Fri 9-5)', value: 'from £10' },
          { label: 'Evening (Mon-Fri 5-9)', value: 'from £12.50' },
          { label: 'Weekend (All Day)', value: 'from £15' },
          { label: 'Drink & Range Offer', value: '£40 / 2 ppl' }
        ]
      },
      primaryCtaText: '⚡ Book a Range Bay',
      secondaryCtaText: 'View Rates & Decks',
      imageUrl: 'https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?auto=format&fit=crop&w=2000&q=85',
      imageAlt: 'Golfer swinging on a floodlit golf driving range at dusk',
      accentGlow: 'from-emerald-500/20 via-teal-500/10 to-transparent'
    },
    {
      id: 'majors-course',
      tabTarget: 'majors-course',
      quickBookTarget: 'majors',
      shortLabel: 'Majors Course',
      icon: <Trophy className="w-4 h-4" />,
      category: 'Unique in the UK · Replica Holes',
      title: 'The Majors 9-Hole',
      titleAccent: 'Tribute Course',
      description: 'Walk in the footsteps of golf legends right in Harrow. Play faithful replicas of Augusta National’s 12th Amen Corner, Royal Troon’s Postage Stamp, and St Andrews’ famous Swilcan Bridge.',
      highlightPoints: [
        'Augusta 12th Golden Bell replica',
        'Royal Troon 8th Postage Stamp',
        '9 holes from £12.50 · 18 holes from £14',
        'Pristine bentgrass-style greens'
      ],
      spotlightBadge: {
        title: 'Green Fees',
        subtitle: '9 & 18 Hole Options',
        metrics: [
          { label: '9 Holes (Mon-Fri)', value: '£12.50' },
          { label: '9 Holes (Sat-Sun)', value: '£14.00' },
          { label: '18 Holes (Mon-Fri)', value: '£14.00' },
          { label: '18 Holes (Sat-Sun)', value: '£18.00' }
        ]
      },
      primaryCtaText: '⛳ Book Tee Time',
      secondaryCtaText: 'Explore the 9 Holes',
      imageUrl: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=2000&q=85',
      imageAlt: 'Championship golf green with flagstick and bunkers at golden hour',
      accentGlow: 'from-emerald-600/20 via-yellow-500/10 to-transparent'
    },
    {
      id: 'putt-crazy',
      tabTarget: 'putt-crazy',
      quickBookTarget: 'putt',
      shortLabel: 'Putt Crazy',
      icon: <Sparkles className="w-4 h-4" />,
      category: '18 Neon Holes · Fun for All Ages',
      title: 'Putt Crazy',
      titleAccent: 'Adventure Golf',
      description: 'London’s most exciting outdoor adventure mini golf! Navigate illuminated loops, winding tunnels, ramps, bridges, and tricky water hazards. Fantastic fun for friends, family outings, and date nights.',
      highlightPoints: [
        '18 illuminated adventure holes',
        'Kids £6.95 · Adults £9.95',
        'Family 4-ball pass £29.95',
        'Club and balls provided'
      ],
      spotlightBadge: {
        title: 'Adventure Rates',
        subtitle: 'Full 18-Hole Course',
        metrics: [
          { label: 'Junior (Under 16)', value: '£6.95' },
          { label: 'Adult Ticket', value: '£9.95' },
          { label: 'Family Pass (2A+2K)', value: '£29.95' },
          { label: 'Under 3s', value: 'FREE' }
        ]
      },
      primaryCtaText: '✨ Book Adventure Golf',
      secondaryCtaText: 'Course Gallery',
      imageUrl: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=2000&q=85',
      imageAlt: 'Adventure mini golf hole with putter and golf ball on putting green',
      accentGlow: 'from-purple-500/20 via-pink-500/10 to-transparent'
    },
    {
      id: 'interactive-darts',
      tabTarget: 'interactive-darts',
      quickBookTarget: 'darts',
      shortLabel: 'Smart Darts',
      icon: <Crosshair className="w-4 h-4" />,
      category: 'Gran Darts · Digital Auto-Scoring',
      title: 'Interactive Gran Darts',
      titleAccent: 'Smart Oches',
      description: 'Social darts elevated by Japanese smart-board technology. Automatic digital scoring, animated party modes (Killer, Cricket, 501, Shanghai), luxury leather booth seating, and table service from Blue Zenzer & Anthem Sports Bar.',
      highlightPoints: [
        '£10 for 2 players (30-min session)',
        'Automatic camera sensor scoring',
        'Up to 6 players per private oche',
        'Cold beers & stone-baked pizza to lane'
      ],
      spotlightBadge: {
        title: 'Smart Oche Pricing',
        subtitle: 'Gran Darts Lounge',
        metrics: [
          { label: '2 Players (30 Mins)', value: '£10.00' },
          { label: 'Game Modes', value: '10+ Animated' },
          { label: 'Max Per Lane', value: '6 Players' },
          { label: 'Service', value: 'Table & Bar' }
        ]
      },
      primaryCtaText: '🎯 Book a Darts Lane',
      secondaryCtaText: 'View Game Modes',
      imageUrl: 'https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&w=2000&q=85',
      imageAlt: 'Electronic smart dartboard in contemporary sports bar lounge',
      accentGlow: 'from-red-500/20 via-orange-500/10 to-transparent'
    },
    {
      id: 'kitchen-bar',
      tabTarget: 'kitchen-bar',
      quickBookTarget: 'range',
      shortLabel: 'Blue Zenzer',
      icon: <Utensils className="w-4 h-4" />,
      category: 'Indo-Italian Fusion & Anthem Sports Bar',
      title: 'Blue Zenzer Restaurant &',
      titleAccent: 'Anthem Sports Bar',
      description: 'An exceptional Indo-Italian fusion restaurant and vibrant Anthem Sports Bar! Featuring massive live screens broadcasting Premier League, Champions League, F1, and boxing, alongside authentic stone-baked pizzas, Indo-Italian fusion dishes, smash burgers, and beers on draught and in bottles.',
      highlightPoints: [
        'Indo-Italian fusion restaurant',
        'Massive live screen sports viewing',
        'Drink & Driving Range Offer £40',
        'Food & drinks delivered to your bay'
      ],
      spotlightBadge: {
        title: 'Blue Zenzer & Anthem',
        subtitle: 'Indo-Italian & Massive Screens',
        metrics: [
          { label: 'Cuisine Style', value: 'Indo-Italian Fusion' },
          { label: 'Live Sports', value: 'Massive Live Screen' },
          { label: 'Drink & Range Deal', value: '£40 / 2 ppl' },
          { label: 'Bay Service', value: 'Delivered to You' }
        ]
      },
      primaryCtaText: '🍕 Book "Drink & Range" (£40)',
      secondaryCtaText: 'Browse Full Menu',
      imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=2000&q=85',
      imageAlt: 'Freshly baked stone-baked pizza with mozzarella and basil',
      accentGlow: 'from-amber-500/20 via-orange-500/10 to-transparent'
    },
    {
      id: 'kids-parties',
      tabTarget: 'kids-parties',
      shortLabel: 'Kids Parties',
      icon: <Cake className="w-4 h-4" />,
      category: 'Harrow’s Favorite Birthday HQ',
      title: 'Range & Adventure',
      titleAccent: 'Kids Birthday Parties',
      description: 'The ultimate all-inclusive kids celebration! 1 hour of driving range practice (100 balls per bay), 18 holes of neon adventure golf, freshly baked hot meals, unlimited squash, and a dedicated party host.',
      highlightPoints: [
        'From £16.50 per child',
        'Driving range + Putt Crazy golf',
        'Fresh hot meals & unlimited squash',
        'Dedicated host & downloadable invites'
      ],
      spotlightBadge: {
        title: 'Party Packages',
        subtitle: 'Ages 5 to 14',
        metrics: [
          { label: 'Birdie Package', value: '£16.50 / kid' },
          { label: 'Eagle Package', value: '£19.50 / kid' },
          { label: 'Min Guests', value: '8 Children' },
          { label: 'Custom Planner', value: 'Instant Quote' }
        ]
      },
      primaryCtaText: '🎈 Plan a Birthday Party',
      secondaryCtaText: 'Party Brochure & FAQs',
      imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=2000&q=85',
      imageAlt: 'Kids birthday party celebration with colorful balloons and excitement',
      accentGlow: 'from-teal-500/20 via-yellow-500/10 to-transparent'
    }
  ];

  const slideDuration = 6000; // 6 seconds per slide

  // Auto-slide effect
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, slideDuration);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 45) {
        handleNext();
      } else if (distance < -45) {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setTimeout(() => setIsPaused(false), 2500);
  };

  const current = slides[currentSlide];

  return (
    <section 
      className="relative rounded-3xl border-4 border-slate-950 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] md:shadow-[12px_12px_0px_0px_rgba(15,23,42,1)] overflow-hidden bg-slate-950 text-white select-none transition-all touch-pan-y"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Playgolf Northwick Park Attractions Showcase"
    >
      {/* 1. Cinematic Full-Bleed Background Images with Smooth Cross-Fade */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-slate-950">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
            style={{ transitionProperty: 'opacity, transform' }}
          >
            <img
              src={slide.imageUrl}
              alt={slide.imageAlt}
              className="w-full h-full object-cover object-center transform transition-transform duration-10000 ease-out"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}

        {/* Sophisticated Multi-Layer Scrim & Gradient Overlays for High Legibility */}
        {/* Layer A: Left-to-right dark scrim so text is razor-sharp */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 md:via-slate-950/80 to-slate-950/40" />
        
        {/* Layer B: Bottom-to-top gradient for the navigation rail */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        {/* Layer C: Slide-specific subtle ambient glow */}
        <div className={`absolute inset-0 bg-gradient-to-br ${current.accentGlow} transition-all duration-700 pointer-events-none`} />

        {/* Layer D: Subtle architectural grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-50" />
      </div>

      {/* 2. Main Content Canvas */}
      <div className="relative z-10 flex flex-col justify-between min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] p-6 sm:p-8 md:p-10 lg:p-12 xl:p-14">
        
        {/* Top Header Row: Category Kicker & Status Badge */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono tracking-wider uppercase">
            <span className="flex items-center gap-1.5 text-yellow-400 font-black">
              {current.icon}
              <span>{current.category}</span>
            </span>
            <span className="text-slate-500 hidden sm:inline" aria-hidden="true">·</span>
            <span className="text-slate-300 hidden sm:inline">Playgolf Northwick Park</span>
          </div>

          {/* Slide counter & pause control */}
          <div className="flex items-center gap-2 bg-slate-950/70 border border-slate-700/60 backdrop-blur-md px-3 py-1.5 rounded-xl font-mono text-xs">
            <span className="text-emerald-400 font-bold">0{currentSlide + 1}</span>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">0{slides.length}</span>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="ml-2 text-slate-400 hover:text-white transition-colors p-0.5"
              title={isPaused ? "Resume auto-advance" : "Pause auto-advance"}
              aria-label={isPaused ? "Resume auto-advance" : "Pause auto-advance"}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 text-amber-400" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Center Stage: Split Editorial & Live Tariff Spotlight Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-6 sm:py-8">
          
          {/* Left Column (Span 7): Punchy Typography & Action CTAs */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-5">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black font-display uppercase tracking-tight leading-[1.04] text-white drop-shadow-md">
              {current.title} <br className="hidden sm:inline" />
              <span className="text-yellow-400 drop-shadow">
                {current.titleAccent}
              </span>
            </h1>

            <p className="text-slate-200 text-sm sm:text-base lg:text-lg font-medium leading-relaxed max-w-2xl text-shadow-sm">
              {current.description}
            </p>

            {/* Key Feature Checkpoints (Clean Anti-Slop Layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 pt-1 max-w-xl">
              {current.highlightPoints.map((point, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="truncate">{point}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
              <button
                onClick={() => {
                  if (current.quickBookTarget) {
                    onOpenQuickBook(current.quickBookTarget);
                  } else {
                    onNavigate(current.tabTarget);
                  }
                }}
                className="px-6 sm:px-8 py-3.5 sm:py-4 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-display font-black text-xs sm:text-sm uppercase tracking-wider rounded-xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                {current.primaryCtaText}
              </button>

              <button
                onClick={() => onNavigate(current.tabTarget)}
                className="px-5 sm:px-7 py-3.5 sm:py-4 bg-slate-900/80 hover:bg-slate-800 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider rounded-xl border-2 border-slate-700/80 hover:border-slate-400 backdrop-blur-md transition-all flex items-center justify-center gap-2"
              >
                <span>{current.secondaryCtaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column (Span 5 / 4): Live Snapshot Spotlight Glass Card */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-slate-950/80 border-2 border-slate-700/80 backdrop-blur-xl rounded-2xl p-5 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.6)] space-y-4 relative overflow-hidden group">
              
              {/* Subtle top corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-yellow-400/20 to-transparent rounded-bl-full pointer-events-none" />

              <div className="border-b border-slate-800 pb-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-yellow-400 font-bold block">
                  Quick Snapshot
                </span>
                <h3 className="font-display font-black text-lg text-white uppercase tracking-tight">
                  {current.spotlightBadge.title}
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  {current.spotlightBadge.subtitle}
                </p>
              </div>

              {/* Snapshot metrics */}
              <div className="space-y-2 font-mono">
                {current.spotlightBadge.metrics.map((m, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 text-xs"
                  >
                    <span className="text-slate-300 font-medium">{m.label}</span>
                    <span className="text-yellow-300 font-black text-sm">{m.value}</span>
                  </div>
                ))}
              </div>

              {/* Bottom Quick Action */}
              <button
                onClick={() => onNavigate(current.tabTarget)}
                className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border border-emerald-400 shadow transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Explore Full Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>
          </div>

        </div>

        {/* 3. Bottom Interactive Showcase Rail with Live Progress Indicators */}
        <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Horizontal Activity Tabs with Progress Bars */}
          <div className="flex items-center gap-1.5 sm:gap-2 w-full md:w-auto overflow-x-auto no-scrollbar py-1">
            {slides.map((s, index) => {
              const isActive = currentSlide === index;
              return (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(index)}
                  className={`group relative px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap shrink-0 flex items-center gap-2 border ${
                    isActive
                      ? 'bg-yellow-400 text-slate-950 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-slate-950/60 hover:bg-slate-900 text-slate-400 hover:text-white border-slate-800'
                  }`}
                  aria-label={`Go to ${s.shortLabel}`}
                >
                  <span className={`${isActive ? 'text-slate-950' : 'text-slate-500 group-hover:text-slate-300'}`}>
                    {s.icon}
                  </span>
                  <span>{s.shortLabel}</span>

                  {/* Animated Progress Indicator on Active Tab */}
                  {isActive && (
                    <span 
                      className={`absolute bottom-0 left-0 right-0 h-1 bg-slate-950 rounded-b-xl overflow-hidden ${
                        isPaused ? 'opacity-40' : ''
                      }`}
                    >
                      <span 
                        key={currentSlide} 
                        className="block h-full bg-slate-950 animate-[linear]" 
                        style={{
                          animationName: 'heroProgressBar',
                          animationDuration: `${slideDuration}ms`,
                          animationTimingFunction: 'linear',
                          animationPlayState: isPaused ? 'paused' : 'running'
                        }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Navigation Controls: Arrows */}
          <div className="flex items-center justify-between w-full md:w-auto gap-3 shrink-0">
            {/* Mobile swipe helper */}
            <span className="md:hidden text-[11px] font-mono text-slate-400">
              Swipe left or right
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-2 sm:p-2.5 rounded-xl bg-slate-900/80 hover:bg-yellow-400 hover:text-slate-950 text-white border border-slate-700 hover:border-slate-950 transition-all active:scale-95 shadow-sm"
                aria-label="Previous attraction"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 sm:p-2.5 rounded-xl bg-slate-900/80 hover:bg-yellow-400 hover:text-slate-950 text-white border border-slate-700 hover:border-slate-950 transition-all active:scale-95 shadow-sm"
                aria-label="Next attraction"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Global CSS keyframe for the progress bar animation */}
      <style>{`
        @keyframes heroProgressBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Utensils, Tv, Flame, Beer, Clock, 
  FileText, Search, Star, AlertCircle, Calendar, PhoneCall, Check,
  ChevronLeft, ChevronRight, LayoutGrid, ListFilter
} from 'lucide-react';
import { KITCHEN_MENU } from '../siteData';
import FoodMenuModal from './FoodMenuModal';

interface KitchenBarViewProps {
  onOpenQuickBook: (activity?: 'range' | 'majors' | 'putt' | 'darts') => void;
}

export default function KitchenBarView({ onOpenQuickBook }: KitchenBarViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeSubCategory, setActiveSubCategory] = useState<string>('all');
  const [activeDietaryFilter, setActiveDietaryFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isWrapMode, setIsWrapMode] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const checkScroll = useCallback(() => {
    if (categoryScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoryScrollRef.current;
      setCanScrollLeft(scrollLeft > 6);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  }, []);

  useEffect(() => {
    checkScroll();
    const t1 = setTimeout(checkScroll, 100);
    const t2 = setTimeout(checkScroll, 500);
    window.addEventListener('resize', checkScroll);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const container = categoryScrollRef.current;
      const amount = Math.max(260, Math.floor(container.clientWidth * 0.7));
      container.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 350);
    }
  };

  const handleSelectCategory = (catId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    setActiveCategory(catId);
    setActiveSubCategory('all');
    if (!isWrapMode && categoryScrollRef.current) {
      const container = categoryScrollRef.current;
      const btn = e.currentTarget;
      const targetScroll = btn.offsetLeft - (container.clientWidth / 2) + (btn.offsetWidth / 2);
      container.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 350);
    }
  };

  const handleCategoryWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (categoryScrollRef.current && !isWrapMode) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        categoryScrollRef.current.scrollLeft += e.deltaY * 1.2;
        checkScroll();
      }
    }
  };

  const categories = [
    { id: 'all', label: 'All Dishes' },
    { id: 'snacks', label: '🥜 Bar Snacks' },
    { id: 'appetisers', label: '🫓 Appetisers' },
    { id: 'starters', label: '🍗 Starters (Veg & Meat)' },
    { id: 'pizza', label: '🍕 12" Stone-Baked Pizzas' },
    { id: 'pasta', label: '🍝 Pasta' },
    { id: 'burgers', label: '🍔 Burgers' },
    { id: 'mains', label: '🥘 Main Courses' },
    { id: 'salads', label: '🥗 Salads' },
    { id: 'sides', label: '🍟 Sides' },
    { id: 'desserts', label: '🧇 Desserts' },
    { id: 'drinks', label: '🍺 Beers & Drinks' },
    { id: 'deals', label: '⚡ Food & Golf Deals' },
  ];

  const dietaryFilters = [
    { id: 'all', label: 'All Items' },
    { id: 'Vegetarian', label: '🌿 Vegetarian' },
    { id: 'Vegan', label: '🌱 Vegan' },
    { id: 'Halal Friendly', label: '🌙 Halal Friendly' },
    { id: 'popular', label: '⭐ Guest Favourites' },
  ];

  // Distinct subcategories for the active category
  const availableSubCategories = React.useMemo(() => {
    if (activeCategory === 'all') {
      return [];
    }
    const list = Array.from(
      new Set(
        KITCHEN_MENU
          .filter(item => item.category === activeCategory)
          .map(item => item.subCategory)
          .filter(Boolean)
      )
    ) as string[];
    return list;
  }, [activeCategory]);

  const filteredItems = KITCHEN_MENU.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSubCategory = activeSubCategory === 'all' || item.subCategory === activeSubCategory;
    const matchesDietary = activeDietaryFilter === 'all' 
      ? true 
      : activeDietaryFilter === 'popular'
      ? item.isPopular
      : item.dietary && item.dietary.some(d => d.toLowerCase().includes(activeDietaryFilter.toLowerCase()));
    
    const matchesSearch = searchTerm === '' ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.subCategory && item.subCategory.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.dietary && item.dietary.some(d => d.toLowerCase().includes(searchTerm.toLowerCase())));

    return matchesCategory && matchesSubCategory && matchesDietary && matchesSearch;
  });

  return (
    <div className="space-y-12 animate-fade-in">
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-amber-950 via-orange-950 to-stone-900 text-white border-4 border-slate-950 rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-yellow-400 text-slate-950 px-3 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Utensils className="w-3.5 h-3.5 fill-slate-950" />
            Blue Zenzer Restaurant & Anthem Sports Bar
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black font-display uppercase tracking-tight text-white leading-tight">
            Indo-Italian Fusion Dining & Anthem Sports Bar
          </h1>

          <p className="text-amber-100 text-sm md:text-base leading-relaxed">
            Welcome to Blue Zenzer, our vibrant Indo-Italian fusion restaurant, and Anthem Sports Bar featuring a massive live screen! Indulge in authentic 12" stone-baked pizzas, Indo-Italian fusion specialties, prime smash burgers, and loaded stadium wings paired with ice-cold beers on draught and in bottles (Madrí, Peroni, Guinness, Neck Oil). Watch live Premier League, Champions League, F1, and boxing on our massive live sports screen, or order straight to your driving bay table.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenQuickBook('range')}
              className="px-6 py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              ⚡ Book "Pizza & Golf" Deal (£17.50)
            </button>

            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="px-5 py-3.5 bg-white hover:bg-slate-100 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105 flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-emerald-800" />
              View Printable Menu (PDF)
            </button>

            <div className="flex items-center gap-2 text-xs font-mono text-amber-200">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              Restaurant & Bar Open Daily &bull; Halal & Vegetarian Certified
            </div>
          </div>
        </div>
      </div>

      {/* 2. Top Deals Showcase Strip */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚡</span>
            <h3 className="text-lg font-black font-display uppercase tracking-tight text-slate-950">
              Signature Food & Golf Combos
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-500 hidden sm:inline">
            Best Value Bay Deals &bull; No Booking Fee
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-yellow-300 border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-black uppercase bg-slate-950 text-white px-2 py-0.5 rounded">
                MOST POPULAR
              </span>
              <h4 className="font-display font-black text-lg uppercase text-slate-950 leading-tight">
                Famous "Pizza & Golf" Deal
              </h4>
              <p className="text-xs text-slate-800 leading-relaxed font-medium">
                100 Range Balls + Any 12" Stone-Baked Pizza with 2 toppings of your choice.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-950/20 flex items-center justify-between">
              <div>
                <span className="font-mono font-black text-xl text-slate-950">£17.50</span>
                <span className="text-[11px] font-mono text-slate-700 ml-1.5 line-through">£25.00</span>
              </div>
              <button
                onClick={() => onOpenQuickBook('range')}
                className="px-3.5 py-1.5 bg-slate-950 hover:bg-slate-800 text-yellow-300 font-display font-black text-xs uppercase tracking-wider rounded-lg transition-transform hover:scale-105"
              >
                Claim Deal
              </button>
            </div>
          </div>

          <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-black uppercase bg-emerald-800 text-white px-2 py-0.5 rounded">
                DATE NIGHT & DUOS
              </span>
              <h4 className="font-display font-black text-lg uppercase text-slate-950 leading-tight">
                Drink & Driving Range Offer
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                1 Hour bay hire for 2 people, 100 balls to share, 1 pizza with 2 toppings + 2 pints of beer or soft drink (£5 for extra players).
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-mono font-black text-xl text-emerald-800">£40.00</span>
                <span className="text-[10px] font-mono text-slate-500 block">Total for 2 People</span>
              </div>
              <button
                onClick={() => onOpenQuickBook('range')}
                className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-display font-black text-xs uppercase tracking-wider rounded-lg transition-transform hover:scale-105"
              >
                Claim Offer
              </button>
            </div>
          </div>

          <div className="bg-white border-3 border-slate-950 rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-black uppercase bg-orange-800 text-white px-2 py-0.5 rounded">
                GROUP FEAST (4-6 GUESTS)
              </span>
              <h4 className="font-display font-black text-lg uppercase text-slate-950 leading-tight">
                Mega Bay Feast Platter
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                2x 12" Stone-Baked Pizzas, 16x Jumbo Buffalo Wings, Giant Loaded Stadium Nachos & Truffle Fries platter.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-mono font-black text-xl text-slate-950">£65.00</span>
                <span className="text-[10px] font-mono text-slate-500 block">Total for group</span>
              </div>
              <button
                onClick={() => onOpenQuickBook('range')}
                className="px-3.5 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 border border-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-lg transition-transform hover:scale-105"
              >
                Add to Booking
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Live Sports, Fast Pizza & Clubhouse Atmosphere Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
        <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-orange-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-orange-800">
            <Flame className="w-5 h-5 text-orange-600" />
          </div>
          <h3 className="font-display font-black text-lg uppercase text-slate-950">Indo-Italian Fusion</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Blue Zenzer brings you the best of two rich culinary worlds — stone-baked pizzas, artisanal pastas, and aromatic fusion specialties fired in deck ovens.
          </p>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-blue-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-blue-800">
            <Tv className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="font-display font-black text-lg uppercase text-slate-950">Massive Live Screen</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Anthem Sports Bar features a massive live screen and multi-angle 4K displays broadcasting live Sky Sports & TNT Sports for Premier League, Champions League, F1, and boxing.
          </p>
        </div>

        <div className="bg-white border-3 border-slate-950 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2">
          <div className="w-10 h-10 bg-emerald-100 border-2 border-slate-950 rounded-xl flex items-center justify-center text-emerald-800">
            <Beer className="w-5 h-5 text-emerald-700" />
          </div>
          <h3 className="font-display font-black text-lg uppercase text-slate-950">Anthem Sports Bar</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Pouring beers on draught including Madrí Excepcional, Peroni, Guinness, Neck Oil IPA, plus refreshing bottled beers and ciders alongside signature cocktails, milkshakes, and full food delivery to your driving bay.
          </p>
        </div>
      </div>

      {/* 4. Complete Food & Drink Menu (Clean Display, No Live Ordering) */}
      <div className="bg-white border-4 border-slate-950 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] space-y-8">
        
        {/* Section Title & View PDF Action */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-black uppercase text-orange-700 bg-orange-100 border border-orange-800 px-3 py-1 rounded-full">
                Blue Zenzer Dining & Anthem Bar
              </span>
              <span className="text-xs font-mono text-emerald-800 bg-emerald-100 border border-emerald-400 px-2 py-0.5 rounded">
                Halal & Vegetarian Certified
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black font-display text-slate-950 uppercase tracking-tight mt-2">
              Blue Zenzer Restaurant & Anthem Sports Bar Menu
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-xl">
              Explore our Indo-Italian fusion dishes, stone-baked pizzas, and sports bar favorites with transparent prices, ingredients, and dietary tags.
            </p>
          </div>

          <button
            onClick={() => setIsPdfModalOpen(true)}
            className="px-4 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 self-start sm:self-auto shrink-0 transition-transform hover:scale-105"
          >
            <FileText className="w-4 h-4" />
            Open Menu PDF Reader
          </button>
        </div>

        {/* Filter Controls: Search Bar & Dietary Filter Pills */}
        <div className="space-y-4">
          
          {/* Search Input */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search food, stone-baked pizza, smash burger, wings, pasta, halal, vegan, gluten-free..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-2 border-slate-950 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800 text-xs font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Dietary Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
              {dietaryFilters.map(df => (
                <button
                  key={df.id}
                  onClick={() => setActiveDietaryFilter(df.id)}
                  className={`text-[11px] font-mono font-bold px-3 py-2 rounded-xl border shrink-0 transition-all ${
                    activeDietaryFilter === df.id
                      ? 'bg-emerald-800 text-white border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                  }`}
                >
                  {df.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs Header with Controls */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
                Categories ({categories.length})
              </span>
              <span className="text-[11px] font-mono text-slate-400 hidden md:inline">
                · Swipe, scroll, or tap arrows
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Wrap / Row Toggle */}
              <button
                type="button"
                onClick={() => {
                  setIsWrapMode(!isWrapMode);
                  setTimeout(checkScroll, 100);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-colors ${
                  isWrapMode 
                    ? 'bg-slate-950 text-yellow-400 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' 
                    : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-sm'
                }`}
                title={isWrapMode ? 'Switch to single scrollable row' : 'Unwrap all categories into grid view'}
              >
                {isWrapMode ? (
                  <>
                    <ListFilter className="w-3.5 h-3.5" />
                    <span>Single Row</span>
                  </>
                ) : (
                  <>
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>View All (Wrap)</span>
                  </>
                )}
              </button>

              {/* Scroll Arrows */}
              {!isWrapMode && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => scrollCategories('left')}
                    disabled={!canScrollLeft}
                    className={`w-8 h-8 rounded-xl border-2 border-slate-950 flex items-center justify-center transition-all ${
                      canScrollLeft
                        ? 'bg-white hover:bg-yellow-400 text-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:scale-95 cursor-pointer'
                        : 'bg-slate-100 text-slate-300 border-slate-300 cursor-not-allowed opacity-40'
                    }`}
                    aria-label="Scroll categories left"
                    title="Previous categories"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCategories('right')}
                    disabled={!canScrollRight}
                    className={`px-2.5 h-8 rounded-xl border-2 border-slate-950 flex items-center gap-1 text-xs font-mono font-bold transition-all ${
                      canScrollRight
                        ? 'bg-yellow-400 hover:bg-yellow-300 text-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:scale-95 cursor-pointer'
                        : 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed opacity-50'
                    }`}
                    aria-label="Scroll categories right"
                    title="Scroll right to Sides, Desserts, Beers, Combos"
                  >
                    <span>More</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Category Tabs Container */}
          <div className="relative">
            <div
              ref={categoryScrollRef}
              onScroll={checkScroll}
              onWheel={handleCategoryWheel}
              className={
                isWrapMode
                  ? 'flex flex-wrap items-center gap-2 pt-1 w-full'
                  : 'flex items-center gap-2 overflow-x-auto pb-3 pt-1 custom-category-scrollbar w-full min-w-0 pr-24'
              }
              style={{
                WebkitOverflowScrolling: 'touch',
                touchAction: 'pan-x pan-y',
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={(e) => handleSelectCategory(cat.id, e)}
                  className={`px-3.5 py-2 rounded-xl border-2 font-display font-bold text-xs uppercase tracking-wider shrink-0 transition-all ${
                    activeCategory === cat.id
                      ? 'bg-amber-400 text-slate-950 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ring-2 ring-amber-400/50'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300 hover:border-slate-950'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Quick helper note when in scroll mode */}
            {!isWrapMode && canScrollRight && (
              <button 
                type="button"
                onClick={() => scrollCategories('right')}
                className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-[11px] font-mono font-black uppercase tracking-wider px-3 py-1.5 rounded-full border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] items-center gap-1 z-10 animate-pulse"
                title="Scroll right to see Sides, Desserts, Beers & Combos"
              >
                <span>Sides & Drinks</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sub-Categories Blob (shown when active category has multiple sections) */}
          {availableSubCategories.length > 1 && (
            <div className="bg-slate-100/90 border border-slate-300 rounded-2xl p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 font-bold uppercase tracking-wider">
                <span>Filter Sub-Category:</span>
                <span className="text-slate-400 font-normal">
                  {activeSubCategory === 'all' ? 'Showing all' : activeSubCategory}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveSubCategory('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border transition-all ${
                    activeSubCategory === 'all'
                      ? 'bg-slate-950 text-yellow-400 border-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white hover:bg-slate-200 text-slate-700 border-slate-300'
                  }`}
                >
                  All {categories.find(c => c.id === activeCategory)?.label.replace(/^[^\s]+\s*/, '')}
                </button>
                {availableSubCategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setActiveSubCategory(sub)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border transition-all ${
                      activeSubCategory === sub
                        ? 'bg-slate-950 text-yellow-400 border-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-white hover:bg-slate-200 text-slate-700 border-slate-300'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Category Special Notes */}
        {activeCategory === 'pizza' && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-3 text-xs font-mono text-amber-950 flex flex-wrap items-center justify-between gap-2">
            <span>🍕 <strong>12-Inch Stone-Baked Pizzas</strong>: Freshly baked in authentic stone deck ovens.</span>
            <span>Extra Veg Toppings: <strong>£2.25 each</strong> | Extra Non-Veg Toppings: <strong>£2.95 each</strong></span>
          </div>
        )}
        {activeCategory === 'pasta' && (
          <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-3 text-xs font-mono text-emerald-950 flex flex-wrap items-center justify-between gap-2">
            <span>🍝 <strong>Artisanal Pasta</strong>: Freshly prepared Italian classics & signature Indo-Italian specialties.</span>
            <span>Extra Veg Toppings: <strong>£2.25</strong> | Grilled Chicken Topping: <strong>£2.95</strong></span>
          </div>
        )}
        {activeCategory === 'burgers' && (
          <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-3 text-xs font-mono text-orange-950 flex flex-wrap items-center justify-between gap-2">
            <span>🍔 <strong>Gourmet Burgers</strong>: All burgers served with crispy skin-on fries.</span>
            <span>Upgrade to curly fries: <strong>+£1.00</strong> | Add extra lamb patty: <strong>+£3.00</strong></span>
          </div>
        )}

        {/* Clean Menu Cards Grid (Full Width, 3-column on large screens) */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="bg-slate-50 border-2 border-slate-950 rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between hover:bg-white hover:border-emerald-700 transition-all"
              >
                <div>
                  <div className="flex justify-between items-start gap-3 mb-2.5">
                    <div className="flex items-start gap-2.5">
                      <span className="text-2xl shrink-0 mt-0.5">{item.emoji}</span>
                      <div>
                        <h4 className="font-display font-black text-sm text-slate-950 uppercase tracking-tight">
                          {item.name}
                        </h4>
                        {item.subCategory && (
                          <span className="text-[10px] font-mono text-slate-500 font-semibold block">
                            {item.subCategory}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="font-mono font-black text-lg text-emerald-800 shrink-0">
                      £{item.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed mb-3">
                    {item.description}
                  </p>

                  {item.dealHighlight && (
                    <div className="mb-3 bg-yellow-100 border border-yellow-400 text-yellow-950 text-[11px] font-mono font-bold px-2 py-1 rounded">
                      ⭐ {item.dealHighlight}
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-200">
                  {item.dietary && item.dietary.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.dietary.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] font-mono font-bold bg-white border border-slate-300 px-1.5 py-0.5 rounded text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                      {item.isPopular && (
                        <span className="text-[9px] font-mono font-bold bg-yellow-200 text-amber-900 border border-amber-400 px-1.5 py-0.5 rounded">
                          ⭐ Popular
                        </span>
                      )}
                    </div>
                  )}

                  {item.allergens && item.allergens.length > 0 && (
                    <div className="text-[10px] font-mono text-slate-400">
                      Contains: {item.allergens.join(', ')}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl space-y-3">
              <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="font-display font-bold text-slate-700">No dishes match your active filter</p>
              <button
                onClick={() => { setActiveCategory('all'); setActiveDietaryFilter('all'); setSearchTerm(''); }}
                className="px-4 py-2 bg-slate-950 text-white text-xs font-bold rounded-lg"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* 5. Kitchen Hospitality, Operating Hours & Table Bookings Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t-2 border-slate-200">
          <div className="bg-slate-100 border border-slate-300 rounded-2xl p-4 space-y-1">
            <div className="flex items-center gap-2 text-slate-950 font-display font-black text-xs uppercase">
              <Clock className="w-4 h-4 text-emerald-700" />
              Restaurant & Bar Operating Hours
            </div>
            <p className="text-xs text-slate-600 font-mono">
              Mon – Fri: 10:00 AM – 9:30 PM<br />
              Sat – Sun: 9:00 AM – 9:30 PM
            </p>
          </div>

          <div className="bg-slate-100 border border-slate-300 rounded-2xl p-4 space-y-1">
            <div className="flex items-center gap-2 text-slate-950 font-display font-black text-xs uppercase">
              <Utensils className="w-4 h-4 text-orange-600" />
              Anthem Bar & Blue Zenzer
            </div>
            <p className="text-xs text-slate-600">
              Walk-ins are warmly welcomed in Anthem Sports Bar with the massive live screen. Blue Zenzer Indo-Italian fusion dining is open daily for lunch and dinner.
            </p>
          </div>

          <div className="bg-slate-100 border border-slate-300 rounded-2xl p-4 space-y-1">
            <div className="flex items-center gap-2 text-slate-950 font-display font-black text-xs uppercase">
              <Star className="w-4 h-4 text-yellow-600" />
              Dietary & Allergen Care
            </div>
            <p className="text-xs text-slate-600">
              Chicken is Halal-certified. Gluten-free 12" pizza bases and vegan cheese substitutions are available upon request.
            </p>
          </div>
        </div>

      </div>

      {/* 6. Printable Food Menu Modal */}
      <FoodMenuModal 
        isOpen={isPdfModalOpen} 
        onClose={() => setIsPdfModalOpen(false)}
      />

    </div>
  );
}

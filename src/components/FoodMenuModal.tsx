import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  X, Printer, Download, Upload, CheckCircle, FileText, Search, Sparkles, AlertCircle,
  ChevronLeft, ChevronRight, LayoutGrid, ListFilter 
} from 'lucide-react';
import { KITCHEN_MENU, MenuItem } from '../siteData';
import PlaygolfLogo from './PlaygolfLogo';

interface FoodMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FoodMenuModal({
  isOpen,
  onClose
}: FoodMenuModalProps) {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [activeSubCategoryFilter, setActiveSubCategoryFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [uploadedPdfName, setUploadedPdfName] = useState<string | null>(null);
  const [uploadedPdfDate, setUploadedPdfDate] = useState<string | null>(null);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);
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
    if (isOpen) {
      checkScroll();
      const t1 = setTimeout(checkScroll, 100);
      const t2 = setTimeout(checkScroll, 500);
      window.addEventListener('resize', checkScroll);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        window.removeEventListener('resize', checkScroll);
      };
    }
  }, [isOpen, checkScroll]);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const container = categoryScrollRef.current;
      const amount = Math.max(240, Math.floor(container.clientWidth * 0.7));
      container.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 350);
    }
  };

  const handleSelectCategory = (catId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    setActiveCategoryFilter(catId);
    setActiveSubCategoryFilter('all');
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

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedPdfName(file.name);
      setUploadedPdfDate(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setUploadSuccessMsg(`Successfully attached "${file.name}" as the active kitchen food menu!`);
      setTimeout(() => setUploadSuccessMsg(null), 5000);
    }
  };

  const handlePrint = () => {
    const originalTitle = document.title;
    document.title = 'playgolf_kitchen_food_menu';
    window.print();
    document.title = originalTitle;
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
    { id: 'deals', label: '⚡ Deals & Combos' },
  ];

  const availableSubCategories = React.useMemo(() => {
    if (activeCategoryFilter === 'all') {
      return [];
    }
    const list = Array.from(
      new Set(
        KITCHEN_MENU
          .filter(item => item.category === activeCategoryFilter)
          .map(item => item.subCategory)
          .filter(Boolean)
      )
    ) as string[];
    return list;
  }, [activeCategoryFilter]);

  const filteredItems = KITCHEN_MENU.filter(item => {
    const matchesCategory = activeCategoryFilter === 'all' || item.category === activeCategoryFilter;
    const matchesSubCategory = activeSubCategoryFilter === 'all' || item.subCategory === activeSubCategoryFilter;
    const matchesSearch = searchTerm === '' || 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.dietary && item.dietary.some(d => d.toLowerCase().includes(searchTerm.toLowerCase()))) ||
      (item.subCategory && item.subCategory.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSubCategory && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div 
        className="bg-white border-4 border-slate-950 rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-emerald-900 text-white p-5 sm:p-6 border-b-4 border-slate-950 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400 border-2 border-slate-950 flex items-center justify-center text-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-yellow-400 text-slate-950 px-2 py-0.5 rounded border border-slate-950">
                  Official Menu
                </span>
                <span className="text-xs text-emerald-200 font-mono">
                  Blue Zenzer Restaurant & Anthem Sports Bar
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black font-display uppercase tracking-tight text-white">
                Playgolf Food & Drink Menu (PDF View)
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider px-3.5 py-2 rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border-2 border-white/20 hover:border-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Upload bar & Alert status */}
        <div className="bg-slate-50 border-b-2 border-slate-950 p-3 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <label className="cursor-pointer inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-900 font-mono font-bold px-3 py-1.5 rounded-lg border border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
              <Upload className="w-3.5 h-3.5 text-emerald-700" />
              <span>Attach / Replace PDF</span>
              <input 
                type="file" 
                accept="application/pdf" 
                className="hidden" 
                onChange={handleFileUpload}
              />
            </label>
            {uploadedPdfName ? (
              <span className="text-[11px] font-mono text-emerald-800 bg-emerald-100 border border-emerald-400 px-2.5 py-1 rounded-md flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                Active PDF: <strong className="font-bold">{uploadedPdfName}</strong> ({uploadedPdfDate})
              </span>
            ) : (
              <span className="text-[11px] font-mono text-slate-500 hidden md:inline">
                Default: Playgolf Northwick Park 2026/2027 In-House Food & Beverage Menu
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-semibold text-slate-600">
              {filteredItems.length} items listed
            </span>
          </div>
        </div>

        {uploadSuccessMsg && (
          <div className="bg-emerald-50 border-b border-emerald-300 px-6 py-2 text-xs font-semibold text-emerald-800 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{uploadSuccessMsg}</span>
          </div>
        )}

        {/* Controls: Search and Filter Tabs */}
        <div className="p-4 sm:px-6 bg-white border-b border-slate-200 space-y-3 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search dishes, pizzas, wings, burgers, halal, vegetarian, vegan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border-2 border-slate-950 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs Header with Controls */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider">
                Categories ({categories.length})
              </span>
              <span className="hidden sm:inline text-[10px] text-slate-400 font-normal">
                · Scroll, swipe or tap arrows
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Wrap Toggle */}
              <button
                type="button"
                onClick={() => {
                  setIsWrapMode(!isWrapMode);
                  setTimeout(checkScroll, 100);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors ${
                  isWrapMode 
                    ? 'bg-slate-900 text-yellow-400 border-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]' 
                    : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                }`}
                title={isWrapMode ? 'Switch to single scrollable row' : 'Show all categories in grid wrap'}
              >
                {isWrapMode ? (
                  <>
                    <ListFilter className="w-3 h-3" />
                    <span>Single Row</span>
                  </>
                ) : (
                  <>
                    <LayoutGrid className="w-3 h-3" />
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
                    className={`w-7 h-7 rounded-lg border border-slate-950 flex items-center justify-center transition-all ${
                      canScrollLeft
                        ? 'bg-white hover:bg-yellow-400 text-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:scale-95 cursor-pointer'
                        : 'bg-slate-100 text-slate-300 border-slate-300 cursor-not-allowed opacity-40'
                    }`}
                    aria-label="Scroll categories left"
                    title="Previous categories"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCategories('right')}
                    disabled={!canScrollRight}
                    className={`px-2 h-7 rounded-lg border border-slate-950 flex items-center gap-1 text-[11px] font-mono font-bold transition-all ${
                      canScrollRight
                        ? 'bg-yellow-400 hover:bg-yellow-300 text-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:scale-95 cursor-pointer'
                        : 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed opacity-40'
                    }`}
                    aria-label="Scroll categories right"
                    title="Scroll right to Sides, Desserts, Beers & Combos"
                  >
                    <span>More</span>
                    <ChevronRight className="w-3.5 h-3.5" />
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
                  ? 'flex flex-wrap items-center gap-1.5 pt-1 w-full'
                  : 'flex items-center gap-1.5 overflow-x-auto pb-2 pt-0.5 custom-category-scrollbar w-full min-w-0 pr-24'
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
                  className={`text-[11px] font-display font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border shrink-0 transition-all ${
                    activeCategoryFilter === cat.id
                      ? 'bg-slate-950 text-yellow-400 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ring-1 ring-yellow-400'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300 hover:border-slate-950'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Quick helper badge when scrollable */}
            {!isWrapMode && canScrollRight && (
              <button 
                type="button"
                onClick={() => scrollCategories('right')}
                className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded-full border border-slate-950 shadow-sm items-center gap-1 z-10"
                title="Scroll right to see Sides, Desserts, Beers & Deals"
              >
                <span>Sides & Drinks</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Sub-Categories Blob in Modal */}
          {availableSubCategories.length > 1 && (
            <div className="bg-slate-100/90 border border-slate-200 rounded-xl p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-600 font-bold uppercase tracking-wider">
                <span>Filter Sub-Category:</span>
                <span className="text-slate-400 font-normal">
                  {activeSubCategoryFilter === 'all' ? 'All sections' : activeSubCategoryFilter}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveSubCategoryFilter('all')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold border transition-all ${
                    activeSubCategoryFilter === 'all'
                      ? 'bg-slate-950 text-yellow-400 border-slate-950 shadow-sm'
                      : 'bg-white hover:bg-slate-200 text-slate-700 border-slate-300'
                  }`}
                >
                  All {categories.find(c => c.id === activeCategoryFilter)?.label.replace(/^[^\s]+\s*/, '')}
                </button>
                {availableSubCategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setActiveSubCategoryFilter(sub)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold border transition-all ${
                      activeSubCategoryFilter === sub
                        ? 'bg-slate-950 text-yellow-400 border-slate-950 shadow-sm'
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

        {/* Scrollable Printable PDF Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50/50">
          
          {/* Printable Header Card */}
          <div className="bg-white border-2 border-slate-950 rounded-2xl p-4 sm:p-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="space-y-1">
              <PlaygolfLogo className="h-9 w-auto" textColor="text-slate-950" />
              <h3 className="font-display font-black text-lg text-slate-950 uppercase tracking-tight mt-1">
                Blue Zenzer Restaurant & Anthem Sports Bar Menu
              </h3>
              <p className="text-xs text-slate-600 max-w-lg">
                Indo-Italian fusion restaurant cuisine, authentic stone-baked 12" pizzas, prime smash burgers, and loaded stadium wings. Served inside Anthem Sports Bar featuring massive live screens or delivered directly to your driving bay.
              </p>
            </div>
            <div className="text-xs font-mono bg-yellow-50 border border-amber-300 p-3 rounded-xl space-y-1 shrink-0 text-slate-800">
              <div className="font-bold text-amber-950 uppercase">⚡ Bay Delivery Available</div>
              <div>Scan QR Code at Bays 1–56</div>
              <div className="text-emerald-700 font-bold">Halal & Veg Friendly</div>
            </div>
          </div>

          {/* Category Special Notes */}
          {activeCategoryFilter === 'pizza' && (
            <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-3 text-xs font-mono text-amber-950 flex flex-wrap items-center justify-between gap-2">
              <span>🍕 <strong>12-Inch Stone-Baked Pizzas</strong>: Handcrafted and baked in authentic stone deck ovens.</span>
              <span>Extra Veg Toppings: <strong>£2.25 each</strong> | Extra Non-Veg Toppings: <strong>£2.95 each</strong></span>
            </div>
          )}
          {activeCategoryFilter === 'pasta' && (
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-3 text-xs font-mono text-emerald-950 flex flex-wrap items-center justify-between gap-2">
              <span>🍝 <strong>Artisanal Pasta</strong>: Freshly prepared Italian classics & signature Indo-Italian specialties.</span>
              <span>Extra Veg Toppings: <strong>£2.25</strong> | Grilled Chicken Topping: <strong>£2.95</strong></span>
            </div>
          )}
          {activeCategoryFilter === 'burgers' && (
            <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-3 text-xs font-mono text-orange-950 flex flex-wrap items-center justify-between gap-2">
              <span>🍔 <strong>Gourmet Burgers</strong>: All burgers served with crispy skin-on fries.</span>
              <span>Upgrade to curly fries: <strong>+£1.00</strong> | Add extra lamb patty: <strong>+£3.00</strong></span>
            </div>
          )}

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border-2 border-slate-950 rounded-2xl p-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between hover:border-emerald-700 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl shrink-0">{item.emoji}</span>
                      <div>
                        <h4 className="font-display font-black text-sm text-slate-950 uppercase tracking-tight">
                          {item.name}
                        </h4>
                        {item.portionSize && (
                          <span className="text-[10px] font-mono text-slate-500 font-medium">
                            {item.portionSize}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="font-mono font-black text-base text-emerald-800 shrink-0">
                      £{item.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed mb-3">
                    {item.description}
                  </p>

                  {item.dealHighlight && (
                    <div className="mb-2 bg-yellow-100 border border-yellow-400 text-yellow-900 text-[11px] font-mono font-bold px-2 py-0.5 rounded">
                      ⭐ {item.dealHighlight}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {item.dietary?.map((tag, i) => (
                      <span 
                        key={i} 
                        className="text-[9px] font-mono font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                    {item.isPopular && (
                      <span className="text-[9px] font-mono font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded border border-amber-300">
                        ⭐ Favourite
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-slate-300 space-y-2">
              <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="font-display font-bold text-slate-700">No dishes found matching your search</p>
              <button
                onClick={() => { setSearchTerm(''); setActiveCategoryFilter('all'); }}
                className="text-xs text-emerald-700 underline font-bold"
              >
                Reset all filters
              </button>
            </div>
          )}

          {/* Allergens & Kitchen Notice */}
          <div className="bg-slate-100 border border-slate-300 rounded-xl p-4 text-[11px] text-slate-600 space-y-1">
            <p className="font-bold text-slate-800">⚠️ Allergen & Dietary Information:</p>
            <p>
              Please notify our staff of any severe food allergies before ordering. All our food is freshly cooked to order. Gluten-free pizza bases and vegan cheese substitutions are available upon request. Chicken dishes are Halal-certified.
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-white border-t-2 border-slate-950 p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-600 font-mono">
            Restaurant & Bar Open: Mon–Fri 10:00 – 21:30 &bull; Sat–Sun 09:00 – 21:30
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-display font-black text-xs uppercase tracking-wider rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105 flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Download / Print PDF
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-900 font-display font-bold text-xs uppercase rounded-xl transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

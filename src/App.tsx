import React, { useState } from 'react';
import Header, { SiteTab } from './components/Header';
import HomeView from './components/HomeView';
import DrivingRangeView from './components/DrivingRangeView';
import MajorsCourseView from './components/MajorsCourseView';
import PuttCrazyView from './components/PuttCrazyView';
import InteractiveDartsView from './components/InteractiveDartsView';
import KitchenBarView from './components/KitchenBarView';
import EventsView from './components/EventsView';
import KidsPartiesView from './components/KidsPartiesView';
import SiteFooter from './components/SiteFooter';
import QuickBookModal, { QuickBookOptions } from './components/QuickBookModal';
import PrintPDFLayout from './components/PrintPDFLayout';
import PolicyModal, { PolicyType } from './components/PolicyModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<SiteTab>('home');
  const [isQuickBookOpen, setIsQuickBookOpen] = useState<boolean>(false);
  const [quickBookActivity, setQuickBookActivity] = useState<'range' | 'majors' | 'putt' | 'darts'>('range');
  const [quickBookOptions, setQuickBookOptions] = useState<QuickBookOptions | undefined>(undefined);
  const [sessionBookedBays, setSessionBookedBays] = useState<Record<string, number[]>>({});
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
  const [initialPolicyTab, setInitialPolicyTab] = useState<PolicyType>('privacy');

  const handleOpenPolicy = (type: PolicyType) => {
    setInitialPolicyTab(type);
    setIsPolicyModalOpen(true);
  };

  const handleOpenQuickBook = (
    activity: 'range' | 'majors' | 'putt' | 'darts' = 'range',
    options?: QuickBookOptions
  ) => {
    setQuickBookActivity(activity);
    setQuickBookOptions(options);
    setIsQuickBookOpen(true);
  };

  const getSessionBookedBays = (date: string, timeSlot: string): number[] => {
    return sessionBookedBays[`${date}|${timeSlot}`] || [];
  };

  const handleBayBooked = (date: string, timeSlot: string, bayNumber: number) => {
    const key = `${date}|${timeSlot}`;
    setSessionBookedBays((prev) => {
      const current = prev[key] || [];
      if (current.includes(bayNumber)) return prev;
      return { ...prev, [key]: [...current, bayNumber] };
    });
  };

  const handleTabChange = (tab: SiteTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    const originalTitle = document.title;
    document.title = 'playgolf_northwick_park_kids_brochure';
    window.print();
    document.title = originalTitle;
  };

  return (
    <div className="min-h-screen bg-[#fbfcfb] text-slate-800 font-sans selection:bg-emerald-100 selection:text-emerald-950 antialiased flex flex-col justify-between">
      
      {/* 1. Print-Only Layer (Pre-formatted high contrast layout for physical paper/PDF download) */}
      <PrintPDFLayout />

      {/* 2. Interactive Web Layer (Hidden during print) */}
      <div className="no-print flex-1 flex flex-col">
        
        {/* Master Navigation Header */}
        <Header 
          activeTab={activeTab} 
          setActiveTab={handleTabChange} 
          onOpenQuickBook={handleOpenQuickBook}
          onPrint={handlePrint}
        />

        {/* Global Announcement / Status Bar */}
        <div className="bg-slate-900 text-white py-2 px-4 sm:px-6 lg:px-8 border-b-2 border-slate-950">
          <div className="max-w-7xl xl:max-w-[1400px] 2xl:max-w-[1536px] mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-yellow-300 font-bold">TODAY AT NORTHWICK PARK:</span>
              <span className="text-slate-300 hidden sm:inline">56 Floodlit Covered Bays Open Until 10:00 PM</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-slate-300">
              <span className="hidden md:inline">📍 280 Watford Rd, Harrow (Northwick Park Tube)</span>
              <span className="text-yellow-400 font-bold">🅿️ 250+ Free Parking Spaces</span>
            </div>
          </div>
        </div>

        {/* Main Stage */}
        <main className="max-w-7xl xl:max-w-[1400px] 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full flex-1">
          {activeTab === 'home' && (
            <HomeView 
              onNavigate={handleTabChange} 
              onOpenQuickBook={handleOpenQuickBook} 
            />
          )}

          {activeTab === 'driving-range' && (
            <DrivingRangeView 
              onOpenQuickBook={handleOpenQuickBook}
              getSessionBookedBays={getSessionBookedBays}
            />
          )}

          {activeTab === 'majors-course' && (
            <MajorsCourseView 
              onOpenQuickBook={handleOpenQuickBook} 
            />
          )}

          {activeTab === 'putt-crazy' && (
            <PuttCrazyView 
              onOpenQuickBook={handleOpenQuickBook}
              onNavigateToKidsParties={() => handleTabChange('kids-parties')}
            />
          )}

          {activeTab === 'interactive-darts' && (
            <InteractiveDartsView 
              onOpenQuickBook={handleOpenQuickBook} 
            />
          )}

          {activeTab === 'kitchen-bar' && (
            <KitchenBarView 
              onOpenQuickBook={handleOpenQuickBook} 
            />
          )}

          {activeTab === 'kids-parties' && (
            <KidsPartiesView 
              onPrint={handlePrint}
            />
          )}

          {activeTab === 'events' && (
            <EventsView />
          )}
        </main>

        {/* Master Footer */}
        <SiteFooter 
          onNavigate={handleTabChange} 
          onOpenPolicy={handleOpenPolicy} 
        />

        {/* Interactive Quick Booking Modal */}
        <QuickBookModal
          isOpen={isQuickBookOpen}
          onClose={() => setIsQuickBookOpen(false)}
          initialActivity={quickBookActivity}
          initialOptions={quickBookOptions}
          onNavigateToKidsParties={() => handleTabChange('kids-parties')}
          getSessionBookedBays={getSessionBookedBays}
          onBayBooked={handleBayBooked}
        />

        {/* Policy & Terms Modal */}
        <PolicyModal 
          isOpen={isPolicyModalOpen} 
          onClose={() => setIsPolicyModalOpen(false)} 
          initialTab={initialPolicyTab} 
        />

        {/* Floating Fast Action: if not on Kids Parties, quick jump to Kids Parties or Quick Book */}
        {activeTab !== 'kids-parties' && (
          <div className="fixed bottom-6 right-6 z-30 hidden md:flex flex-col gap-2.5">
            <button
              onClick={() => handleTabChange('kids-parties')}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-display font-black text-xs uppercase tracking-wider px-5 py-3 rounded-full border-2 border-slate-950 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 hover:scale-105 transition-all"
            >
              🎈 Kids Birthday Parties
            </button>
            <button
              onClick={() => handleOpenQuickBook('range')}
              className="bg-slate-900 hover:bg-slate-950 text-white font-display font-black text-xs uppercase tracking-wider px-5 py-3 rounded-full border-2 border-slate-950 shadow-[4px_4px_0px_0px_rgba(250,204,21,1)] flex items-center gap-2 hover:scale-105 transition-all"
            >
              ⚡ Quick Bay Booking
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

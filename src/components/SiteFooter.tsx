import React from 'react';
import PlaygolfLogo from './PlaygolfLogo';
import { MapPin, Phone, Mail, Clock, Car, Train, ShieldCheck, Heart } from 'lucide-react';
import { VENUE_INFO } from '../siteData';
import { PolicyType } from './PolicyModal';

interface SiteFooterProps {
  onNavigate: (tab: 'home' | 'driving-range' | 'majors-course' | 'putt-crazy' | 'interactive-darts' | 'kitchen-bar' | 'kids-parties' | 'events') => void;
  onOpenPolicy: (type: PolicyType) => void;
}

export default function SiteFooter({ onNavigate, onOpenPolicy }: SiteFooterProps) {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t-8 border-yellow-400 no-print mt-20">
      <div className="max-w-7xl xl:max-w-[1400px] 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="cursor-pointer" onClick={() => onNavigate('home')}>
              <PlaygolfLogo textColor="text-white" />
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed">
              London’s premier multi-attraction golf and entertainment destination in Northwick Park, Harrow. 56 floodlit bays, 9-hole replica course, 18-hole adventure golf, interactive Gran Darts, and Blue Zenzer Indo-Italian restaurant & Anthem Sports Bar.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-yellow-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Open 7 Days a Week Until Late
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3 font-sans">
            <h4 className="font-display font-black text-sm uppercase tracking-wider text-yellow-300">
              Facilities & Activities
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button 
                  onClick={() => onNavigate('driving-range')} 
                  className="hover:text-yellow-300 transition-colors"
                >
                  Two-Tier Driving Range (56 Bays)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('majors-course')} 
                  className="hover:text-yellow-300 transition-colors"
                >
                  The Majors 9-Hole Tribute Course
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('putt-crazy')} 
                  className="hover:text-yellow-300 transition-colors"
                >
                  Putt Crazy 18-Hole Adventure Golf
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('interactive-darts')} 
                  className="hover:text-yellow-300 transition-colors"
                >
                  Interactive Gran Darts (Smart Oches)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('kitchen-bar')} 
                  className="hover:text-yellow-300 transition-colors"
                >
                  Blue Zenzer & Anthem Sports Bar
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('kids-parties')} 
                  className="hover:text-yellow-300 transition-colors font-bold text-yellow-400"
                >
                  🎈 Kids Birthday Parties Planner
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('events')} 
                  className="hover:text-yellow-300 transition-colors"
                >
                  Corporate & Society Outings
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Location */}
          <div className="space-y-3 font-sans">
            <h4 className="font-display font-black text-sm uppercase tracking-wider text-yellow-300">
              Find & Contact Us
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{VENUE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${VENUE_INFO.phone}`} className="hover:text-yellow-300">{VENUE_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${VENUE_INFO.email}`} className="hover:text-yellow-300">{VENUE_INFO.email}</a>
              </li>
              <li className="flex items-start gap-2 text-[11px] text-slate-400 pt-1">
                <Train className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>{VENUE_INFO.tube}</span>
              </li>
              <li className="flex items-center gap-2 text-[11px] text-slate-400">
                <Car className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>{VENUE_INFO.parking}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Opening Hours */}
          <div className="space-y-3 font-sans">
            <h4 className="font-display font-black text-sm uppercase tracking-wider text-yellow-300">
              Opening Hours
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              {VENUE_INFO.openingHours.map((slot, idx) => (
                <div key={idx} className="border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400 font-mono block text-[11px]">{slot.days}</span>
                  <span className="font-bold text-white">{slot.hours}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 pt-1 font-mono">
              American Golf superstore & automated batting cages open during venue hours.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Playgolf Northwick Park. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <button
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </button>
            <span aria-hidden="true">&bull;</span>
            <button
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">&bull;</span>
            <button
              onClick={() => onOpenPolicy('cancellation')}
              className="hover:text-white transition-colors"
            >
              Cancellation Policy
            </button>
            <span aria-hidden="true">&bull;</span>
            <button
              onClick={() => onOpenPolicy('contact')}
              className="hover:text-white transition-colors"
            >
              Contact & Inquiries
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, Heart, Users } from 'lucide-react';
import { WeddingDetails } from '../types';

interface WeddingDetailsCardProps {
  details: WeddingDetails;
}

export default function WeddingDetailsCard({ details }: WeddingDetailsCardProps) {
  // Google Maps link for the specific venue
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(details.venue)}`;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-6" id="wedding-details-section">
      <div className="relative bg-gradient-to-b from-[#1a0f0f] via-stone-950 to-[#1a0f0f] rounded-3xl border border-[#c5a059]/30 p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
        
        {/* Decorative corner ornaments in gold line art */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#c5a059]/30 rounded-tl-lg pointer-events-none" />
        <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#c5a059]/30 rounded-tr-lg pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#c5a059]/30 rounded-bl-lg pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#c5a059]/30 rounded-br-lg pointer-events-none" />

        {/* Ambient light glow behind the card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-1/2 bg-[#c5a059]/5 blur-[120px] rounded-full pointer-events-none" />

        {/* Invitation Welcome Header */}
        <div className="flex flex-col items-center text-center mb-10 relative z-10">
          <Heart className="w-6 h-6 text-rose-500 animate-pulse mb-3" />
          <h2 className="font-sans font-medium tracking-[0.4em] text-[#c5a059] text-xs uppercase mb-1">
            INVITATION
          </h2>
          <p className="font-serif text-3xl text-[#f5f2ed] font-light italic mb-4 tracking-wide">
            {details.occasion}
          </p>
          
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent mb-6" />

          {/* Host details */}
          <div className="bg-[#1a1313]/95 border border-[#c5a059]/20 px-6 py-4 rounded-2xl max-w-xl shadow-inner">
            <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block mb-1">
              With the blessings of ancestors & Hosted by:
            </span>
            <p className="font-sans text-[#c5a059] font-semibold text-base tracking-wide">
              {details.hostedBy}
            </p>
          </div>
        </div>

        {/* The Bride & Groom detailed bio */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 relative z-10" id="family-grid">
          {/* Bride Card */}
          <div className="bg-[#1a0f0f]/80 border border-[#c5a059]/20 hover:border-[#c5a059]/40 transition-all p-6 rounded-2xl relative shadow-lg flex flex-col justify-between">
            <div className="absolute top-3 right-3 opacity-10">
              <Sparkles className="w-12 h-12 text-[#c5a059]" />
            </div>
            
            <div>
              <span className="inline-block px-3 py-1 bg-stone-950/60 border border-[#c5a059]/20 text-[#c5a059] text-[9px] uppercase font-bold tracking-widest rounded-full mb-3">
                The Bride
              </span>
              <h3 className="font-sans font-bold text-xl text-[#f5f2ed] tracking-wide mb-3">
                {details.bride.name}
              </h3>
              <div className="h-[1px] w-full bg-gradient-to-r from-[#c5a059]/20 to-transparent mb-4" />
            </div>

            <div className="flex items-start gap-2.5">
              <Users className="w-4 h-4 text-[#c5a059] mt-1 shrink-0" />
              <div>
                <span className="text-[10px] uppercase tracking-wider font-mono text-stone-500 block">
                  Family Details
                </span>
                <p className="text-stone-300 text-sm leading-relaxed mt-0.5 font-serif italic">
                  {details.bride.parents}
                </p>
              </div>
            </div>
          </div>

          {/* Groom Card */}
          <div className="bg-[#1a0f0f]/80 border border-[#c5a059]/20 hover:border-[#c5a059]/40 transition-all p-6 rounded-2xl relative shadow-lg flex flex-col justify-between">
            <div className="absolute top-3 right-3 opacity-10">
              <Sparkles className="w-12 h-12 text-[#c5a059]" />
            </div>

            <div>
              <span className="inline-block px-3 py-1 bg-stone-950/60 border border-[#c5a059]/20 text-[#c5a059] text-[9px] uppercase font-bold tracking-widest rounded-full mb-3">
                The Groom
              </span>
              <h3 className="font-sans font-bold text-xl text-[#f5f2ed] tracking-wide mb-3">
                {details.groom.name}
              </h3>
              <div className="h-[1px] w-full bg-gradient-to-r from-[#c5a059]/20 to-transparent mb-4" />
            </div>

            <div className="flex items-start gap-2.5">
              <Users className="w-4 h-4 text-[#c5a059] mt-1 shrink-0" />
              <div>
                <span className="text-[10px] uppercase tracking-wider font-mono text-stone-500 block">
                  Family Details
                </span>
                <p className="text-stone-300 text-sm leading-relaxed mt-0.5 font-serif italic">
                  {details.groom.parents}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timings & Ceremonies Section - Styled exactly like the three columns in the Design HTML */}
        <div className="border-y border-[#c5a059]/30 py-6 mt-6 bg-[#1a0f0f]/80 backdrop-blur-sm grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 text-center" id="event-timings-grid">
          {/* Date Card */}
          <div className="flex flex-col items-center justify-center p-4 md:border-r border-[#c5a059]/20">
            <div className="p-2.5 bg-stone-950/40 border border-[#c5a059]/10 rounded-xl text-[#c5a059] mb-3">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-[#c5a059] text-[11px] uppercase tracking-widest mb-1.5 block font-mono">
              Date & Time
            </span>
            <p className="text-[#f5f2ed] text-sm font-medium">
              {details.date}
            </p>
            <p className="text-xs italic text-stone-400 mt-1">
              {details.sumuhurtham}
            </p>
          </div>

          {/* Sumuhurtham Card */}
          <div className="flex flex-col items-center justify-center p-4 md:border-r border-[#c5a059]/20">
            <div className="p-2.5 bg-stone-950/40 border border-[#c5a059]/10 rounded-xl text-[#c5a059] mb-3">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <span className="text-[#c5a059] text-[11px] uppercase tracking-widest mb-1.5 block font-mono">
              Sumuhurtham
            </span>
            <p className="text-[#f5f2ed] text-sm font-medium">
              {details.auspiciousDetails}
            </p>
            <p className="text-xs italic text-stone-400 mt-1">
              Early Monday morning
            </p>
          </div>

          {/* Dinner Card */}
          <div className="flex flex-col items-center justify-center p-4">
            <div className="p-2.5 bg-stone-950/40 border border-[#c5a059]/10 rounded-xl text-[#c5a059] mb-3">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-[#c5a059] text-[11px] uppercase tracking-widest mb-1.5 block font-mono">
              Dinner Invitation
            </span>
            <p className="text-[#f5f2ed] text-sm font-medium leading-relaxed">
              {details.dinnerTime}
            </p>
          </div>
        </div>

        {/* Venue Location Section */}
        <div className="bg-[#1a0f0f]/90 border border-[#c5a059]/20 p-6 md:p-8 rounded-2xl relative z-10 mt-10" id="venue-section">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-stone-950/60 border border-[#c5a059]/20 rounded-xl text-[#c5a059] mt-1">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#c5a059] block">
                  Auspicious Venue
                </span>
                <h4 className="text-[#f5f2ed] font-sans font-bold text-base mb-1">
                  Sobha Square
                </h4>
                <p className="text-stone-300 text-sm leading-relaxed max-w-xl font-sans">
                  {details.venue}
                </p>
              </div>
            </div>

            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto bg-gradient-to-r from-[#c5a059] to-[#94743c] hover:from-[#d6b77a] hover:to-[#c5a059] text-stone-950 px-6 py-3 rounded-full font-sans font-bold text-xs tracking-wider uppercase text-center transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
              id="google-maps-link"
            >
              <MapPin className="w-4 h-4" />
              <span>Locate on Google Maps</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

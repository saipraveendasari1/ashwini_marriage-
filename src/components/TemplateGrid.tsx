import React from 'react';
import { ExternalLink, Sparkles, Heart, Flame, Image } from 'lucide-react';
import { TemplateLink } from '../types';

interface TemplateGridProps {
  links: TemplateLink[];
}

export default function TemplateGrid({ links }: TemplateGridProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-12 mb-16" id="templates-section">
      {/* Decorative Section Header */}
      <div className="flex flex-col items-center mb-8 text-center">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#c5a059]" />
          <Sparkles className="w-4 h-4 text-[#c5a059] animate-pulse" />
          <h3 className="font-sans font-semibold tracking-[0.3em] text-[#c5a059] text-xs uppercase">
            Wedding Portals & Templates
          </h3>
          <Sparkles className="w-4 h-4 text-[#c5a059] animate-pulse" />
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#c5a059]" />
        </div>
        <p className="text-stone-400 font-sans text-xs max-w-md italic">
          Explore the beautiful templates and memorable portals created for the couple.
        </p>
      </div>

      {/* Grid of 4 Templates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="templates-grid">
        {links.map((link, index) => {
          // Different icons for each template to look custom and exquisite
          const icons = [
            <Flame className="w-4 h-4 text-[#c5a059]" />,
            <Sparkles className="w-4 h-4 text-[#c5a059]" />,
            <Heart className="w-4 h-4 text-[#c5a059]" />,
            <Image className="w-4 h-4 text-[#c5a059]" />
          ];

          return (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between p-5 rounded-2xl bg-[#1a0f0f]/60 border border-[#c5a059]/20 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#c5a059]/60 hover:bg-[#1a0f0f] hover:shadow-[0_10px_25px_rgba(197,160,89,0.15)] overflow-hidden"
              id={`template-card-${link.id}`}
            >
              {/* Gold glowing border overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#c5a059]/0 via-[#c5a059]/2 to-[#c5a059]/8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              {/* Elegant corner designs */}
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#c5a059]/20 group-hover:border-[#c5a059]/60 transition-colors" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#c5a059]/20 group-hover:border-[#c5a059]/60 transition-colors" />

              <div>
                {/* Top Row: Icon and Number */}
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 rounded-xl bg-stone-950 border border-[#c5a059]/10 group-hover:border-[#c5a059]/30 transition-colors">
                    {icons[index % icons.length]}
                  </div>
                  <span className="font-mono text-[9px] font-bold text-[#c5a059]/40 tracking-wider group-hover:text-[#c5a059]/80 transition-colors uppercase">
                    Side {index + 1}
                  </span>
                </div>

                {/* Template Title */}
                <h4 className="font-sans font-semibold text-[#f5f2ed] text-sm tracking-wide mb-1 group-hover:text-[#c5a059] transition-colors">
                  {link.name}
                </h4>

                {/* Description */}
                <p className="text-stone-400 font-sans text-xs leading-relaxed mb-4">
                  {link.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#c5a059] group-hover:text-[#f5f2ed] transition-colors pt-2 border-t border-stone-800/40 w-full justify-between mt-auto">
                <span>View Template</span>
                <ExternalLink className="w-3 h-3 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

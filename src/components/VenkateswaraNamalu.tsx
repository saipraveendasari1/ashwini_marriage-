import React from 'react';

interface VenkateswaraNamaluProps {
  className?: string;
}

export default function VenkateswaraNamalu({ className = "" }: VenkateswaraNamaluProps) {
  return (
    <div className={`relative flex justify-center items-center select-none ${className}`} id="namalu-container">
      {/* Glow effect behind the symbols */}
      <div className="absolute inset-0 bg-amber-500/10 blur-3xl rounded-full w-2/3 h-2/3 mx-auto pointer-events-none" />
      
      <svg
        viewBox="0 0 800 350"
        className="w-full max-w-2xl h-auto drop-shadow-[0_10px_15px_rgba(0,0,0,0.6)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        id="namalu-svg"
      >
        <defs>
          {/* Gold gradients for a rich metallic luster */}
          <linearGradient id="gold-grad-light" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="30%" stopColor="#D4AF37" />
            <stop offset="70%" stopColor="#AA771C" />
            <stop offset="100%" stopColor="#F3E5AB" />
          </linearGradient>

          <linearGradient id="gold-grad-dark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#AA771C" />
            <stop offset="50%" stopColor="#8A5A00" />
            <stop offset="100%" stopColor="#5C3A00" />
          </linearGradient>

          {/* Red flame gradient */}
          <linearGradient id="red-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF3B30" />
            <stop offset="50%" stopColor="#D32F2F" />
            <stop offset="100%" stopColor="#8B0000" />
          </linearGradient>

          {/* White enamel gradient */}
          <linearGradient id="white-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="80%" stopColor="#F5F5F7" />
            <stop offset="100%" stopColor="#E2E2E7" />
          </linearGradient>

          {/* Shadow filter */}
          <filter id="soft-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* ================================================================= */}
        {/* LEFT SYMBOL: SUDARSHANA CHAKRA                                    */}
        {/* ================================================================= */}
        <g id="chakra-group" filter="url(#soft-shadow)">
          {/* Pedestal Base */}
          <path d="M 100 280 L 220 280 L 205 300 L 115 300 Z" fill="url(#gold-grad-dark)" />
          <path d="M 105 260 L 215 260 L 210 280 L 110 280 Z" fill="url(#gold-grad-light)" />
          <rect x="115" y="250" width="90" height="10" rx="2" fill="url(#gold-grad-dark)" />

          {/* Support Stem */}
          <path d="M 150 210 L 170 210 L 165 250 L 155 250 Z" fill="url(#gold-grad-light)" />

          {/* Side Ornaments (Ribbons/Flames) */}
          {/* Left Ribbon */}
          <path d="M 120 180 C 80 170, 70 200, 70 220 C 70 240, 95 245, 95 240 C 95 220, 110 195, 120 180 Z" fill="#E65100" opacity="0.9" />
          <path d="M 115 190 C 85 185, 80 205, 80 220 C 80 230, 95 235, 95 230 C 95 215, 105 200, 115 190 Z" fill="url(#gold-grad-light)" />
          
          {/* Right Ribbon */}
          <path d="M 200 180 C 240 170, 250 200, 250 220 C 250 240, 225 245, 225 240 C 225 220, 210 195, 200 180 Z" fill="#E65100" opacity="0.9" />
          <path d="M 205 190 C 235 185, 240 205, 240 220 C 240 230, 225 235, 225 230 C 225 215, 215 200, 205 190 Z" fill="url(#gold-grad-light)" />

          {/* Red Flower top/bottom decorations */}
          <path d="M 152 210 L 168 210 L 160 225 Z" fill="#D32F2F" />
          <circle cx="160" cy="225" r="3" fill="#FFF2B2" />
          <path d="M 150 100 Q 160 85 170 100 Q 160 115 150 100 Z" fill="#D32F2F" />
          <path d="M 145 103 Q 160 93 175 103 Z" fill="url(#gold-grad-light)" />

          {/* Chakra Outer Flame Ring */}
          <circle cx="160" cy="155" r="50" fill="url(#gold-grad-dark)" stroke="url(#gold-grad-light)" strokeWidth="3" />
          
          {/* Flame points around the circle */}
          <g id="chakra-flames" stroke="url(#gold-grad-light)" strokeWidth="2">
            <path d="M 160 102 L 160 95" />
            <path d="M 160 208 L 160 215" />
            <path d="M 108 155 L 100 155" />
            <path d="M 212 155 L 220 155" />
            <path d="M 123 118 L 117 112" />
            <path d="M 197 118 L 203 112" />
            <path d="M 123 192 L 117 198" />
            <path d="M 197 192 L 203 198" />
          </g>

          {/* Inner Golden Ring and Lotus Wheel */}
          <circle cx="160" cy="155" r="40" fill="#1B5E20" stroke="url(#gold-grad-light)" strokeWidth="4" />
          <circle cx="160" cy="155" r="32" fill="url(#gold-grad-light)" />
          
          {/* Inner spokes/petals */}
          <circle cx="160" cy="155" r="24" fill="#D32F2F" />
          <circle cx="160" cy="155" r="8" fill="url(#gold-grad-light)" />

          {/* Wheel spokes (Sudarshana Rays) */}
          <g stroke="url(#gold-grad-dark)" strokeWidth="2">
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = 160 + 8 * Math.cos(angle);
              const y1 = 155 + 8 * Math.sin(angle);
              const x2 = 160 + 24 * Math.cos(angle);
              const y2 = 155 + 24 * Math.sin(angle);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>

          {/* Outer Dots decoration */}
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 22.5 * Math.PI) / 180;
            const x = 160 + 45 * Math.cos(angle);
            const y = 155 + 45 * Math.sin(angle);
            return <circle key={i} cx={x} cy={y} r="2.5" fill="#FFF2B2" />;
          })}
        </g>

        {/* ================================================================= */}
        {/* CENTER SYMBOL: SRI CHURNAM / TIRUNAMAM                           */}
        {/* ================================================================= */}
        <g id="tirunamam-group" filter="url(#soft-shadow)">
          {/* Pedestal Base */}
          <path d="M 330 280 L 470 280 L 455 305 L 345 305 Z" fill="url(#gold-grad-dark)" />
          <path d="M 340 255 L 460 255 L 450 280 L 350 280 Z" fill="url(#gold-grad-light)" />
          <rect x="360" y="243" width="80" height="12" rx="3" fill="url(#gold-grad-dark)" />

          {/* Main White U-Namam */}
          <path
            d="M 315 100 
               C 325 210, 345 240, 400 240 
               C 455 240, 475 210, 485 100 
               L 450 100 
               C 445 160, 435 200, 400 200 
               C 365 200, 355 160, 350 100 
               Z"
            fill="url(#white-grad)"
            stroke="url(#gold-grad-light)"
            strokeWidth="2"
          />

          {/* Little bottom extension of White Namam on pedestal */}
          <path d="M 385 240 L 415 240 L 400 252 Z" fill="url(#white-grad)" stroke="url(#gold-grad-light)" strokeWidth="1.5" />

          {/* Center Red Srichurnam (Tilakam) - Represents Lakshmi */}
          <path
            d="M 400 95 
               C 388 130, 385 180, 400 225 
               C 415 180, 412 130, 400 95 
               Z"
            fill="url(#red-grad)"
            stroke="url(#gold-grad-light)"
            strokeWidth="1.5"
          />
          
          {/* Radiant yellow/gold outline around the Tilakam */}
          <path
            d="M 400 90 
               C 384 130, 381 180, 400 230 
               C 419 180, 416 130, 400 90 
               Z"
            stroke="url(#gold-grad-light)"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </g>

        {/* ================================================================= */}
        {/* RIGHT SYMBOL: PANCHAJANYA SHANKHA                                 */}
        {/* ================================================================= */}
        <g id="shankha-group" filter="url(#soft-shadow)">
          {/* Pedestal Base */}
          <path d="M 580 280 L 700 280 L 685 300 L 595 300 Z" fill="url(#gold-grad-dark)" />
          <path d="M 585 260 L 695 260 L 690 280 L 590 280 Z" fill="url(#gold-grad-light)" />
          <rect x="595" y="250" width="90" height="10" rx="2" fill="url(#gold-grad-dark)" />

          {/* Support Stem */}
          <path d="M 630 210 L 650 210 L 645 250 L 635 250 Z" fill="url(#gold-grad-light)" />

          {/* Side Ornaments (Ribbons/Flames) */}
          {/* Left Ribbon */}
          <path d="M 600 180 C 560 170, 550 200, 550 220 C 550 240, 575 245, 575 240 C 575 220, 590 195, 600 180 Z" fill="#E65100" opacity="0.9" />
          <path d="M 595 190 C 565 185, 560 205, 560 220 C 560 230, 575 235, 575 230 C 575 215, 585 200, 595 190 Z" fill="url(#gold-grad-light)" />
          
          {/* Right Ribbon */}
          <path d="M 680 180 C 720 170, 730 200, 730 220 C 730 240, 705 245, 705 240 C 705 220, 690 195, 680 180 Z" fill="#E65100" opacity="0.9" />
          <path d="M 685 190 C 715 185, 720 205, 720 220 C 720 230, 705 235, 705 230 C 705 215, 695 200, 685 190 Z" fill="url(#gold-grad-light)" />

          {/* Red Flower top/bottom decorations */}
          <path d="M 632 210 L 648 210 L 640 225 Z" fill="#D32F2F" />
          <circle cx="640" cy="225" r="3" fill="#FFF2B2" />
          <path d="M 630 100 Q 640 85 650 100 Q 640 115 630 100 Z" fill="#D32F2F" />
          <path d="M 625 103 Q 640 93 655 103 Z" fill="url(#gold-grad-light)" />

          {/* Shankha Body (Spiral shell structure) */}
          {/* Outer gold casing */}
          <path
            d="M 640 105 
               C 590 105, 580 160, 595 195 
               C 610 215, 650 215, 670 200 
               C 690 185, 695 150, 685 125 
               C 675 110, 655 105, 640 105 Z"
            fill="url(#gold-grad-dark)"
            stroke="url(#gold-grad-light)"
            strokeWidth="3"
          />

          {/* White Main Shell */}
          <path
            d="M 640 110 
               C 600 110, 590 155, 600 185 
               C 610 205, 645 205, 660 190 
               C 675 175, 680 145, 670 125 
               C 660 115, 650 110, 640 110 Z"
            fill="url(#white-grad)"
            stroke="url(#gold-grad-light)"
            strokeWidth="1.5"
          />

          {/* Spiral Lines of the Conch Shell */}
          <path
            d="M 605 150 Q 625 170 650 155"
            stroke="url(#gold-grad-light)"
            strokeWidth="3.5"
            fill="none"
          />
          <path
            d="M 605 150 Q 625 170 650 155"
            stroke="#AA771C"
            strokeWidth="1.5"
            fill="none"
          />

          <path
            d="M 612 130 Q 635 150 658 135"
            stroke="url(#gold-grad-light)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M 612 130 Q 635 150 658 135"
            stroke="#AA771C"
            strokeWidth="1"
            fill="none"
          />

          {/* The spiral tip (apex) */}
          <path
            d="M 665 180 C 655 195, 640 202, 630 202 C 615 202, 610 190, 615 180 C 620 170, 640 170, 650 180 Z"
            fill="url(#gold-grad-light)"
            stroke="url(#gold-grad-dark)"
            strokeWidth="1"
          />
          
          {/* Jewel decoration on conch */}
          <circle cx="640" cy="130" r="4" fill="#D32F2F" />
          <circle cx="640" cy="130" r="1.5" fill="#FFF2B2" />
        </g>
      </svg>
    </div>
  );
}

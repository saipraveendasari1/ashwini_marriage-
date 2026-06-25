import React, { useState, useEffect } from 'react';
import { Camera, RefreshCw } from 'lucide-react';

interface CouplePhotoProps {
  className?: string;
}

export default function CouplePhoto({ className = "" }: CouplePhotoProps) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  // Load photo from localStorage on mount (for persistent user experience)
  useEffect(() => {
    const savedPhoto = localStorage.getItem('wedding_couple_photo');
    if (savedPhoto) {
      setPhotoUrl(savedPhoto);
    }
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPhotoUrl(base64String);
        localStorage.setItem('wedding_couple_photo', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    setPhotoUrl(null);
    localStorage.removeItem('wedding_couple_photo');
  };

  return (
    <div className={`relative flex flex-col items-center ${className}`} id="couple-photo-container">
      {/* Royal Arch Frame */}
      <div className="relative group p-2.5 bg-gradient-to-b from-[#c5a059] via-[#94743c] to-[#c5a059] rounded-t-full shadow-[0_20px_50px_rgba(0,0,0,0.9)] w-64 h-80 transition-transform duration-500 hover:scale-[1.02]">
        
        {/* Frame inner border */}
        <div className="absolute inset-1 border-2 border-[#f5f2ed]/20 rounded-t-full pointer-events-none" />
        
        {/* Traditional Dome-Arch Frame */}
        <div className="relative w-full h-full rounded-t-full overflow-hidden bg-[#1a1313] border border-[#c5a059]/30 flex flex-col justify-center items-center">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt="Bride and Groom"
              className="w-full h-full object-cover rounded-t-full"
              referrerPolicy="no-referrer"
              id="uploaded-couple-image"
            />
          ) : (
            /* Elegant SVG Couple Illustration Placeholder */
            <div className="w-full h-full flex flex-col justify-center items-center p-4 bg-gradient-to-b from-[#1a1313] to-[#2d2424] text-[#c5a059] select-none relative rounded-t-full">
              {/* Subtle background mandala */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-5 pointer-events-none stroke-[#c5a059] fill-none" strokeWidth="0.5">
                <circle cx="50" cy="50" r="45" />
                <circle cx="50" cy="50" r="35" strokeDasharray="2,2" />
                <path d="M 50 0 L 50 100 M 0 50 L 100 50 M 15 15 L 85 85 M 15 85 L 85 15" />
              </svg>

              {/* Minimalist Couple Line Art SVG */}
              <svg viewBox="0 0 200 240" className="w-36 h-auto text-[#c5a059] drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]" fill="none" stroke="currentColor" strokeWidth="2.2" id="couple-lineart">
                <defs>
                  <linearGradient id="couple-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f5f2ed" />
                    <stop offset="100%" stopColor="#c5a059" />
                  </linearGradient>
                  {/* Custom Blue gradient matching the groom's blue collared shirt in the picture */}
                  <linearGradient id="groom-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#dbeafe" />
                    <stop offset="50%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                  {/* Custom Emerald Green gradient matching the bride's emerald green saree in the picture */}
                  <linearGradient id="bride-green" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a7f3d0" />
                    <stop offset="50%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#047857" />
                  </linearGradient>
                </defs>
                {/* Groom Head/Hair (Left) */}
                <path d="M 70 70 C 70 55, 95 55, 95 70 C 95 75, 90 85, 82 92 C 78 88, 70 82, 70 70 Z" fill="url(#couple-gold)" stroke="none" />
                {/* Groom Beard & Jawline */}
                <path d="M 73 80 Q 82 105 91 80" stroke="url(#couple-gold)" strokeWidth="2.5" />
                
                {/* Bride Head/Hair & Flowers (Right) */}
                <path d="M 125 75 C 125 60, 100 60, 100 75 C 100 80, 105 90, 113 97 C 117 93, 125 87, 125 75 Z" fill="url(#couple-gold)" stroke="none" />
                <circle cx="127" cy="65" r="4" fill="#D32F2F" stroke="none" /> {/* Rose/Flower in hair */}
                <circle cx="123" cy="58" r="3.5" fill="#f5f2ed" stroke="none" /> {/* Jasmine flowers */}
                <circle cx="129" cy="72" r="3.5" fill="#f5f2ed" stroke="none" />

                {/* Groom Shoulder and Custom Blue Collared Shirt */}
                <path d="M 40 130 C 40 105, 75 105, 82 92" stroke="url(#groom-blue)" strokeWidth="2.8" />
                <path d="M 82 92 L 82 140" stroke="url(#groom-blue)" strokeWidth="1.6" />
                <path d="M 72 105 L 82 115 L 92 105" stroke="url(#groom-blue)" strokeWidth="1.6" />

                {/* Bride Shoulder, Saree Pallu styled in Emerald Green & Gold */}
                <path d="M 160 135 C 160 110, 125 110, 113 97" stroke="url(#bride-green)" strokeWidth="2.8" />
                {/* Bride Necklace line */}
                <path d="M 103 100 Q 113 115 123 100" stroke="#D32F2F" strokeWidth="2.2" />
                <path d="M 98 107 Q 113 125 128 107" stroke="url(#couple-gold)" strokeWidth="2" />
                
                {/* Traditional Wedding Garland (Varmala) linking them */}
                <path d="M 65 115 Q 100 170 135 120" stroke="#c5a059" strokeWidth="5" strokeLinecap="round" strokeDasharray="1,8" />
                <path d="M 65 115 Q 100 170 135 120" stroke="#D32F2F" strokeWidth="3" strokeLinecap="round" strokeDasharray="4,8" />
                
                {/* Hands or Center Heart */}
                <path d="M 100 145 Q 100 135 110 140 T 100 155 Q 100 135 90 140 T 100 155" fill="#D32F2F" stroke="none" />
              </svg>

              <span className="text-xs font-semibold tracking-widest text-[#f5f2ed] mt-3 text-center font-sans">
                Ashwini & Rajan Raju
              </span>
              <span className="text-[9px] text-[#c5a059]/80 mt-1 text-center font-mono uppercase tracking-widest">
                Our Divine Union
              </span>
            </div>
          )}

          {/* Interactive Overlay to Upload Photo on hover */}
          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-3 rounded-t-full">
            <label className="cursor-pointer bg-[#c5a059] hover:bg-[#d6b77a] text-stone-950 px-4 py-2 rounded-full font-sans font-semibold text-xs flex items-center gap-2 transition-all shadow-lg active:scale-95">
              <Camera className="w-3.5 h-3.5" />
              <span>{photoUrl ? "Change Photo" : "Upload Photo"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="photo-file-input"
              />
            </label>
            
            {photoUrl && (
              <button
                onClick={handleReset}
                className="bg-stone-900 hover:bg-stone-800 text-[#f5f2ed] border border-[#c5a059]/30 px-3 py-1 rounded-full font-sans text-[10px] flex items-center gap-1 transition-all active:scale-95"
                id="reset-photo-button"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset Frame</span>
              </button>
            )}
            
            <p className="text-[9px] text-[#f5f2ed]/70 px-6 text-center leading-normal max-w-[200px]">
              Tip: Standard portrait couple photo looks best here!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

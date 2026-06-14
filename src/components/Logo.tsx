import React from "react";

interface LogoProps {
  className?: string; // Class for sizing the icon wrapper (e.g. "h-12 w-12")
  variant?: "icon" | "full" | "footer"; // Different design modes
}

export default function Logo({ className = "h-10 w-10", variant = "icon" }: LogoProps) {
  // SVG drawing of the custom Helping Hand logo:
  // - Pitched blue roof with chimney and white separated windows
  // - Organic green cradling hand with smooth gradient
  // - Double-layered light & dark green wrist swashes
  // - Top sweeping crescent arc
  // - Three 4-pointed sparkle stars
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <svg
        id="helping-hand-vector-logo"
        viewBox="0 0 500 400"
        className="w-auto h-full"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <defs>
          {/* Green Hand Gradient */}
          <linearGradient id="greenHandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#76c221" />
            <stop offset="100%" stopColor="#0a8e2f" />
          </linearGradient>

          {/* Under-shadow Grad for overlapping leaves */}
          <linearGradient id="darkGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5ea016" />
            <stop offset="100%" stopColor="#027521" />
          </linearGradient>

          {/* Standard brand blue colors */}
          <linearGradient id="brandBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#005ea6" />
            <stop offset="100%" stopColor="#0d3c75" />
          </linearGradient>
        </defs>

        {/* 1. TOP SWEEEPING CRESCENT ARC (BLUE BUILD) */}
        <path
          d="M 90 195 
             C 90 95, 210 32, 295 32 
             C 370 32, 405 75, 365 170 
             C 405 130, 385 55, 295 35 
             C 210 35, 100 105, 90 195 Z"
          fill="url(#brandBlueGrad)"
        />

        {/* 2. THREE STAR SPARKLES ON THE LEFT SPLIT */}
        {/* Star 1 (Top Sparkle) */}
        <path
          d="M 175 99 
             Q 175 110 186 110 
             Q 175 110 175 121 
             Q 175 110 164 110 
             Q 175 110 175 99 Z"
          fill="#005ea6"
        />
        {/* Star 2 (Middle Sparkle) */}
        <path
          d="M 145 136 
             Q 145 145 154 145 
             Q 145 145 145 154 
             Q 145 145 136 145 
             Q 145 145 145 136 Z"
          fill="#005ea6"
        />
        {/* Star 3 (Bottom Sparkle) */}
        <path
          d="M 125 168 
             Q 125 175 132 175 
             Q 125 175 125 182 
             Q 125 175 118 175 
             Q 125 175 125 168 Z"
          fill="#005ea6"
        />

        {/* 3. PITChED BLUE ROOF WITH INTEGRATED CHIMNEY */}
        {/* We place a small outline gap between roof and hand later by overlaying a white shadow border */}
        <path
          d="M 125 180 
             L 250 75 
             L 295 114 
             L 295 95 
             L 322 95 
             L 322 137 
             L 368 176 
             L 368 184 
             L 125 184 Z"
          fill="url(#brandBlueGrad)"
        />

        {/* 4. FOUR-PANED WINDOW (WHITE CONTRAST GRID) */}
        <rect x="231" y="135" width="16" height="16" fill="#ffffff" rx="1.5" />
        <rect x="253" y="135" width="16" height="16" fill="#ffffff" rx="1.5" />
        <rect x="231" y="157" width="16" height="16" fill="#ffffff" rx="1.5" />
        <rect x="253" y="157" width="16" height="16" fill="#ffffff" rx="1.5" />

        {/* 5. GENTLE WHITE UNDERLAY/OUTLINE TO SEPARATE WATERMARKS FROM HAND */}
        <path
          d="M 80 255 C 130 195, 230 190, 310 215 C 360 170, 415 140, 422 145 C 415 190, 335 270, 233 267 C 170 270, 110 275, 80 255"
          stroke="#ffffff"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* 6. GREEN CRADLING HAND AND DUAL WRIST SWASHES */}
        {/* Swash 1: Lower elegant green swoosh */}
        <path
          d="M 68 282 
             C 120 255, 170 255, 220 278 
             C 185 292, 125 292, 68 282 Z"
          fill="url(#darkGreenGrad)"
        />

        {/* Swash 2: Main upper wrist helper swoosh */}
        <path
          d="M 85 252 
             C 140 210, 195 210, 255 240 
             C 210 265, 140 265, 85 252 Z"
          fill="url(#greenHandGrad)"
        />

        {/* The Main Hand supporting the house with thumb definition */}
        <path
          d="M 233 260 
             C 265 195, 332 185, 415 145 
             C 382 190, 345 220, 315 235 
             C 278 245, 253 235, 233 260 Z"
          fill="url(#greenHandGrad)"
        />
      </svg>

      {/* Styled branding labels on side depending on mode */}
      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span className="font-display font-black text-[#005ea6] text-xl tracking-tight uppercase">
            Helping Hand
          </span>
          {/* Exterior Services centered under green bar design */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="h-[2px] bg-[#0a8e2f] flex-1"></div>
            <span className="font-sans font-extrabold text-[9px] tracking-[0.22em] text-[#0a8e2f] uppercase leading-none pb-[1px]">
              Exterior Services
            </span>
            <div className="h-[2px] bg-[#0a8e2f] flex-1"></div>
          </div>
        </div>
      )}

      {variant === "footer" && (
        <div className="flex flex-col leading-none">
          <span className="font-display font-black text-white text-xl tracking-tight uppercase">
            Helping Hand
          </span>
          <div className="flex items-center gap-1.5 mt-1.5 opacity-80">
            <div className="h-[2px] bg-green-400 flex-1"></div>
            <span className="font-sans font-extrabold text-[9px] tracking-[0.22em] text-green-400 uppercase leading-none pb-[1px]">
              Exterior Services
            </span>
            <div className="h-[2px] bg-green-400 flex-1"></div>
          </div>
        </div>
      )}
    </div>
  );
}

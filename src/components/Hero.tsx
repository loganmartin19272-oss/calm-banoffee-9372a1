import { Sparkles, Calendar, ArrowRight, ShieldCheck, Star } from "lucide-react";

interface HeroProps {
  onEstimateClick: () => void;
  onServicesClick: () => void;
  onTryCalculatorClick: () => void;
}

export default function Hero({ onEstimateClick, onServicesClick, onTryCalculatorClick }: HeroProps) {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-50">
      {/* Background home image with blue-green subtle gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          id="hero-img"
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Beautiful Clean Home Exterior"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Soft, rich professional blue to fresh green overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/95 via-blue-900/85 to-indigo-900/40 mix-blend-multiply"></div>
        {/* Decorative curvy separator wave */}
        <div className="absolute bottom-0 left-0 right-0 h-16 w-full -mb-1 bg-slate-50 clip-wave pointer-events-none"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Side: Brand headlines & copy */}
          <div className="lg:col-span-7 text-white text-center lg:text-left space-y-6">

            {/* Main Headlines */}
            <div className="space-y-4">
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.1] tracking-tight">
                Helping Hand <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-teal-300">
                  Exterior Services
                </span>
                <span className="block text-2xl sm:text-3xl font-medium text-blue-100 font-sans mt-2">
                  Window &amp; Gutter Cleaning Specialists
                </span>
              </h1>
              <p className="font-sans font-medium text-slate-200 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                We help local homeowners keep their properties clean, beautiful, and absolutely protected with reliable, friendly, and family-oriented exterior cleaning. Done right, guaranteed.
              </p>
            </div>

            {/* Trust points / Friendly local starter badges */}
            <div className="py-2 flex flex-wrap justify-center lg:justify-start gap-y-3 gap-x-6 text-sm text-slate-300 font-sans font-semibold">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 animate-pulse" />
                <span>Eager to Earn Your 5-Star Review!</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-green-400" />
                <span>100% Satisfaction Guarantee</span>
              </div>
            </div>

            {/* Buttons Row with polished styles */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <button
                id="hero-cta-estimate"
                onClick={onEstimateClick}
                className="w-full sm:w-auto font-display font-black text-base bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 px-8 py-4 rounded-2xl border-b-4 border-green-700 hover:border-green-800 shadow-xl shadow-green-900/30 active:scale-95 transition-all duration-150 cursor-pointer flex items-center justify-center gap-2.5 group"
              >
                <span>Request Free Estimate</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                id="hero-cta-services"
                onClick={onServicesClick}
                className="w-full sm:w-auto font-display font-semibold text-base bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-4 rounded-2xl border border-white/20 hover:border-white/30 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Explore Services</span>
              </button>
            </div>
          </div>

          {/* Right Side: Visual lead generation highlight card (Instant Calculator teaser) */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-white/95 rounded-3xl p-6 shadow-2xl border border-white/20 flex flex-col gap-4 relative overflow-hidden backdrop-blur-sm self-center">
              {/* Highlight background blob */}
              <div className="absolute top-0 right-0 h-28 w-28 bg-gradient-to-br from-green-400/20 to-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

              {/* Title & Badge */}
              <div className="relative">
                <span className="text-[10px] bg-green-100 text-green-800 border border-green-200 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  QUICK PRICE CHECK
                </span>
                <h3 className="font-display font-extrabold text-blue-950 text-xl mt-2 leading-tight">
                  Instant Cost Ballpark
                </h3>
                <p className="font-sans text-xs text-slate-500 mt-1">
                  Estimate window or gutter cleaning in seconds.
                </p>
              </div>

              {/* Quick Choice Boxes */}
              <div className="space-y-3 pt-1">
                <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-50 flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[11px] font-black">
                    1
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-xs font-bold text-slate-800">Choose Your Service</p>
                    <p className="text-[10px] text-slate-500">Pick what you need detailed</p>
                  </div>
                </div>

                <div className="p-3 bg-green-50/50 rounded-xl border border-green-50 flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-green-600 text-white flex items-center justify-center text-[11px] font-black">
                    2
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-xs font-bold text-slate-800">Select House Size</p>
                    <p className="text-[10px] text-slate-500">Number of stories &amp; details</p>
                  </div>
                </div>

                <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-50 flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-[11px] font-black">
                    3
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-xs font-bold text-slate-800">Grab Ballpark Range</p>
                    <p className="text-[10px] text-slate-500">Get a direct honest range</p>
                  </div>
                </div>
              </div>

              {/* Big CTA */}
              <button
                id="hero-teaser-btn"
                onClick={onTryCalculatorClick}
                className="w-full font-display font-bold text-sm bg-blue-600 text-white hover:bg-blue-700 py-3.5 rounded-2xl shadow-md cursor-pointer transition-colors flex items-center justify-center gap-2 group border-b-2 border-blue-800"
              >
                <span>Launch Interactive Estimator</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center">
                <span className="text-[10px] text-slate-400 font-sans font-medium flex justify-center items-center gap-1">
                  <Calendar className="h-3 w-3 text-green-500" /> No email required for initial range
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

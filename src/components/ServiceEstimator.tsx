import { useState } from "react";
import { Sparkles, Calculator, CheckCircle2, ArrowRight, ShieldCheck, RefreshCw } from "lucide-react";

interface ServiceEstimatorProps {
  onClaimEstimate: (details: {
    services: string[];
    stories: string;
    estimatedMin: number;
    estimatedMax: number;
    message: string;
  }) => void;
}

export default function ServiceEstimator({ onClaimEstimate }: ServiceEstimatorProps) {
  // Configured pricing multipliers
  const pricingRates = {
    window: { perWindow: 12, screenMultiplier: 3, storyMultiplier: [1, 1.25, 1.5] },
    gutter: { perFoot: 2.25, storyMultiplier: [1, 1.3, 1.6] },
  };

  // State management
  const [selectedServices, setSelectedServices] = useState<("window" | "gutter")[]>(["window"]);
  const [stories, setStories] = useState<number>(1); // 1, 2, 3
  
  // Service-specific details
  const [windowCount, setWindowCount] = useState<number>(15);
  const [includeScreens, setIncludeScreens] = useState<boolean>(true);
  
  const [gutterFeet, setGutterFeet] = useState<number>(120);

  const toggleService = (srv: "window" | "gutter") => {
    if (selectedServices.includes(srv)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== srv));
      }
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  // Helper calculation
  const calculateCostRange = () => {
    let totalBase = 0;
    const isBundle = selectedServices.length > 1;

    if (selectedServices.includes("window")) {
      const windowCost = windowCount * pricingRates.window.perWindow;
      const screenCost = includeScreens ? windowCount * pricingRates.window.screenMultiplier : 0;
      const multiplier = pricingRates.window.storyMultiplier[stories - 1];
      let val = (windowCost + screenCost) * multiplier;
      if (val < 149) val = 149;
      totalBase += val;
    }

    if (selectedServices.includes("gutter")) {
      let val = gutterFeet * pricingRates.gutter.perFoot;
      const multiplier = pricingRates.gutter.storyMultiplier[stories - 1];
      val = val * multiplier;
      if (val < 129) val = 129;
      totalBase += val;
    }

    // Apply 10% discount if it's a bundle
    let finalBase = totalBase;
    if (isBundle) {
      finalBase = totalBase * 0.9;
    }

    // Ballpark ranges of +/- 10% for a highly balanced cost envelope
    const min = Math.round(finalBase * 0.9);
    const max = Math.round(finalBase * 1.1);

    return { min, max, isBundle, rawTotal: totalBase };
  };

  const { min, max, isBundle, rawTotal } = calculateCostRange();

  const handleClaim = () => {
    const serviceLabels: string[] = [];
    const detailsList: string[] = [];

    if (selectedServices.includes("window")) {
      serviceLabels.push("Window Cleaning");
      detailsList.push(`${windowCount} Windows (${includeScreens ? "Screens Included" : "Glass Only"})`);
    }
    if (selectedServices.includes("gutter")) {
      serviceLabels.push("Gutter Cleaning");
      detailsList.push(`${gutterFeet} Ft Gutters`);
    }

    onClaimEstimate({
      services: serviceLabels,
      stories: `${stories} Story Home`,
      estimatedMin: min,
      estimatedMax: max,
      message: `Pre-populated from Calculator: ${serviceLabels.join(" + ")} ${isBundle ? "(10% Bundle Discount Applied)" : ""} for a ${stories}-story home. Specs: ${detailsList.join("; ")}. Expected Ballpark: $${min} - $${max}.`,
    });
  };

  return (
    <section id="estimator" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Sparkles particle accent */}
      <div className="absolute top-10 right-10 h-32 w-32 bg-green-200/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 h-32 w-32 bg-blue-200/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 border border-blue-100 font-sans font-bold text-xs uppercase px-3 py-1 rounded-full">
            <Calculator className="h-3 w-3 text-blue-600" />
            <span>Instant Quote Calculator</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-blue-950 tracking-tight">
            Get an Honest Estimate in Seconds
          </h2>
          <p className="font-sans text-slate-500 text-base max-w-xl mx-auto">
            No spam calls. No sales pressure. Toggle services below to calculate a custom ballpark estimate or a multi-service bundle discount instantly.
          </p>
        </div>

        {/* Calculator Widget Box */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Left panel: Inputs (stories, service, counts) */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6 text-left border-b md:border-b-0 md:border-r border-slate-100">
            
            {/* Step 1: Select Service */}
            <div className="space-y-3">
              <label className="font-display font-extrabold text-blue-950 text-xs sm:text-sm tracking-wider uppercase flex items-center justify-between">
                <span>1. Services Needed (Check Multiple to Bundle &amp; Save!)</span>
                {isBundle && <span className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-sans font-bold">10% Discount Active</span>}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  id="calc-service-window"
                  onClick={() => toggleService("window")}
                  className={`py-3 px-3 rounded-xl font-display font-extrabold text-xs text-center border-2 transition-all duration-150 cursor-pointer flex flex-col items-center justify-center gap-1 ${
                    selectedServices.includes("window")
                      ? "border-blue-600 bg-blue-50 text-blue-800 shadow-sm"
                      : "border-slate-100 text-slate-500 hover:border-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <input type="checkbox" checked={selectedServices.includes("window")} readOnly className="pointer-events-none rounded accent-blue-600" />
                    <span>Windows</span>
                  </span>
                </button>
                <button
                  id="calc-service-gutter"
                  onClick={() => toggleService("gutter")}
                  className={`py-3 px-3 rounded-xl font-display font-extrabold text-xs text-center border-2 transition-all duration-150 cursor-pointer flex flex-col items-center justify-center gap-1 ${
                    selectedServices.includes("gutter")
                      ? "border-blue-600 bg-blue-50 text-blue-800 shadow-sm"
                      : "border-slate-100 text-slate-500 hover:border-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <input type="checkbox" checked={selectedServices.includes("gutter")} readOnly className="pointer-events-none rounded accent-blue-600" />
                    <span>Gutters</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Step 2: Choose Stories */}
            <div className="space-y-3">
              <label className="font-display font-extrabold text-blue-950 text-xs sm:text-sm tracking-wider uppercase flex justify-between">
                <span>2. Number of Stories</span>
                <span className="text-[10px] text-green-600 font-sans tracking-normal">Affects safety gear / ladder heights</span>
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[1, 2, 3].map((num) => (
                  <button
                    id={`calc-story-${num}`}
                    key={num}
                    onClick={() => setStories(num)}
                    className={`py-3 rounded-xl font-display font-extrabold text-xs text-center border-2 transition-all duration-150 cursor-pointer ${
                      stories === num
                        ? "border-green-500 bg-green-50/50 text-green-700 shadow-sm"
                        : "border-slate-100 text-slate-500 hover:border-slate-200"
                    }`}
                  >
                    {num === 3 ? "3+ Stories" : `${num} Story`}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-slate-100"></div>

            {/* Step 3: Service-specific inputs */}
            <div className="space-y-6 pt-1">
              {/* WINDOW CASE */}
              {selectedServices.includes("window") && (
                <div className="space-y-4 p-4 bg-slate-50/60 rounded-2xl border border-slate-100">
                  <div className="flex justify-between items-center">
                    <label className="font-display font-extrabold text-blue-950 text-xs sm:text-sm tracking-wider uppercase">
                      Configure Window Count:
                    </label>
                    <span className="text-sm font-sans font-black text-blue-800 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                      {windowCount} Windows
                    </span>
                  </div>
                  
                  {/* Custom Range Slider */}
                  <div className="space-y-2">
                    <input
                      id="window-count-slider"
                      type="range"
                      min="5"
                      max="60"
                      step="1"
                      value={windowCount}
                      onChange={(e) => setWindowCount(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-sans">
                      <span>5 windows</span>
                      <span>60 windows</span>
                    </div>
                  </div>

                  {/* Screens checkbox option */}
                  <label id="include-screens-label" className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors mt-2">
                    <input
                      id="include-screens-checkbox"
                      type="checkbox"
                      checked={includeScreens}
                      onChange={(e) => setIncludeScreens(e.target.checked)}
                      className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600"
                    />
                    <div className="text-left leading-tight">
                      <p className="text-xs font-bold text-slate-800">Brush &amp; Wipe Screens too</p>
                      <p className="text-[10px] text-slate-500">Includes frames, sill depths, and mesh brushing</p>
                    </div>
                  </label>
                </div>
              )}

              {/* GUTTER CASE */}
              {selectedServices.includes("gutter") && (
                <div className="space-y-4 p-4 bg-slate-50/60 rounded-2xl border border-slate-100">
                  <div className="flex justify-between items-center">
                    <label className="font-display font-extrabold text-blue-950 text-xs sm:text-sm tracking-wider uppercase">
                      Estimate Gutter Length for Cleaning &amp; Flushing:
                    </label>
                    <span className="text-sm font-sans font-black text-blue-800 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                      {gutterFeet} Linear Ft
                    </span>
                  </div>

                  {/* Range Slider for length */}
                  <div className="space-y-2">
                    <input
                      id="gutter-length-slider"
                      type="range"
                      min="30"
                      max="300"
                      step="10"
                      value={gutterFeet}
                      onChange={(e) => setGutterFeet(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-sans">
                      <span>30 ft</span>
                      <span>300 ft</span>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50/40 rounded-xl text-blue-800 text-xs leading-relaxed flex items-start gap-2 border border-blue-50">
                    <CheckCircle2 className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>Includes complete debris clearing, flushing downspouts until clear, and safety verification of gutter system flow.</span>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right panel: Direct Price Result Panel (Green and Blue styling) */}
          <div className="md:col-span-5 p-6 sm:p-8 bg-gradient-to-b from-blue-950 to-slate-950 text-white flex flex-col justify-between text-left relative overflow-hidden">
            {/* Soft decorative visual light bloom */}
            <div className="absolute -bottom-10 -right-10 h-32 w-32 bg-green-500/20 rounded-full blur-2xl pointer-events-none"></div>

            <div className="space-y-6 relative z-10">
              <div className="space-y-1">
                <p className="text-[10px] text-green-400 font-display font-black tracking-widest uppercase">
                  Ballpark Calculation
                </p>
                <h3 className="font-display font-extrabold text-lg tracking-tight">
                  Calculated Estimate:
                </h3>
              </div>

              {/* Major Cost Highlight Numbers */}
              <div id="calculator-result-range" className="py-4 px-5 bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center space-y-1 text-center scale-100 hover:scale-[1.02] transition-transform duration-300">
                <span className="text-[11px] text-slate-300 font-sans font-bold uppercase tracking-wider">
                  Honest Ballpark Range
                </span>
                <span className="font-display font-black text-3xl sm:text-4xl text-green-400">
                  ${min} - ${max}
                </span>
                {isBundle && (
                  <span className="text-[10px] text-green-300 font-bold tracking-wide uppercase bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/20 mt-1">
                    🎁 Bundle Discount Applied (-10%)
                  </span>
                )}
                <span className="text-[10px] text-slate-400 font-medium">
                  Fully Insured Service Delivery
                </span>
              </div>

              {/* Value list items */}
              <div className="space-y-3 text-xs text-slate-300 font-sans">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span>Price includes labor, equipment &amp; cleanup</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span>100% Satisfaction Promise</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span>Reno &amp; Sparks Local Owner-Operated</span>
                </div>
              </div>
            </div>

            {/* Claim Quote CTA Button */}
            <div className="pt-6 relative z-10 space-y-2">
              <button
                id="calc-claim-btn"
                onClick={handleClaim}
                className="w-full font-display font-black text-sm bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 py-3.5 rounded-2xl shadow-lg hover:shadow-green-950/20 active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 border-b-2 border-green-700"
              >
                <span>Claim Estimate &amp; Schedule</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="text-[10px] text-slate-400 text-center">
                Locks in pricing ballpark for 30 days. No-obligation.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

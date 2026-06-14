import React, { useState } from "react";
import { MapPin, Search, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";

export default function ServiceArea() {
  const [zipInput, setZipInput] = useState<string>("");
  const [coverageResult, setCoverageResult] = useState<{
    searched: boolean;
    covered: boolean;
    message: string;
  } | null>(null);

  const renoSparksZips = [
    "89501", "89502", "89503", "89506", "89509", "89511", "89512", "89519", 
    "89521", "89523", "89431", "89433", "89434", "89435", "89436", "89441"
  ];

  const checkZipCoverage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanZip = zipInput.trim();
    if (!cleanZip) return;

    if (!/^\d{5}$/.test(cleanZip)) {
      setCoverageResult({
        searched: true,
        covered: false,
        message: "Please enter a valid 5-digit ZIP code.",
      });
      return;
    }

    // Checking if it's within Reno/Sparks Nevada codes
    const isCovered = renoSparksZips.includes(cleanZip) || cleanZip.startsWith("895") || cleanZip.startsWith("894");

    if (isCovered) {
      setCoverageResult({
        searched: true,
        covered: true,
        message: `Great news! ${cleanZip} is in our Reno-Sparks premium service zone. We can get a crew to you this week!`,
      });
    } else {
      setCoverageResult({
        searched: true,
        covered: false,
        message: `We don't have regular routes in ${cleanZip} yet, but we service nearby Reno/Sparks daily. Contact us to check availability!`,
      });
    }
  };

  const activeNeighborhoods = [
    "Damonte Ranch", "Caughlin Ranch", "Somersett", "Spanish Springs", "Wingfield Springs",
    "Old Southwest", "Midtown", "Sparks Marina", "D'Andrea"
  ];

  return (
    <section id="service-area" className="py-20 bg-white relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel: Info & Active Neighborhood lists */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-100 font-sans font-bold text-xs uppercase px-3 py-1 rounded-full">
              <MapPin className="h-3 w-3 text-green-500" />
              <span>Reno &amp; Sparks Service Area</span>
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl text-blue-950 tracking-tight leading-tight">
              Proudly Serving Local Nevada Homeowners
            </h2>

            <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed">
              We are local right here in the Truckee Meadows. We provide reliable service across Reno, Sparks, Spanish Springs, and surrounding neighborhoods.
            </p>

            <div className="h-px bg-slate-100"></div>

            {/* List grid */}
            <div className="space-y-3">
              <p className="font-display font-bold text-slate-800 text-xs sm:text-sm tracking-widest uppercase">
                Active Neighborhoods We Cover:
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                {activeNeighborhoods.map((name, index) => (
                  <div key={index} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-white transition-all">
                    <CheckCircle2 className="h-4 w-4 text-green-500 fill-green-50 flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-700">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel: Map/Zip Vector Panel */}
          <div className="lg:col-span-6 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100 flex flex-col justify-between space-y-6 relative overflow-hidden text-left shadow-inner">
            
            {/* Visual map outline simulation */}
            <div className="h-48 bg-gradient-to-tr from-blue-100 to-green-50 rounded-2xl relative border border-slate-200 overflow-hidden shadow-sm flex items-center justify-center p-4">
              {/* Map grid decoration */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 divide-x divide-y divide-slate-300/30">
                {[...Array(24)].map((_, idx) => (
                  <div key={idx} className="bg-transparent"></div>
                ))}
              </div>

              {/* Truckee River line decoration */}
              <svg className="absolute inset-0 w-full h-full text-blue-200" fill="none" stroke="currentColor" strokeWidth="8" strokeOpacity="0.4" pointerEvents="none">
                <path d="M-10,90 Q120,40 220,110 T500,80" />
              </svg>

              {/* Glowing Service pins */}
              <div className="absolute top-[20%] left-[30%] animate-bounce duration-1000 z-10 flex flex-col items-center">
                <MapPin className="h-7 w-7 text-green-500 fill-green-100 drop-shadow-md" />
                <span className="text-[9px] bg-slate-900/90 text-white font-extrabold px-1.5 py-0.5 rounded shadow mt-0.5">Sparks</span>
              </div>
              <div className="absolute top-[65%] left-[65%] animate-bounce-slow z-10 flex flex-col items-center">
                <MapPin className="h-7 w-7 text-blue-600 fill-blue-100 drop-shadow-md" />
                <span className="text-[9px] bg-slate-900/90 text-white font-extrabold px-1.5 py-0.5 rounded shadow mt-0.5">South Reno</span>
              </div>
              <div className="absolute top-[40%] left-[80%] animate-bounce duration-700 z-10 flex flex-col items-center">
                <MapPin className="h-7 w-7 text-green-500 fill-green-100 drop-shadow-md" />
                <span className="text-[9px] bg-slate-900/90 text-white font-extrabold px-1.5 py-0.5 rounded shadow mt-0.5">Spanish Springs</span>
              </div>

              {/* Clean badge */}
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm shadow border border-slate-100 px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-semibold text-slate-700 flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-green-500 fill-green-100 animate-spin-slow" />
                <span>Reno &amp; Sparks Nevada Zone</span>
              </div>
            </div>

            {/* Interactive ZIP search form */}
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-blue-950 text-base sm:text-lg leading-snug">
                  Check Service in Reno &amp; Sparks
                </h3>
                <p className="text-xs text-slate-500 leading-normal">
                  Enter your 5-digit ZIP code below (e.g. 89521, 89436) to confirm instant availability.
                </p>
              </div>

              <form onSubmit={checkZipCoverage} className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Search className="h-4 w-4" />
                  </span>
                  <input
                    id="zip-code-search-input"
                    type="text"
                    maxLength={5}
                    value={zipInput}
                    onChange={(e) => setZipInput(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter zip code (e.g. 89521)"
                    className="w-full bg-white text-slate-800 placeholder-slate-400 pl-10 pr-3 py-3 rounded-xl border border-slate-200 font-sans text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-mono"
                  />
                </div>
                <button
                  id="zip-search-submit"
                  type="submit"
                  className="font-display font-bold text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl transition-colors cursor-pointer border-b-2 border-blue-800 shadow"
                >
                  Verify
                </button>
              </form>

              {/* Coverage Checker Response Box */}
              {coverageResult && (
                <div
                  id="zip-coverage-response"
                  className={`p-4 rounded-xl border flex items-start gap-3 text-left animate-fade-in ${
                    coverageResult.covered
                      ? "bg-green-50 border-green-200 text-green-800"
                      : "bg-orange-50 border-orange-200 text-orange-800"
                  }`}
                >
                  {coverageResult.covered ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5 fill-green-100" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-0.5 leading-snug">
                    <p className="text-xs font-bold font-display">
                      {coverageResult.covered ? "Coverage Active" : "Coverage Pending"}
                    </p>
                    <p className="text-[12px] font-sans text-slate-600 font-medium">
                      {coverageResult.message}
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

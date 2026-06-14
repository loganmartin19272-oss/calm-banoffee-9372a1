import React, { useState, useEffect } from "react";
import { Sparkles, Mail, Phone, CalendarCheck, MapPin, User, FileText, CheckCircle2, ShieldCheck, Heart, Trash2, Clock } from "lucide-react";
import { EstimateRequest } from "../types";

interface ContactFormProps {
  prefilledEstimate: {
    services: string[];
    stories: string;
    estimatedMin: number;
    estimatedMax: number;
    message: string;
  } | null;
  onClearPrefilled: () => void;
}

export default function ContactForm({ prefilledEstimate, onClearPrefilled }: ContactFormProps) {
  // Form input states
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [zipCode, setZipCode] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  
  // Loaded list of submitted requests
  const [submittedRequests, setSubmittedRequests] = useState<EstimateRequest[]>([]);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [submittedEstimate, setSubmittedEstimate] = useState<EstimateRequest | null>(null);

  // Sync prefilled data if a user claims from the estimator
  useEffect(() => {
    if (prefilledEstimate) {
      setName("");
      setSelectedServices(prefilledEstimate.services);
      setMessage(prefilledEstimate.message);
      // Perfect auto-scroll to the form anchor
      const formSection = document.getElementById("contact");
      if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [prefilledEstimate]);

  // Load from local storage on mount
  useEffect(() => {
    const cached = localStorage.getItem("helping_hand_requests");
    if (cached) {
      try {
        setSubmittedRequests(JSON.parse(cached));
      } catch (err) {
        console.error("Local storage decode error", err);
      }
    }
  }, []);

  const handleToggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleDeleteRequest = (id: string) => {
    const updated = submittedRequests.filter((r) => r.id !== id);
    setSubmittedRequests(updated);
    localStorage.setItem("helping_hand_requests", JSON.stringify(updated));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !zipCode || selectedServices.length === 0) {
      alert("Please fill in all required fields and select at least one service.");
      return;
    }

    // Determine an approximate quick pricing baseline based on custom selection if not prefilled
    let minPrice = 0;
    let maxPrice = 0;

    if (prefilledEstimate && selectedServices.includes(prefilledEstimate.services[0])) {
      minPrice = prefilledEstimate.estimatedMin;
      maxPrice = prefilledEstimate.estimatedMax;
    } else {
      selectedServices.forEach((s) => {
        if (s.includes("Window")) { minPrice += 149; maxPrice += 180; }
        else if (s.includes("Gutter")) { minPrice += 129; maxPrice += 159; }
      });
      // apply vertical multi-service discount
      if (selectedServices.length > 1) {
        minPrice = Math.round(minPrice * 0.9);
        maxPrice = Math.round(maxPrice * 0.9);
      }
    }

    const newRequest: EstimateRequest = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      phone,
      email,
      services: selectedServices,
      zipCode,
      message,
      homeDetails: {
        stories: prefilledEstimate?.stories || "1 Story",
        sqft: 1800,
      },
      estimatedCost: {
        min: minPrice || 149,
        max: maxPrice || 199,
      },
      status: "pending",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };

    const updated = [newRequest, ...submittedRequests];
    setSubmittedRequests(updated);
    localStorage.setItem("helping_hand_requests", JSON.stringify(updated));

    setSubmittedEstimate(newRequest);
    setShowSuccess(true);
    
    // Clear form
    setName("");
    setPhone("");
    setEmail("");
    setSelectedServices([]);
    setZipCode("");
    setMessage("");
    onClearPrefilled();
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Banner with blue gradient */}
        <div id="booking-gradient-banner" className="bg-gradient-to-r from-blue-800 to-indigo-900 rounded-3xl p-8 md:p-12 text-white shadow-xl text-center md:text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-16 relative overflow-hidden">
          {/* Subtle sparkles absolute overlay */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-green-400/20 rounded-full blur-2xl pointer-events-none"></div>

          <div className="md:col-span-8 space-y-4 relative z-10">
            <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
              Ready to Make Your Home Shine?
            </h3>
            <p className="text-sm sm:text-base text-slate-200 font-medium max-w-xl leading-relaxed">
              Book a multi-service clean today! Our neighborhood slots fill up quickly. Get your personalized, transparent estimate in minutes.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end relative z-10">
            <button
              onClick={() => document.getElementById("quote-form-stage")?.scrollIntoView({ behavior: "smooth" })}
              className="font-display font-black text-sm bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-650 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-green-950/20 transition-all border-b-2 border-green-700 cursor-pointer"
            >
              Get Your Free Estimate Today
            </button>
          </div>
        </div>

        {/* Two column interactive area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="quote-form-stage">
          
          {/* Left Panel: The Lead-Generation Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 text-left">
            
            {showSuccess && submittedEstimate ? (
              // Success Splash Dialog layout
              <div id="estimate-success" className="space-y-6 py-6 text-center max-w-md mx-auto animate-fade-in">
                <div className="mx-auto h-20 w-20 bg-green-50 rounded-full flex items-center justify-center border-2 border-green-200">
                  <CheckCircle2 className="h-12 w-12 text-green-500 fill-green-50" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display font-black text-blue-950 text-2xl tracking-tight">
                    Thank You, {submittedEstimate.name}!
                  </h3>
                  <p className="text-sm text-slate-500 font-sans">
                    We’ve received your estimate request. Our team with a friendly crew member will text or call you within 10 minutes to confirm details!
                  </p>
                </div>

                {/* Estimate Costing Badge recap */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between text-left">
                  <div>
                    <h4 className="text-xs font-display font-black text-slate-500 uppercase tracking-widest leading-none">
                      Calculated Ballpark Price
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 font-sans">
                      Includes 10% promotional bundle discount
                    </p>
                  </div>
                  <span className="font-display font-black text-xl sm:text-2xl text-green-600">
                    ${submittedEstimate.estimatedCost.min} - ${submittedEstimate.estimatedCost.max}
                  </span>
                </div>

                {/* Checklist to build confidence */}
                <div className="space-y-2.5 text-xs text-slate-600 text-left max-w-sm mx-auto bg-blue-50/50 p-4 rounded-xl border border-blue-50">
                  <p className="font-bold text-blue-900 uppercase tracking-wider">What happens next:</p>
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>A dedicated local team leader checks your home&apos;s satellite detailing properties.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>We&apos;ll reach out via phone/SMS with a final, guaranteed quote. No high-pressure sales.</span>
                  </div>
                </div>

                <button
                  id="reset-form-success"
                  onClick={() => setShowSuccess(false)}
                  className="w-full font-display font-bold text-sm bg-blue-600 text-white hover:bg-blue-700 py-3 rounded-xl shadow cursor-pointer transition-colors"
                >
                  Request Another Estimate
                </button>
              </div>
            ) : (
              // Standard lead form
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-blue-950 text-xl tracking-tight">
                    Request a Customized Estimate
                  </h3>
                  <p className="text-xs text-slate-400 font-sans leading-normal">
                    Submit your details and get options. Zero stress or obligation.
                  </p>
                </div>

                {prefilledEstimate && (
                  <div id="prefilled-form-banner" className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-2xl flex items-center justify-between text-xs sm:text-sm animate-fade-in">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4.5 w-4.5 text-green-600 fill-green-50" />
                      <div>
                        <span className="font-black">Ballpark Estimate Linked: </span>
                        <span>${prefilledEstimate.estimatedMin} - ${prefilledEstimate.estimatedMax} </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onClearPrefilled}
                      className="text-[11px] underline font-bold hover:text-green-950 cursor-pointer uppercase tracking-wider"
                    >
                      Reset
                    </button>
                  </div>
                )}

                {/* Service selector chips */}
                <div className="space-y-3">
                  <label className="font-display font-extrabold text-blue-950 text-xs sm:text-sm tracking-wider uppercase">
                    Select Detailing Services Required *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      "Window Cleaning", "Gutter Cleaning"
                    ].map((srv) => {
                      const active = selectedServices.includes(srv);
                      return (
                        <button
                          id={`form-srv-chip-${srv.replace(/\s+/g, "-").toLowerCase()}`}
                          key={srv}
                          type="button"
                          onClick={() => handleToggleService(srv)}
                          className={`p-3.5 rounded-xl border-2 text-center transition-all cursor-pointer font-display font-extrabold text-xs sm:text-sm ${
                            active
                              ? "border-blue-600 bg-blue-50 text-blue-800 shadow-sm"
                              : "border-slate-100 hover:border-slate-200 bg-slate-50/50 text-slate-600"
                          }`}
                        >
                          {srv}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label id="name-label" className="font-display font-extrabold text-blue-950 text-xs tracking-wider uppercase flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      id="form-input-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-slate-50 text-slate-800 placeholder-slate-400 px-4 py-3 rounded-xl border border-slate-200 font-sans text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label id="phone-label" className="font-display font-extrabold text-blue-950 text-xs tracking-wider uppercase flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      <span>Phone Number *</span>
                    </label>
                    <input
                      id="form-input-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 000-0000"
                      className="w-full bg-slate-50 text-slate-800 placeholder-slate-400 px-4 py-3 rounded-xl border border-slate-200 font-sans text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Email field */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label id="email-label" className="font-display font-extrabold text-blue-950 text-xs tracking-wider uppercase flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-slate-400" />
                      <span>Email Address *</span>
                    </label>
                    <input
                      id="form-input-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full bg-slate-50 text-slate-800 placeholder-slate-400 px-4 py-3 rounded-xl border border-slate-200 font-sans text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>

                  {/* Zip code field */}
                  <div className="space-y-1.5">
                    <label id="zip-label" className="font-display font-extrabold text-blue-950 text-xs tracking-wider uppercase flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      <span>ZIP Code *</span>
                    </label>
                    <input
                      id="form-input-zip"
                      type="text"
                      maxLength={5}
                      required
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ""))}
                      placeholder="90210"
                      className="w-full bg-slate-50 text-slate-800 placeholder-slate-400 px-4 py-3 rounded-xl border border-slate-200 font-sans text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label id="msg-label" className="font-display font-extrabold text-blue-950 text-xs tracking-wider uppercase flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5 text-slate-400" />
                    <span>Special Instructions / Home Details</span>
                  </label>
                  <textarea
                    id="form-input-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="E.g., house layout, stories, specific dirty zones, preferred appointment days, etc."
                    className="w-full bg-slate-50 text-slate-800 placeholder-slate-400 px-4 py-3 rounded-xl border border-slate-200 font-sans text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  id="form-estimate-submit"
                  type="submit"
                  className="w-full font-display font-black text-base bg-gradient-to-r from-blue-700 to-blue-600 text-white hover:from-blue-800 hover:to-blue-700 py-4 rounded-xl border-b-4 border-blue-900 shadow-lg active:scale-[0.99] hover:shadow-xl cursor-pointer transition-all flex items-center justify-center gap-2.5"
                >
                  <span>Request My Free Estimate</span>
                  <Sparkles className="h-5 w-5 text-yellow-300 fill-yellow-100" />
                </button>

                <p className="text-[11px] text-slate-400 text-center leading-normal">
                  By clicking, you agree to receive estimates and friendly scheduling updates at the number provided. We never spam.
                </p>

              </form>
            )}

          </div>

          {/* Right Panel: Active Submissions Tracker (LocalStorage loop) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Request Tracker Container (A completely functional user tracker of saved estimates!) */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 flex-1 flex flex-col justify-start text-left space-y-4 shadow-sm min-h-[300px]">
              
              <div className="flex justify-between items-center">
                <h4 className="font-display font-black text-blue-950 text-base sm:text-lg flex items-center gap-1.5">
                  <CalendarCheck className="h-5 w-5 text-blue-600" />
                  <span>My Estimate Requests</span>
                </h4>
                <span className="text-xs font-sans font-black bg-blue-50 text-blue-800 px-2.5 py-0.5 rounded-full">
                  {submittedRequests.length} Active
                </span>
              </div>

              <p className="text-xs text-slate-400 leading-snug">
                {submittedRequests.length === 0
                  ? "Your requested estimates will render here in real-time so you can monitor active bookings from your browser session."
                  : "These request ballparks are saved locally to your device. We are evaluating them now!"}
              </p>

              {submittedRequests.length === 0 ? (
                <div className="border-2 border-dashed border-slate-100 rounded-2xl flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-300">
                  <FileText className="h-10 w-10 text-slate-200" />
                  <p className="text-xs mt-2 font-semibold">No estimates requested yet.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1 customize-scrollbar">
                  {submittedRequests.map((req) => (
                    <div
                      id={`req-tracker-${req.id}`}
                      key={req.id}
                      className="p-3.5 bg-slate-50 hover:bg-slate-100/70 rounded-2xl border border-slate-100 flex items-start justify-between gap-3 animate-fade-in"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                            {req.services[0]}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold">
                            {req.date}
                          </span>
                        </div>

                        <div className="text-xs">
                          <p className="font-extrabold text-blue-950">Approximate: ${req.estimatedCost.min} - ${req.estimatedCost.max}</p>
                          <p className="text-[10px] text-slate-500 mt-0.5 mt-0.5 filter-grayscale">ZIP: {req.zipCode} &bull; {req.homeDetails.stories}</p>
                        </div>

                        <div className="flex items-center gap-1.5 pt-1.5">
                          <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                          <span className="text-[9px] text-blue-800 font-bold uppercase tracking-wider">Reviewing Quote</span>
                        </div>
                      </div>

                      <button
                        id={`delete-req-btn-${req.id}`}
                        onClick={() => handleDeleteRequest(req.id)}
                        className="p-2 text-slate-400 hover:text-red-500 bg-white hover:bg-red-50 border border-slate-200 rounded-xl transition-all cursor-pointer"
                        title="Cancel Request"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

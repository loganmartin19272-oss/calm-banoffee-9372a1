import { useState, useEffect } from "react";
import { Sparkles, Phone, ShieldCheck, Clock, MapPin, Menu, X } from "lucide-react";
import Logo from "./Logo";

interface HeaderProps {
  onEstimateClick: () => void;
  onServicesClick: () => void;
  onWhyChooseUsClick: () => void;
  onProcessClick: () => void;
  onEstimatorClick: () => void;
}

export default function Header({
  onEstimateClick,
  onServicesClick,
  onWhyChooseUsClick,
  onProcessClick,
  onEstimatorClick,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (scrollFunc: () => void) => {
    scrollFunc();
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Main Navigation Bar */}
      <nav
        id="navbar"
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md py-3 shadow-md border-gray-100"
            : "bg-white/80 backdrop-blur-sm py-5 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <div
            id="navbar-logo"
            className="cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Logo variant="full" className="h-11" />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              id="nav-link-services"
              onClick={() => scrollToSection(onServicesClick)}
              className="font-sans font-semibold text-sm text-slate-600 hover:text-blue-700 hover:scale-[1.02] cursor-pointer transition-all duration-200"
            >
              Services
            </button>
            <button
              id="nav-link-why-choose-us"
              onClick={() => scrollToSection(onWhyChooseUsClick)}
              className="font-sans font-semibold text-sm text-slate-600 hover:text-blue-700 hover:scale-[1.02] cursor-pointer transition-all duration-200"
            >
              Why Choose Us
            </button>
            <button
              id="nav-link-estimator"
              onClick={() => scrollToSection(onEstimatorClick)}
              className="font-sans font-semibold text-sm bg-blue-50 text-blue-800 px-3 py-1 rounded-full border border-blue-100 hover:bg-blue-100 cursor-pointer transition-all duration-200"
            >
              Estimate Calculator
            </button>
            <button
              id="nav-link-process"
              onClick={() => scrollToSection(onProcessClick)}
              className="font-sans font-semibold text-sm text-slate-600 hover:text-blue-700 hover:scale-[1.02] cursor-pointer transition-all duration-200"
            >
              Our Process
            </button>
          </div>

          {/* Call To Action - Main */}
          <div className="hidden lg:block border-l border-slate-100 pl-6 ml-1">
            <button
              id="nav-cta-button"
              onClick={onEstimateClick}
              className="font-display font-bold text-sm bg-gradient-to-r from-blue-700 to-blue-600 text-white hover:from-blue-800 hover:to-blue-700 px-5 py-2.5 rounded-xl border border-blue-800 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <span>Get Free Estimate</span>
              <Sparkles className="h-4 w-4 text-yellow-300 animate-spin-slow" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden bg-white border-t border-slate-100 absolute left-0 right-0 py-4 px-6 shadow-xl animate-fade-in-down">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection(onServicesClick)}
                className="font-sans font-bold text-left text-base text-slate-700 py-2 border-b border-slate-50 hover:text-blue-700"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection(onWhyChooseUsClick)}
                className="font-sans font-bold text-left text-base text-slate-700 py-2 border-b border-slate-50 hover:text-blue-700"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection(onEstimatorClick)}
                className="font-sans font-bold text-left text-base text-blue-700 py-2 border-b border-slate-50 flex items-center gap-2"
              >
                <span>Instant Cost Estimator</span>
                <span className="text-[10px] bg-green-100 text-green-800 font-extrabold px-2 py-0.5 rounded-full uppercase">
                  Try Me First
                </span>
              </button>
              <button
                onClick={() => scrollToSection(onProcessClick)}
                className="font-sans font-bold text-left text-base text-slate-700 py-2 border-b border-slate-50 hover:text-blue-700"
              >
                Our Process
              </button>
              <button
                onClick={() => scrollToSection(onEstimateClick)}
                className="font-sans font-extrabold text-center text-base bg-gradient-to-r from-blue-700 to-blue-600 text-white py-3 rounded-xl shadow-md border border-blue-800 hover:bg-blue-800 mt-2 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Free Quote</span>
                <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
              </button>
              <div className="flex justify-center gap-4 text-xs text-slate-500 pt-2 items-center">
                <MapPin className="h-4 w-4 text-green-500" />
                <span>Serving Your Local Neighborhoods Daily</span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

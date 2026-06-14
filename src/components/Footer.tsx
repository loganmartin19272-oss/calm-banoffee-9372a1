import { Sparkles, Phone, Mail, MapPin, Heart, ShieldAlert } from "lucide-react";
import Logo from "./Logo";

interface FooterProps {
  onServicesClick: () => void;
  onWhyChooseUsClick: () => void;
  onProcessClick: () => void;
  onEstimatorClick: () => void;
}

export default function Footer({
  onServicesClick,
  onWhyChooseUsClick,
  onProcessClick,
  onEstimatorClick,
}: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-400 font-sans border-t border-slate-800 text-left">
      
      {/* Upper footer columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Brand descriptor column */}
        <div className="md:col-span-4 space-y-5">
          <Logo variant="footer" className="h-11" />

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
            We help homeowners keep their properties clean, beautiful, protect drainage, and guard roof foundations with transparent, friendly, top-tier exterior detailing.
          </p>

          <div className="flex items-center gap-2 pt-1 text-[10px] text-slate-500 font-medium bg-slate-950/20 p-2.5 rounded-xl border border-slate-850/30 w-fit">
            <Heart className="h-4.5 w-4.5 text-green-500 fill-green-500/20" />
            <span>Family-Owned &bull; Proudly local</span>
          </div>
        </div>

        {/* Quick navigation links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-white text-xs sm:text-sm tracking-wider uppercase">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li>
              <button
                id="footer-link-services"
                onClick={onServicesClick}
                className="hover:text-blue-400 transition-colors cursor-pointer text-left font-medium"
              >
                Our Detailing Services
              </button>
            </li>
            <li>
              <button
                id="footer-link-why"
                onClick={onWhyChooseUsClick}
                className="hover:text-blue-400 transition-colors cursor-pointer text-left font-medium"
              >
                Why Choose Us
              </button>
            </li>
            <li>
              <button
                id="footer-link-calc"
                onClick={onEstimatorClick}
                className="hover:text-green-400 transition-colors cursor-pointer text-left font-bold flex items-center gap-1.5"
              >
                <span>Instant Cost Estimator</span>
                <span className="text-[9px] bg-green-500/20 text-green-400 font-black px-1.5 py-0.5 rounded uppercase">
                  free
                </span>
              </button>
            </li>
            <li>
              <button
                id="footer-link-process"
                onClick={onProcessClick}
                className="hover:text-blue-400 transition-colors cursor-pointer text-left font-medium"
              >
                Our Process
              </button>
            </li>
          </ul>
        </div>

        {/* Services column recap */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-display font-bold text-white text-xs sm:text-sm tracking-wider uppercase">
            Detail Options
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
            <li>Streak-Free Windows</li>
            <li>Interior Glass Detail</li>
            <li>Screen Detailing</li>
            <li>Gutter Debris Flush</li>
            <li>Downspout Clearing</li>
            <li>Frame Wiping</li>
            <li>Debris Bagging &amp; Disposal</li>
          </ul>
        </div>

        {/* Contact column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-white text-xs sm:text-sm tracking-wider uppercase">
            Get In Touch
          </h4>
          
          <div className="space-y-3.5 text-xs sm:text-sm font-medium">
            <div className="flex items-start gap-2.5 text-slate-300">
              <Phone className="h-4.5 w-4.5 text-green-400 flex-shrink-0" />
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase leading-none">Call / Text Us</p>
                <a href="tel:555-426-3787" className="hover:text-white transition-colors block mt-1">(555) HAND-PUMP</a>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-slate-300">
              <Mail className="h-4.5 w-4.5 text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase leading-none">Email Helpdesk</p>
                <a href="mailto:office@helpinghandexterior.com" className="hover:text-white transition-colors block mt-1">office@helpinghand.com</a>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Deep bottom copy line */}
      <div className="bg-slate-950/80 py-6 border-t border-slate-850/50 text-slate-550">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <span>
            &copy; {new Date().getFullYear()} Helping Hand Exterior Services. All rights reserved.
          </span>
          <div className="flex gap-6 font-medium text-[11px]">
            <span className="hover:text-white cursor-pointer select-none">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer select-none">Terms of Service</span>
            <span className="hover:text-white cursor-pointer select-none">Customer Guarantee</span>
          </div>
        </div>
      </div>

    </footer>
  );
}

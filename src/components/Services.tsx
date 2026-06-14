import { CheckCircle2, GlassWater, Droplets, Sparkles } from "lucide-react";
import { ServiceDetail } from "../types";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const services: ServiceDetail[] = [
    {
      id: "window-cleaning",
      title: "Window Cleaning",
      description: "Crystal-clear windows that instantly amplify natural light, boost street appeal, and make your entire home feel brand new.",
      pricingInfo: "Starting at $149",
      iconName: "GlassWater",
      features: [
        "Streak-free glass inside & out",
        "Thorough sill & track wiping",
        "Premium window screen brushing",
        "Stubborn hard water mark removal",
      ],
      imageUrl: "",
      baseEstimate: 149,
    },
    {
      id: "gutter-cleaning",
      title: "Gutter Cleaning",
      description: "We offer professional cleaning and flushing services to protect your primary investment. We clear twigs, sludge, and debris to safeguard your roof and foundation from water damage.",
      pricingInfo: "Starting at $129",
      iconName: "Droplets",
      features: [
        "We clean and detail the gutters",
      ],
      imageUrl: "",
      baseEstimate: 129,
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "GlassWater":
        return <GlassWater className="h-6 w-6 text-blue-600" />;
      case "Droplets":
        return <Droplets className="h-6 w-6 text-blue-600" />;
      default:
        return <GlassWater className="h-6 w-6 text-blue-600" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-100 font-sans font-bold text-xs uppercase px-3 py-1 rounded-full">
            <Sparkles className="h-3 w-3 text-green-500 fill-current" />
            <span>Our Service Catalog</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-blue-950 tracking-tight">
            Premium Home Detailing Services
          </h2>
          <p className="font-sans text-slate-500 text-base max-w-xl mx-auto">
            Choose from our professional exterior detailing packages. Every service is delivered with five-star precision and friendly local service.
          </p>
        </div>

        {/* Services Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              id={`service-card-${service.id}`}
              key={service.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-slate-100 hover:border-blue-100 transition-all duration-300 flex flex-col h-full group"
            >
              {/* Image Container with Title/Placeholder Banner */}
              <div className="relative h-64 overflow-hidden bg-slate-50 flex-shrink-0 flex items-center justify-center border-b border-slate-100">
                {service.imageUrl ? (
                  <>
                    <img
                      id={`service-img-${service.id}`}
                      src={service.imageUrl}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Soft gradient bottom darkener */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-50 via-white to-blue-50/10 flex flex-col items-center justify-center p-6 text-center select-none relative group-hover:from-blue-50/30 transition-all duration-300">
                    {/* Professional dashed container matching the brand colors */}
                    <div className="absolute inset-4 border-2 border-dashed border-slate-200 group-hover:border-blue-200 rounded-2xl transition-colors duration-300 flex flex-col items-center justify-center p-4">
                      <div className="h-10 w-10 text-slate-300 group-hover:text-blue-400 transition-all duration-300 mb-2">
                        {getIcon(service.iconName)}
                      </div>
                      <p className="font-display font-extrabold text-xs text-slate-500 group-hover:text-blue-800 transition-colors duration-300">
                        {service.title} Photo Space
                      </p>
                      <p className="font-sans text-[10px] text-slate-400 mt-1 max-w-[180px] leading-relaxed">
                        Add your photo URL in Services.tsx
                      </p>
                    </div>
                  </div>
                )}
                
                {/* Float Pricing Badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-display font-extrabold text-sm px-4 py-2 rounded-2xl shadow-md border border-green-400 z-10">
                  {service.pricingInfo}
                </div>
              </div>

              {/* Service Details Body */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between text-left space-y-6">
                <div className="space-y-4">
                  {/* Header Title with Icon */}
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center">
                      {getIcon(service.iconName)}
                    </div>
                    <h3 className="font-display font-black text-blue-950 text-xl tracking-tight leading-none">
                      {service.title}
                    </h3>
                  </div>

                  <p className="font-sans text-sm text-slate-500 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="h-px bg-slate-100"></div>

                  {/* Feature Checklists */}
                  <div className="space-y-2.5">
                    <p className="font-display font-bold text-slate-800 text-xs tracking-wider uppercase">
                      What&apos;s Included:
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-slate-600 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-500 fill-green-50 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  id={`service-cta-btn-${service.id}`}
                  onClick={() => onSelectService(service.title)}
                  className="w-full font-display font-black text-sm bg-blue-50 text-blue-800 hover:text-white hover:bg-gradient-to-r hover:from-blue-700 hover:to-blue-600 border border-blue-200 hover:border-blue-700 py-3.5 rounded-2xl transition-all duration-200 cursor-pointer text-center block shadow-inner"
                >
                  Request a Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

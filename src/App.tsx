import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import Services from "./components/Services";
import ServiceEstimator from "./components/ServiceEstimator";
import Process from "./components/Process";
import ServiceArea from "./components/ServiceArea";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  // Prefilled active estimate calculated from the estimator widget
  const [prefilledEstimate, setPrefilledEstimate] = useState<{
    services: string[];
    stories: string;
    estimatedMin: number;
    estimatedMax: number;
    message: string;
  } | null>(null);

  // Smooth scroll utility
  const scrollIntoSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // When user claims an estimate from the calculator tab
  const handleClaimEstimate = (details: {
    services: string[];
    stories: string;
    estimatedMin: number;
    estimatedMax: number;
    message: string;
  }) => {
    setPrefilledEstimate(details);
    scrollIntoSection("contact");
  };

  // When a user selects a direct package card from the services catalog
  const handleSelectServiceFromCard = (serviceName: string) => {
    setPrefilledEstimate({
      services: [serviceName],
      stories: "1 Story",
      estimatedMin: serviceName.includes("Window") ? 149 : serviceName.includes("Gutter") ? 129 : 199,
      estimatedMax: serviceName.includes("Window") ? 180 : serviceName.includes("Gutter") ? 159 : 240,
      message: `Preferred service pre-filled from Services Card: ${serviceName}.`,
    });
    scrollIntoSection("contact");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased overflow-x-hidden relative selection:bg-blue-600 selection:text-white">
      {/* Absolute background patterns */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-screen bg-gradient-to-l from-green-500/5 to-transparent pointer-events-none z-0"></div>

      {/* Primary header navbar */}
      <Header
        onEstimateClick={() => scrollIntoSection("contact")}
        onServicesClick={() => scrollIntoSection("services")}
        onWhyChooseUsClick={() => scrollIntoSection("why-choose-us")}
        onProcessClick={() => scrollIntoSection("process")}
        onEstimatorClick={() => scrollIntoSection("estimator")}
      />

      {/* Main hero landing section */}
      <Hero
        onEstimateClick={() => scrollIntoSection("contact")}
        onServicesClick={() => scrollIntoSection("services")}
        onTryCalculatorClick={() => scrollIntoSection("estimator")}
      />

      {/* Why Choose Us details */}
      <WhyChooseUs />

      {/* Interactive Catalog of Services */}
      <Services onSelectService={handleSelectServiceFromCard} />

      {/* Fully styled real-time Cost estimator */}
      <ServiceEstimator onClaimEstimate={handleClaimEstimate} />

      {/* Visual Timeline of process */}
      <Process />

      {/* Serviced map checkarea */}
      <ServiceArea />

      {/* Custom Contact Form submission & estimation history tracker */}
      <ContactForm
        prefilledEstimate={prefilledEstimate}
        onClearPrefilled={() => setPrefilledEstimate(null)}
      />

      {/* Detailed page footer & citations */}
      <Footer
        onServicesClick={() => scrollIntoSection("services")}
        onWhyChooseUsClick={() => scrollIntoSection("why-choose-us")}
        onProcessClick={() => scrollIntoSection("process")}
        onEstimatorClick={() => scrollIntoSection("estimator")}
      />
    </div>
  );
}

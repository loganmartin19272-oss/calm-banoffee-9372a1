import { ClipboardCopy, CalendarRange, Sparkles, Footprints } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Request a Free Estimate",
      description: "Use our interactive online calculator or quick quote form. We respond with a personalized, transparent pricing ballpark in 10 minutes or less.",
      icon: ClipboardCopy,
      color: "bg-blue-100 text-blue-700 border-blue-200",
    },
    {
      num: "02",
      title: "Schedule Your Service",
      description: "Pick a convenient date and time that fits your life. Our prompt, friendly custom crew shows up fully equipped with detailing gear.",
      icon: CalendarRange,
      color: "bg-green-100 text-green-700 border-green-200",
    },
    {
      num: "03",
      title: "Enjoy a Cleaner Home",
      description: "Watch your windows gleam and concrete glow! We complete a master checklist review with you to ensure your 100% satisfaction.",
      icon: Sparkles,
      color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    },
  ];

  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
      {/* Curved background divider style */}
      <div className="absolute top-0 inset-x-0 h-8 bg-slate-50 rounded-b-[40px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-100 font-sans font-bold text-xs uppercase px-3 py-1 rounded-full">
            <Footprints className="h-3 w-3 text-green-500 animate-bounce" />
            <span>How We Work</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-blue-950 tracking-tight">
            Our Simple 3-Step Process
          </h2>
          <p className="font-sans text-slate-500 text-base max-w-xl mx-auto">
            From clicking estimate to gleaming siding, we have designed every step of our delivery workflow to be effortless, honest, and completely stress-free.
          </p>
        </div>

        {/* Timeline graphics container */}
        <div className="relative">
          
          {/* Horizontal Line connector (hidden on mobile, visible on lg) */}
          <div className="hidden lg:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-slate-100 -translate-y-12 z-0"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  id={`process-step-${step.num}`}
                  key={step.num}
                  className="flex flex-col items-center text-center space-y-6 group"
                >
                  
                  {/* Step Icon Wrapper with floating label */}
                  <div className="relative">
                    {/* Big beautiful circle icon plate */}
                    <div className="h-24 w-24 rounded-full bg-slate-50 border-2 border-slate-100 shadow-md group-hover:shadow-2xl group-hover:border-blue-200 group-hover:scale-105 transition-all duration-300 flex items-center justify-center relative">
                      <IconComponent className="h-10 w-10 text-blue-900 group-hover:text-blue-600 transition-colors" />
                    </div>

                    {/* Step tag index balloon */}
                    <div className="absolute -top-1 -right-1 h-8 w-8 rounded-full bg-blue-600 text-white font-display font-black text-xs flex items-center justify-center border-2 border-white shadow-md">
                      {index + 1}
                    </div>
                  </div>

                  {/* Title & Copy */}
                  <div className="space-y-3 max-w-xs">
                    <h3 className="font-display font-extrabold text-blue-950 text-xl tracking-tight">
                      {step.title}
                    </h3>
                    <p className="font-sans text-sm text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

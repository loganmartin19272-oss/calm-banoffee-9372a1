import { Clock, ShieldCheck, Heart, Sparkles, Smile, MessageSquare, ArrowUpRight } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      id: "reliable",
      title: "Reliable Service",
      description: "We show up exactly when we say we will. Your time is valuable, and our punctual crew respects your schedule.",
      icon: Clock,
      themeColor: "from-blue-500/10 to-blue-600/5",
      iconColor: "text-blue-600 bg-blue-100",
      pillText: "Punctual",
    },
    {
      id: "honest",
      title: "Honest Pricing",
      description: "Transparent, custom-calculated quotes with zero hidden fees. What we quote is what you pay, guaranteed.",
      icon: ShieldCheck,
      themeColor: "from-green-500/10 to-green-600/5",
      iconColor: "text-green-600 bg-green-100",
      pillText: "No Hidden Fees",
    },
    {
      id: "detail",
      title: "Attention to Detail",
      description: "We treat every beautiful home like our very own, cleaning hard-to-reach nooks and wiping windows to screen-free perfection.",
      icon: Sparkles,
      themeColor: "from-teal-500/10 to-teal-600/5",
      iconColor: "text-teal-600 bg-teal-100",
      pillText: "Streak-Free Guarantee",
    },
    {
      id: "customer",
      title: "Customer Focused",
      description: "Your absolute satisfaction is our team's top priority. If any detail is less than perfect, we will correct it immediately.",
      icon: Smile,
      themeColor: "from-emerald-500/10 to-emerald-600/5",
      iconColor: "text-green-700 bg-emerald-100",
      pillText: "Family-Owned Care",
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative radial background accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-green-100/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 border border-blue-100 font-sans font-bold text-xs uppercase px-3 py-1 rounded-full">
            <Heart className="h-3 w-3 fill-blue-500 text-blue-500 animate-pulse" />
            <span>The Helping Hand Difference</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-blue-950 tracking-tight leading-tight">
            Meticulous Care &amp; Dedicated <br className="hidden sm:inline" />
            <span className="text-blue-600 drop-shadow-sm">Exterior Cleaning</span>
          </h2>
          <p className="font-sans text-slate-500 text-base max-w-xl mx-auto">
            We combine high-end professional tools with the warm attitude of friendly, community-oriented neighbors who are eager to build a stellar local reputation.
          </p>
        </div>

        {/* Bento/Modern Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point) => {
            const IconComponent = point.icon;
            return (
              <div
                id={`why-card-${point.id}`}
                key={point.id}
                className="group relative bg-slate-50 hover:bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl border border-slate-100 hover:border-blue-100/50 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Top Decorative Accent */}
                <div className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${point.themeColor.split(" ")[0]} to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-3xl`}></div>

                <div className="space-y-5">
                  {/* Icon Panel & Badge */}
                  <div className="flex justify-between items-start">
                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-inner ${point.iconColor}`}>
                      <IconComponent className="h-6 w-6 stroke-[2.25]" />
                    </div>
                    <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded-full group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      {point.pillText}
                    </span>
                  </div>

                  {/* Copy */}
                  <div className="space-y-2 text-left">
                    <h3 className="font-display font-extrabold text-blue-950 text-lg group-hover:text-blue-700 transition-colors flex items-center gap-1">
                      <span>{point.title}</span>
                    </h3>
                    <p className="font-sans text-sm text-slate-500 group-hover:text-slate-600 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>

                {/* Bottom link/interactive cue */}
                <div className="pt-6 flex justify-start items-center gap-1 text-xs text-blue-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span>Learn more</span>
                  <ArrowUpRight className="h-3 w-3" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Trust Bar */}
        <div id="why-trust-bar" className="mt-16 bg-gradient-to-br from-blue-900 to-indigo-950 rounded-3xl p-8 text-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10 shadow-lg">
          <div className="p-4 flex flex-col justify-center space-y-1">
            <span className="font-display font-black text-3xl text-green-400">Fresh</span>
            <span className="font-sans text-xs text-slate-300 font-semibold tracking-wider uppercase">Local &amp; Owner-Operated</span>
          </div>
          <div className="p-4 pt-6 md:pt-4 flex flex-col justify-center space-y-1">
            <span className="font-display font-black text-3xl text-green-400">100%</span>
            <span className="font-sans text-xs text-slate-300 font-semibold tracking-wider uppercase">Streak-Free Promise</span>
          </div>
          <div className="p-4 pt-6 lg:pt-4 flex flex-col justify-center space-y-1">
            <span className="font-display font-black text-3xl text-green-400">Hungry</span>
            <span className="font-sans text-xs text-slate-300 font-semibold tracking-wider uppercase">To Earn Your 5-Stars</span>
          </div>
          <div className="p-4 pt-6 lg:pt-4 flex flex-col justify-center space-y-1">
            <span className="font-display font-black text-3xl text-green-400">Insured</span>
            <span className="font-sans text-xs text-slate-300 font-semibold tracking-wider uppercase">Safe, Insured Service</span>
          </div>
        </div>
      </div>
    </section>
  );
}

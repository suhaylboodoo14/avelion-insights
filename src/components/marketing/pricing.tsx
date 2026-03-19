import { Check } from "lucide-react";

export function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$79",
      onboarding: "No onboarding fee",
      features: ["1 data source", "AI dashboard generation", "AI narratives (monthly)", "PDF export", "1 user"],
      button: "Get Started",
      highlighted: false
    },
    {
      name: "Growth",
      price: "$199",
      onboarding: "Onboarding: $399",
      features: ["5 data sources", "Dashboard sharing", "Weekly AI narratives", "White-label PDF", "Up to 5 users"],
      button: "Start Free Trial",
      highlighted: true
    },
    {
      name: "Scale",
      price: "$449",
      onboarding: "Onboarding: $899",
      features: ["Unlimited sources", "Natural language query", "Daily AI narratives", "Custom branding", "Up to 20 users"],
      button: "Contact Sales",
      highlighted: false
    },
    {
      name: "Agency",
      price: "$999",
      onboarding: "Onboarding: $1,999",
      features: ["Unlimited everything", "Multi-client workspaces", "API access", "White-label platform", "Dedicated support"],
      button: "Contact Sales",
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="py-24 px-8 max-w-[1200px] mx-auto">
      <div className="text-center mb-16">
        <div className="text-sm font-bold text-violet-400 uppercase tracking-widest mb-4">Pricing</div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Simple, transparent pricing</h2>
        <p className="text-xl text-gray-400 max-w-[700px] mx-auto">Start free. Scale as your data needs grow. All plans include AI narrative generation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan, i) => (
          <div key={i} className={`glass-card p-8 flex flex-col ${plan.highlighted ? 'border-teal-500 shadow-[0_0_30px_rgba(20,184,166,0.15)] relative md:scale-105 z-10' : ''}`}>
            {plan.highlighted && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">Most Popular</div>}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">{plan.name}</h3>
              <div className="text-4xl font-extrabold mb-2">{plan.price} <span className="text-lg text-gray-500 font-medium">/ mo</span></div>
              <div className="text-sm text-gray-400">{plan.onboarding}</div>
            </div>
            <ul className="flex-1 space-y-4 mb-8">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex gap-3 text-gray-300">
                  <Check size={18} className="text-teal-400 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`w-full py-3 rounded-lg font-semibold transition-all ${
              plan.highlighted 
                ? 'bg-gradient-to-br from-teal-500 to-violet-500 text-white shadow-[0_4px_14px_rgba(20,184,166,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(20,184,166,0.5)]' 
                : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
            }`}>
              {plan.button}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

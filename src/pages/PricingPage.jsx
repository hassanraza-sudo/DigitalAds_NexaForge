import { pricingPlans, faqs } from "../data";
import { PricingCard, FAQAccordion, Reveal, SectionHeader } from "../components/UI";
import { Check } from "lucide-react";

export default function PricingPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <Reveal><span className="badge mb-4">Transparent Pricing</span></Reveal>
          <Reveal delay={0.1}><h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Simple Plans, <span className="gradient-text">Serious Results</span></h1></Reveal>
          <Reveal delay={0.2}><p className="text-xl text-gray-400">No lock-in contracts. No hidden fees. Just honest pricing tied to real outcomes.</p></Reveal>
        </div>
      </section>

      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {pricingPlans.map((plan, i) => <PricingCard key={plan.name} plan={plan} index={i} />)}
          </div>

          <Reveal>
            <div className="mt-16 bg-white/[0.03] rounded-2xl p-8 border border-white/[0.08]">
              <h3 className="text-xl font-bold text-white mb-6 text-center">All Plans Include</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  "Onboarding Workshop", "Account Manager", "Monthly Reports", "Slack Access",
                  "Ad Account Audit", "Analytics Setup", "Strategy Roadmap", "Priority Email Support",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm">
                    <Check size={14} className="text-violet-400 shrink-0" />
                    <span className="text-gray-400 ">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Custom / Enterprise */}
      <section className="py-16 bg-gradient-to-r from-violet-600 to-indigo-600">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Reveal><h2 className="text-3xl font-bold text-white mb-3">Need a Custom Solution?</h2></Reveal>
          <Reveal delay={0.1}><p className="text-blue-100 mb-8">For agencies, franchises, and large enterprises, we build fully bespoke retainer packages around your specific goals.</p></Reveal>
          <Reveal delay={0.2}>
            <a href="/contact" className="bg-white text-violet-400 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors inline-block">Talk to Our Team</a>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader badge="FAQs" title="Questions About Pricing?" subtitle="We believe in full transparency. Here are the most common questions about our plans." />
          <FAQAccordion items={faqs.slice(1, 5)} />
        </div>
      </section>
    </>
  );
}

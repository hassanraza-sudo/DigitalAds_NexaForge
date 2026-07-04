import { useState } from "react";
import { portfolio } from "../data";
import { PortfolioCard, Reveal, SectionHeader } from "../components/UI";
import { TrendingUp, Users, DollarSign } from "lucide-react";

const categories = ["All", ...new Set(portfolio.map((p) => p.category))];

export default function PortfolioPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? portfolio : portfolio.filter((p) => p.category === active);

  return (
    <>
      <section className="pt-32 pb-20 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <Reveal><span className="badge mb-4">Our Portfolio</span></Reveal>
          <Reveal delay={0.1}><h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Work That Delivers <span className="gradient-text">Real Results</span></h1></Reveal>
          <Reveal delay={0.2}><p className="text-xl text-gray-400">Case studies and projects from businesses we've helped grow significantly.</p></Reveal>
        </div>
      </section>

      {/* Results Banner */}
      <section className="bg-white py-12 border-b border-white/[0.06] border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { icon: TrendingUp, value: "312%", label: "Avg. Traffic Growth", color: "text-violet-400" },
              { icon: DollarSign, value: "4.6x", label: "Avg. ROAS on Ads", color: "text-accent" },
              { icon: Users, value: "500+", label: "Projects Completed", color: "text-green-500" },
            ].map(({ icon: Icon, value, label, color }) => (
              <div key={label}>
                <div className={`text-4xl font-bold ${color} mb-1`}>{value}</div>
                <div className="text-gray-500  text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${active === c ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-primary/25" : "bg-white dark:bg-gray-800 text-gray-400  border border-white/[0.08] hover:border-primary/40"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => <PortfolioCard key={item.id} item={item} index={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Reveal><h2 className="text-4xl font-bold text-white mb-4">Want Results Like These for Your Business?</h2></Reveal>
          <Reveal delay={0.1}><p className="text-gray-500  mb-8 text-lg">Let's talk about your goals and build a strategy to achieve them.</p></Reveal>
          <Reveal delay={0.2}>
            <a href="/contact" className="btn-primary inline-block py-4 px-10">Start Your Growth Journey</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

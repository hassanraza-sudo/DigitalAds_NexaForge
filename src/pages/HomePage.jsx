import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Users, Award, BarChart2, CheckCircle, Sparkles } from "lucide-react";
import { stats, services, portfolio, testimonials, faqs, process } from "../data";
import { ServiceCard, PortfolioCard, TestimonialCard, FAQAccordion, Reveal, SectionHeader } from "../components/UI";
import { useCounter, useScrollReveal } from "../hooks/useScrollReveal";

function StatCard({ stat, isVisible }) {
  const count = useCounter(stat.value, 2000, isVisible);
  return (
    <div className="text-center p-6">
      <div className="text-4xl md:text-5xl font-display font-black gradient-text mb-1">
        {count}{stat.suffix}
      </div>
      <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
    </div>
  );
}

const trustBadges = ["Google Partner", "Meta Business Partner", "ISO Certified", "5★ Rated"];

export default function HomePage() {
  const { ref, isVisible } = useScrollReveal(0.3);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-surface">
        {/* Background layers */}
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute top-10 right-10 w-[500px] h-[500px] blob-violet blur-3xl opacity-50 rounded-full" />
        <div className="absolute bottom-20 left-10 w-[350px] h-[350px] blob-cyan blur-3xl opacity-30 rounded-full" />

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <span className="badge mb-6">
                  <span className="glow-dot" /> Global Digital Agency
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6"
              >
                We Turn Brands Into{" "}
                <span className="gradient-text">Growth</span>{" "}
                Engines
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-xl text-gray-400 leading-relaxed mb-10 max-w-lg"
              >
                Data-driven strategy, creative excellence, relentless execution —
                built to compound your growth month over month.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/contact" className="btn-primary flex items-center justify-center gap-2 py-4 px-8 text-base">
                  Get Free Audit <ArrowRight size={17} />
                </Link>
                <Link to="/portfolio" className="btn-outline flex items-center justify-center gap-2 py-4 px-8 text-base">
                  View Our Work
                </Link>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap items-center gap-5 mt-10 pt-10 border-t border-white/[0.08]"
              >
                {trustBadges.map((b) => (
                  <div key={b} className="flex items-center gap-1.5 text-sm text-gray-500">
                    <CheckCircle size={13} className="text-violet-400" /> {b}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                {/* Main card */}
                <div className="bg-white/[0.04] backdrop-blur-xl rounded-3xl border border-white/[0.08] p-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="text-xs text-gray-500 mb-1 uppercase tracking-wide">Revenue Growth</div>
                      <div className="text-4xl font-display font-black gradient-text">+347%</div>
                    </div>
                    <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center">
                      <TrendingUp className="text-emerald-400" size={20} />
                    </div>
                  </div>
                  {/* Chart bars */}
                  <div className="flex items-end gap-1.5 h-24">
                    {[40, 55, 45, 70, 60, 85, 75, 95, 88, 100].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.5 + i * 0.07, duration: 0.5 }}
                        className={`flex-1 rounded-sm ${i === 9 ? "bg-violet-500" : "bg-violet-500/20"}`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-2 text-xs text-gray-600">
                    <span>Jan</span><span>Jun</span><span>Dec</span>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-5 -right-5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-bold px-4 py-2 rounded-2xl shadow-xl shadow-violet-500/30"
                >
                  🎯 4.8x ROAS
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-5 -left-5 bg-white/[0.06] backdrop-blur-xl text-white text-sm font-medium px-4 py-2.5 rounded-2xl border border-white/[0.1] flex items-center gap-2 shadow-xl"
                >
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((i) => (
                      <span key={i} className="text-amber-400 text-xs">★</span>
                    ))}
                  </div>
                  500+ Happy Clients
                </motion.div>

                {/* Ambient glow */}
                <div className="absolute inset-0 rounded-3xl bg-violet-500/5 blur-2xl -z-10 scale-110" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent" />
      </section>

      {/* ── Marquee / Logos strip ─────────────────────────── */}
      <section className="py-10 border-y border-white/[0.06] bg-white/[0.02] overflow-hidden">
        <div className="flex">
          <div className="marquee-track flex gap-16 items-center whitespace-nowrap">
            {["Shopify", "HubSpot", "Salesforce", "Google Ads", "Meta", "Klaviyo", "Semrush", "Ahrefs",
              "Shopify", "HubSpot", "Salesforce", "Google Ads", "Meta", "Klaviyo", "Semrush", "Ahrefs"].map((b, i) => (
              <span key={i} className="text-gray-400 font-medium text-sm tracking-wide uppercase px-6">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────── */}
      <section ref={ref} className="py-16 border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.06]">
            {stats.map((s, i) => (
              <StatCard key={i} stat={s} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ──────────────────────────────────────── */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="What We Do"
            title="Services That Drive Real Results"
            subtitle="From search to social, ads to web — we cover every angle of your digital growth strategy."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Reveal>
              <Link to="/services" className="btn-outline">
                Explore All Services <ArrowRight size={15} className="inline ml-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Why Us ────────────────────────────────────────── */}
      <section className="section-pad border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <Reveal><span className="badge mb-4">Why NexaForge?</span></Reveal>
              <Reveal delay={0.1}>
                <h2 className="section-title mb-6">
                  We Don't Manage Campaigns.<br />
                  <span className="gradient-text">We Build Growth Systems.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-gray-400 leading-relaxed mb-10">
                  Most agencies sell you packages. We build you a compounding digital ecosystem where
                  every channel amplifies the others — engineered around your specific business goals.
                </p>
              </Reveal>
              <div className="space-y-5">
                {[
                  { icon: TrendingUp, title: "ROI-Obsessed", desc: "Every dollar tracked, every decision backed by data." },
                  { icon: Users, title: "Dedicated Team", desc: "Your own account manager, strategist, and creative team." },
                  { icon: Award, title: "Proven Track Record", desc: "500+ projects delivered. 98% client retention rate." },
                  { icon: BarChart2, title: "Transparent Reporting", desc: "No black boxes. Monthly reports with real numbers." },
                ].map(({ icon: Icon, title, desc }, i) => (
                  <Reveal key={title} delay={0.1 * i}>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                        <Icon size={17} className="text-violet-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-white mb-0.5">{title}</div>
                        <div className="text-gray-500 text-sm">{desc}</div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Avg. ROI Increase", value: "312%", color: "violet" },
                  { label: "Avg. ROAS on Ads", value: "4.6x", color: "indigo" },
                  { label: "Organic Growth", value: "+228%", color: "emerald" },
                  { label: "Client Retention", value: "98%", color: "purple" },
                ].map((m, i) => (
                  <div key={i} className="card-glow text-center">
                    <div className={`text-3xl font-display font-black mb-1 ${
                      m.color === "violet" ? "text-violet-400" :
                      m.color === "indigo" ? "text-indigo-400" :
                      m.color === "emerald" ? "text-emerald-400" : "text-purple-400"
                    }`}>{m.value}</div>
                    <div className="text-gray-500 text-sm">{m.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────────────────── */}
      <section className="section-pad border-t border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-white/[0.01]" />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="How We Work"
            title={<span>Our Proven <span className="gradient-text">Growth Process</span></span>}
            subtitle="A repeatable system that turns strategy into results, every single time."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.1}>
                <div className="relative group">
                  {i < process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-violet-500/30 to-transparent z-10" />
                  )}
                  <div className="bg-white/[0.03] border border-white/[0.06] group-hover:border-violet-500/20 rounded-2xl p-6 hover:bg-white/[0.05] transition-all duration-300 h-full">
                    <div className="text-5xl font-display font-black text-violet-500/15 mb-4 group-hover:text-violet-500/25 transition-colors">{p.step}</div>
                    <h3 className="text-white font-display font-bold text-lg mb-2">{p.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ─────────────────────────────────────── */}
      <section className="section-pad border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Our Work"
            title={<>Results That Speak <span className="gradient-text">Louder</span></>}
            subtitle="A selection of projects where we helped businesses achieve extraordinary digital growth."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolio.map((item, i) => (
              <PortfolioCard key={item.id} item={item} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Reveal>
              <Link to="/portfolio" className="btn-primary">
                View Full Portfolio <ArrowRight size={15} className="inline ml-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────── */}
      <section className="section-pad border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Client Love"
            title={<>Don't Take Our <span className="gradient-text">Word for It</span></>}
            subtitle="Hear from businesses we've helped scale — in their own words."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────── */}
      <section className="section-pad border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            badge="FAQs"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know before working with us."
          />
          <FAQAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}

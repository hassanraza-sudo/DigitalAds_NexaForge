import { teamMembers, values } from "../data";
import { Reveal, SectionHeader } from "../components/UI";
import * as Icons from "lucide-react";

const colors = ["bg-blue-500", "bg-purple-500", "bg-amber-500", "bg-green-500", "bg-rose-500", "bg-teal-500"];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="absolute top-20 right-20 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <Reveal><span className="badge border border-primary/30 bg-violet-500/10 text-violet-400 mb-4">Our Story</span></Reveal>
          <Reveal delay={0.1}><h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Built by Marketers. <span className="gradient-text">Obsessed with Results.</span></h1></Reveal>
          <Reveal delay={0.2}><p className="text-xl text-gray-400 leading-relaxed">NexaForge was founded with one belief: digital marketing should pay for itself, many times over. Eight years later, that belief drives everything we do.</p></Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-white">From a Small Global Studio to Global's Premier Digital Agency</h2>
                <p className="text-gray-500  leading-relaxed">It started in 2016 with three people, two laptops, and a conviction that global businesses deserved world-class digital marketing — not recycled templates and empty promises.</p>
                <p className="text-gray-500  leading-relaxed">Today, NexaForge is a team of 35+ specialists serving 200+ active clients across Global, the UK, UAE, and North America. We've managed over $500M in ad spend and helped our clients generate billions in revenue.</p>
                <p className="text-gray-500  leading-relaxed">But our core belief hasn't changed: <strong className="text-white">every strategy, every dollar, every campaign must connect to a real business outcome.</strong></p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { year: "2016", label: "Founded in Global" },
                  { year: "35+", label: "Team Members" },
                  { year: "200+", label: "Active Clients" },
                  { year: "8+", label: "Countries Served" },
                ].map((m, i) => (
                  <div key={i} className="bg-white/[0.02] dark:bg-gray-800 rounded-2xl p-6 text-center">
                    <div className="text-4xl font-bold text-violet-400 mb-1">{m.year}</div>
                    <div className="text-sm text-gray-500 ">{m.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-6">
          {[
            { label: "Our Mission", icon: "Target", color: "text-violet-400 bg-violet-500/10", text: "To help ambitious businesses achieve extraordinary digital growth through strategies that are honest, data-driven, and built to last." },
            { label: "Our Vision", icon: "Eye", color: "text-accent bg-accent/10", text: "To be the most trusted digital growth partner in South Asia — the agency that businesses call when they're serious about scaling." },
          ].map(({ label, icon, color, text }) => {
            const Icon = Icons[icon];
            return (
              <Reveal key={label}>
                <div className="card h-full">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{label}</h3>
                  <p className="text-gray-500  leading-relaxed">{text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Core Values" title="What We Stand For" subtitle="The principles that guide every decision, every campaign, every interaction." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const Icon = Icons[v.icon] || Icons.Zap;
              return (
                <Reveal key={v.title} delay={i * 0.1}>
                  <div className="card text-center h-full">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4 mx-auto">
                      <Icon size={22} className="text-violet-400" />
                    </div>
                    <h3 className="font-bold text-white mb-2">{v.title}</h3>
                    <p className="text-gray-500  text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="The Team" title="Meet the People Behind Your Growth" subtitle="A diverse team of specialists who are genuinely passionate about what they do." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <div className="card text-center group">
                  <div className={`w-20 h-20 rounded-2xl ${colors[i % colors.length]} flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 group-hover:scale-105 transition-transform`}>
                    {m.avatar}
                  </div>
                  <h3 className="font-bold text-white text-lg">{m.name}</h3>
                  <div className="text-violet-400 text-sm font-medium mb-3">{m.role}</div>
                  <p className="text-gray-500  text-sm leading-relaxed">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

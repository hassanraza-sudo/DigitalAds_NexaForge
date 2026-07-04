import { services } from "../data";
import { Reveal, SectionHeader } from "../components/UI";
import { Check, ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import { Link } from "react-router-dom";

const colorMap = {
  blue: { bg: "bg-blue-500/10", text: "text-blue-600", border: "border-blue-200 dark:border-blue-800", grad: "from-blue-500 to-indigo-600" },
  amber: { bg: "bg-amber-500/10", text: "text-amber-600", border: "border-amber-200 dark:border-amber-800", grad: "from-amber-500 to-orange-600" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-600", border: "border-purple-200 dark:border-purple-800", grad: "from-purple-500 to-pink-600" },
  pink: { bg: "bg-pink-500/10", text: "text-pink-600", border: "border-pink-200 dark:border-pink-800", grad: "from-pink-500 to-rose-600" },
  green: { bg: "bg-green-500/10", text: "text-green-600", border: "border-green-200 dark:border-green-800", grad: "from-green-500 to-teal-600" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-600", border: "border-orange-200 dark:border-orange-800", grad: "from-orange-500 to-red-600" },
  teal: { bg: "bg-teal-500/10", text: "text-teal-600", border: "border-teal-200 dark:border-teal-800", grad: "from-teal-500 to-cyan-600" },
  indigo: { bg: "bg-indigo-500/10", text: "text-indigo-600", border: "border-indigo-200 dark:border-indigo-800", grad: "from-indigo-500 to-purple-600" },
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <Reveal><span className="badge mb-4">Full-Service Agency</span></Reveal>
          <Reveal delay={0.1}><h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Everything You Need to <span className="gradient-text">Dominate Online</span></h1></Reveal>
          <Reveal delay={0.2}><p className="text-xl text-gray-400">Eight specialized services, one unified strategy — engineered to grow your business.</p></Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {services.map((service, i) => {
            const Icon = Icons[service.icon] || Icons.Zap;
            const colors = colorMap[service.color] || colorMap.blue;
            const isEven = i % 2 === 0;

            return (
              <div key={service.id} id={service.id} className="scroll-mt-24">
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
                  <Reveal delay={0.05}>
                    <div className={isEven ? "order-1" : "order-1 lg:order-2"}>
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${colors.bg}`}>
                        <Icon size={28} className={colors.text} />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{service.title}</h2>
                      <p className="text-gray-500  leading-relaxed mb-6 text-lg">{service.description}</p>
                      <div className="grid grid-cols-2 gap-3 mb-8">
                        {service.features.map((f) => (
                          <div key={f} className="flex items-center gap-2 text-sm">
                            <Check size={15} className={colors.text} />
                            <span className="text-gray-400 ">{f}</span>
                          </div>
                        ))}
                      </div>
                      <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                        Get Started <ArrowRight size={16} />
                      </Link>
                    </div>
                  </Reveal>

                  <Reveal delay={0.15}>
                    <div className={isEven ? "order-2" : "order-2 lg:order-1"}>
                      <div className={`rounded-3xl bg-gradient-to-br ${colors.grad} p-1`}>
                        <div className="bg-white/[0.03] rounded-[calc(1.5rem-4px)] p-8">
                          <div className="text-center mb-6">
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colors.grad} flex items-center justify-center mx-auto mb-4`}>
                              <Icon size={36} className="text-white" />
                            </div>
                            <h3 className="font-bold text-white text-xl">{service.title}</h3>
                            <p className="text-gray-500  text-sm mt-1">{service.shortDesc}</p>
                          </div>
                          <div className="space-y-3">
                            {service.features.map((f, fi) => (
                              <div key={f} className={`flex items-center gap-3 p-3 rounded-xl ${fi % 2 === 0 ? "bg-white/[0.02] dark:bg-gray-700/50" : ""}`}>
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${colors.bg}`}>
                                  <Check size={12} className={colors.text} />
                                </div>
                                <span className="text-sm text-gray-400  font-medium">{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {i < services.length - 1 && <div className="border-t border-white/[0.06] border-white/[0.06] mt-20" />}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-indigo-600">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Reveal><h2 className="text-4xl font-bold text-white mb-4">Not Sure Which Service You Need?</h2></Reveal>
          <Reveal delay={0.1}><p className="text-blue-100 mb-8 text-lg">Book a free 30-minute strategy call and we'll tell you exactly where to focus first.</p></Reveal>
          <Reveal delay={0.2}>
            <Link to="/contact" className="bg-white text-violet-400 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors inline-block">
              Book Free Strategy Call
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

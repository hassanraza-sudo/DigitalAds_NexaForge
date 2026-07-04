import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Clock, Send, CheckCircle } from "lucide-react";
import { siteConfig } from "../data";
import { Reveal } from "../components/UI";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", budget: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSent(true);
  };

  return (
    <>
      <section className="pt-32 pb-20 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <Reveal><span className="badge mb-4">Let's Talk</span></Reveal>
          <Reveal delay={0.1}><h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Start Your <span className="gradient-text">Growth Journey</span></h1></Reveal>
          <Reveal delay={0.2}><p className="text-xl text-gray-400">Book a free strategy session. No pressure, no sales pitch — just an honest conversation about your goals.</p></Reveal>
        </div>
      </section>

      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <Reveal>
                <div className="card">
                  <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
                  <div className="space-y-5">
                    {[
                      { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                      { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
                      { icon: MapPin, label: "Office", value: siteConfig.address, href: "#" },
                      { icon: Clock, label: "Hours", value: "Mon–Fri, 9 AM – 7 PM PKT", href: null },
                    ].map(({ icon: Icon, label, value, href }) => (
                      <div key={label} className="flex gap-4">
                        <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center shrink-0">
                          <Icon size={16} className="text-violet-400" />
                        </div>
                        <div>
                          <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                          {href ? (
                            <a href={href} className="text-sm text-white font-medium hover:text-violet-400 transition-colors">{value}</a>
                          ) : (
                            <div className="text-sm text-white font-medium">{value}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* WhatsApp */}
              <Reveal delay={0.1}>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Hi!%20I'd%20like%20to%20discuss%20a%20project.`}
                  target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 bg-green-500 text-white p-4 rounded-2xl font-semibold hover:bg-green-600 transition-colors group"
                >
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Chat on WhatsApp</div>
                    <div className="text-xs text-green-100">Usually replies in under an hour</div>
                  </div>
                </a>
              </Reveal>

              {/* Map Placeholder */}
              <Reveal delay={0.15}>
                <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-700 h-52 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={32} className="text-violet-400 mx-auto mb-2" />
                    <div className="text-sm text-gray-500  font-medium">Clifton, Global</div>
                    <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-xs text-violet-400 hover:underline mt-1 block">Open in Google Maps →</a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <Reveal delay={0.1}>
                <div className="card p-8">
                  {sent ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={32} className="text-green-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                      <p className="text-gray-500 ">We'll get back to you within 24 hours. Check your inbox for a confirmation.</p>
                    </motion.div>
                  ) : (
                    <>
                      <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
                      <p className="text-gray-500  mb-8 text-sm">Fill out the form and we'll respond within one business day.</p>

                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-medium text-gray-700  mb-1.5">Full Name *</label>
                            <input
                              type="text"
                              required
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              placeholder="Ahmed Khan"
                              className="w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-white dark:bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700  mb-1.5">Email Address *</label>
                            <input
                              type="email"
                              required
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              placeholder="ahmed@company.com"
                              className="w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-white dark:bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-medium text-gray-700  mb-1.5">Phone Number</label>
                            <input
                              type="tel"
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              placeholder="+92 300 0000000"
                              className="w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-white dark:bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700  mb-1.5">Service Interested In</label>
                            <select
                              value={form.service}
                              onChange={(e) => setForm({ ...form, service: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-white dark:bg-gray-800 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                            >
                              <option value="">Select a service</option>
                              <option>SEO</option>
                              <option>Google Ads</option>
                              <option>Meta Ads</option>
                              <option>Social Media Marketing</option>
                              <option>Web Development</option>
                              <option>Branding</option>
                              <option>Full-Service Package</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700  mb-1.5">Monthly Budget</label>
                          <select
                            value={form.budget}
                            onChange={(e) => setForm({ ...form, budget: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-white dark:bg-gray-800 text-white focus:outline-none focus:border-primary transition-all"
                          >
                            <option value="">Select a budget range</option>
                            <option>Under $50,000</option>
                            <option>$50,000 – 100,000</option>
                            <option>$100,000 – 250,000</option>
                            <option>$250,000+</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700  mb-1.5">Message *</label>
                          <textarea
                            required
                            rows={5}
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            placeholder="Tell us about your business and goals..."
                            className="w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-white dark:bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                          />
                        </div>

                        <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-4">
                          Send Message <Send size={16} />
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

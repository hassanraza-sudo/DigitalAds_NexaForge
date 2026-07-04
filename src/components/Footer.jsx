import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send, ArrowRight } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "../data";

const SocialFb = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const SocialTw = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
const SocialIg = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
const SocialLi = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;

const footerLinks = {
  Services: [
    { label: "SEO", to: "/services#seo" },
    { label: "Google Ads", to: "/services#google-ads" },
    { label: "Meta Ads", to: "/services#meta-ads" },
    { label: "Web Development", to: "/services#web-development" },
    { label: "Social Media", to: "/services#social-media" },
    { label: "Branding", to: "/services#branding" },
  ],
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Portfolio", to: "/portfolio" },
    { label: "Pricing", to: "/pricing" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const handleSubscribe = (e) => { e.preventDefault(); if (email) { setSubmitted(true); setEmail(""); } };

  return (
    <footer className="bg-surface border-t border-white/[0.06]">
      {/* CTA Band */}
      <div className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 via-indigo-900/30 to-surface" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] blob-violet blur-3xl opacity-40" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="badge mb-6">Ready to scale?</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
            Let's Build Something <span className="gradient-text">Remarkable</span>
          </h2>
          <p className="text-gray-400 mb-10 text-lg max-w-xl mx-auto">
            Get a free digital growth audit — no pitch, no pressure. Just clarity on what's possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary flex items-center justify-center gap-2 py-3.5 px-8 text-base">
              Book Free Audit <ArrowRight size={16} />
            </Link>
            <Link to="/services" className="btn-outline flex items-center justify-center gap-2 py-3.5 px-8 text-base">
              Explore Services
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-16 border-t border-white/[0.06]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-white">Nexa<span className="gradient-text">Forge</span></span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              A global digital marketing agency built on data, creativity, and relentless execution. We help ambitious brands grow.
            </p>
            <div className="flex gap-2">
              {[SocialFb, SocialTw, SocialIg, SocialLi].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/5 border border-white/[0.08] flex items-center justify-center text-gray-500 hover:bg-violet-500/10 hover:text-violet-400 hover:border-violet-500/30 transition-all duration-200">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">{title}</h4>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-gray-500 hover:text-gray-300 text-sm transition-colors duration-200">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">Stay Sharp</h4>
            {submitted ? (
              <p className="text-violet-400 text-sm mb-6 flex items-center gap-2">
                <span className="glow-dot" /> You're subscribed!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="flex-1 bg-white/5 border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50 transition-colors"
                  />
                  <button type="submit" className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-500/20">
                    <Send size={14} className="text-white" />
                  </button>
                </div>
              </form>
            )}
            <div className="space-y-3 text-sm">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 text-gray-500 hover:text-gray-300 transition-colors">
                <Mail size={13} className="text-violet-400" /> {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2.5 text-gray-500 hover:text-gray-300 transition-colors">
                <Phone size={13} className="text-violet-400" /> {siteConfig.phone}
              </a>
              <div className="flex items-start gap-2.5 text-gray-500">
                <MapPin size={13} className="text-violet-400 mt-0.5 shrink-0" /> {siteConfig.address}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} NexaForge. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

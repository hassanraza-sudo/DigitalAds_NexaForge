import { motion } from "framer-motion";
import { Check, X, Star, ChevronDown, ChevronUp } from "lucide-react";
import * as Icons from "lucide-react";
import { useState } from "react";

// ─── Reveal Wrapper ─────────────────────────────────────
export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Section Header ──────────────────────────────────────
export function SectionHeader({ badge, title, subtitle, center = true }) {
  return (
    <div className={center ? "text-center mb-16" : "mb-12"}>
      {badge && (
        <Reveal>
          <span className="badge mb-5 inline-flex">{badge}</span>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2 className="section-title mb-4">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p className={`section-subtitle ${center ? "mx-auto" : ""}`}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

// ─── Service Card ────────────────────────────────────────
const colorMap = {
  blue:   { bg: "bg-blue-500/10",   text: "text-blue-400",   border: "group-hover:border-blue-500/30" },
  amber:  { bg: "bg-amber-500/10",  text: "text-amber-400",  border: "group-hover:border-amber-500/30" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "group-hover:border-purple-500/30" },
  pink:   { bg: "bg-pink-500/10",   text: "text-pink-400",   border: "group-hover:border-pink-500/30" },
  green:  { bg: "bg-green-500/10",  text: "text-green-400",  border: "group-hover:border-green-500/30" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "group-hover:border-orange-500/30" },
  teal:   { bg: "bg-teal-500/10",   text: "text-teal-400",   border: "group-hover:border-teal-500/30" },
  indigo: { bg: "bg-indigo-500/10", text: "text-indigo-400", border: "group-hover:border-indigo-500/30" },
};

export function ServiceCard({ service, index }) {
  const Icon = Icons[service.icon] || Icons.Zap;
  const c = colorMap[service.color] || colorMap.blue;

  return (
    <Reveal delay={index * 0.07}>
      <motion.div
        className={`group relative bg-white/[0.03] rounded-2xl border border-white/[0.06] p-6 h-full cursor-default overflow-hidden transition-all duration-300 hover:bg-white/[0.05] ${c.border} hover:-translate-y-1 hover:shadow-xl`}
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {/* subtle glow */}
        <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full ${c.bg} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${c.bg} group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={21} className={c.text} />
        </div>
        <h3 className="font-display font-bold text-white text-base mb-2">{service.title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{service.shortDesc}</p>
      </motion.div>
    </Reveal>
  );
}

// ─── Portfolio Card ──────────────────────────────────────
const bgColors = [
  "from-violet-600 to-indigo-700",
  "from-purple-600 to-pink-700",
  "from-amber-600 to-orange-700",
  "from-emerald-600 to-teal-700",
  "from-rose-600 to-pink-700",
  "from-cyan-600 to-blue-700",
];

export function PortfolioCard({ item, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <motion.div
        className="group overflow-hidden rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/20 hover:shadow-2xl hover:shadow-violet-500/5 transition-all duration-300 cursor-pointer"
        whileHover={{ y: -4 }}
      >
        <div className={`h-52 bg-gradient-to-br ${bgColors[index % bgColors.length]} relative overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white/10 text-9xl font-display font-black">{item.category[0]}</div>
          </div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 bg-white/10 backdrop-blur-sm text-white font-semibold px-5 py-2.5 rounded-xl text-sm border border-white/20">
              View Case Study
            </span>
          </div>
          <div className="absolute top-3 left-3">
            <span className="bg-black/30 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full border border-white/10">
              {item.category}
            </span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-display font-bold text-white mb-1">{item.title}</h3>
          <div className="flex items-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium px-2.5 py-1 rounded-full border border-emerald-500/20">
              📈 {item.result}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {item.tags.map((t) => (
              <span key={t} className="text-xs bg-white/5 text-gray-500 px-2.5 py-1 rounded-full border border-white/[0.06]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

// ─── Testimonial Card ────────────────────────────────────
export function TestimonialCard({ testimonial, index }) {
  const avatarColors = [
    "from-violet-600 to-indigo-700",
    "from-purple-600 to-pink-700",
    "from-amber-600 to-orange-700",
    "from-emerald-600 to-teal-700",
  ];
  return (
    <Reveal delay={index * 0.1}>
      <div className="card-glow h-full flex flex-col">
        <div className="flex gap-1 mb-4">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
          ))}
        </div>
        <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">"{testimonial.text}"</p>
        <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white font-bold text-xs`}>
            {testimonial.avatar}
          </div>
          <div>
            <div className="font-semibold text-white text-sm">{testimonial.name}</div>
            <div className="text-gray-500 text-xs">{testimonial.role}</div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ─── FAQ Accordion ───────────────────────────────────────
export function FAQAccordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <Reveal key={i} delay={i * 0.06}>
          <div className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
            open === i ? "border-violet-500/30 bg-violet-500/5" : "border-white/[0.06] bg-white/[0.02]"
          }`}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
            >
              <span className="font-semibold text-white pr-4">{item.q}</span>
              {open === i
                ? <ChevronUp size={17} className="text-violet-400 shrink-0" />
                : <ChevronDown size={17} className="text-gray-500 shrink-0" />}
            </button>
            <motion.div
              initial={false}
              animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{item.a}</div>
            </motion.div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

// ─── Pricing Card ────────────────────────────────────────
export function PricingCard({ plan, index }) {
  const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });
  return (
    <Reveal delay={index * 0.1}>
      <div className={`relative rounded-2xl p-8 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 ${
        plan.popular
          ? "bg-gradient-to-b from-violet-600/20 to-indigo-700/20 border-2 border-violet-500/50 shadow-2xl shadow-violet-500/20 scale-105"
          : "bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/20 hover:shadow-xl hover:shadow-violet-500/5"
      }`}>
        {plan.popular && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-xs font-bold px-5 py-1.5 rounded-full shadow-lg shadow-violet-500/30">
              MOST POPULAR
            </span>
          </div>
        )}
        <div className="mb-6">
          <h3 className="font-display font-bold text-white text-xl mb-1">{plan.name}</h3>
          <p className={`text-sm ${plan.popular ? "text-violet-300" : "text-gray-500"}`}>{plan.description}</p>
        </div>
        <div className="mb-8">
          <div className="flex items-baseline gap-1">
            <span className={`text-5xl font-display font-black ${plan.popular ? "text-white" : "text-white"}`}>
              {fmt.format(plan.price)}
            </span>
            <span className={`text-sm ${plan.popular ? "text-violet-300" : "text-gray-500"}`}>/{plan.period}</span>
          </div>
        </div>
        <ul className="space-y-3 flex-1 mb-8">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0 ${plan.popular ? "bg-violet-500/20" : "bg-white/5"}`}>
                <Check size={11} className={plan.popular ? "text-violet-300" : "text-gray-400"} />
              </div>
              <span className={`text-sm ${plan.popular ? "text-gray-200" : "text-gray-400"}`}>{f}</span>
            </li>
          ))}
          {plan.excluded?.map((f) => (
            <li key={f} className="flex items-start gap-2.5 opacity-40">
              <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0 bg-white/5">
                <X size={11} className="text-gray-500" />
              </div>
              <span className="text-sm text-gray-500">{f}</span>
            </li>
          ))}
        </ul>
        <button className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
          plan.popular
            ? "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:-translate-y-0.5"
            : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white hover:border-white/20"
        }`}>
          Get Started
        </button>
      </div>
    </Reveal>
  );
}

// ─── Blog Card ───────────────────────────────────────────
export function BlogCard({ post, index, featured = false }) {
  const categoryColors = {
    SEO: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    "Paid Ads": "bg-amber-500/10 text-amber-400 border-amber-500/20",
    "Case Study": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    "Web Design": "bg-purple-500/10 text-purple-400 border-purple-500/20",
    "Social Media": "bg-pink-500/10 text-pink-400 border-pink-500/20",
  };
  const catClass = categoryColors[post.category] || "bg-violet-500/10 text-violet-400 border-violet-500/20";

  return (
    <Reveal delay={index * 0.08}>
      <motion.div
        className={`group bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/20 rounded-2xl overflow-hidden cursor-pointer hover:bg-white/[0.05] transition-all duration-300 h-full flex flex-col ${featured ? "" : ""}`}
        whileHover={{ y: -3 }}
      >
        <div className={`${featured ? "h-48" : "h-36"} bg-gradient-to-br from-violet-900/40 to-indigo-900/40 relative overflow-hidden flex items-center justify-center`}>
          <div className="text-white/5 text-7xl font-display font-black">{post.category[0]}</div>
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-indigo-600/10" />
          <div className="absolute top-3 left-3">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${catClass} backdrop-blur-sm`}>
              {post.category}
            </span>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display font-bold text-white text-base mb-2 leading-snug group-hover:text-violet-300 transition-colors">
            {post.title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>
          <div className="flex items-center justify-between text-xs text-gray-600 pt-4 border-t border-white/[0.06]">
            <span>{post.author}</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

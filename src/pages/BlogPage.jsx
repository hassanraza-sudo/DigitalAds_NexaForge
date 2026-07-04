import { useState } from "react";
import { blogPosts } from "../data";
import { BlogCard, Reveal, SectionHeader } from "../components/UI";

const cats = ["All", "SEO", "Paid Ads", "Case Study", "Web Design", "Social Media"];

export default function BlogPage() {
  const [active, setActive] = useState("All");
  const featured = blogPosts.filter((p) => p.featured);
  const filtered = (active === "All" ? blogPosts : blogPosts.filter((p) => p.category === active));

  return (
    <>
      <section className="pt-32 pb-20 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <Reveal><span className="badge mb-4">Growth Insights</span></Reveal>
          <Reveal delay={0.1}><h1 className="text-5xl md:text-6xl font-bold text-white mb-6">The <span className="gradient-text">NexaForge</span> Blog</h1></Reveal>
          <Reveal delay={0.2}><p className="text-xl text-gray-400">Practical digital marketing insights from our team of specialists. No fluff, just what actually works.</p></Reveal>
        </div>
      </section>

      {/* Featured */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Featured" title="Must-Read Articles" center={false} />
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {featured.map((p, i) => <BlogCard key={p.id} post={p} index={i} featured />)}
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-10">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${active === c ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-400  hover:bg-gray-200"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => <BlogCard key={p.id} post={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-white/[0.02]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Reveal><h2 className="text-3xl font-bold text-white mb-3">Get Weekly Marketing Insights</h2></Reveal>
          <Reveal delay={0.1}><p className="text-gray-500  mb-8">Actionable tips, case studies, and strategies — delivered every Tuesday.</p></Reveal>
          <Reveal delay={0.2}>
            <div className="flex gap-3 max-w-md mx-auto">
              <input type="email" placeholder="Your email address" className="flex-1 px-4 py-3.5 rounded-xl border border-white/[0.08] bg-white dark:bg-gray-800 text-white focus:outline-none focus:border-primary" />
              <button className="btn-primary px-6 py-3.5 whitespace-nowrap">Subscribe</button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

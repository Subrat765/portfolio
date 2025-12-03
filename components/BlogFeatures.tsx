export default function BlogFeatures() {
  const features = [
    {
      title: "Real-Time Metrics & Monitoring",
      excerpt: "Learn how to build robust monitoring systems that catch issues before they impact users.",
      readTime: "8 min read",
      category: "Monitoring",
      date: "Dec 2024"
    },
    {
      title: "Optimizing BigQuery for Cost & Performance",
      excerpt: "Practical techniques to reduce BigQuery costs by 60% while improving query performance.",
      readTime: "12 min read",
      category: "Optimization",
      date: "Nov 2024"
    },
    {
      title: "Building Fault-Tolerant Data Pipelines",
      excerpt: "Design patterns and best practices for building resilient pipelines that handle failures gracefully.",
      readTime: "10 min read",
      category: "Architecture",
      date: "Oct 2024"
    },
  ];

  const categories = ["All", "Architecture", "Optimization", "Monitoring", "DevOps", "Performance"];

  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Technical Articles</h2>
          <p className="text-slate-400 mt-2">Deep-dives into data engineering challenges and solutions</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                cat === "All"
                  ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                  : "border border-slate-700 text-slate-300 hover:border-cyan-500 hover:text-cyan-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((article, idx) => (
            <a key={idx} href="/blog" className="glass card-hover p-6 rounded-xl block group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-full text-xs text-blue-300 font-medium">
                    {article.category}
                  </span>
                  <span className="text-xs text-slate-500">{article.date}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-300 group-hover:bg-clip-text transition">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 line-clamp-2">{article.excerpt}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                  <span className="text-xs text-slate-500">{article.readTime}</span>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

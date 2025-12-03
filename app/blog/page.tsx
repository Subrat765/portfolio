import BlogFeatures from "../../components/BlogFeatures";

export default function BlogPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold gradient-text">Blog</h1>
        <p className="text-lg text-slate-300">Data Engineering insights, architectural patterns, and technical deep-dives.</p>
      </div>
      
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-200">Featured Article</h2>
        <a href="/blog/pipeline-design" className="group block glass card-hover p-6 rounded-xl">
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-2 flex-1">
              <h3 className="text-2xl font-bold group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-300 group-hover:bg-clip-text transition">
                Pipeline Design Patterns
              </h3>
              <p className="text-slate-400 text-sm">December 4, 2025 • 15 min read</p>
            </div>
            <span className="text-3xl group-hover:scale-110 transition-transform">📐</span>
          </div>
          <p className="text-slate-300 group-hover:text-slate-200 transition">
            A comprehensive guide to building scalable, maintainable data pipelines with separation of concerns, fault tolerance, and observability.
          </p>
          <div className="mt-4 flex items-center text-blue-400 group-hover:text-cyan-300 transition gap-2">
            <span>Read article</span>
            <span className="group-hover:translate-x-2 transition-transform">→</span>
          </div>
        </a>
      </section>

      <BlogFeatures />
    </div>
  );
}

export default function OpenSource() {
  const projects = [
    {
      name: "DataPipeline Framework",
      description: "Open-source Python library for building scalable data pipelines",
      stars: "2.5k",
      language: "Python",
      highlights: ["Used by 50+ companies", "MIT License"]
    },
    {
      name: "Spark Query Optimizer",
      description: "Advanced query optimization tool for Apache Spark",
      stars: "1.8k",
      language: "Scala",
      highlights: ["Performance improvement", "Production-ready"]
    },
    {
      name: "Delta Lake Utilities",
      description: "Collection of utilities for Delta Lake data management",
      stars: "1.2k",
      language: "Python",
      highlights: ["100+ GitHub forks", "Active maintenance"]
    }
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Open Source Contributions</h2>
          <p className="text-slate-400 mt-2">Sharing knowledge with the data engineering community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="glass card-hover p-6 rounded-xl">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{proj.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{proj.language}</p>
                </div>
                <span className="text-2xl">⭐</span>
              </div>
              <p className="text-slate-300 text-sm mb-4">{proj.description}</p>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-700">
                <span className="text-xl font-bold text-cyan-300">{proj.stars}</span>
                <span className="text-xs text-slate-400">GitHub stars</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {proj.highlights.map((h) => (
                  <span key={h} className="px-2 py-1 bg-blue-500/20 border border-blue-500/50 rounded text-xs text-blue-300">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

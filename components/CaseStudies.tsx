import Link from "next/link";

export default function CaseStudies() {
  const studies = [
    {
      title: "Scaled Data Pipeline from 1M to 1B Events/Day",
      metric: "80% latency reduction",
      challenge: "Legacy system bottlenecked at 1M events/day, causing data delays",
      solution: "Redesigned architecture with Kafka partitioning, Spark optimization, and Delta Lake",
      results: ["1B events/day processing capacity", "Sub-second latency", "99.95% uptime", "$2M infrastructure savings"],
      icon: "📈"
    },
    {
      title: "Real-Time Analytics Platform",
      metric: "10x faster queries",
      challenge: "Analysts waiting 30+ minutes for daily reports",
      solution: "Built real-time data lakehouse with streaming pipelines and optimized warehouse schema",
      results: ["Real-time dashboards (<5s refresh)", "Reduced query time by 85%", "500+ daily active users", "Self-service analytics adoption 90%"],
      icon: "⚡"
    },
    {
      title: "Data Governance & Quality Framework",
      metric: "99.9% data accuracy",
      challenge: "Lack of data validation causing 15% erroneous insights monthly",
      solution: "Implemented Great Expectations, dbt tests, and automated data quality checks",
      results: ["100% test coverage on critical tables", "Data quality score: 99.9%", "Incident response time: 95% reduction", "Trust score improved to 98%"],
      icon: "🛡️"
    }
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Impact & Case Studies</h2>
          <p className="text-slate-400 mt-2">Measurable results from real-world implementations</p>
        </div>

        <div className="space-y-6">
          {studies.map((study, idx) => (
            <div key={idx} className="glass p-6 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 transition">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-2xl font-bold text-cyan-300">{study.metric}</p>
                  <p className="text-xs text-slate-400">Key Achievement</p>
                </div>
                <div className="sm:col-span-2 flex items-start gap-3">
                  <span className="text-3xl">{study.icon}</span>
                  <h3 className="text-lg font-bold text-white">{study.title}</h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Challenge</p>
                  <p className="text-sm text-slate-300">{study.challenge}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Solution</p>
                  <p className="text-sm text-slate-300">{study.solution}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-2">Results</p>
                  <ul className="text-sm text-slate-300 space-y-1">
                    {study.results.slice(0, 2).map((result) => (
                      <li key={result} className="flex gap-2">
                        <span className="text-cyan-400">✓</span>
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

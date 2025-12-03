export default function Experience() {
  const experiences = [
    {
      title: "Senior Data Engineer",
      company: "Tech Corp",
      duration: "2022 - Present",
      description: "Led data infrastructure for 100M+ events/day. Built real-time pipelines reducing latency by 80%.",
      highlights: ["Kafka", "Spark", "BigQuery", "Airflow"],
      icon: "🚀"
    },
    {
      title: "Data Engineer",
      company: "StartUp Inc",
      duration: "2021 - 2022",
      description: "Architected data lakehouse processing 50TB+ of data. Implemented 99.9% uptime SLA.",
      highlights: ["Delta Lake", "Python", "AWS", "DBT"],
      icon: "⚡"
    },
    {
      title: "Analytics Engineer",
      company: "Analytics Co",
      duration: "2019 - 2021",
      description: "Built analytics infrastructure serving 500+ stakeholders. Reduced query time by 70%.",
      highlights: ["SQL", "BigQuery", "Looker", "Python"],
      icon: "📊"
    }
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Professional Experience</h2>
          <p className="text-slate-400 mt-2">Building production systems at scale</p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div key={idx} className="glass card-hover p-6 rounded-xl relative">
              <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-cyan-500 rounded-l-xl"></div>
              
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{exp.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                      <p className="text-sm text-blue-300">{exp.company}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">{exp.duration}</p>
                  <p className="text-slate-300 mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-slate-800/50 border border-slate-700 rounded-full text-xs text-cyan-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

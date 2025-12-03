export default function Skills() {
  const groups = [
    { title: "Core Engineering", items: ["Python", "SQL", "Data Modeling", "DSA"], icon: "⚙️" },
    { title: "Orchestration", items: ["Airflow", "Prefect", "DBT"], icon: "🎼" },
    { title: "Distributed Systems", items: ["Spark", "Kafka", "Delta Lake"], icon: "⚡" },
    { title: "Infrastructure", items: ["Docker", "Kubernetes", "Terraform", "Linux", "CI/CD"], icon: "🏗️" },
    { title: "Cloud Platforms", items: ["AWS", "GCP", "Azure"], icon: "☁️" },
    { title: "Observability", items: ["Great Expectations", "OpenMetadata", "Prometheus"], icon: "📊" },
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Skills & Expertise</h2>
          <p className="text-slate-400 mt-2">Technologies and tools I work with</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((g) => (
            <div
              key={g.title}
              className="glass card-hover p-6 rounded-xl"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="text-2xl">{g.icon}</span>
                <h3 className="text-lg font-semibold text-blue-300">{g.title}</h3>
              </div>
              <ul className="text-slate-300 space-y-2">
                {g.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Certifications() {
  const certs = [
    { name: "Google Cloud Professional Data Engineer", issuer: "Google Cloud", year: "2024", icon: "🔵" },
    { name: "AWS Certified Data Analytics - Specialty", issuer: "Amazon Web Services", year: "2024", icon: "🟠" },
    { name: "dbt Analytics Engineer Certification", issuer: "dbt Labs", year: "2023", icon: "🟣" },
    { name: "Apache Spark Developer Certification", issuer: "Databricks", year: "2023", icon: "🔴" },
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Certifications & Credentials</h2>
          <p className="text-slate-400 mt-2">Industry-recognized expertise</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certs.map((cert, idx) => (
            <div key={idx} className="glass p-4 rounded-lg flex items-center gap-4 hover:border-cyan-500/50 transition border border-slate-700/50">
              <span className="text-3xl">{cert.icon}</span>
              <div>
                <h3 className="font-semibold text-white">{cert.name}</h3>
                <p className="text-xs text-slate-400">{cert.issuer} • {cert.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

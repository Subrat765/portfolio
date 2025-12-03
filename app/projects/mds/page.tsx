import Link from "next/link";

export default function Page() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/50 text-sm text-blue-300 font-medium">
          📊 Modern Data Stack
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold gradient-text">Modern Data Stack Pipeline</h1>
        <p className="text-lg text-slate-300">
          BigQuery + DBT + Airflow with CI/CD and automated data quality
        </p>
      </div>

      <div className="glass p-8 rounded-xl space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-blue-300 mb-4">Modeling Strategy</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-cyan-400 pl-4">
              <h3 className="font-semibold text-cyan-300 mb-1">Staging Layer</h3>
              <p className="text-sm text-slate-300">1:1 mapping from source systems with minimal transformation</p>
            </div>
            <div className="border-l-4 border-cyan-400 pl-4">
              <h3 className="font-semibold text-cyan-300 mb-1">Intermediate Layer</h3>
              <p className="text-sm text-slate-300">Business logic and complex transformations</p>
            </div>
            <div className="border-l-4 border-cyan-400 pl-4">
              <h3 className="font-semibold text-cyan-300 mb-1">Marts Layer</h3>
              <p className="text-sm text-slate-300">Aggregated tables optimized for analytics</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-300 mb-4">Tech Stack</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {["BigQuery", "DBT", "Airflow", "GitHub Actions", "Great Expectations", "Looker", "Terraform", "Python"].map((tech) => (
              <div key={tech} className="bg-slate-800 p-4 rounded-lg text-center text-sm font-medium text-slate-200">
                {tech}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-300 mb-4">Quality Assurance</h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex gap-3">
              <span className="text-cyan-400">✓</span>
              <span>Automated data quality checks with Great Expectations</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400">✓</span>
              <span>dbt tests for referential integrity and uniqueness</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400">✓</span>
              <span>CI/CD pipeline with GitHub Actions</span>
            </li>
          </ul>
        </section>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/" className="px-6 py-3 border border-slate-600 rounded-lg font-semibold hover:border-blue-400 hover:text-blue-400 transition text-center">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

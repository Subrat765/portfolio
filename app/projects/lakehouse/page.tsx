import Link from "next/link";

export default function Page() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/50 text-sm text-blue-300 font-medium">
          🏗️ Data Architecture
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold gradient-text">API Data Lakehouse</h1>
        <p className="text-lg text-slate-300">
          FastAPI endpoints → Spark jobs → Delta Lake → Airflow orchestration
        </p>
      </div>

      <div className="glass p-8 rounded-xl space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-blue-300 mb-4">API Design</h2>
          <div className="space-y-4">
            <p className="text-slate-300">
              RESTful endpoints with clean naming conventions and stateless request/response patterns. Authentication via OAuth2 tokens.
            </p>
            <div className="bg-slate-800/50 p-4 rounded border border-slate-700 font-mono text-sm text-cyan-300">
              <div>POST /api/v1/ingest</div>
              <div>GET /api/v1/data/{`{table_id}`}</div>
              <div>PUT /api/v1/jobs/{`{job_id}`}/retry</div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-300 mb-4">Data Flow</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 h-1 rounded"></div>
              <span className="text-slate-300 min-w-fit">FastAPI Ingestion</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-300 min-w-fit">Processing:</span>
              <div className="flex-1 bg-gradient-to-r from-cyan-500 to-slate-400 h-1 rounded"></div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-gradient-to-r from-slate-400 to-blue-500 h-1 rounded"></div>
              <span className="text-slate-300 min-w-fit">Delta Lake Storage</span>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-300 mb-4">Architecture Components</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-slate-700 p-4 rounded-lg">
              <h3 className="font-semibold text-cyan-300 mb-2">FastAPI Server</h3>
              <p className="text-sm text-slate-300">High-performance async API with automatic OpenAPI documentation</p>
            </div>
            <div className="border border-slate-700 p-4 rounded-lg">
              <h3 className="font-semibold text-cyan-300 mb-2">Spark Executor</h3>
              <p className="text-sm text-slate-300">Distributed data processing with dynamic task scheduling</p>
            </div>
            <div className="border border-slate-700 p-4 rounded-lg">
              <h3 className="font-semibold text-cyan-300 mb-2">Delta Lake</h3>
              <p className="text-sm text-slate-300">ACID transactions and time-travel for data reliability</p>
            </div>
            <div className="border border-slate-700 p-4 rounded-lg">
              <h3 className="font-semibold text-cyan-300 mb-2">Airflow Orchestration</h3>
              <p className="text-sm text-slate-300">Workflow scheduling with dependency management</p>
            </div>
          </div>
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

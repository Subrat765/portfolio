import Link from "next/link";

export default function Page() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/50 text-sm text-blue-300 font-medium">
          ⚡ Real-Time Systems
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold gradient-text">Real-Time Data Pipeline</h1>
        <p className="text-lg text-slate-300">
          Kafka ingestion → Spark Streaming processing → Delta Lake → Airflow scheduling
        </p>
      </div>

      <div className="glass p-8 rounded-xl space-y-6">
        <section>
          <h2 className="text-2xl font-bold text-blue-300 mb-4">Architecture</h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex gap-3">
              <span className="text-cyan-400">▸</span>
              <span><strong>Kafka:</strong> High-throughput message ingestion with partitioning</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400">▸</span>
              <span><strong>Spark Streaming:</strong> Micro-batch transformations with state management</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400">▸</span>
              <span><strong>Delta Lake:</strong> Bronze/Silver/Gold medallion architecture with ACID</span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyan-400">▸</span>
              <span><strong>Airflow DAGs:</strong> Workflow orchestration, monitoring, and alerting</span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-300 mb-4">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-slate-700 p-4 rounded-lg">
              <h3 className="font-semibold text-cyan-300 mb-2">Performance</h3>
              <p className="text-sm text-slate-300">Sub-second latency with auto-scaling</p>
            </div>
            <div className="border border-slate-700 p-4 rounded-lg">
              <h3 className="font-semibold text-cyan-300 mb-2">Monitoring</h3>
              <p className="text-sm text-slate-300">Real-time metrics and alerting</p>
            </div>
            <div className="border border-slate-700 p-4 rounded-lg">
              <h3 className="font-semibold text-cyan-300 mb-2">Reliability</h3>
              <p className="text-sm text-slate-300">Fault tolerance with exactly-once semantics</p>
            </div>
            <div className="border border-slate-700 p-4 rounded-lg">
              <h3 className="font-semibold text-cyan-300 mb-2">Scalability</h3>
              <p className="text-sm text-slate-300">Horizontal scaling with partitioning</p>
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

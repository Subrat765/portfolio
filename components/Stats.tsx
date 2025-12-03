export default function Stats() {
  const stats = [
    { label: "Events/Day Processed", value: "1B+", icon: "📊", description: "Real-time data processing scale" },
    { label: "Servers Managed", value: "500+", icon: "🖥️", description: "Infrastructure at scale" },
    { label: "Engineers Led", value: "15+", icon: "👥", description: "Team leadership experience" },
    { label: "Cost Saved", value: "$2M+", icon: "💰", description: "Annual infrastructure savings" },
    { label: "Uptime SLA", value: "99.95%", icon: "✅", description: "Production reliability" },
    { label: "Query Speed Improvement", value: "10x", icon: "⚡", description: "Performance optimization" },
  ];

  return (
    <section className="py-12 sm:py-20 border-t border-b border-slate-800/50">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">By The Numbers</h2>
          <p className="text-slate-400 mt-2">Quantified impact and scale</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass card-hover p-6 rounded-xl">
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{stat.icon}</span>
              </div>
              <p className="text-3xl sm:text-4xl font-bold text-cyan-300 mb-2">{stat.value}</p>
              <h3 className="font-semibold text-white mb-1">{stat.label}</h3>
              <p className="text-sm text-slate-400">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

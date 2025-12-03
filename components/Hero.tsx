export default function Hero() {
  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-6 sm:space-y-8">
        <div className="space-y-2">
          <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/50 text-xs sm:text-sm text-blue-300 font-medium">
            ✨ Data Engineer
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight gradient-text">
            Building Scalable Data Systems
          </h1>
        </div>
        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
          Crafting production-grade data pipelines, real-time streaming architectures, and AI-ready infrastructure. Specializing in modern data stacks with Apache Spark, Kafka, and cloud platforms.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition text-center">
            View My Work
          </a>
          <a href="#contact" className="px-8 py-3 border border-slate-600 rounded-lg font-semibold hover:border-blue-400 hover:text-blue-400 transition text-center">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}

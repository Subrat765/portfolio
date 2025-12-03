export default function Publications() {
  const publications = [
    {
      title: "Designing Scalable Data Architectures at 1B Events/Day",
      publication: "Data Engineering Weekly",
      date: "Nov 2024",
      views: "15.2k",
      icon: "📰"
    },
    {
      title: "Real-Time Analytics: From Theory to Production",
      publication: "Medium",
      date: "Sep 2024",
      views: "8.9k",
      icon: "📝"
    },
    {
      title: "Cost Optimization in Cloud Data Warehouses",
      publication: "InfoQ",
      date: "Aug 2024",
      views: "12.1k",
      icon: "💰"
    },
    {
      title: "Apache Spark Best Practices for Production",
      publication: "DZone",
      date: "Jul 2024",
      views: "6.7k",
      icon: "⚙️"
    }
  ];

  const speaking = [
    { event: "Data Engineering Summit 2024", topic: "Building Real-Time Data Systems", date: "Oct 2024" },
    { event: "PyCon India 2024", topic: "Scaling Python Data Pipelines", date: "Sep 2024" },
    { event: "Kafka Summit Asia", topic: "Event Streaming at Scale", date: "Jul 2024" },
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-12">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Publications & Speaking</h2>
          <p className="text-slate-400 mt-2">Thought leadership in data engineering</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Publications */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-blue-300">Published Articles</h3>
            <div className="space-y-3">
              {publications.map((pub, idx) => (
                <a key={idx} href="#" className="glass card-hover p-4 rounded-lg block">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{pub.icon}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-white text-sm leading-tight">{pub.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">{pub.publication}</p>
                      <div className="flex gap-3 mt-2 text-xs text-slate-500">
                        <span>{pub.date}</span>
                        <span>•</span>
                        <span className="text-cyan-400">{pub.views} views</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Speaking */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-blue-300">Speaking Engagements</h3>
            <div className="space-y-3">
              {speaking.map((event, idx) => (
                <div key={idx} className="glass p-4 rounded-lg border-l-4 border-cyan-500">
                  <h4 className="font-semibold text-white text-sm">{event.event}</h4>
                  <p className="text-slate-300 text-sm mt-1">"{event.topic}"</p>
                  <p className="text-xs text-slate-400 mt-2">{event.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

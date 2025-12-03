export default function Testimonials() {
  const testimonials = [
    {
      text: "Subrat transformed our data infrastructure completely. What was taking days now happens in hours. His attention to detail and architectural thinking is world-class.",
      author: "Sarah Chen",
      role: "VP Engineering",
      company: "Tech Corp",
      avatar: "👨‍💼"
    },
    {
      text: "The best data engineer I've worked with. He not only solves problems but teaches the team and thinks about scalability from day one.",
      author: "Michael Rodriguez",
      role: "CTO",
      company: "StartUp Inc",
      avatar: "👩‍💼"
    },
    {
      text: "Delivered a complex data lakehouse project 3 weeks ahead of schedule with 40% lower costs. Exceptional technical and communication skills.",
      author: "Priya Sharma",
      role: "Director of Analytics",
      company: "Analytics Co",
      avatar: "👨‍💼"
    }
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Testimonials</h2>
          <p className="text-slate-400 mt-2">What colleagues and leaders say</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="glass card-hover p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 text-6xl opacity-10">❝</div>
              
              <p className="text-slate-300 mb-4 relative z-10 italic">{testimonial.text}</p>
              
              <div className="flex items-center gap-3 pt-4 border-t border-slate-700">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-semibold text-white text-sm">{testimonial.author}</p>
                  <p className="text-xs text-slate-400">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

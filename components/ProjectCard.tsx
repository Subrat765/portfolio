interface CardProps {
  title: string;
  desc: string;
  link: string;
  icon?: string;
}

export default function ProjectCard({ title, desc, link, icon = "📦" }: CardProps) {
  return (
    <a
      href={link}
      className="group block glass card-hover p-6 rounded-xl"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{icon}</span>
        <span className="text-xs bg-gradient-to-r from-blue-500 to-cyan-500 px-2 py-1 rounded text-white">
          Featured
        </span>
      </div>
      <h3 className="text-2xl sm:text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-300 group-hover:bg-clip-text transition">
        {title}
      </h3>
      <p className="mt-3 text-slate-300 text-sm sm:text-base group-hover:text-slate-200 transition leading-relaxed">
        {desc}
      </p>
      <div className="mt-4 flex items-center text-blue-400 group-hover:text-cyan-300 transition gap-2">
        <span>Learn more</span>
        <span className="group-hover:translate-x-2 transition-transform">→</span>
      </div>
    </a>
  );
}

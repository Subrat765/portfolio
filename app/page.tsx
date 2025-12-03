import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Stats from "../components/Stats";
import CaseStudies from "../components/CaseStudies";
import ProjectCard from "../components/ProjectCard";
import Certifications from "../components/Certifications";
import OpenSource from "../components/OpenSource";
import Publications from "../components/Publications";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      <Skills />
      <Stats />
      <Experience />
      <CaseStudies />

      <section id="projects" className="py-12 sm:py-20">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Featured Projects</h2>
            <p className="text-slate-400 mt-2">Production-grade data systems I have built</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProjectCard
              icon="⚡"
              title="Real-Time Data Pipeline"
              desc="Kafka + Spark Streaming + Airflow with full monitoring, autoscaling, and sub-second latency."
              link="/projects/realtime"
            />
            <ProjectCard
              icon="📊"
              title="Modern Data Stack Pipeline"
              desc="BigQuery + DBT + Airflow orchestration with CI/CD, automated data quality, and lineage tracking."
              link="/projects/mds"
            />
            <ProjectCard
              icon="🏗️"
              title="API Data Lakehouse"
              desc="FastAPI + Airflow + Spark + Delta for scalable, API-first data serving with ACID transactions."
              link="/projects/lakehouse"
            />
          </div>
        </div>
      </section>

      <Certifications />
      <OpenSource />
      <Publications />
      <Testimonials />
      <Newsletter />

      <section id="contact" className="py-12 sm:py-20 border-t border-slate-800/50">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Get in Touch</h2>
          <p className="text-slate-300 mt-4 text-lg">
            Have a project in mind or want to discuss data engineering? I would love to hear from you.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href="mailto:subrat@example.com" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition text-center">
              Send Email
            </a>
            <a href="#" className="px-8 py-3 border border-slate-600 rounded-lg font-semibold hover:border-blue-400 hover:text-blue-400 transition text-center">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

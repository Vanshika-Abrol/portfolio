const projects = [
  {
    title: "Cinnamon360",
    category: "AI-Powered Enterprise Automation",
    description:
      "AI-powered automation platform supporting Web, API, Screen and Database testing with Selenium integration, AI-based log summarization and BDD scenario generation.",
    technologies: ["Java", "Spring Boot", "JSP", "MySQL", "Selenium", "AI"],
  },
  {
    title: "POS Monitoring Dashboard",
    category: "Enterprise Monitoring",
    description:
      "Real-time monitoring platform for tracking POS infrastructure, device health, store activity and system performance across multiple retail locations.",
    technologies: ["Spring Boot", "Next.js", "MySQL", "MongoDB", "DB2"],
  },
  {
    title: "TD School / TD Teacher",
    category: "Education Platform",
    description:
      "Cross-platform education applications with APIs for student records, attendance, communication and administrative operations.",
    technologies: ["Spring Boot", "React Native", "MySQL"],
  },
  {
    title: "HOSPIZO",
    category: "Healthcare Platform",
    description:
      "Healthcare application supporting patient vitals, medication tracking, notifications and operational monitoring.",
    technologies: ["Spring Boot", "React Native", "MySQL"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-black px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Projects
        </p>

        <h2 className="mt-3 text-4xl font-bold text-white">
          Things I&apos;ve Built
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40"
            >
              <span className="text-sm text-cyan-400">
                0{index + 1} / {project.category}
              </span>

              <h3 className="mt-4 text-3xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
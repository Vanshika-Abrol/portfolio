const skills = [
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "Microservices", "REST APIs", "JSP"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Mobile",
    items: ["React Native", "Android", "Cross-platform Apps"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "DB2", "SQL Server", "Firebase"],
  },
  {
    title: "Automation & AI",
    items: ["Selenium", "Sikuli", "API Testing", "AI Automation"],
  },
  {
    title: "Tools",
    items: ["Git", "Maven", "Postman", "IntelliJ IDEA", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-black px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Technical Skills
        </p>

        <h2 className="mt-3 text-4xl font-bold text-white">
          My Technology Stack
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <h3 className="text-xl font-semibold text-white">
                {skill.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-gray-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
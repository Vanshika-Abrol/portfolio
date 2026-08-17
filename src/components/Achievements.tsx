const achievements = [
  {
    year: "2026",
    title: "Tech Mahindra CAX Studio",
    description:
      "Represented Trandata Technology Solution at the inauguration of Tech Mahindra's Agentic Experience Studio (CAX Studio) in Hyderabad, showcasing the AI-powered automation platform Cinnamon360 to industry leaders, customers and stakeholders.",
  },
  {
    year: "2024",
    title: "Hackathon Judge — DAV College",
    description:
      "Represented my company as a judge at the Hackathon 2024 organized by DAV College, Amritsar, evaluating student projects and providing technical feedback. Received a memento in recognition of the contribution.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="bg-black px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Achievements
        </p>

        <h2 className="mt-3 text-4xl font-bold text-white">
          Beyond the Code
        </h2>

        <div className="mt-12 space-y-6">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
            >
              <span className="text-sm font-medium text-cyan-400">
                {achievement.year}
              </span>

              <h3 className="mt-2 text-2xl font-bold text-white">
                {achievement.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
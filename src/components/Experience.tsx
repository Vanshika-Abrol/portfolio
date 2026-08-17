export default function Experience() {
  return (
    <section id="experience" className="bg-black px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Experience
        </p>

        <h2 className="mt-3 text-4xl font-bold text-white">
          Professional Journey
        </h2>

        <div className="mt-12 border-l border-white/10 pl-8">
          <div className="relative">
            <div className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.6)]" />

            <p className="text-sm text-cyan-400">
              Nov 2023 — July 2026
            </p>

            <h3 className="mt-2 text-2xl font-bold text-white">
              System Engineer
            </h3>

            <p className="mt-1 text-gray-400">
              Trandata Technology Solution Pvt. Ltd.
            </p>

            <div className="mt-6 space-y-3 text-gray-400">
              <p>
                • Developed scalable backend services using Java, Spring Boot
                and Microservices architecture.
              </p>

              <p>
                • Designed RESTful APIs integrating MySQL, MongoDB and DB2.
              </p>

              <p>
                • Implemented OAuth 2.0 and JWT-based authentication and
                authorization.
              </p>

              <p>
                • Worked with React, Next.js and JSP for enterprise
                applications.
              </p>

              <p>
                • Optimized SQL queries, indexing, caching and backend service
                performance.
              </p>

              <p>
                • Integrated third-party APIs and internal microservices to
                automate business processes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
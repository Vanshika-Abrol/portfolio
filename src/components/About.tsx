export default function About() {
  return (
    <section id="about" className="bg-black px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          About Me
        </p>

        <h2 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Building software that solves real problems.
        </h2>

        <p className="mt-8 text-lg leading-8 text-gray-400">
          Full Stack Software Engineer with 2.5+ years of hands-on experience
          building scalable enterprise applications, automation platforms,
          web applications, and mobile solutions.
        </p>

        <p className="mt-5 text-lg leading-8 text-gray-400">
          My primary focus is backend engineering with Java and Spring Boot,
          while also working across React, Next.js, React Native, databases,
          automation, and AI-powered solutions.
        </p>
      </div>
    </section>
  );
}
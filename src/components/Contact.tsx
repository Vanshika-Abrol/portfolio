import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="bg-black px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Contact
        </p>

        <h2 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Let&apos;s build something great.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          I&apos;m open to opportunities involving backend engineering,
          full-stack development, automation and AI-powered applications.
        </p>

        <div className="mt-10 flex justify-center gap-6">
          {/* Email */}
          <a
            href="mailto:vanshikaabrol123@gmail.com"
            className="rounded-full border border-white/10 p-4 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
            aria-label="Email"
          >
            <FaEnvelope size={22} />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Vanshika-Abrol"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-4 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/vanshika-abrol/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-4 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
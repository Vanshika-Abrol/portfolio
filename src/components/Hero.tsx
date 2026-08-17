"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
} from "react-icons/fa";

import TechOrbit from "./3d/TechOrbit";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black px-6">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-[150px]" />

        <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-blue-600/5 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-cyan-400"
          >
            Full Stack Software Engineer
          </motion.p>

          <h1 className="text-6xl font-bold leading-[0.95] tracking-tight text-white md:text-8xl">

            Vanshika

            <br />

            <span className="bg-gradient-to-r from-gray-300 via-white to-gray-500 bg-clip-text text-transparent">
              Abrol
            </span>

          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            I build scalable enterprise applications, backend systems,
            automation platforms and modern web & mobile experiences.
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Java • Spring Boot • React • Next.js • .NET • AI Automation
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="rounded-full bg-cyan-400 px-7 py-3.5 font-semibold text-black shadow-[0_0_30px_rgba(34,211,238,0.2)] transition hover:bg-cyan-300"
            >
              View My Work
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-xl transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Let's Connect
            </motion.a>

          </div>

          {/* Social */}
          <div className="mt-9 flex items-center gap-6">

            <a
              href="https://github.com/Vanshika-Abrol"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 transition hover:scale-110 hover:text-white"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/vanshika-abrol/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 transition hover:scale-110 hover:text-cyan-400"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href="mailto:vanshikaabrol123@gmail.com"
              className="text-gray-500 transition hover:scale-110 hover:text-cyan-400"
            >
              <FaEnvelope size={22} />
            </a>

            <div className="h-px w-20 bg-white/10" />

            <span className="text-xs uppercase tracking-[0.25em] text-gray-600">
              Available for opportunities
            </span>

          </div>

        </motion.div>

        {/* RIGHT — CINEMATIC TECHNOLOGY SCENE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.4,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="relative flex items-center justify-center"
        >
          <TechOrbit />
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-gray-600 transition hover:text-cyan-400"
      >
        <FaArrowDown size={18} />
      </motion.a>

    </section>
  );
}
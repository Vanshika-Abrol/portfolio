"use client";

import { motion } from "framer-motion";
import {
    SiSpringboot,
    SiReact,
    SiNextdotjs,
    SiJavascript,
    SiTypescript,
    SiMongodb,
    SiMysql,
    SiGit,
    SiSelenium,
    SiDotnet,
    SiDocker
} from "react-icons/si";

const technologies = [
    {
        name: "Java",
        icon: () => <span className="text-sm font-bold tracking-tight">JAVA</span>,
        left: "50%",
        top: "5%",
        delay: 0,
    },
    {
        name: "Spring Boot",
        icon: SiSpringboot,
        left: "72%",
        top: "14%",
        delay: 0.4,
    },
    {
        name: "Docker",
        icon: SiDocker,
        left: "88%",
        top: "30%",
        delay: 0.8,
    },
    {
        name: "Next.js",
        icon: SiNextdotjs,
        left: "92%",
        top: "52%",
        delay: 1.2,
    },
    {
        name: ".NET",
        icon: SiDotnet,
        left: "82%",
        top: "76%",
        delay: 1.6,
    },
    {
        name: "TypeScript",
        icon: SiTypescript,
        left: "62%",
        top: "92%",
        delay: 2,
    },
    {
        name: "MySQL",
        icon: SiMysql,
        left: "38%",
        top: "92%",
        delay: 2.4,
    },
    {
        name: "JavaScript",
        icon: SiJavascript,
        left: "18%",
        top: "76%",
        delay: 2.8,
    },
    {
        name: "React",
        icon: SiReact,
        left: "8%",
        top: "52%",
        delay: 3.2,
    },
    {
        name: "Selenium",
        icon: SiSelenium,
        left: "12%",
        top: "30%",
        delay: 3.6,
    },
    {
        name: "Git",
        icon: SiGit,
        left: "28%",
        top: "14%",
        delay: 4,
    },
    {
        name: "MongoDB",
        icon: SiMongodb,
        left: "50%",
        top: "18%",
        delay: 4.4,
    },
];

export default function TechOrbit() {
    return (
        <div className="relative h-[600px] w-full max-w-[650px]">

            {/* Cinematic glow */}
            <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />

            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[80px]" />

            {/* Orbit rings */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute left-1/2 top-1/2 h-[470px] w-[470px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10"
            />

            <motion.div
                animate={{ rotate: -360 }}
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute left-1/2 top-1/2 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
            />

            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10"
            />

            {/* Central profile */}
            <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            >
                <div className="relative">

                    {/* Outer glow */}
                    <div className="absolute -inset-8 rounded-full bg-cyan-400/10 blur-2xl" />

                    {/* Profile container */}
                    <div className="relative flex h-[260px] w-[260px] items-center justify-center overflow-hidden rounded-full border border-cyan-300/20 bg-gradient-to-b from-cyan-400/10 to-black shadow-[0_0_80px_rgba(34,211,238,0.15)]">

                        {/* Replace this with your actual photo */}
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500/20 via-black to-blue-600/20">
                            <span className="text-7xl font-bold text-white">
                                VA
                            </span>
                        </div>

                    </div>

                    {/* Bottom label */}
                    <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-400/20 bg-black/80 px-5 py-2 text-xs tracking-[0.25em] text-cyan-300 backdrop-blur-xl">
                        SOFTWARE ENGINEER
                    </div>
                </div>
            </motion.div>

            {/* Technology icons */}
            {/* Technology icons */}
            {technologies.map((tech) => {
                const Icon = tech.icon;

                return (
                    <motion.div
                        key={tech.name}
                        initial={{
                            opacity: 0,
                            scale: 0,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            delay: tech.delay,
                            duration: 0.7,
                            type: "spring",
                        }}
                        className="absolute z-30"
                        style={{
                            left: tech.left,
                            top: tech.top,
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        <motion.div
                            animate={{
                                y: [0, -12, 0],
                                rotate: [-2, 2, -2],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                delay: tech.delay,
                                ease: "easeInOut",
                            }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-xl opacity-0 transition duration-300 group-hover:opacity-100" />

                            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-black/60 text-white shadow-2xl backdrop-blur-xl transition duration-300 group-hover:-translate-y-2 group-hover:border-cyan-400/50 group-hover:text-cyan-300">
                                <Icon size={30} />
                            </div>

                            <div className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-black/80 px-2 py-1 text-[10px] text-gray-400 opacity-0 transition group-hover:opacity-100">
                                {tech.name}
                            </div>
                        </motion.div>
                    </motion.div>
                );
            })}

            {/* Particles */}
            {Array.from({ length: 25 }).map((_, index) => (
                <motion.div
                    key={index}
                    className="absolute h-1 w-1 rounded-full bg-cyan-300"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        opacity: [0.1, 0.8, 0.1],
                        scale: [0.5, 1.5, 0.5],
                    }}
                    transition={{
                        duration: 2 + Math.random() * 3,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                    }}
                />
            ))}
        </div>
    );
}
import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import project1 from "../assets/Portfolio.png";
import project2 from "../assets/QUICK-AI.png";
import project3 from "../assets/DCIM.png";

const projects = [
  {
    title: "Portfolio Website",
    image: project1,
    description:
      "A modern developer portfolio built with React, Tailwind CSS and Framer Motion.",
    tech: ["React", "Tailwind", "Framer Motion"],
    github: "https://github.com/yourusername/portfolio",
    live: "https://yourportfolio.com",
  },

  {
    title: " Quick AI Application",
    image: project2,
    description:
      "ChatGPT-inspired AI application with authentication, chat history and streaming responses.",
    tech: ["React", "Node.js", "MongoDB", "OpenAI"],
    github: "https://github.com/SujeetSingh-250/QuickAI",
    live: "#",
  },

  {
    title: "DCIM Dashboard",
    image: project3,
    description:
      "A Data Center Infrastructure Management dashboard with analytics and monitoring.",
    tech: ["React", "Express", "MySQL"],
    github: "https://github.com/yourusername/dcim",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="project"
      className="relative bg-black text-white py-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-20 left-10 w-80 h-80 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-purple-500/10 blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl md:text-6xl font-bold">
            MY <span className="text-cyan-400">PROJECTS</span>
          </h1>

          <p className="mt-5 text-gray-400 text-lg">
            Some projects I've built using modern technologies.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-lg hover:border-cyan-400 transition-all duration-300"
            >
              {/* Image */}

              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}

              <div className="p-6">

                <h2 className="text-2xl font-bold">
                  {project.title}
                </h2>

                <p className="mt-4 text-gray-400 leading-7">
                  {project.description}
                </p>

                {/* Tech */}

                <div className="flex flex-wrap gap-2 mt-5">

                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {/* Buttons */}

                <div className="flex gap-4 mt-8">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex justify-center items-center gap-2 py-3 rounded-lg border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex justify-center items-center gap-2 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 transition"
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;
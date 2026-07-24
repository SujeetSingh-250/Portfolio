import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    year: "2026 - Present",
    role: "Full Stack Developer",
    company: "INFRAKNIT TECHNOLOGIES",
    description:
      "Building modern, responsive web applications using React.js, Node.js, Express.js, MongoDB, MySQL, and Tailwind CSS. Focused on creating scalable applications with clean architecture and smooth user experiences.",
    tech: ["React", "Node.js", "MongoDB", "MySQL", "Tailwind"],
  },
  {
    year: "2024 - 2025",
    role: "Full Stack Developer Trainee",
    company: "SHERIYIANS CODING SCHOOL",
    description:
      "Completed intensive full-stack development training with hands-on experience building real-world MERN applications, REST APIs, authentication systems, and responsive user interfaces.",
    tech: ["JavaScript", "React", "Express", "Git", "REST API"],
  },
  {
    year: "2022 - 2026",
    role: "B.Tech Computer Science",
    company: "NRI GROUP OF INSTITUTIONS",
    description:
      "Studied Data Structures, Algorithms, Database Management Systems, Operating Systems, Computer Networks, and Software Engineering while developing multiple academic and personal projects.",
    tech: ["Java", "Mern stack developer", "Linux", "Mongodb","React"],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative bg-black text-white py-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-500/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[160px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl md:text-6xl font-bold">
            MY <span className="text-cyan-400">EXPERIENCE</span>
          </h1>

          <p className="mt-4 text-lg text-gray-400">
            My learning journey and professional experience.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-5 md:left-1/2 top-0 h-full w-1 bg-cyan-500/30 -translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative mb-14 flex ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              } justify-start`}
            >
              {/* Timeline Icon */}
              <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/40">
                <FaBriefcase className="text-white text-lg" />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -8 }}
                className="ml-20 md:ml-0 md:w-[45%] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 hover:border-cyan-400 transition-all duration-300"
              >
                <span className="text-cyan-400 text-sm font-semibold">
                  {exp.year}
                </span>

                <h2 className="text-2xl font-bold mt-2">
                  {exp.role}
                </h2>

                <h3 className="text-gray-300 mt-1">
                  {exp.company}
                </h3>

                <p className="mt-4 text-gray-400 leading-7">
                  {exp.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {exp.tech.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;
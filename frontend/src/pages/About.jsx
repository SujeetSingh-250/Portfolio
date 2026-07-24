import React from "react";
import { motion } from "framer-motion";
import png from "../assets/sujeet.png";

const About = () => {
  const stats = [
    {
      label: "Experience",
      value: "6+ months",
    },
    {
      label: "Speciality",
      value: "Full Stack",
    },
    {
      label: "Focus",
      value: "Performance & UI",
    },
  ];

  const glows = [
    "-top-16 -left-16 w-72 h-72 opacity-20 blur-[120px]",
    "bottom-0 right-0 w-[420px] h-[420px] opacity-20 blur-[150px]",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 opacity-10 blur-[120px]",
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen bg-black text-white overflow-hidden flex items-center"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {glows.map((item, index) => (
          <div
            key={index}
            className={`absolute rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 ${item}`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-10 py-16">

        <motion.div
          className="flex flex-col md:flex-row items-center gap-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          {/* Image */}

          <motion.div
            whileHover={{
              scale: 1.04,
            }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-2xl bg-cyan-400 blur-3xl opacity-20"></div>

            <img
              src={png}
              alt="Sujeet Kumar"
              className="relative  w-52 h-52 md:w-72 md:h-72 rounded-2xl object-cover border border-cyan-400/30"
            />
          </motion.div>

          {/* Content */}

          <div className="flex-1 text-center md:text-left">

            <motion.h2
              className="text-5xl font-bold text-cyan-400"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Sujeet Kumar
            </motion.h2>

            <motion.p
              className="mt-2 text-xl font-semibold text-white"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Full Stack Developer
            </motion.p>

            <motion.p
              className="mt-2 text-gray-300  max-w-2xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              I'm a passionate Full Stack Developer specializing in
              <span className="text-cyan-400">
                {" "}
                React.js, Node.js, Express.js, MongoDB,
              </span>{" "}
              and
              <span className="text-cyan-400"> MySQL</span>.
              <br />
              
              I build responsive, scalable and modern web applications with
              clean UI, smooth animations and excellent user experiences.
            </motion.p>

            {/* Stats */}

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[800px]">

              {stats.map((item, index) => (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.4,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -5,
                    scale: 1.03,
                    boxShadow: "0 0 20px rgba(34,211,238,.3)",
                  }}
                  className="h-28 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400 transition-all duration-300 flex flex-col justify-center items-center"
                >
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    {item.label}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-white text-center">
                    {item.value}
                  </h3>
                </motion.div>

              ))}

            </div>

            {/* Buttons */}

            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">

              <motion.a
                href="#project"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3 rounded-lg bg-cyan-500 text-white font-semibold hover:bg-cyan-400 transition"
              >
                View Projects
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3 rounded-lg border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
              >
                Get In Touch
              </motion.a>

            </div>

          </div>

        </motion.div>

        {/* About Me */}

        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
        >

          <h2 className="text-3xl font-bold text-cyan-400 mb-4">
            About Me
          </h2>

          <p className="text-gray-300  max-w-4xl">
            I enjoy transforming ideas into real-world digital experiences using
            React, Node.js, Express, MongoDB, MySQL and Tailwind CSS.
            My focus is writing clean, maintainable code while creating
            responsive and visually appealing interfaces.

            <br />
            

            I continuously learn new technologies and enjoy solving complex
            problems with modern web development practices.
          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default About;
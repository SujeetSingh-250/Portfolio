import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  RiGithubFill,
  RiLinkedinFill,
  RiMailLine,
  RiArrowDownLine,
} from "react-icons/ri";
import ParticlesBackground from "../components/ParticleBackground";
import Img from "../assets/avator.png";

const Home = () => {
  const roles = useMemo(
    () => [
      "Frontend Developer",
      "React Developer",
      "MERN Stack Developer",
      "Full Stack Developer",
    ],
    []
  );

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[currentRoleIndex];

    let timeout;

    if (!isDeleting && displayedRole.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayedRole(current.slice(0, displayedRole.length + 1));
      }, 90);
    } else if (!isDeleting && displayedRole.length === current.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    } else if (isDeleting && displayedRole.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedRole(current.slice(0, displayedRole.length - 1));
      }, 40);
    } else {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, currentRoleIndex, roles]);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      <ParticlesBackground />

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-0 w-[450px] h-[450px] bg-purple-500/20 rounded-full blur-[140px] animate-pulse" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[160px] animate-pulse" />
      </div>

      {/* Main Container */}
      <div className="relative mt-16 z-10 max-w-7xl mx-auto min-h-screen px-6 md:px-12 lg:px-20 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >
          <p className="text-lg md:text-xl text-cyan-400 font-semibold">
            {displayedRole}
            <span className="animate-pulse">|</span>
          </p>

          <h1 className="mt-4 text-5xl md:text-7xl font-extrabold leading-tight">
            Hello,
            <br />
            I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Sujeet Kumar
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-gray-400 leading-8 text-lg">
            Passionate Full Stack Developer specializing in React.js,
            Node.js, Express.js, MongoDB and MySQL.
            I create responsive websites with clean UI,
            smooth animations and scalable backend architecture.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: .95 }}
              href="#project"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 font-semibold shadow-lg hover:shadow-cyan-500/40 transition"
            >
              View Projects
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: .95 }}
              href="/Sujeet-CV.pdf"
              download
              className="px-8 py-3 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
            >
              Download Resume
            </motion.a>

          </div>

          {/* Social */}
          <div className="flex gap-5 mt-10">

            {[
              {
                icon: <RiGithubFill size={28} />,
                link: "https://github.com/SujeetSingh-250",
              },
              {
                icon: <RiLinkedinFill size={28} />,
                link: "https://linkedin.com/in/sujeet-kumar-mahto",
              },
              {
                icon: <RiMailLine size={28} />,
                link: "mailto:mahtosujeet250@gmail.com",
              },
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                whileHover={{
                  scale: 1.15,
                  y: -5,
                }}
                className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-lg flex items-center justify-center text-cyan-400 hover:bg-cyan-500 hover:text-white transition shadow-lg hover:shadow-cyan-500/40"
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: .8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Outer Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 25,
                ease: "linear",
              }}
              className="absolute inset-0 w-[430px] h-[430px] rounded-full border border-cyan-400/30"
            />

            {/* Second Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                repeat: Infinity,
                duration: 18,
                ease: "linear",
              }}
              className="absolute inset-5 w-[390px] h-[390px] rounded-full border border-purple-500/30"
            />

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 blur-[90px] opacity-40 animate-pulse"></div>

            {/* Floating Image */}
            <motion.img
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              src={Img}
              alt="Profile"
              className="relative w-[380px] md:w-[420px] object-contain drop-shadow-[0_0_45px_rgba(34,211,238,.6)]"
            />
          </div>
        </motion.div>

      </div>

      {/* Scroll Down */}
      <motion.a
        href="#about"
        animate={{ y: [0, 15, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cyan-400 text-4xl"
      >
        <RiArrowDownLine />
      </motion.a>
    </section>
  );
};

export default Home;
import React, { useEffect } from "react";
import { gsap } from "gsap";

import { FaJava, FaReact } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFastapi,
  SiPython,
  SiDocker,
  SiMongodb,
  SiExpress,
} from "react-icons/si";
import { DiNodejsSmall } from "react-icons/di";

const skills = [
  { icon: <FaJava />, name: "Java" },
  { icon: <FaReact />, name: "React" },
  { icon: <SiNextdotjs />, name: "Next.js" },
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiFastapi />, name: "FastAPI" },
  { icon: <SiPython />, name: "Python" },
  { icon: <SiDocker />, name: "Docker" },
  { icon: <DiNodejsSmall />, name: "Node.js" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <SiExpress />, name: "Express.js" },
];

const Skills = () => {
  useEffect(() => {
    const marquee = gsap.to(".marque", {
      xPercent: -50,
      repeat: -1,
      duration: 15,
      ease: "none",
    });

    const handleWheel = (e) => {
      marquee.timeScale(e.deltaY > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", handleWheel);

    return () => {
      marquee.kill();
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <section
      id="skills"
      className="relative bg-black text-white py-16 overflow-hidden"
    >
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-extrabold">
            MY <span className="text-cyan-400">SKILLS</span>
          </h1>

          <p className="mt-4 text-lg text-gray-400">
            Technologies I use to build modern web applications.
          </p>
        </div>

      </div>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-cyan-500/20 py-8">

        <div className="marque flex gap-8 whitespace-nowrap">

          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-8 py-4 rounded-xl
              bg-white/5 backdrop-blur-md border border-white/10
              hover:border-cyan-400 transition-all duration-300"
            >
              <div className="text-5xl text-cyan-400">
                {skill.icon}
              </div>

              <h2 className="text-2xl font-semibold whitespace-nowrap">
                {skill.name}
              </h2>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;
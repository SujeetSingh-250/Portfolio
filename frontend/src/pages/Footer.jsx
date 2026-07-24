import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white overflow-hidden border-t border-cyan-500/20">
      {/* Background Glow */}
      <div className="absolute left-0 bottom-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute right-0 top-0 w-80 h-80 bg-purple-500/10 blur-[140px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-12">

          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold text-cyan-400">
              Sujeet Kumar
            </h2>

            <p className="mt-4 text-gray-400 leading-7">
              Full Stack Developer passionate about building modern,
              responsive, and scalable web applications with clean UI and
              smooth user experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#home" className="hover:text-cyan-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-cyan-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="hover:text-cyan-400 transition">
                  Skills
                </a>
              </li>

              <li>
                <a href="#project" className="hover:text-cyan-400 transition">
                  Projects
                </a>
              </li>

              <li>
                <a href="#experience" className="hover:text-cyan-400 transition">
                  Experience
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-cyan-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Connect With Me
            </h3>

            <p className="text-gray-400">
              Noida, Uttar Pradesh
            </p>

            <p className="text-gray-400 mt-2">
              sujeetcs2026@gmail.com
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="https://github.com/SujeetSingh-250"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-500 hover:border-cyan-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/sujeet-kumar-mahto"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-500 hover:border-cyan-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-500 hover:border-cyan-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="mailto:sujeetcs2026@gmail.com"
                className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-500 hover:border-cyan-500 transition"
              >
                <MdEmail />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-10"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} Sujeet Kumar. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="w-12 h-12 rounded-full bg-cyan-500 hover:bg-cyan-400 flex items-center justify-center transition"
          >
            <FaArrowUp className="text-white text-lg" />
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
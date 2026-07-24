// import React from 'react'
// import OverlayMenu from './OverlayMenu'
// import { useState ,useRef, useEffect } from 'react'
// import Logo from '../assets/logo.png'
// import { RiMenuFill } from 'react-icons/ri'

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [visible, setVisible] = useState(true);
//   const [forceVisible, setForceVisible] = useState(false);

//   const lastScrollY = useRef(0);
//   const timerId = useRef(null);
  
//   useEffect(() => {
//     const handleScroll = () => {
//       const homeSection = document.getElementById('home');
//       const observer = new IntersectionObserver((entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setForceVisible(true);
//             setVisible(true);
//           } else {
//             setForceVisible(false);
//           }
//         });
//       }, { threshold: 0.1 });  
//       if(homeSection) observer.observe(homeSection);
//       return () => {
//         if(homeSection) observer.unobserve(homeSection);
//       }
//     }
//   } , []);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (forceVisible) {
//         setVisible(true);
//         return;
//       }
//     };

//     const currentScrollY = window.scrollY;
//     if (currentScrollY > lastScrollY.current) {
//       setVisible(false);
//     } else {
//       setVisible(true);

//       if (timerId.current) {
//         clearTimeout(timerId.current);
//       }
//       timerId.current = setTimeout(() => {
//         setVisible(true);
//       }, 3000);

//       lastScrollY.current = currentScrollY;
//     }
//     window.addEventListener('scroll', handleScroll);
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       if (timerId.current) {
//         clearTimeout(timerId.current);
//       }
//     };
//   }, [forceVisible]);

//   return ( 
//       <> 
//       <nav className={`fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 z-50 transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
//        <div className='flex items-center cursor-pointer'>
//         <img className='h-8 w-8' src={Logo} alt="logo" />
//         <div className='text-white text-lg font-bold ml-2 inline-block'>
//           Sujeet
//         </div>
//        </div>
//         <div className="block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
//           <button onClick={() => setMenuOpen(true)}
//             className="text-white text-3xl focus:outline-none"
//             aria-label="Open menu"
//             >
//             <RiMenuFill />
//           </button>
//         </div>
//         <div className='hidden lg:block'>
//           <a href="#contact" className='bg-gradient-to-r from-purple-500 to-pink-500 text-white  px-4 py-2 rounded-full hover:from-pink-500 hover:to-purple-500 transition-colors duration-300'>
//             Reach Out
//           </a>
//         </div>
//       </nav>
//       <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
//       </>
    
//   )
// }

// export default Navbar
    

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";

const links = [
  { name: "Home", path: "#home" },
  { name: "About", path: "#about" },
  { name: "Skills", path: "#skills" },
  { name: "Projects", path: "#project" },
  { name: "Experience", path: "#experience" },
  { name: "Testimonials", path: "#testimonials" },
  { name: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/70 backdrop-blur-xl border-b border-cyan-500/20"
            : "bg-transparent"
        }`}
      >
        <div className="relative w-full flex items-center justify-between px-6 md:px-10 py-4">

          {/* Logo - Left */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#home"
            className="text-3xl font-extrabold"
          >
            <span className="text-cyan-400">S</span>
            <span className="text-white">ujeet</span>
          </motion.a>

          {/* Center Menu */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={() => setActive(link.name)}
                className="relative group"
              >
                <span
                  className={`transition ${
                    active === link.name
                      ? "text-cyan-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </span>

                <span
                  className={`absolute left-0 -bottom-2 h-[2px] bg-cyan-400 transition-all duration-300 ${
                    active === link.name
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Right Resume Button */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/Sujeet-CV.pdf"
            download
            className="hidden lg:block px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 font-semibold text-white"
          >
            Resume
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-3xl text-white"
          >
            {open ? <RiCloseLine /> : <RiMenu3Line />}
          </button>

        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 right-0 h-screen w-[280px] bg-black/95 backdrop-blur-xl z-50 lg:hidden"
          >
            <div className="flex justify-end p-6">
              <RiCloseLine
                size={32}
                className="cursor-pointer text-white"
                onClick={() => setOpen(false)}
              />
            </div>

            <div className="flex flex-col items-center gap-8 mt-12">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={() => {
                    setOpen(false);
                    setActive(link.name);
                  }}
                  className="text-xl text-white hover:text-cyan-400"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/Sujeet-CV.pdf"
                download
                className="px-7 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
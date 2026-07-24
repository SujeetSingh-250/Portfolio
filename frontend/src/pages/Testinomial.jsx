import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahul Kumar",
    role: "Frontend Developer",
    company: "Tech Solutions",
    image: "https://i.pravatar.cc/150?img=11",
    review:
      "Sujeet is an excellent Full Stack Developer. His React and Node.js skills are outstanding, and he consistently delivers clean, responsive, and high-quality applications.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "UI/UX Designer",
    company: "Creative Studio",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "Working with Sujeet was a great experience. He transformed my UI designs into pixel-perfect, responsive web pages with smooth animations.",
    rating: 5,
  },
  {
    name: "Amit Singh",
    role: "Project Manager",
    company: "Digital Agency",
    image: "https://i.pravatar.cc/150?img=14",
    review:
      "Professional, dedicated, and always willing to solve complex problems. I highly recommend Sujeet for modern web development projects.",
    rating: 5,
  },
  {
    name: "Neha Verma",
    role: "Software Engineer",
    company: "Startup Inc.",
    image: "https://i.pravatar.cc/150?img=45",
    review:
      "Amazing attention to detail. Every project was delivered on time with excellent quality and clean code.",
    rating: 5,
  },
];

const Testimonials = () => {
  useEffect(() => {
    const marquee = gsap.to(".testimonial-track", {
      xPercent: -50,
      repeat: -1,
      duration: 20,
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
      id="testimonials"
      className="relative bg-black text-white py-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-24 left-0 w-80 h-80 bg-cyan-500/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[160px] rounded-full" />

      <div className="relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold">
            CLIENT{" "}
            <span className="text-cyan-400">
              TESTIMONIALS
            </span>
          </h1>

          <p className="mt-4 text-lg text-gray-400">
            What people say about working with me.
          </p>
        </motion.div>

        {/* Slider */}

        <div className="overflow-hidden">

          <div className="testimonial-track flex gap-8 w-max px-6">

            {[...testimonials, ...testimonials].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="w-[360px] flex-shrink-0 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-cyan-400 transition-all duration-300"
              >
                <FaQuoteLeft className="text-cyan-400 text-3xl mb-6" />

                <p className="text-gray-300 leading-8">
                  {item.review}
                </p>

                <div className="flex mt-6 gap-1 text-yellow-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-8">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full border-2 border-cyan-400 object-cover"
                  />

                  <div>
                    <h3 className="text-lg font-bold">
                      {item.name}
                    </h3>

                    <p className="text-gray-400 text-sm">
                      {item.role}
                    </p>

                    <p className="text-cyan-400 text-sm">
                      {item.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
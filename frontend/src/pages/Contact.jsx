import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/contact",
        formData

      );
      console.log(res)

      alert(res.data.message);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to send message");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-black text-white py-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-20 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[130px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold">
            CONTACT <span className="text-cyan-400">ME</span>
          </h1>

          <p className="mt-4 text-gray-400 text-lg">
            Let's build something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">
              Get In Touch
            </h2>

            <p className="text-gray-400 leading-8">
              I'm always open to discussing new opportunities,
              freelance projects, collaborations, or just having
              a chat about web development.
            </p>

            <div className="mt-10 space-y-6">

              <div className="flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg">
                <FaEnvelope className="text-3xl text-cyan-400" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-gray-400">
                    sujeetcs2026@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg">
                <FaPhoneAlt className="text-3xl text-cyan-400" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-gray-400">
                    +91 7050871855
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg">
                <FaMapMarkerAlt className="text-3xl text-cyan-400" />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-gray-400">
                    Noida, Uttar Pradesh
                  </p>
                </div>
              </div>

            </div>

            {/* Social */}

            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/SujeetSingh-250"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl hover:bg-cyan-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/sujeet-kumar-mahto"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl hover:bg-cyan-500 transition"
              >
                <FaLinkedin />
              </a>

            </div>

          </motion.div>

          {/* Contact Form */}

          <motion.form
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
          >

            <div className="grid md:grid-cols-2 gap-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-black/30 border border-white/10 rounded-xl p-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-black/30 border border-white/10 rounded-xl p-4 outline-none focus:border-cyan-400"
              />

            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full mt-5 bg-black/30 border border-white/10 rounded-xl p-4 outline-none focus:border-cyan-400"
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full mt-5 bg-black/30 border border-white/10 rounded-xl p-4 outline-none resize-none focus:border-cyan-400"
            />

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 w-full py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition text-lg font-semibold disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
            </motion.button>

          </motion.form>

        </div>

      </div>
    </section>
  );
};

export default Contact;
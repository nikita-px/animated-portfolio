import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center max-w-xl"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Get In <span className="text-green-400">Touch</span>
        </h2>

        <p className="mt-6 text-gray-400">
          I’m open to opportunities, collaborations, and learning.
          Feel free to connect with me.
        </p>

        <div className="mt-10 flex justify-center gap-8 text-3xl">
          <a
            href="mailto:ntayade9322@gmail.com"
            className="text-gray-400 hover:text-green-400 transition"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://github.com/nikita-px"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-green-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="www.linkedin.com/in/nikita-tayade-a6417a369"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-green-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

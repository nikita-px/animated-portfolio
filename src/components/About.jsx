import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-3xl text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          About <span className="text-green-400">Me</span>
        </h2>

        <p className="mt-6 text-gray-400 text-lg leading-relaxed">
          I am a frontend developer focused on creating clean,
          animated, and user-friendly interfaces. I enjoy turning
          ideas into interactive web experiences using modern
          technologies.
        </p>
      </motion.div>
    </section>
  );
};

export default About;

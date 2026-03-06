import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center bg-black">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="text-center"
      >
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-bold text-white"
        >
          Hi, I’m <span className="text-green-400">Nikita</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 text-gray-400 text-lg md:text-xl max-w-xl mx-auto"
        >
          A frontend developer who loves building animated,
          interactive, and modern web experiences.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Hero;

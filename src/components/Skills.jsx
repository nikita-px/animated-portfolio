import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJsSquare,
} from "react-icons/fa";

const skills = [
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS / Tailwind" },
  { icon: <FaJsSquare />, name: "JavaScript" },
  { icon: <FaReact />, name: "React" },
];

const Skills = () => {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-5xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white"
        >
          My <span className="text-green-400">Skills</span>
        </motion.h2>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center gap-4 p-6 border border-zinc-800 rounded-xl hover:border-green-400 transition"
            >
              <div className="text-5xl text-green-400">
                {skill.icon}
              </div>
              <p className="text-white text-lg">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

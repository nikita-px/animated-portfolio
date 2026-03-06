import { motion } from "framer-motion";

const projects = [
  {
    title: "Food Waste Management",
    description:
      "A frontend system to manage and reduce food waste using a clean and responsive UI.",
  },
  {
    title: "Campus Rent System",
    description:
      "A platform to manage campus rentals with modern frontend design.",
  },
  {
    title: "Student Dropout Prediction",
    description:
      "A UI dashboard to visualize student dropout predictions.",
  },
];

const Projects = () => {
  return (
    <section className="min-h-screen bg-black px-6 flex items-center justify-center">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white"
        >
          My <span className="text-green-400">Projects</span>
        </motion.h2>

        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="p-8 border border-zinc-800 rounded-xl hover:border-green-400 transition cursor-pointer"
            >
              <h3 className="text-2xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-4 text-gray-400">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

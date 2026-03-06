import { motion } from "framer-motion";
import bg from "../assets/background.jpg"; // put image in assets folder

const Background = () => {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >

      {/* dark overlay so text stays readable */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Gradient blob 1 */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-[120px] opacity-40"
        animate={{
          x: [0, 200, -200, 0],
          y: [0, -150, 150, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Gradient blob 2 */}
      <motion.div
        className="absolute w-[500px] h-[500px] bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-[120px] opacity-40"
        animate={{
          x: [0, -300, 300, 0],
          y: [0, 200, -200, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Gradient blob 3 */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full blur-[100px] opacity-30"
        animate={{
          x: [0, 150, -150, 0],
          y: [0, 200, -200, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

    </div>
  );
};

export default Background;
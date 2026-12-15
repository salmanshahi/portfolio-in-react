import { motion } from "motion/react";
function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className=" mt-10 ml-10 "
    >
      <div className="flex justify-around">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-[#A855F7]  text-[#FFFFFF] rounded-full p-2 ">
            👋 Hello, I'm
          </span>
          <h2 className="mt-4 flex gap-4 text-5xl  text-[#FFFFFF]">
            Salman<span className="text-[#A855F7] ">Shahid</span>
          </h2>
          <h3 className=" mt-2 text-2xl  text-gray-600">
            Flutter &{" "}
            <span className="text-purple-600">Full Stack Developer</span>
          </h3>
          <p className=" mt-2 text-gray-400 text-lg max-w-lg">
            I build modern, responsive web and mobile applications with Flutter
            and the MERN stack.
          </p>
          <div className="mt-4 flex gap-5 ">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="hover:bg-purple-600 bg-[#A855F7] text-white rounded-full p-2 cursor-pointer"
            >
              🚀 View Projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className=" text-[#A855F7] hover:text-white border border-purple-600 rounded-full p-2 cursor-pointer hover:bg-purple-600"
            >
              ✉️ Contact Me
            </motion.button>
          </div>
          <div className="flex gap-10">
            <span className="mt-6 text-3xl text-[#A855F7]  flex-col  border-r inline-flex px-6">
              5+
              <span className=" text-gray-400 text-lg ">
                Projects Completed
              </span>
            </span>
            <span className="mt-6 text-3xl text-[#A855F7]  flex-col border-r inline-flex px-6">
              2+ <span className=" text-gray-400 text-lg">Technologies</span>
            </span>
            <span className="mt-6 text-3xl text-[#A855F7] flex flex-col">
              100%<span className=" text-gray-400 text-lg">Passion</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.8 }}
          className="w-90"
        >
          <img
            className="rounded-full border border-purple-600 shadow shadow-purple-500 cursor-pointer"
            src="https://i.pinimg.com/1200x/4a/27/95/4a279564a07b9e04d20d3cebd2429f54.jpg"
            alt="Profile"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Home;

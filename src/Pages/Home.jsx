import { motion } from "motion/react";
import { useState } from "react";

function Home({ homeRef }) {
  const [state, setState] = useState(5);
  const addprojects = () => {
    setState(state + 1);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mt-10 ml-10"
      ref={homeRef}
    >
      <div className="flex justify-around">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-[#38BDF8] text-[#0B1120] text-sm font-medium  rounded-full p-2  ">
            👋 Hello, I'm
          </span>
          <h2 className="mt-6 mb-6 flex gap-4 text-5xl text-[#F8FAFC] font-bold ">
            Salman<span className="text-[#38BDF8] font-bold">Shahid</span>
          </h2>
          <h3 className=" mt-2 text-2xl text-[#94A3B8]">
            Flutter &{" "}
            <span className="text-[#38BDF8]">Full Stack Developer</span>
          </h3>
          <p className=" mt-2 text-[#94A3B8] text-lg max-w-lg leading-relaxed">
            I build modern, responsive web and mobile applications with Flutter
            and the MERN stack.
          </p>
          <div className="mt-4 flex gap-5 ">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="hover:bg-[#0EA5E9] bg-[#38BDF8] text-[#0B1120] rounded-full p-2 cursor-pointer"
            >
              <a>🚀 View Projects</a>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="text-[#38BDF8] hover:text-[#0B1120] border border-[#38BDF8] rounded-full p-2 cursor-pointer hover:bg-[#38BDF8]"
            >
              <a href="#">✉️ Contact Me</a>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="text-[#38BDF8] hover:text-[#0B1120] border border-[#38BDF8] rounded-full p-2 cursor-pointer hover:bg-[#38BDF8]"
            >
              Download CV ↓
            </motion.button>
          </div>
          <div className="flex gap-10">
            <span className="mt-6 text-3xl text-[#38BDF8] flex-col border-r inline-flex px-6">
              {state}
              <span className="text-[#94A3B8] text-lg">Projects Completed</span>
              <button
                className="text-[#94A3B8] text-xs mr-10"
                onClick={addprojects}
              >
                Add Project
              </button>
            </span>
            <span className="mt-6 text-3xl text-[#38BDF8] flex-col border-r inline-flex px-6">
              2+ <span className="text-[#94A3B8] text-lg">Technologies</span>
            </span>
            <span className="mt-6 text-3xl text-[#38BDF8] flex flex-col">
              100%<span className="text-[#94A3B8] text-lg">Passion</span>
            </span>
          </div>
        </motion.div>

        <div className="rounded-full border-8 border-cyan-400 p-2 bg-white">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.8 }}
            className="w-90"
          >
            <img
              className="cursor-pointer w-100 h-100 rounded-full object-cover border border-amber"
              src="https://i.pinimg.com/1200x/4a/27/95/4a279564a07b9e04d20d3cebd2429f54.jpg"
              alt="Profile"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default Home;

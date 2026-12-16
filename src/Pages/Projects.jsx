import { motion } from "motion/react";
import apexImage from "../images/Screenshot 2026-12-14 095801.png";
import emotionApp from "../images/emotion.jpeg";
import pos from "../images/pos.jpeg";
function Projects({ projectRef }) {
  return (
    <motion.div
      ref={projectRef}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="text-white flex flex-col text-center gap-8 mt-4"
    >
      <h1 className="text-3xl ">My Projects</h1>
      <span className="text-purple-600">Some things I've built</span>
      <div className=" text-[#A855F7] gap-2 grid grid-cols-3 rounded-lg mr-10 ml-10  overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bg-[#09090F] rounded-2xl  border-[#38BDF8] border hover:shadow hover:shadow-purple-800 overflow-hidden w-[320px] h-85"
        >
          <motion.img
            whileHover={{ scale: 0.8 }}
            whileTap={{ scale: 1.0 }}
            transition={{ duration: 0.8 }}
            src={apexImage}
            alt="ApexMotors"
            className="w-full h-40 object-cover rounded-2xl cursor-pointer"
          />
          <span>Apex Motors</span>
          <p className="text-white mb-4 text-xs text-justify leading-relaxed px-4">
            APEX MOTORS is a modern car marketplace website built with React. It
            allows users to explore different cars, browse brands, and search
            vehicles based on their preferences.
          </p>
          <div className=" flex justify-center gap-6">
            <motion.a
              whileHover={{ rotate: 360, scale: 1.1 }}
              whileTap={{ scale: 1.5 }}
              transition={{ duration: 0.8 }}
              className="underline text-white  rounded-3xl cursor-pointer "
              href="https://github.com/salmanshahi"
            >
              <span className="flex gap-2 text-xs w-20">
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </motion.a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.0 }}
          className="bg-[#09090F] border border-purple-400 hover:shadow hover:shadow-purple-800 rounded-2xl overflow-hidden w-[320px] h-85"
        >
          <motion.img
            whileHover={{ scale: 0.9 }}
            whileTap={{ scale: 1.0 }}
            transition={{ duration: 0.7 }}
            src={emotionApp}
            alt="EmotionApp"
            className="w-full h-40 object-cover rounded-2xl cursor-pointer"
          />
          <span>Emotion Detection App</span>
          <p className="text-white mb-4 text-xs text-justify leading-relaxed px-4">
            An AI-powered Emotion Detection App built with React that analyzes
            facial expressions to identify human emotions.
          </p>
          <div className="flex justify-center gap-6">
            <motion.a
              whileHover={{ rotate: 320, scale: 0.6 }}
              whileTap={{ rotate: 0, scale: 1.1 }}
              transition={{ deplay: 0.6, duration: 0.8 }}
              className=" underline text-white rounded-3xl cursor-pointer "
              href="https://github.com/salmanshahi"
            >
              <span className="flex gap-2 text-xs mt-4">
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </motion.a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="bg-[#09090F] border border-purple-400 hover:shadow hover:shadow-purple-800 rounded-2xl overflow-hidden w-[320px] h-85"
        >
          <motion.img
            whileHover={{ scale: 0.9 }}
            whileTap={{ scale: 1.0 }}
            transition={{ duration: 0.8 }}
            src={pos}
            alt="POS System"
            className="w-full h-40 object-cover rounded-2xl cursor-pointer"
          />
          <span>POS System</span>
          <p className="text-white mb-4 text-xs text-justify leading-relaxed px-4">
            A modern Point of Sale to manage orders, track inventory, handle
            payments, and monitor sales through an intuitive dashboard.
          </p>
          <div className="flex justify-center gap-10">
            <motion.a
              whileHover={{ rotate: 360, scale: 0.8 }}
              whileTap={{ rotate: 0, scale: 1.1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="underline  text-white rounded-3xl cursor-pointer"
              href="https://github.com/salmanshahi"
            >
              <span className="flex gap-2 text-xs mt-4">
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Projects;

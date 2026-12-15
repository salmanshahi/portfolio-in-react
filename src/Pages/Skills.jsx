import { motion } from "motion/react";
function Skills() {
  return (
    <div>
      <div className="text-white flex flex-col items-center gap-3 mt-10 ">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl "
        >
          My Skills
        </motion.h1>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="text-purple-600"
        >
          Technologies I work with
        </motion.span>
        <div className="flex flex-col items-center gap-3 mb-10">
          <ol className=" gap-5 grid grid-cols-2">
            <motion.li
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2 }}
              className=" bg-[#12121C]  rounded-xl p-6 hover:bg-purple-900  flex flex-col gap-2 items-center hover:scale-105 cursor-pointer transition-all duration-300 border-dashed border-t border-b  pb-2 border-purple-500"
            >
              Frontend Development 💻
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                React.js
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                HTML5
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                CSS3
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                JavaScript
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex  justify-center border-b"
              >
                Tailwind CSS
              </motion.span>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className=" bg-[#12121C]  rounded-xl p-6 hover:bg-purple-900  flex flex-col gap-2 items-center hover:scale-105 cursor-pointer transition-all duration-300 border-dashed border-t border-b  border-purple-500"
            >
              Backend Development ⚙️
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                Node.js
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                Express.js
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                MongoDB
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                REST APIs
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                JWT
              </motion.span>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className=" bg-[#12121C]  rounded-xl p-6 hover:bg-purple-900 flex flex-col gap-2 items-center hover:scale-105 cursor-pointer transition-all duration-300 border-dashed border-t border-b  border-purple-500"
            >
              Mobile Development 📱
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                Flutter
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                Dart
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                Firebase
              </motion.span>
            </motion.li>
            <motion.li
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className=" bg-[#12121C]  rounded-xl p-6 hover:bg-purple-900 flex flex-col gap-2 items-center hover:scale-105 cursor-pointer transition-all duration-300 border-dashed border-t border-b  border-purple-500"
            >
              Tools & Technologies 🛠️
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                Git
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                GitHub
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                VS Code
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                Postman
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b"
              >
                npm
              </motion.span>
            </motion.li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default Skills;

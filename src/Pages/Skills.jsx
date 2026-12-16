import { motion } from "motion/react";
function Skills({ mySkills }) {
  return (
    <div ref={mySkills}>
      <div className="text-white flex flex-col items-center gap-3 mt-10 bg-[#0B172A] ">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl mt-4"
        >
          My Skills
        </motion.h1>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="text-purple-600 "
        >
          Domain Expertise
        </motion.span>
        <div className="flex flex-col items-center gap-4 mb-10 mt-4 ">
          <ol className="grid grid-cols-4 gap-10">
            <li className=" bg-[#172B45] p-4 border-4  hover:scale-105 w-full rounded-full ">
              Frontend Development 💻
            </li>
            <li className=" bg-[#172B45] p-4 border-4  hover:scale-105 w-full rounded-full ">
              Backend Development ⚙️
            </li>
            <li className=" bg-[#172B45] p-4 border-4  hover:scale-105 w-full rounded-full ">
              Mobile Development 📱
            </li>
            <li className=" bg-[#172B45] p-4 border-4  hover:scale-105 w-full rounded-full ">
              Tools & Technologies 🛠️
            </li>
          </ol>
          <div className="text-white flex flex-col items-center gap-5 bg-[#0B172A] ">
            <h1 className="text-2xl mt-4 ">My Expertise</h1>
            <span className="text-purple-600 ">
              Technologies & Tools I Work With
            </span>
            <ol className="grid grid-cols-9 gap-4">
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center">
                React.js
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center">
                HTML5
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center">
                CSS3
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center">
                JavaScript
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center">
                Tailwind{" "}
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center">
                Node.js
              </li>
              <li className="bg-[#1E3A5F] text-sm   w-30 h-15 rounded-md flex items-center justify-center">
                Express.js
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center">
                MongoDB
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15  rounded-md flex items-center justify-center">
                REST APIs
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15  rounded-md flex items-center justify-center">
                JWT
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15  rounded-md flex items-center justify-center">
                Flutter
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15  rounded-md flex items-center justify-center">
                Dart
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15  rounded-md flex items-center justify-center">
                Firebase
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15  rounded-md flex items-center justify-center">
                Git
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15  rounded-md flex items-center justify-center">
                GitHub
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15  rounded-md flex items-center justify-center">
                VS Code
              </li>
              <li className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center">
                Postman
              </li>
              <li className="bg-[#1E3A5F] text-sm w-30 h-15 rounded-md flex items-center justify-center">
                Bootstrap
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;

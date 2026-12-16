import { motion } from "motion/react";
import { useState } from "react";
function Skills({ mySkills }) {
  const [skill, setSkill] = useState("");
  const skills = [
    { name: "React.js", category: "Frontend Development" },
    { name: "HTML5", category: "Frontend Development" },
    { name: "CSS3", category: "Frontend Development" },
    { name: "JavaScript", category: "Frontend Development" },
    { name: "Tailwind CSS", category: "Frontend Development" },

    { name: "Node.js", category: "Backend Development" },
    { name: "Express.js", category: "Backend Development" },
    { name: "MongoDB", category: "Backend Development" },
    { name: "REST APIs", category: "Backend Development" },
    { name: "JWT", category: "Backend Development" },

    { name: "Flutter", category: "Mobile Development" },
    { name: "Dart", category: "Mobile Development" },
    { name: "Firebase", category: "Mobile Development" },

    { name: "Git", category: "Tools & Technologies" },
    { name: "GitHub", category: "Tools & Technologies" },
    { name: "VS Code", category: "Tools & Technologies" },
    { name: "Postman", category: "Tools & Technologies" },
    { name: "Bootstrap", category: "Tools & Technologies" },
  ];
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
          <ol className="grid grid-cols-4 gap-10 ">
            <button
              className={`bg-[#172B45] p-4   hover:scale-105 w-full rounded-full cursor-pointer transition-all duration-300 ${skill === "Frontend Development" ? "bg-blue-500" : "border-none"}`}
              onClick={() => setSkill("Frontend Development")}
            >
              Frontend Development 💻
            </button>
            <button
              className={`bg-[#172B45] p-4  hover:scale-105 w-full rounded-full cursor-pointer transition-all duration-300 ${skill === "Backend Development" ? "bg-blue-500" : "border-none"}`}
              onClick={() => setSkill("Backend Development")}
            >
              Backend Development ⚙️
            </button>
            <button
              className={`bg-[#172B45] p-4  w-full  hover:scale-105 rounded-full cursor-pointer transition-all duration-300 ${skill === "Mobile Development" ? "bg-blue-500" : "border-none"}`}
              onClick={() => setSkill("Mobile Development")}
            >
              Mobile Development 📱
            </button>
            <button
              className={`bg-[#172B45] p-4  w-full rounded-full hover:scale-105 cursor-pointer transition-all duration-300 ${skill === "Tools & Technologies" ? "bg-blue-500" : "border-none"}`}
              onClick={() => setSkill("Tools & Technologies")}
            >
              Tools & Technologies 🛠️
            </button>
          </ol>
          <div className="text-white flex flex-col items-center gap-5 bg-[#0B172A] ">
            <h1 className="text-2xl mt-4 ">My Expertise</h1>
            <span className="text-purple-600 ">
              Technologies & Tools I Work With
            </span>

            <ol className="grid grid-cols-9 gap-4" value={skill}>
              {skills
                .filter((item) =>
                  skill === "" ? true : item.category === skill,
                )
                .map((item) => (
                  <li
                    className="bg-[#1E3A5F] text-sm  w-30 h-15 rounded-md flex items-center justify-center"
                    key={item.name}
                  >
                    {item.name}
                  </li>
                ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;

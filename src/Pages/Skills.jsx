import { motion } from "motion/react";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);
function Skills({ mySkills }) {
  const [skill, setSkill] = useState("");
  const liquidRef = useRef(null);
  const myskils = useRef(null);
  const parentRef = useRef(null);
  useGSAP(() => {
    const textSplit = SplitText.create(myskils.current, { type: "chars" });
    gsap.from(textSplit.chars, {
      opacity: 0,
      y: 50,
      stagger: 0.5,
    });
  });
  const liquidAnimation = (target) => {
    const parentRect = parentRef.current.getBoundingClientRect();
    const rect = target.getBoundingClientRect();

    const buttonX = rect.left - parentRect.left;
    const buttonwidth = rect.width;

    const timeline = gsap.timeline();

    timeline.to(liquidRef.current, {
      opacity: 1,
      scaleX: 1.1,
      transformOrigin: "left center",
      x: buttonX,
      width: buttonwidth,
      duration: 0.7,
      ease: "power2.out",
    });

    timeline.to(liquidRef.current, {
      scaleX: 1,
      duration: 0.3,
    });
  };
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
      <div className="text-white flex flex-col items-center gap-3 mt-10 bg-[#0B172A]  ">
        <h1 ref={myskils} className="text-2xl mt-4">
          My Skills
        </h1>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="text-purple-600 "
        >
          Domain Expertise
        </motion.span>
        <div className="flex flex-col items-center gap-4 mb-10 mt-4 ">
          <ol className="grid grid-cols-4 gap-10 relative" ref={parentRef}>
            <span
              ref={liquidRef}
              className="absolute bg-blue-500  rounded-full h-full  z-0 opacity-0"
            ></span>
            <button
              className={` bg-[#172B45] relative z-10  p-4  w-full rounded-full cursor-pointer   ${skill === "Frontend Development" ? "bg-blue-500" : "border-none"}`}
              onClick={(e) => {
                setSkill("Frontend Development");
                liquidAnimation(e.currentTarget);
              }}
            >
              Frontend Development 💻
            </button>

            <button
              className={`bg-[#172B45] p-4  z-10 relative w-full rounded-full cursor-pointer ${skill === "Backend Development" ? "bg-blue-500" : "border-none"}`}
              onClick={(e) => {
                setSkill("Backend Development");

                liquidAnimation(e.currentTarget);
              }}
            >
              Backend Development ⚙️
            </button>
            <button
              className={`bg-[#172B45] p-4  w-full  z-10 relative rounded-full cursor-pointer  ${skill === "Mobile Development" ? "bg-blue-500" : "border-none"}`}
              onClick={(e) => {
                setSkill("Mobile Development");

                liquidAnimation(e.currentTarget);
              }}
            >
              Mobile Development 📱
            </button>
            <button
              className={`z-10 relative bg-[#172B45] p-4  w-full rounded-full  cursor-pointer  ${skill === "Tools & Technologies" ? "bg-blue-500" : "border-none"}`}
              onClick={(e) => {
                setSkill("Tools & Technologies");

                liquidAnimation(e.currentTarget);
              }}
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

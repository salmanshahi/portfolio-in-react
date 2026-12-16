import { motion } from "motion/react";

function About({ aboutRef }) {
  return (
    <motion.div
      ref={aboutRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-10 text-amber-100 text-center flex justify-around items-center"
    >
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
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold ">About Me</h1>
        <span className="text-purple-600">Get to know me better</span>
        <p className="text-md text-gray-400 w-120 px-4 text-justify leading-relaxed">
          I'm a passionate Flutter & Full Stack Developer who loves turning
          ideas into real-world digital experiences. I enjoy building modern,
          responsive, and user-friendly web and mobile applications using
          Flutter and the MERN stack. I'm always exploring new technologies,
          improving my problem-solving skills, and challenging myself with new
          projects. My goal is to create impactful applications that combine
          clean design, great performance, a nd an excellent user experience.
        </p>
      </div>
    </motion.div>
  );
}

export default About;

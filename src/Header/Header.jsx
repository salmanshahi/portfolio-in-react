import { motion } from "motion/react";

function Header() {
  return (
    <div className="flex justify-between py-4">
      <div className="flex gap-2 mt-2 ml-10">
        <motion.img
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ rotate: 360, scale: 1.15 }}
          transition={{ duration: 0.5 }}
          src="https://cdn-icons-png.flaticon.com/512/9396/9396747.png"
          alt="SLogo"
          className="max-h-10 cursor-pointer"
        />

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-2 flex gap-1.5 text-amber-50"
        >
          Salman
          <span className="text-[#535151]">Shahid</span>
        </motion.h3>
      </div>

      <div className="mt-4">
        <nav className="flex gap-8 mr-10 text-[#A1A1AA] text-md font-medium cursor-pointer">
          <motion.a
            href="home"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            Home
          </motion.a>

          <motion.a
            href="#about"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            About
          </motion.a>

          <motion.a
            href="#skills"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            Skills
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            Projects
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            Contact
          </motion.a>
        </nav>
      </div>
    </div>
  );
}

export default Header;

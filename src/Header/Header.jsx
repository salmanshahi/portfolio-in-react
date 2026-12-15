import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
const MotionNavLink = motion.create(NavLink);
function Header() {
  return (
    <div className="flex justify-between py-4">
      <div className="flex gap-2 mt-2 ml-10">
        <motion.img
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ rotate: 360, scale: 1.15 }}
          transition={{ duration: 0.5 }}
          src="https://cdn-icons-png.flaticon.com/512/9396/9396747.png "
          alt="SLogo"
          className="max-h-10 cursor-pointer"
        />
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-2 flex gap-1.5 text-amber-50 "
        >
          Salman
          <span className="text-[#535151]">Shahid</span>
        </motion.h3>
      </div>

      <div className="mt-4">
        <nav className="flex gap-8 mr-10 text-[#A1A1AA] text-md font-medium cursor-pointer">
          <MotionNavLink
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            to="/"
            className={({ isActive }) =>
              isActive ? "text-[#A855F7] underline" : "text-[#A1A1AA]"
            }
          >
            Home
          </MotionNavLink>

          <MotionNavLink
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-[#A855F7] underline" : "text-[#A1A1AA]"
            }
          >
            About
          </MotionNavLink>
          <MotionNavLink
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            to="/skills"
            className={({ isActive }) =>
              isActive ? "text-[#A855F7] underline" : "text-[#A1A1AA]"
            }
          >
            Skills
          </MotionNavLink>
          <MotionNavLink
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            to="/projects"
            className={({ isActive }) =>
              isActive ? "text-[#A855F7] underline" : "text-[#A1A1AA]"
            }
          >
            Projects
          </MotionNavLink>
          <MotionNavLink
            to="/contact"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={({ isActive }) =>
              isActive ? "text-[#A855F7] underline" : "text-[#A1A1AA]"
            }
          >
            Contact
          </MotionNavLink>
        </nav>
      </div>
    </div>
  );
}

export default Header;

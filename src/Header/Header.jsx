import { NavLink } from "react-router-dom";
function Header() {
  return (
    <div className="flex justify-between py-4">
      <div className="flex gap-2 mt-2 ml-10">
        <img
          src="https://cdn-icons-png.flaticon.com/512/9396/9396747.png"
          alt="SLogo"
          className="max-h-10"
        />
        <h3 className="mt-2 flex gap-1.5 text-amber-50 ">
          Salman
          <span className="text-[#535151]">Shahid</span>
        </h3>
        /skills
      </div>

      <div className="mt-4">
        <nav className="flex gap-8 mr-10 text-[#A1A1AA] text-md font-medium ">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-[#A855F7] underline" : "text-[#A1A1AA]"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-[#A855F7] underline" : "text-[#A1A1AA]"
            }
          >
            About
          </NavLink>
          <NavLink
            to="/skills"
            className={({ isActive }) =>
              isActive ? "text-[#A855F7] underline" : "text-[#A1A1AA]"
            }
          >
            Skills
          </NavLink>
          <NavLink to="#" className="active:text-[#A855F7]">
            Projects
          </NavLink>
          <NavLink to="#" className="active:text-[#A855F7]">
            Contact
          </NavLink>
        </nav>
      </div>
    </div>
  );
}

export default Header;

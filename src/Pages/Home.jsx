import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import Cv from "../assets/salman_shahid_resume.pdf";
gsap.registerPlugin(ScrambleTextPlugin);

function Home({ homeRef, projectRef, contactRef }) {
  useGSAP(() => {
    gsap.to(textRef.current, {
      scrambleText: "Salman Shahid",
      ease: "Power2.out",
    });
  });

  const textRef = useRef(null);
  const buttonRef = useRef(null);

  return (
    <div className="mt-30 ml-10  animate-slide-in-left" ref={homeRef}>
      <div className="flex justify-around gap-10">
        <div>
          {" "}
          <span className="bg-[#38BDF8] text-[#0B1120] text-sm font-medium  rounded-full p-2  inline-block animate-slide-full-animation">
            👋 Hello, I'm
          </span>
          <h2
            ref={textRef}
            className="mt-6 mb-6 flex gap-4 text-5xl text-[#F8FAFC] font-bold "
          >
            Salman Shahid
          </h2>
          <h3 className=" mt-2 text-2xl text-[#94A3B8]">
            Flutter &{" "}
            <span className="text-[#38BDF8]">Full Stack Developer</span>
          </h3>
          <p className=" mt-2 text-[#94A3B8] text-lg max-w-lg text-justify leading-relaxed">
            I build modern, responsive web and mobile applications with Flutter
            and the MERN stack
          </p>
          <div className="mt-4 flex gap-5 ">
            <button
              className="hover:bg-[#0EA5E9] bg-[#38BDF8] text-[#0B1120]  text-xs rounded-full p-2 cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 hover:text-white"
              ref={buttonRef}
              onClick={() =>
                projectRef.current?.scrollIntoView({ behavior: "smooth" })
              }
            >
              🚀 View Projects
            </button>
            <button
              className="text-[#38BDF8] border text-xs border-[#38BDF8] rounded-full p-2 cursor-pointer hover:bg-[#0EA5E9] hover:scale-105 active:scale-95 transition-all duration-300 hover:text-white
            "
              onClick={() =>
                contactRef.current?.scrollIntoView({ behavior: "smooth" })
              }
            >
              ✉️ Contact Me
            </button>

            <button className="text-[#38BDF8]  border  text-xs border-[#38BDF8] rounded-full p-2 cursor-pointer hover:bg-[#0EA5E9] hover:scale-105 active:scale-95 transition-all duration-300 hover:text-white">
              <a href={Cv} download="Salman_Shahid_CV.pdf">
                Download CV ↓
              </a>
            </button>
          </div>
        </div>
        <div>
          <img
            className="cursor-pointer w-80 h-80 rounded-md border-4 border-white object-cover hover:scale-105 active:scale-95 transition-all duration-700"
            src="https://i.pinimg.com/1200x/4a/27/95/4a279564a07b9e04d20d3cebd2429f54.jpg"
            alt="Profile"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;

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
  const imgRef = useRef(null);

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
              className=" prespective-midrange bg-[#38BDF8] text-white text-xs rounded-full p-2 cursor-pointer hover:scale-105 active:scale-95  hover:text-white"
              ref={buttonRef}
              onClick={() =>
                projectRef.current?.scrollIntoView({ behavior: "smooth" })
              }
            >
              🚀 View Projects
            </button>
            <button
              className=" perspective-midrange relative overflow-hidden group text-[white] border text-xs border-[#38BDF8] rounded-full p-2 cursor-pointer  "
              onClick={() =>
                contactRef.current?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span className="group-hover:translate-y-0 rounded-full scale-0 absolute inset-0 w-45 h-40 group-hover:bg-[#38BDF8] translate-y-full transition-transform duration-500 group-hover:scale-105"></span>
              <span className="relative z-10 ">✉️ Contact Me</span>
            </button>

            <button className="  perspective-[200px] text-[white]  border border-[#38BDF8] text-xs  rounded-full p-2 overflow-hidden">
              <a
                href={Cv}
                download="Salman_Shahid_CV.pdf"
                className="group relative "
              >
                <span className="group-hover:bg-[#38BDF8] inset-0 absolute w-50 h-50 translate-y-full group-hover:translate-y-0 rounded-full transition-transform duration-500 -translate-x-10 "></span>
                <span className=" relative z-10">Download CV ↓</span>
              </a>
            </button>
          </div>
        </div>
        <div className="perspective-[200px]">
          <img
            className="cursor-pointer w-80 h-80 rounded-md border-4 border-white object-cover"
            src="https://i.pinimg.com/1200x/4a/27/95/4a279564a07b9e04d20d3cebd2429f54.jpg"
            alt="Profile"
            ref={imgRef}
            onMouseLeave={() => {
              gsap.to(imgRef.current, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
              });
            }}
            onMouseMove={(e) => {
              console.log("Mouse Moving");
              const rect = imgRef.current.getBoundingClientRect();
              console.log(rect);
              const mouseX = e.clientX - rect.left;
              const mouseY = e.clientY - rect.top;
              const widthX = mouseX / rect.width;
              const hightY = mouseY / rect.height;
              const rotationX = hightY * 30 - 15;
              const rotationY = widthX * 30 - 15;

              gsap.to(imgRef.current, {
                rotateX: rotationX,
                rotateY: rotationY,
                duration: 0.5,
              });
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;

import { useRef } from "react";

import apexImage from "../images/Screenshot 2026-12-14 095801.png";
import emotionApp from "../images/emotion.jpeg";
import pos from "../images/pos.jpeg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
function Projects({ projectRef }) {
  const spanref = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      ".project-card",
      {
        opacity: 0,
        x: -100,
      },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
          trigger: projectRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      },
    );
  });
  return (
    <div
      ref={projectRef}
      className="rounded-2xl text-white flex flex-col text-center gap-8 mt-4"
    >
      <h1 className="text-3xl ">My Projects</h1>
      <span className="text-purple-600">Some things I've built</span>
      <div className="text-[#A855F7] grid grid-cols-3 gap-10 max-w-5xl mx-auto rounded-lg ">
        <div className="project-card bg-[#09090F] rounded-2xl  border-[gray]   overflow-hidden w-[320px] h-88 border-4 ">
          <img
            src={apexImage}
            alt="ApexMotors"
            className="w-full h-40 object-cover rounded-2xl cursor-pointer"
          />
          <span className="text-gray-500">Apex Motors</span>
          <p className="text-white mb-4 text-xs text-justify leading-relaxed px-4">
            APEX MOTORS is a modern car marketplace website built with React. It
            allows users to explore different cars, browse brands, and search
            vehicles based on their preferences.
          </p>
          <div className="flex justify-center gap-6 mb-10">
            <a
              className="group text-white  rounded-3xl cursor-pointer  animate-pulse"
              href="https://github.com/salmanshahi"
            >
              <span className=" relative flex gap-2 text-xs w-20 mb-10">
                <span
                  className=" group-hover:w-full transition-all duration-500 absolute left-0 -bottom-1 h-0.5 bg-[#A855F7] w-0"
                  ref={spanref}
                ></span>
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </a>
          </div>
        </div>
        <div className=" project-card bg-[#09090F] border-gray-400 border-4 rounded-2xl overflow-hidden w-[320px] h-88 ">
          <img
            src={emotionApp}
            alt="EmotionApp"
            className="w-full h-40 object-cover rounded-2xl cursor-pointer"
          />
          <span className="text-gray-500">Emotion Detection App</span>
          <p className="text-white mb-4 text-xs text-justify leading-relaxed px-4">
            An AI-powered Emotion Detection App built with React that analyzes
            facial expressions to identify human emotions. It provides real-time
            emotion recognition .
          </p>
          <div className="flex justify-center gap-6">
            <a
              className="group text-white rounded-3xl cursor-pointer"
              href="https://github.com/salmanshahi"
            >
              <span className=" relative flex gap-2 text-xs mt-4 ">
                <span
                  className=" group-hover:w-full transition-all duration-600 absolute left-0 -bottom-1 h-0.5 bg-[#A855F7] w-0"
                  ref={spanref}
                ></span>
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </a>
          </div>
        </div>
        <div className="project-card bg-[#09090F] border-gray-400 border-4 rounded-2xl overflow-hidden w-[320px] h-88">
          <img
            src={pos}
            alt="POS System"
            className="w-full h-40 object-cover rounded-2xl cursor-pointer"
          />
          <span className="text-gray-500">POS System</span>
          <p className="text-white mb-4 text-xs text-justify leading-relaxed px-4">
            A modern Point of Sale to manage orders, track inventory, handle
            payments, and monitor sales through an intuitive dashboard.It
            streamlines daily business operations
          </p>
          <div className="flex justify-center gap-8">
            <a
              className=" group  text-white rounded-3xl cursor-pointer animate-pulse"
              href="https://github.com/salmanshahi"
            >
              <span className="relative flex gap-2 text-xs">
                <span
                  ref={spanref}
                  className=" group-hover:w-full transition-all duration-600 absolute left-0 -bottom-1 h-0.5 bg-[#A855F7] w-0"
                ></span>
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;

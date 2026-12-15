import apexImage from "../images/Screenshot 2026-12-14 095801.png";
import emotionApp from "../images/emotion.jpeg";
import pos from "../images/pos.jpeg";
function Projects() {
  return (
    <div className="text-white flex flex-col text-center gap-3">
      <h1 className="text-3xl ">My Projects</h1>
      <span className="text-purple-600">Some things I've built</span>
      <div className=" text-[#A855F7] gap-6 grid grid-cols-3 rounded-lg mr-10 ml-10 overflow-hidden">
        <div className="bg-[#09090F] rounded-2xl border border-purple-400 hover:shadow hover:shadow-purple-800 overflow-hidden">
          <img
            src={apexImage}
            alt="ApexMotors"
            className="w-full max-h-full object-cover rounded-2xl hover:scale-102 transition-all duration-300"
          />
          <span>Apex Motors</span>
          <p className="text-white mb-4 text-sm">
            APEX MOTORS is a modern car marketplace website built with React. It
            allows users to explore different cars, browse brands, and search
            vehicles based on their preferences. Features a sleek dark UI,
            smooth animations, and a responsive design for a better user
            experience.
          </p>
          <div className="flex justify-center gap-10 mt-9">
            <button className="bg-purple-600 text-white p-1.5 rounded-3xl cursor-pointer hover:scale-105 transition-all duration-300 ">
              <span className="flex gap-2">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </button>
            <button className="text-white bg-transparent  cursor-pointer border border-purple-500 rounded-3xl p-1.5 hover:bg-purple-500 transition-all duration-300 hover:scale-105 ">
              <span className="flex gap-2">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5"
                >
                  <path d="M14 3h7v7" />
                  <path d="M10 14 21 3" />
                  <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                </svg>
                Live Demo
              </span>
            </button>
          </div>
        </div>
        <div className="bg-[#09090F] border border-purple-400 hover:shadow hover:shadow-purple-800 rounded-2xl overflow-hidden">
          <img
            src={emotionApp}
            alt="EmotionApp"
            className="w-full max-h-full object-cover rounded-2xl hover:scale-102 transition-all duration-300"
          />
          <span>Emotion Detection App</span>
          <p className="text-white mb-4 text-sm mr-1 ml-1">
            An AI-powered Emotion Detection App built with React that analyzes
            facial expressions to identify human emotions. It detects moods like
            happiness, sadness, anger, and surprise while providing real-time
            emotion insights through an interactive and user-friendly interface.
          </p>
          <div className="flex justify-center gap-10">
            <button className="bg-purple-600 text-white p-1.5 rounded-3xl cursor-pointer hover:scale-105 transition-all duration-300">
              <span className="flex gap-2">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </button>
            <button className="text-white bg-transparent  cursor-pointer border border-purple-500 rounded-3xl p-1.5 hover:bg-purple-500 transition-all duration-300 hover:scale-105 ">
              <span className="flex gap-2">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5"
                >
                  <path d="M14 3h7v7" />
                  <path d="M10 14 21 3" />
                  <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                </svg>
                Live Demo
              </span>
            </button>
          </div>
        </div>
        <div className="bg-[#09090F] border border-purple-400 hover:shadow hover:shadow-purple-800 rounded-2xl overflow-hidden">
          <img
            src={pos}
            alt="POS System"
            className="w-full max-h-full object-cover rounded-2xl hover:scale-102 transition-all duration-300"
          />
          <span>POS System</span>
          <p className="text-white mb-4 text-sm mr-1 ml-1">
            A modern Point of Sale (POS) system designed for cafes and
            restaurants. It helps manage orders, track inventory, handle
            payments, and monitor sales through an intuitive dashboard. Features
            a clean interface and an efficient workflow to simplify daily
            business operations.
          </p>
          <div className="flex justify-center gap-10">
            <button className="bg-purple-600 text-white p-1.5 rounded-3xl cursor-pointer hover:scale-105 transition-all duration-300 mb-3 ">
              <span className="flex gap-2">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="currentColor"
                  className="mt-0.5"
                >
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                </svg>
                GitHub
              </span>
            </button>
            <button className="text-white bg-transparent  cursor-pointer border border-purple-500 rounded-3xl p-1.5 hover:bg-purple-500 transition-all duration-300 hover:scale-105 mb-3">
              <span className="flex gap-2">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5"
                >
                  <path d="M14 3h7v7" />
                  <path d="M10 14 21 3" />
                  <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                </svg>
                Live Demo
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;

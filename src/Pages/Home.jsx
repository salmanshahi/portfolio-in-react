import { Link } from "react-router-dom";
function Home() {
  return (
    <div className=" mt-10 ml-10 ">
      <div className="flex justify-around">
        <div>
          <span className="bg-[#A855F7]  text-[#FFFFFF] rounded-full p-2 ">
            👋 Hello, I'm
          </span>
          <h2 className="mt-4 flex gap-4 text-5xl  text-[#FFFFFF]">
            Salman<span className="text-[#A855F7] ">Shahid</span>
          </h2>
          <h3 className=" mt-2 text-2xl font-bold text-gray-600">
            Flutter &{" "}
            <span className="text-purple-600">Full Stack Developer</span>
          </h3>
          <p className=" mt-2 text-gray-400 text-lg max-w-lg">
            I build modern, responsive web and mobile applications with Flutter
            and the MERN stack.
          </p>
          <div className="mt-4 flex gap-5 ">
            <button className="hover:bg-[#A855F7] bg-[#A855F7] font-bold text-[#FFFFFF] rounded-full p-2 cursor-pointer">
              🚀 View Projects
            </button>
            <button className=" text-[#A855F7] hover:bg-[#A855F7] hover:text-white border border-purple-600 rounded-full p-2 cursor-pointer">
              ✉️ Contact Me
            </button>
          </div>
          <div className="flex gap-10">
            <span className="mt-6 text-3xl text-[#A855F7]  flex-col  border-r inline-flex px-6">
              5+
              <span className=" text-gray-400 text-lg ">
                Projects Completed
              </span>
            </span>
            <span className="mt-6 text-3xl text-[#A855F7]  flex-col border-r inline-flex px-6">
              2+ <span className=" text-gray-400 text-lg">Technologies</span>
            </span>
            <span className="mt-6 text-3xl text-[#A855F7] flex flex-col">
              100%<span className=" text-gray-400 text-lg">Passion</span>
            </span>
          </div>
        </div>

        <div className="w-90">
          <img
            className="rounded-full border border-purple-600 shadow shadow-purple-500"
            src="https://i.pinimg.com/1200x/4a/27/95/4a279564a07b9e04d20d3cebd2429f54.jpg"
            alt="Profile"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;

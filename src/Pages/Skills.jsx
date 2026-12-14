function Skills() {
  return (
    <div>
      <div className="text-white flex flex-col items-center gap-3 mt-10">
        <h1 className="text-2xl font-bold">My Skills</h1>
        <span className="text-purple-600">Technologies I work with</span>
        <div className="flex flex-col items-center gap-3">
          <ol className=" gap-5 grid grid-cols-2">
            <li className=" bg-[#12121C]  rounded-xl p-6 hover:bg-purple-900 font-bold flex flex-col gap-2 items-center hover:scale-105 cursor-pointer transition-all duration-300 border-dashed border-t border-b  pb-2 border-purple-500">
              Frontend Development 💻
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                React.js
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                HTML5
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                CSS3
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                JavaScript
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex  justify-center border-b">
                Tailwind CSS
              </span>
            </li>
            <li className=" bg-[#12121C]  rounded-xl p-6 hover:bg-purple-900 font-bold flex flex-col gap-2 items-center hover:scale-105 cursor-pointer transition-all duration-300 border-dashed border-t border-b  border-purple-500">
              Backend Development ⚙️
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                Node.js
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                Express.js
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                MongoDB
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                REST APIs
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                JWT
              </span>
            </li>
            <li className=" bg-[#12121C]  rounded-xl p-6 hover:bg-purple-900 font-bold flex flex-col gap-2 items-center hover:scale-105 cursor-pointer transition-all duration-300 border-dashed border-t border-b  border-purple-500">
              Mobile Development 📱
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                Flutter
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                Dart
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                Firebase
              </span>
            </li>
            <li className=" bg-[#12121C]  rounded-xl p-6 hover:bg-purple-900 font-bold flex flex-col gap-2 items-center hover:scale-105 cursor-pointer transition-all duration-300 border-dashed border-t border-b  border-purple-500">
              Tools & Technologies 🛠️
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                Git
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                GitHub
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                VS Code
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                Postman
              </span>
              <span className="bg-purple-900 rounded-full px-3 py-1 flex justify-center border-b">
                npm
              </span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default Skills;

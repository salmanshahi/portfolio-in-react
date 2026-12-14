function About() {
  return (
    <div className="mt-10 text-amber-100 text-center flex justify-around items-center">
      <div className="w-90">
        <img
          className="rounded-full border border-purple-600 shadow shadow-purple-500"
          src="https://i.pinimg.com/1200x/4a/27/95/4a279564a07b9e04d20d3cebd2429f54.jpg"
          alt="Profile"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold ">About Me</h1>
        <span className="text-purple-600">Get to know me better</span>
        <p className="text-md text-gray-400 w-120">
          I'm a passionate Flutter & Full Stack Developer who loves turning
          ideas into real-world digital experiences. I enjoy building modern,
          responsive, and user-friendly web and mobile applications using
          Flutter and the MERN stack. I'm always exploring new technologies,
          improving my problem-solving skills, and challenging myself with new
          projects. My goal is to create impactful applications that combine
          clean design, great performance, a nd an excellent user experience.
        </p>
      </div>
    </div>
  );
}

export default About;

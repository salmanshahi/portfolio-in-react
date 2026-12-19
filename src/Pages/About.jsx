import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText);
function About({ aboutRef }) {
  const aboutMeRef = useRef(null);
  const imgRef = useRef(null);

  useGSAP(() => {
    const myText = SplitText.create(aboutMeRef.current, {
      type: "chars",
    });

    gsap.to(myText.chars, {
      opacity: 1,
      y: 20,
      stagger: 0.5,
    });
  });

  return (
    <div
      ref={aboutRef}
      className="mt-10 text-amber-100 text-center flex justify-around items-center my-scroll"
    >
      <div className="perspective-[200px]">
        <img
          ref={imgRef}
          className="cursor-pointer w-80 h-80 rounded-md border-4 border-white object-cover"
          src="https://i.pinimg.com/1200x/4a/27/95/4a279564a07b9e04d20d3cebd2429f54.jpg"
          alt="Profile"
          onMouseMove={(e) => {
            const rect = imgRef.current.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const widthX = mouseX / rect.width;
            const higthY = mouseY / rect.height;
            const rotationX = higthY * 30 - 15;
            const rotationY = widthX * 30 - 15;
            gsap.to(imgRef.current, {
              rotateX: rotationX,
              rotateY: rotationY,
              duration: 0.6,
            });
          }}
          onMouseLeave={() => {
            gsap.to(imgRef.current, {
              rotateX: 0,
              rotateY: 0,
              duration: 0.6,
            });
          }}
        />
      </div>
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold mb-3" ref={aboutMeRef}>
          About Me
        </h1>
        <span className="text-purple-600 text-md">Get to know me better</span>
        <p className="text-md text-gray-400 w-150 ml-10 px-4 text-justify leading-relaxed">
          I'm a passionate Flutter & Full Stack Developer who loves turning
          ideas into real-world digital experiences. I enjoy building modern,
          responsive, and user-friendly web and mobile applications using
          Flutter and the MERN stack. I'm always exploring new technologies,
          improving my problem-solving skills, and challenging myself with new
          projects. My goal is to create impactful applications that combine
          clean design, great performance, and an excellent user experience.
        </p>
      </div>
    </div>
  );
}

export default About;

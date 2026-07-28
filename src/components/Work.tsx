import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "AI Techies",
    category: "Artificial Intelligence",
    description: "An AI-powered virtual assistant platform supporting multilingual conversations, intelligent responses, voice interaction, and modern user experience.",
    tools: "React, TypeScript, Firebase, AI APIs, Tailwind CSS",
    image: "/images/Screenshot 2026-07-17 171927.png",
    video: "aitechies.mp4",
    link: "https://github.com/Beatkingsagar",
  },
  {
    title: "Interactive 3D Portfolio",
    category: "Web Development",
    description: "A cinematic portfolio experience featuring immersive 3D graphics, smooth animations, and interactive storytelling built using modern web technologies.",
    tools: "React, Three.js, React Three Fiber, GSAP, Tailwind CSS",
    image: "/images/Screenshot 2026-07-17 172035.png",
    video: "portfolio.mp4",
    link: "https://github.com/Beatkingsagar",
  },
  {
    title: "Bhagavad Gita AI",
    category: "Web Application",
    description: "A modern spiritual platform designed to explore the Bhagavad Gita through beautiful design, interactive content, and AI-powered experiences.",
    tools: "HTML, CSS, JavaScript, AI Integration",
    image: "/images/Screenshot 2026-07-17 172134.png",
    video: "bhagavadgita.mp4",
    link: "https://github.com/Beatkingsagar",
  },
  {
    title: "Jarvis AI Voice Assistant",
    category: "Artificial Intelligence",
    description: "A browser-based AI assistant capable of speech recognition, intelligent conversations, and voice-controlled automation.",
    tools: "JavaScript, Gemini API, Speech Recognition, AI Integration",
    image: "/images/Screenshot 2026-07-17 172512.png",
    video: "jarvis.mp4",
    link: "https://github.com/Beatkingsagar",
  },
  {
    title: "Computer Vision Projects",
    category: "Artificial Intelligence",
    description: "A collection of AI-powered applications including hand tracking, gesture recognition, face tracking, pose estimation, and real-time computer vision experiments.",
    tools: "Python, OpenCV, MediaPipe, TensorFlow",
    image: "/images/Screenshot 2026-07-17 174806.png",
    video: "computervision.mp4",
    link: "https://github.com/Beatkingsagar",
  },
  {
    title: "Doctor Strange Portal Effect",
    category: "Computer Vision",
    description: "An interactive portal simulation inspired by cinematic visual effects using computer vision, particles, and real-time rendering.",
    tools: "Python, OpenCV, MediaPipe",
    image: "/images/placeholder.webp",
    video: "portal.mp4",
    link: "https://github.com/Beatkingsagar",
  },
  {
    title: "TouchDesigner Interactive Experiences",
    category: "Creative Technology",
    description: "A collection of immersive installations featuring gesture-controlled visuals, particle systems, audio-reactive animations, AI face tracking, fluid simulations, generative art, and interactive digital experiences.",
    tools: "TouchDesigner, GLSL, MediaPipe, Python",
    image: "/images/Screenshot 2026-07-17 174705.png",
    video: "touchdesigner.mp4",
    link: "https://www.instagram.com/beatking._.sagar?igsh=MWFtNjRyZWwzbXpkcQ==",
  },
  {
    title: "Audio Reactive Visualizer",
    category: "Creative Coding",
    description: "A real-time visual experience where graphics, particles, and animations react dynamically to music and sound frequencies.",
    tools: "TouchDesigner, Audio Analysis, Generative Visuals",
    image: "/images/placeholder.webp",
    video: "visualizer.mp4",
    link: "https://www.instagram.com/beatking._.sagar?igsh=MWFtNjRyZWwzbXpkcQ==",
  },
  {
    title: "Interactive Particle Universe",
    category: "Interactive Installation",
    description: "A generative particle simulation where thousands of particles respond to user interaction in real time.",
    tools: "TouchDesigner, GLSL, Particle Systems",
    image: "/images/placeholder.webp",
    video: "particle.mp4",
    link: "https://www.instagram.com/beatking._.sagar?igsh=MWFtNjRyZWwzbXpkcQ==",
  },
  {
    title: "Gesture Controlled Fire Simulation",
    category: "Interactive Visual Effects",
    description: "A real-time fire simulation controlled through hand gestures using AI-powered tracking.",
    tools: "TouchDesigner, MediaPipe, Computer Vision",
    image: "/images/placeholder.webp",
    video: "fire.mp4",
    link: "https://www.instagram.com/beatking._.sagar?igsh=MWFtNjRyZWwzbXpkcQ==",
  },
  {
    title: "Smart Obstacle Avoiding Robot",
    category: "Robotics",
    description: "An award-winning autonomous robotic vehicle capable of intelligent obstacle detection and wireless control. Awarded 2nd Prize in a Robotics Competition.",
    tools: "Arduino, ESP32, Sensors, Motor Drivers",
    image: "/images/placeholder.webp",
    video: "robot.mp4",
    link: "https://github.com/Beatkingsagar",
  },
  {
    title: "AI Drone Safety System",
    category: "Artificial Intelligence",
    description: "An intelligent drone monitoring and emergency response concept using AI and computer vision.",
    tools: "Python, Computer Vision, Artificial Intelligence",
    image: "/images/placeholder.webp",
    video: "drone.mp4",
    link: "https://github.com/Beatkingsagar",
  },
  {
    title: "AI Livestock Triage System",
    category: "Machine Learning",
    description: "A machine learning solution developed for livestock disease prediction and healthcare decision support.",
    tools: "Python, Machine Learning, Data Analytics",
    image: "/images/placeholder.webp",
    video: "livestock.mp4",
    link: "https://github.com/Beatkingsagar",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info" style={project.image === "/images/placeholder.webp" ? { maxWidth: "800px" } : {}}>
                      <div className="carousel-number">
                        <h3>{index + 1 < 10 ? `0${index + 1}` : index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <p className="carousel-description" style={{ fontSize: "14px", fontWeight: "300", color: "#adacac", margin: "8px 0 0", lineHeight: "1.4" }}>
                          {project.description}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    {project.image !== "/images/placeholder.webp" && (
                      <div className="carousel-image-wrapper">
                        <WorkImage
                          image={project.image}
                          video={project.video}
                          alt={project.title}
                          link={project.link}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;

import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer</h4>
                <h5>Python, TensorFlow, CV</h5>
              </div>
              <h3>2025–</h3>
            </div>
            <p>
              Developing intelligent AI applications using Python, TensorFlow, OpenCV, MediaPipe, and modern Large Language Models. Building AI assistants, automation tools, and computer vision solutions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Creative Technologist</h4>
                <h5>TouchDesigner Artist</h5>
              </div>
              <h3>2025–</h3>
            </div>
            <p>
              Creating immersive interactive experiences, generative art, particle simulations, fluid simulations, audio-reactive visuals, gesture-controlled systems, and real-time installations using TouchDesigner.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Dev</h4>
                <h5>React, Three.js, Firebase</h5>
              </div>
              <h3>2024–</h3>
            </div>
            <p>
              Building responsive web applications using React, TypeScript, Tailwind CSS, Firebase, Three.js, and modern frontend technologies with a strong focus on performance, animations, and user experience.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Android Developer</h4>
                <h5>Java, Firebase, REST APIs</h5>
              </div>
              <h3>2023–</h3>
            </div>
            <p>
              Developing Android applications with Java, Firebase, REST APIs, and AI integrations focused on creating intuitive and scalable mobile experiences.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graphic Designer</h4>
                <h5>Video Editor</h5>
              </div>
              <h3>2021–</h3>
            </div>
            <p>
              Creating branding, social media content, motion graphics, promotional videos, UI designs, and digital assets using Photoshop, Canva, and professional editing software.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

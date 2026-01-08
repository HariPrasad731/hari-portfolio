import ProjectCard from "../ui/ProjectCard";
import { Link } from "react-router-dom";
import {
  FaReact,
  FaJsSquare,
  FaCss3Alt,
  FaFigma,
} from "react-icons/fa";

// ✅ IMPORT YOUR EXACT IMAGE FILES
import portfolioImg from "../../assets/images/portfolio.png";
import weatherAppImg from "../../assets/images/weather-app.png";
import credCloneImg from "../../assets/images/cred-clone.png";

export default function Projects() {
  return (
    <section className="bg-dark py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="bg-[#151a21] rounded-xl px-8 py-6 mb-10 flex justify-between items-center">
          <h2 className="text-white text-2xl font-extrabold">
            Recent Projects
          </h2>

          {/* SEE ALL → PROJECTS PAGE */}
          <Link
            to="/projects"
            className="text-white/70 text-sm font-medium hover:text-neon transition flex items-center gap-1"
          >
            See all <span className="text-lg">→</span>
          </Link>
        </div>

        {/* Cards (ONLY 3 — CORRECT) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Portfolio */}
          <ProjectCard
            image={portfolioImg}
            title="Portfolio"
            type="Frontend"
            description="Developed to showcase my skills in web development, my portfolio website exemplifies proficiency in technologies such as ReactJS, CSS, and Figma."
            tech={[
              { Icon: FaReact, color: "#61DAFB" },
              { Icon: FaJsSquare, color: "#F7DF1E" },
              { Icon: FaCss3Alt, color: "#1572B6" },
              { Icon: FaFigma, color: "#F24E1E" },
            ]}
          />

          {/* Weather App */}
          <ProjectCard
            image={weatherAppImg}
            title="Weather App"
            type="Frontend"
            description="Developed a full-stack weather app using NodeJS/Express for server-side logic and ReactJS for interactive frontend, delivering real-time weather data."
            tech={[
              { Icon: FaReact, color: "#61DAFB" },
              { Icon: FaJsSquare, color: "#F7DF1E" },
              { Icon: FaCss3Alt, color: "#1572B6" },
              { Icon: FaFigma, color: "#F24E1E" },
            ]}
          />

          {/* Cred Clone */}
          <ProjectCard
            image={credCloneImg}
            title="Cred Clone"
            type="Frontend"
            description="Crafted a responsive CRED landing page clone using ReactJS for modularity and interactivity, styled with CSS to match the original design."
            tech={[
              { Icon: FaReact, color: "#61DAFB" },
              { Icon: FaJsSquare, color: "#F7DF1E" },
              { Icon: FaCss3Alt, color: "#1572B6" },
              { Icon: FaFigma, color: "#F24E1E" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

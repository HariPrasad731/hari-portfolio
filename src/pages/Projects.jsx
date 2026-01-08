import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProjectCard from "../components/ui/ProjectCard";

import {
  FaReact,
  FaJsSquare,
  FaCss3Alt,
  FaFigma,
} from "react-icons/fa";

// LOCAL IMAGES (your real projects)
import portfolioImg from "../assets/images/portfolio.png";
import weatherAppImg from "../assets/images/weather-app.png";
import credCloneImg from "../assets/images/cred-clone.png";

// OUTSOURCED IMAGES (unique, royalty-free)
const authImg =
  "https://blog.pixelfreestudio.com/wp-content/uploads/2024/08/multi-factor-authentication-1-1024x682.jpg";

const todoImg =
  "https://i.ytimg.com/vi/WE8aYoGK0Ec/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAV9qKgpU3r4a1Lf_M-eyR6o_lQww";

const qrImg =
  "https://vyaparwebsiteimages.vypcdn.in/marketing-images/images/qr-code-scanner-file-upload/infographic_steps.webp";

const playlistImg =
  "https://storage.googleapis.com/pr-newsroom-wp/1/2025/06/Stickers-new-e1749585414783-1920x733.jpeg";

export default function Projects() {
  return (
    <>
      {/* HEADER */}
      <Navbar />

      {/* PAGE CONTENT */}
      <section className="bg-dark min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 space-y-10">

          {/* TITLE BAR */}
          <div className="bg-[#151a21] rounded-xl py-8 flex justify-center">
            <h1 className="font-condensed text-white text-[64px] tracking-tight">
              PROJECTS
            </h1>
          </div>

          {/* PROJECT GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* 1. Portfolio */}
            <ProjectCard
              image={portfolioImg}
              title="Portfolio"
              type="Frontend"
              description="Developed to showcase my skills in web development, demonstrating proficiency in ReactJS, CSS, and Figma."
              tech={[
                { Icon: FaReact, color: "#61DAFB" },
                { Icon: FaJsSquare, color: "#F7DF1E" },
                { Icon: FaCss3Alt, color: "#1572B6" },
                { Icon: FaFigma, color: "#F24E1E" },
              ]}
            />

            {/* 2. Weather App */}
            <ProjectCard
              image={weatherAppImg}
              title="Weather App"
              type="Full Stack"
              description="Full-stack weather application using NodeJS/Express and ReactJS to deliver real-time weather data."
              tech={[
                { Icon: FaReact, color: "#61DAFB" },
                { Icon: FaJsSquare, color: "#F7DF1E" },
                { Icon: FaCss3Alt, color: "#1572B6" },
                { Icon: FaFigma, color: "#F24E1E" },
              ]}
            />

            {/* 3. Cred Clone */}
            <ProjectCard
              image={credCloneImg}
              title="Cred Clone"
              type="Frontend"
              description="Responsive CRED landing page clone built using ReactJS with modern UI practices."
              tech={[
                { Icon: FaReact, color: "#61DAFB" },
                { Icon: FaJsSquare, color: "#F7DF1E" },
                { Icon: FaCss3Alt, color: "#1572B6" },
                { Icon: FaFigma, color: "#F24E1E" },
              ]}
            />

            {/* 4. User Authentication System */}
            <ProjectCard
              image={authImg}
              title="User Authentication System"
              type="Full Stack"
              description="Secure authentication system with login, signup, and protected routes following best security practices."
              tech={[
                { Icon: FaReact, color: "#61DAFB" },
                { Icon: FaJsSquare, color: "#F7DF1E" },
                { Icon: FaCss3Alt, color: "#1572B6" },
              ]}
            />

            {/* 5. Todo List */}
            <ProjectCard
              image={todoImg}
              title="Todo List"
              type="Frontend"
              description="A clean and responsive todo list application focused on productivity and task management."
              tech={[
                { Icon: FaReact, color: "#61DAFB" },
                { Icon: FaJsSquare, color: "#F7DF1E" },
                { Icon: FaCss3Alt, color: "#1572B6" },
              ]}
            />

            {/* 6. QR Scanner */}
            <ProjectCard
              image={qrImg}
              title="QR Scanner"
              type="Frontend"
              description="QR code scanner interface built with modern UI patterns and responsive layouts."
              tech={[
                { Icon: FaReact, color: "#61DAFB" },
                { Icon: FaJsSquare, color: "#F7DF1E" },
                { Icon: FaCss3Alt, color: "#1572B6" },
              ]}
            />

            {/* 7. Playlist Generator */}
            <ProjectCard
              image={playlistImg}
              title="Playlist Generator"
              type="Frontend"
              description="Music playlist generator UI inspired by modern streaming platforms and clean UX principles."
              tech={[
                { Icon: FaReact, color: "#61DAFB" },
                { Icon: FaJsSquare, color: "#F7DF1E" },
                { Icon: FaCss3Alt, color: "#1572B6" },
              ]}
            />

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
}

import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { projects } from "../data/projects";

import { FaArrowLeft } from "react-icons/fa";
import {
  FaReact,
  FaJsSquare,
  FaCss3Alt,
  FaFigma,
} from "react-icons/fa";

export default function ProjectDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  // find project by slug derived from title
  const project = projects.find(
    (p) => p.title.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!project) {
    return (
      <>
        <Navbar />
        <div className="bg-dark min-h-screen flex items-center justify-center text-white">
          Project not found
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      {/* HEADER */}
      <Navbar />

      {/* PAGE */}
      <section className="bg-dark min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 space-y-12">

          {/* BACK BUTTON */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/70 hover:text-neon transition"
          >
            <FaArrowLeft />
            Back
          </button>

          {/* TOP SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* IMAGE */}
            <div className="w-full">
              <img
                src={project.image}
                alt={project.title}
                className="w-full rounded-xl object-cover"
              />
            </div>

            {/* DETAILS */}
            <div className="space-y-5">
              <h1 className="text-white text-4xl font-bold">
                {project.title}
              </h1>

              <p className="text-neon font-medium text-lg">
                {project.type}
              </p>

              <p className="text-white/70 leading-relaxed">
                {project.description}
              </p>

              {/* TECH STACK — EXACT ICONS */}
              <div>
                <h3 className="text-white font-semibold mb-3">
                  Tech Stack
                </h3>

                <div className="flex gap-4 items-center">
                  <FaReact size={30} color="#61DAFB" />
                  <FaJsSquare size={30} color="#F7DF1E" />
                  <FaCss3Alt size={30} color="#1572B6" />
                  <FaFigma size={30} color="#F24E1E" />
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-4 mt-6">
                <button className="bg-neon text-dark px-6 py-2 rounded font-medium flex items-center gap-2">
                  Live Demo
                </button>
                <button className="bg-neon text-dark px-6 py-2 rounded font-medium flex items-center gap-2">
                  GitHub
                </button>
              </div>
            </div>
          </div>

          {/* MAIN FEATURES — PIN TO PIN */}
          <div className="bg-[#151a21] rounded-xl p-10">
            <h2 className="text-neon text-3xl font-bold mb-8">
              Main Features
            </h2>

            <div className="space-y-6">

              <div>
                <h4 className="text-white font-semibold text-lg mb-1">
                  Responsive Design:
                </h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  The website is designed to be responsive, ensuring a seamless
                  experience across various devices and screen sizes.
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold text-lg mb-1">
                  Modern UI/UX:
                </h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  The website features a modern and clean user interface,
                  providing a pleasant user experience with consistent color
                  schemes and typography throughout the site.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
}

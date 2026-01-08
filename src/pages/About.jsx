import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  FaReact,
  FaCss3Alt,
  FaFigma,
  FaInstagram,
  FaYoutube,
  FaGithub,
} from "react-icons/fa";
import { SiFirebase, SiExpo, SiQt } from "react-icons/si";
import { MdDownload } from "react-icons/md";

export default function About() {
  return (
    <>
      {/* HEADER */}
      <Navbar />

      {/* PAGE CONTENT */}
      <section className="bg-dark min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 space-y-10">

          {/* ABOUT TITLE BAR */}
          <div className="bg-[#151a21] rounded-xl py-8 flex justify-center">
            <h1 className="font-condensed text-white text-[64px] tracking-tight">
              ABOUT
            </h1>
          </div>

          {/* MAIN ABOUT CARD */}
          <div className="bg-[#151a21] rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

            {/* IMAGE */}
            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=600&q=80"
                alt="Profile"
                className="rounded-xl max-w-sm w-full object-cover"
              />
            </div>

            {/* TEXT */}
            <div className="text-white/80 text-sm leading-relaxed space-y-4">
              <p>
                I'm a Frontend Developer at{" "}
                <span className="text-neon">
                  Stackly
                </span>
                . My passion lies in building user-friendly solutions that enhance
                overall user experiences.
              </p>

              <p>
                I am currently focused on{" "}
                <span className="text-neon">
                  React Native, Expo, Firebase, and React
                </span>
                , leveraging these technologies to create responsive and
                functional applications.
              </p>

              <p>
                One of my ongoing projects is Rescue Paws, a mobile app designed
                to facilitate the rescue and adoption of stray and pet dogs. The
                app will soon be published on the{" "}
                <span className="text-neon">
                  Play Store and App Store
                </span>
                , and incorporates AI-driven features.
              </p>

              <p>
                I thrive in{" "}
                <span className="text-neon">
                  Agile Scrum environments
                </span>{" "}
                and believe collaboration and teamwork are essential to delivering
                successful projects.
              </p>

              <button className="mt-4 inline-flex items-center gap-2 border border-neon text-neon px-5 py-2 rounded-lg hover:bg-neon hover:text-dark transition">
                <MdDownload />
                Download Resume
              </button>
            </div>
          </div>

          {/* BOTTOM GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* SKILLS */}
            <div className="md:col-span-2 bg-[#151a21] rounded-xl p-6">
              <h2 className="text-white font-semibold mb-4">
                Skills
              </h2>

              <div className="flex flex-wrap gap-6 text-3xl">
                <FaReact className="text-[#61DAFB]" />
                <FaCss3Alt className="text-[#1572B6]" />
                <SiFirebase className="text-[#FFCA28]" />
                <SiExpo className="text-white" />
                <FaFigma className="text-[#F24E1E]" />
                <SiQt className="text-[#41CD52]" />
              </div>
            </div>

            {/* SOCIALS */}
            <div className="bg-[#151a21] rounded-xl p-6 flex items-center justify-center gap-6 text-3xl">
              <FaInstagram className="text-neon cursor-pointer" />
              <FaYoutube className="text-neon cursor-pointer" />
              <FaGithub className="text-neon cursor-pointer" />
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
}

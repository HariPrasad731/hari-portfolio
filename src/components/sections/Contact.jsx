import {
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";
import { SiBehance } from "react-icons/si";

export default function Contact() {
  return (
    <section className="bg-dark py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-neon rounded-2xl px-12 py-14 flex flex-col md:flex-row justify-between items-start gap-10">

          {/* LEFT */}
          <div>
            <h2 className="font-display text-dark text-[72px] leading-[0.95] tracking-tight mb-4">
              Get in Touch
            </h2>

            <p className="text-dark/80 max-w-sm text-sm leading-relaxed">
              If you are interested in my work or want to provide feedback
              about this website, I am open to exchanging ideas.
            </p>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-end gap-8">

            {/* Follow me on */}
            <div className="text-right">
              <p className="text-dark text-sm font-medium mb-3">
                Follow me on
              </p>

              <div className="flex gap-4 justify-end">
                <FaInstagram className="text-dark text-xl cursor-pointer" />
                <FaYoutube className="text-dark text-xl cursor-pointer" />
                <SiBehance className="text-dark text-xl cursor-pointer" />
                <FaGithub className="text-dark text-xl cursor-pointer" />
              </div>
            </div>

            {/* Contact Button */}
            <button className="flex items-center gap-3 border-2 border-dark text-dark px-6 py-2 rounded-xl text-sm font-medium hover:bg-dark hover:text-neon transition">
              Contact Me
              <FaPaperPlane className="text-sm" />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}

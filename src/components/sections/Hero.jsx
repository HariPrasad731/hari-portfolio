import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-dark overflow-hidden flex items-center justify-center">

      {/* ===== MOVING BACKGROUND TEXT ===== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

        {/* LINE 1 — ABOVE NAME */}
        <div className="absolute top-[30%] w-[200%] marquee-left">
          <span className="marquee-text">
            DESIGNER UI DEVELOPER DESIGNER UI DEVELOPER DESIGNER UI DEVELOPER
          </span>
        </div>

        {/* LINE 2 — BELOW NAME */}
        <div className="absolute top-[62%] w-[200%] marquee-right">
          <span className="marquee-text">
            FRONTEND DEVELOPER FRONTEND DEVELOPER FRONTEND DEVELOPER
          </span>
        </div>

      </div>

      {/* ===== FOREGROUND CONTENT ===== */}
      <div className="relative z-10 flex flex-col items-center text-center">

        <p className="text-neon mb-3 text-sm tracking-wide">
          Hey There I’m
        </p>

        <h1 className="font-condensed text-neon text-[140px] md:text-[180px] leading-[0.85] tracking-[-0.04em]">
          HARI
        </h1>

        <p className="mt-4 text-neon/80 text-sm max-w-xs">
          Currently working as Frontend Developer <br />
          at STACKLY
        </p>

        <div className="flex gap-6 mt-6">
          <a href="#" className="text-neon text-xl hover:scale-110 transition">
            <FaLinkedinIn />
          </a>
          <a href="#" className="text-neon text-xl hover:scale-110 transition">
            <FaGithub />
          </a>
        </div>

      </div>
    </section>
  );
}

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-dark overflow-hidden flex items-center justify-center text-center">
      {/* Background Outline Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none">
        <h1 className="uppercase text-[180px] md:text-[260px] font-extrabold tracking-wider text-neon/10 leading-none">
          DESIGNER UI
        </h1>
        <h1 className="uppercase text-[160px] md:text-[240px] font-extrabold tracking-wider text-neon/10 leading-none -mt-16">
          AND DEVELOPER FRONT
        </h1>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col items-center">
        <p className="text-neon mb-4 text-sm tracking-wide">
          Hey There I’m
        </p>

        <h1 className="font-condensed text-neon text-[140px] md:text-[180px] leading-[0.85] tracking-[-0.04em]">
  HARI
</h1>


        <p className="mt-4 text-neon/80 text-sm max-w-xs">
          Currently working as Frontend Developer <br />
          at STACKLY
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 mt-6">
          <a
            href="#"
            className="text-neon text-xl hover:scale-110 transition"
          >
            <FaLinkedinIn />
          </a>
          <a
            href="#"
            className="text-neon text-xl hover:scale-110 transition"
          >
            <FaGithub />
          </a>
        </div>
      </div>
    </section>
  );
}

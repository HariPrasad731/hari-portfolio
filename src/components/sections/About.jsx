export default function About() {
  return (
    <section className="w-full bg-dark py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-neon rounded-xl px-10 py-12 relative">
          {/* Title */}
          <h2 className="text-2xl font-bold text-center text-dark mb-6">
            About
          </h2>

          {/* Content */}
          <p className="text-dark/90 leading-relaxed max-w-5xl mx-auto text-sm md:text-base">
            Hi there! I&apos;m Hari, a Frontend Developer at Stackly with a passion for crafting user-centric experiences. I
            specialize in UI/UX design, front-end development, and graphic
            design, with expertise in HTML, CSS, JavaScript, React, Node.js,
            Tailwind CSS, QML, and C++. I thrive on collaboration and bring
            experience in agile scrum methodologies. Beyond coding, I enjoy
            photography, graphic design, and exploring music. Let&apos;s connect
            and bring your digital visions to life.
          </p>

          {/* Button */}
          <div className="flex justify-end mt-8">
            <button className="bg-dark text-neon px-5 py-2 rounded-md text-sm hover:opacity-90 transition">
              More...
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

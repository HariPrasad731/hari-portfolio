import footerLogo from "../../assets/images/footer-logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#0f141b] py-14">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* LEFT — EXACT LOGO IMAGE */}
        <div className="flex items-center">
          <img
            src={footerLogo}
            alt="Footer Logo"
            className="h-20 md:h-24 w-auto"
          />
        </div>

        {/* RIGHT — TEXT */}
        <div className="text-right">
          <p className="font-condensed text-[36px] leading-[0.9] tracking-[-0.05em] uppercase">
            <span className="text-white/50">DESIGNING THE </span>
            <span className="text-neon">EXTRAORDINARY</span>
            <br />
            <span className="text-white/50">ONE </span>
            <span className="text-neon">PIXEL</span>
            <span className="text-white/50"> AT A TIME.</span>
          </p>

          <p className="text-white/30 text-[11px] mt-2 tracking-wide">
            Portfolio v2.3 © 2026 Hari
          </p>
        </div>

      </div>
    </footer>
  );
}

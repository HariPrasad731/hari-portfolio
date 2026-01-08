import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-neon font-medium"
      : "text-white/80 hover:text-neon transition";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-dark/80 backdrop-blur">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center md:justify-center relative">

        {/* DESKTOP MENU (unchanged) */}
        <ul className="hidden md:flex gap-10 text-sm">
          <li>
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/projects" end className={linkClass}>
              Projects
            </NavLink>
          </li>

          <li>
            <NavLink to="/gallery" className={linkClass}>
              Gallery
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" end className={linkClass}>
              Contact
            </NavLink>
          </li>
        </ul>

        {/* HAMBURGER BUTTON (mobile only) */}
        <button
          className="md:hidden absolute right-6 text-white text-xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-[#0f141b] border-t border-white/10">
          <ul className="flex flex-col items-center gap-6 py-8 text-sm">
            <li>
              <NavLink
                to="/"
                end
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/projects"
                end
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                Projects
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/gallery"
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                Gallery
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                end
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

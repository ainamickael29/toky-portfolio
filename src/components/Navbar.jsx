import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToogle";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed z-50 left-1/2 -translate-x-1/2 lexend
      transition-all duration-300 ease-in-out
      ${
        scrolled
          ? "top-5 md:top-10 w-[90%] md:w-[60%] bg-[var(--bg-secondary)]/50 backdrop-blur-2xl shadow-md rounded-full py-3 px-4 md:px-6"
          : "top-0 w-full bg-transparent py-4 md:py-5 px-4 md:px-6"
      }`}
    >
      <div className="flex justify-between items-center">

        {/* LOGO */}
        <h1 className="title text-[var(--text-primary)] text-lg md:text-xl">
          TK.
        </h1>

        {/* LINKS (hidden on mobile) */}
        <div className="hidden md:flex gap-6 items-center text-xs">

          <a href="#projects-done" className="hover:text-[var(--secondary)] transition">
            TRAVAIL
          </a>

          <a href="#skills" className="hover:text-[var(--secondary)] transition">
            A PROPOS
          </a>

          <ThemeToggle />

        </div>

        {/* MOBILE ONLY THEME TOGGLE */}
        <div className="md:hidden">
          <ThemeToggle />
        </div>

      </div>
    </div>
  );
}

export default Navbar;
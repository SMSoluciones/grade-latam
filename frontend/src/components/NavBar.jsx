import React, { useState, useEffect } from "react";
import Logo from "../assets/Logo.svg";
import NavGlass from "./NavGlass";
import { Link, NavLink } from "react-router-dom";
import HamburgerMenu from "./HamburgerMenu";

const ThemeToggle = ({ darkMode, onToggleDarkMode, mobile = false }) => (
  <button
    type="button"
    onClick={onToggleDarkMode}
    className={`inline-flex items-center justify-center rounded-full border transition ${
      darkMode
        ? mobile
          ? "h-12 w-12 border-[#3e638f] bg-[#132846]/92 text-[#ffd88a] shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
          : "h-11 w-11 border-[#3e638f] bg-[#132846]/88 text-[#ffd88a] shadow-[0_10px_24px_rgba(0,0,0,0.24)]"
        : mobile
          ? "h-12 w-12 border-[#c2d4ee] bg-white/80 text-primary"
          : "h-11 w-11 border-[#c2d4ee] bg-white/75 text-primary"
    }`}
    aria-label={darkMode ? "Activar modo claro" : "Activar modo oscuro"}
    title={darkMode ? "Modo claro" : "Modo oscuro"}
  >
    {darkMode ? (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" strokeLinecap="round" />
        <path d="M12 20v2" strokeLinecap="round" />
        <path d="m4.93 4.93 1.41 1.41" strokeLinecap="round" />
        <path d="m17.66 17.66 1.41 1.41" strokeLinecap="round" />
        <path d="M2 12h2" strokeLinecap="round" />
        <path d="M20 12h2" strokeLinecap="round" />
        <path d="m6.34 17.66-1.41 1.41" strokeLinecap="round" />
        <path d="m19.07 4.93-1.41 1.41" strokeLinecap="round" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M21 14.2A8.5 8.5 0 1 1 9.8 3 7 7 0 0 0 21 14.2Z" />
      </svg>
    )}
  </button>
);

const NavBar = ({ links = [], darkMode = false, onToggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleNavLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 26);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav
      className={`fixed top-4 md:top-10 left-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "nav-scrolled" : ""
      }`}
    >
      <div className="section-shell">
        <div className="glass-topbar relative flex justify-between items-center rounded-full px-4 md:px-5 py-2.5 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          <Link to="/" className="flex w-fit items-center pl-1 md:pl-2">
            <img src={Logo} alt="Grade" className={`h-9 w-auto max-w-[40vw] object-contain ${darkMode ? "logo-white-filter" : ""}`} />
          </Link>

          <div className="hidden xl:contents">
            <ul className="relative isolate flex gap-1">
              <NavGlass />
              {links.map((link, index) => (
                <li key={index}>
                  <NavLink
                    data-glass-link
                    to={link.href}
                    className="relative flex h-11 items-center whitespace-nowrap rounded-full px-4 text-[15px] font-semibold transition-colors"
                    onClick={handleNavLinkClick}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="nav-actions flex items-center justify-self-end gap-3">
              <a
                href="https://www.gradelatam.com.ar/login"
                target="_blank"
                rel="noreferrer"
                className="nav-platform"
              >
                Plataforma
              </a>
              <ThemeToggle darkMode={darkMode} onToggleDarkMode={onToggleDarkMode} />
            </div>
          </div>

          <div className="xl:hidden flex items-center gap-2 pr-1 md:pr-2">
            <button
              onClick={toggleMenu}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full focus:outline-none z-50 relative transition ${
                darkMode ? "text-white hover:bg-white/10" : "text-gray-600 hover:bg-white/55"
              }`}
              aria-label={isMenuOpen ? "Cerrar menu" : "Abrir menu"}
            >
              <svg
                className={`w-8 h-8 transition-transform duration-300 ${
                  isMenuOpen ? "rotate-90" : "rotate-0"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>

          <HamburgerMenu
            darkMode={darkMode}
            onToggleDarkMode={onToggleDarkMode}
            links={links}
            isMenuOpen={isMenuOpen}
            toggleMenu={toggleMenu}
          />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;

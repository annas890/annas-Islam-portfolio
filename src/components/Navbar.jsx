import { useState, useEffect } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certifications" },
    { name: "CV", href: "#cv" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const sections = document.querySelectorAll(
      "#about, #skills, #projects, #experience, #education, #certifications, #cv, #contact",
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveLink(`#${visibleSections[0].target.id}`);
        }
      },
      {
        rootMargin: "-110px 0px -70% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const linkStyle =
    "group relative whitespace-nowrap text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-cyan-400 focus-visible:text-cyan-400";

  return (
    <nav className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl border border-slate-700/70 bg-slate-950/85 px-4 py-3 shadow-lg shadow-black/20 backdrop-blur-xl sm:rounded-full sm:px-6">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="shrink-0 text-2xl font-extrabold tracking-tight text-cyan-400 transition duration-300 hover:scale-105"
            >
              AI<span className="text-white">.</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden flex-1 items-center justify-center gap-x-5 lg:flex xl:gap-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  className={`${linkStyle} ${
                    activeLink === link.href ? "text-cyan-400" : ""
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute -bottom-2 left-0 h-0.5 w-full origin-left rounded-full bg-cyan-400 transition-transform duration-300 ${
                      activeLink === link.href
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    }`}
                  />
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-xl text-cyan-400 transition duration-300 hover:border-cyan-500 hover:bg-cyan-500/10 lg:hidden"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <div
              id="mobile-navigation"
              className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-800 pt-4 lg:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.href);
                    setMenuOpen(false);
                  }}
                  className={`rounded-xl border px-3 py-3 text-center text-sm font-medium transition duration-300 ${
                    activeLink === link.href
                      ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400"
                      : "border-transparent text-slate-300 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-400"
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

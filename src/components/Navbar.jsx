import { useEffect, useRef, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  FiSun,
  FiMoon,
  FiDownload,
  FiMenu,
  FiX,
} from "react-icons/fi";

import {
  slideDown,
  mobileMenu,
  buttonHover,
  buttonTap,
} from "../utils/animations";

import "../styles/navbar.css";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef(null);
  const menuButtonRef = useRef(null);

  const reduceMotion = useReducedMotion();

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });

  /* Theme management */

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme still works when storage is unavailable.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === "dark" ? "light" : "dark"
    );
  };

  /* Active section detection */

useEffect(() => {
  let navigating = false;
  let navigationTimeout;

  const sections = navLinks
    .map(({ id }) => document.getElementById(id))
    .filter(Boolean);

  const handleScroll = () => {
    setScrolled(window.scrollY > 30);

    if (navigating) return;

    const marker = Math.max(140, window.innerHeight * 0.25);
    let current = "home";
    let closest = -Infinity;
    for (const section of sections) {
      const top = section.getBoundingClientRect().top;
      if (top <= marker && top > closest) {
        closest = top;
        current = section.id;
      }
    }

    const reachedBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 5;

    if (reachedBottom) {
      current = "contact";
    }

    setActive(current);
  };

  const finishNavigation = () => {
    navigating = false;

    clearTimeout(navigationTimeout);

    handleScroll();
  };

  const startNavigation = (event) => {
    navigating = true;

    setActive(event.detail.id);

    clearTimeout(navigationTimeout);

    navigationTimeout = setTimeout(
      finishNavigation,
      1500
    );
  };

  const handleManualScroll = () => {
    if (navigating) {
      finishNavigation();
    }
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  window.addEventListener("resize", handleScroll);

  window.addEventListener(
    "portfolio-navigation",
    startNavigation
  );

  window.addEventListener(
    "portfolio-navigation-end",
    finishNavigation
  );

  window.addEventListener(
    "wheel",
    handleManualScroll,
    { passive: true }
  );

  window.addEventListener(
    "touchstart",
    handleManualScroll,
    { passive: true }
  );

  window.addEventListener(
    "keydown",
    handleManualScroll
  );

  return () => {
    clearTimeout(navigationTimeout);

    window.removeEventListener("scroll", handleScroll);

    window.removeEventListener("resize", handleScroll);

    window.removeEventListener(
      "portfolio-navigation",
      startNavigation
    );

    window.removeEventListener(
      "portfolio-navigation-end",
      finishNavigation
    );

    window.removeEventListener(
      "wheel",
      handleManualScroll
    );

    window.removeEventListener(
      "touchstart",
      handleManualScroll
    );

    window.removeEventListener(
      "keydown",
      handleManualScroll
    );
  };
}, []);

  /* Close mobile menu on outside click */

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1080) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  const handleNavigation = (id) => {
    setActive(id);
    setOpen(false);
  };

  return (
    <motion.header
      className="navbar-wrapper"
      variants={slideDown}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
    >
      <nav
        ref={navRef}
        className={`portfolio-navbar ${
          scrolled ? "navbar-scrolled" : ""
        }`}
        aria-label="Main navigation"
      >
        {/* Brand */}

        <a
          href="#home"
          className="navbar-brand"
          onClick={() => handleNavigation("home")}
        >
          <motion.span
            className="navbar-logo"
            whileHover={
              reduceMotion ? undefined : { rotate: -6 }
            }
          >
            SK
          </motion.span>

          <span className="navbar-brand-text">
            Samal<span>.dev</span>
          </span>
        </a>

        {/* Desktop navigation */}

        <div className="navbar-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar-link ${
                active === link.id ? "nav-active" : ""
              }`}
              onClick={() => handleNavigation(link.id)}
              aria-current={
                active === link.id ? "location" : undefined
              }
            >
              {active === link.id && (
                <motion.span
                  layoutId="activeNavbarIndicator"
                  className="navbar-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 32,
                  }}
                />
              )}

              <span className="navbar-link-label">
                {link.label}
              </span>
            </a>
          ))}
        </div>

        {/* Right-side actions */}

        <div className="navbar-actions">
          {/* Theme switch */}

          <motion.button
            type="button"
            className="navbar-theme"
            onClick={toggleTheme}
            whileTap={buttonTap}
            aria-label={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              theme === "dark"
                ? "Light mode"
                : "Dark mode"
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 90,
                  scale: 0.7,
                }}
                transition={{ duration: 0.2 }}
              >
                {theme === "dark" ? (
                  <FiSun size={19} />
                ) : (
                  <FiMoon size={19} />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Resume */}

          <motion.a
            href="/Samal-Kumar-Resume.pdf"
            download
            className="navbar-resume"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            Resume
            <FiDownload size={15} />
          </motion.a>

          {/* Mobile menu button */}

          <motion.button
            ref={menuButtonRef}
            type="button"
            className="navbar-menu-button"
            onClick={() => setOpen((previous) => !previous)}
            whileTap={buttonTap}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: -45,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  rotate: 45,
                }}
                transition={{ duration: 0.15 }}
              >
                {open ? (
                  <FiX size={23} />
                ) : (
                  <FiMenu size={23} />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile navigation */}

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-navigation"
              className="navbar-mobile"
              variants={mobileMenu}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={
                reduceMotion ? { duration: 0 } : undefined
              }
            >
              <div className="navbar-mobile-inner">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`navbar-mobile-link ${
                      active === link.id
                        ? "mobile-active"
                        : ""
                    }`}
                    onClick={() => handleNavigation(link.id)}
                    aria-current={
                      active === link.id
                        ? "location"
                        : undefined
                    }
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, x: -12 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: reduceMotion ? 0 : index * 0.035,
                      duration: 0.2,
                    }}
                  >
                    <span>{link.label}</span>

                    {active === link.id && (
                      <span className="mobile-active-dot" />
                    )}
                  </motion.a>
                ))}

                <div className="navbar-mobile-divider" />

                <a
                  href="/Samal-Kumar-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="navbar-mobile-resume"
                  onClick={() => setOpen(false)}
                >
                  View Resume
                  <FiDownload size={17} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
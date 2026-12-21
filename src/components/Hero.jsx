import { useEffect, useRef, useState } from "react";

import {
  motion,
  animate,
  useInView,
  useReducedMotion,
} from "motion/react";

import {
  FiArrowUpRight,
  FiArrowDown,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiBriefcase,
} from "react-icons/fi";

import {
  fadeUp,
  heroContainer,
  buttonHover,
  buttonTap,
  smoothEase,
} from "../utils/animations";

// import profileImg from "../assets/profile.jpg";
import profileImg from "../assets/profile.png";


import "../styles/hero.css";

/* =========================================
   SOCIAL LINKS
========================================= */

const socialLinks = [
  {
    name: "GitHub",
    icon: FiGithub,
    href: "https://github.com/Samal-kr-101",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    href: "https://www.linkedin.com/in/samal-kumar-dev/",
  },
  {
    name: "Email",
    icon: FiMail,
    href: "mailto:samalkr7739@gmail.com",
  },
];

/* =========================================
   ENGINEERING STATISTICS
========================================= */

const statistics = [
  {
    value: 5,
    suffix: "+",
    label: "Applications Deployed",
  },
  {
    value: 32,
    suffix: "+",
    label: "REST API Endpoints",
  },
  {
    value: 100,
    suffix: "+",
    label: "DSA Problems Solved",
  },
];

/* =========================================
   ANIMATED COUNTER
========================================= */

function AnimatedCounter({ value, suffix }) {
  const counterRef = useRef(null);

  const isInView = useInView(counterRef, {
    once: true,
    amount: 0.5,
  });

  const reduceMotion = useReducedMotion();

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      setCount(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.6,
      ease: smoothEase,

      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, value, reduceMotion]);

  return (
    <span
      ref={counterRef}
      className="hero-stat-number"
      aria-label={`${value}${suffix}`}
    >
      <span aria-hidden="true">
        {count}
        <span className="hero-stat-suffix">{suffix}</span>
      </span>
    </span>
  );
}

/* =========================================
   HERO COMPONENT
========================================= */

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="hero-section"
      aria-labelledby="hero-heading"
    >
      {/* Background decoration */}

      <div
        className="hero-ambient"
        aria-hidden="true"
      />

      <div className="container hero-container">
        <div className="hero-main">

          {/* ==================================
              LEFT CONTENT
          ================================== */}

          <motion.div
            className="hero-content"
            variants={heroContainer}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
          >
            {/* Availability */}

            <motion.div
              className="hero-availability"
              variants={fadeUp}
            >
              <span className="hero-status-indicator">
                <span className="hero-status-pulse" />
              </span>

              <span>Available for full-time roles</span>
            </motion.div>

            {/* Name */}

            <motion.h1
              id="hero-heading"
              className="hero-name"
              variants={fadeUp}
            >
              Samal Kumar<span>.</span>
            </motion.h1>

            {/* Professional title */}

            <motion.h2
              className="hero-role"
              variants={fadeUp}
            >
              Full-Stack Software Engineer
            </motion.h2>

            {/* Introduction */}

            <motion.p
              className="hero-description"
              variants={fadeUp}
            >
              I build web applications with{" "}
              <strong>React, TypeScript and Node.js.</strong>{" "}
              Currently contributing to a live architecture
              and interior design platform at{" "}
              <a
                href="#experience"
                className="hero-company"
              >
                Vastoco
              </a>
              , working on authentication, REST APIs,
              PostgreSQL and cloud storage.
            </motion.p>

            {/* Action buttons */}

            <motion.div
              className="hero-actions"
              variants={fadeUp}
            >
              <motion.a
                href="#projects"
                className="hero-primary-button"
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                View Projects

                <FiArrowUpRight
                  size={19}
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="/Samal-Kumar-Resume.pdf"
                download
                className="hero-secondary-button"
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                <FiDownload
                  size={17}
                  aria-hidden="true"
                />

                Download Resume
              </motion.a>
            </motion.div>

            {/* Social links */}

            <motion.div
              className="hero-connections"
              variants={fadeUp}
            >
              <div className="hero-socials">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target={
                        social.name === "Email"
                          ? undefined
                          : "_blank"
                      }
                      rel="noopener noreferrer"
                      className="hero-social-link"
                      aria-label={social.name}
                      title={social.name}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { y: -3 }
                      }
                      whileTap={buttonTap}
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </div>

              <span
                className="hero-divider"
                aria-hidden="true"
              />

              <div className="hero-location">
                <FiMapPin size={16} />

                <span>Raipur, India</span>
              </div>

              <a
                href="#contact"
                className="hero-contact-link"
              >
                Contact Me
                <FiArrowUpRight size={15} />
              </a>
            </motion.div>
          </motion.div>

          {/* ==================================
              RIGHT PORTRAIT
          ================================== */}

          <motion.div
            className="hero-visual"
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    scale: 0.94,
                    y: 28,
                  }
            }
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: reduceMotion ? 0 : 0.25,
              ease: smoothEase,
            }}
          >
            <div className="hero-portrait-wrapper">

              {/* Decorative glow */}

              <div
                className="hero-portrait-glow"
                aria-hidden="true"
              />

              {/* Decorative grid */}

              <div
                className="hero-dot-grid"
                aria-hidden="true"
              />

              {/* Offset frame */}

              <div
                className="hero-offset-frame"
                aria-hidden="true"
              />

              {/* Profile image */}

              <motion.div
                className="hero-portrait"
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -4 }
                }
                transition={{
                  duration: 0.4,
                  ease: smoothEase,
                }}
              >
                <img
                  src={profileImg}
                  alt="Samal Kumar, Full-Stack Software Engineer"
                  className="hero-profile-image"
                  fetchPriority="high"
                />
              </motion.div>

              {/* Floating experience card */}

              <motion.a
                href="#experience"
                className="hero-experience-card"
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        x: -20,
                      }
                }
                animate={{
                  opacity: 1,
                  x: 0,
                  y: reduceMotion ? 0 : [0, -5, 0],
                }}
                transition={{
                  opacity: {
                    duration: 0.6,
                    delay: reduceMotion ? 0 : 0.7,
                  },

                  x: {
                    duration: 0.6,
                    delay: reduceMotion ? 0 : 0.7,
                  },

                  y: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                <div className="hero-experience-icon">
                  <FiBriefcase size={22} />
                </div>

                <div className="hero-experience-info">
                  <span className="hero-experience-title">
                    Full-Stack Engineering Intern
                  </span>

                  <span className="hero-experience-company">
                    Vastoco · Remote
                  </span>
                </div>

                <FiArrowUpRight
                  className="hero-experience-arrow"
                  size={17}
                />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* ==================================
            STATISTICS
        ================================== */}

        <motion.div
          className="hero-statistics"
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 20,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: smoothEase,
          }}
        >
          {statistics.map((stat) => (
            <div
              key={stat.label}
              className="hero-stat-item"
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
              />

              <span className="hero-stat-label">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}

        <motion.a
          href="#about"
          className="hero-scroll-indicator"
          aria-label="Scroll to About section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: reduceMotion ? 0 : 1.1,
            duration: 0.5,
          }}
        >
          <span>Explore more</span>

          <motion.span
            className="hero-scroll-arrow"
            animate={
              reduceMotion
                ? undefined
                : { y: [0, 4, 0] }
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FiArrowDown size={16} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
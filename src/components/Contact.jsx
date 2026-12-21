import { useEffect, useRef, useState } from "react";

import {
  motion,
  useReducedMotion,
  AnimatePresence,
} from "motion/react";

import {
  FiMail,
  FiLinkedin,
  FiGithub,
  FiArrowUpRight,
  FiDownload,
  FiCopy,
  FiCheck,
  FiMapPin,
  FiBriefcase,
} from "react-icons/fi";

import {
  fadeUp,
  staggerContainer,
  buttonHover,
  buttonTap,
} from "../utils/animations";

import "../styles/contact.css";

/* =========================================
   CONTACT INFORMATION
========================================= */

const email = "samalkr7739@gmail.com";

const socialLinks = [
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "Connect professionally",
    href: "https://www.linkedin.com/in/samal-kumar-dev/",
    icon: FiLinkedin,
  },
  {
    id: "github",
    title: "GitHub",
    description: "Explore my repositories",
    href: "https://github.com/Samal-kr-101",
    icon: FiGithub,
  },
];

/* =========================================
   CONTACT COMPONENT
========================================= */

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const [copyStatus, setCopyStatus] = useState("");

  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);

      setCopyStatus("Copied!");
    } catch {
      setCopyStatus("Select the email to copy");
    }

    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setCopyStatus("");
    }, 2500);
  };

  return (
    <section
      id="contact"
      className="connect-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <motion.div
          className="connect-panel"
          variants={staggerContainer}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >
          {/* Background decoration */}

          <div
            className="connect-glow"
            aria-hidden="true"
          />

          <div
            className="connect-pattern"
            aria-hidden="true"
          />

          <div className="connect-layout">

            {/* LEFT CONTENT */}

            <motion.div
              className="connect-content"
              variants={fadeUp}
            >
              <div className="connect-eyebrow">
                <span />

                Get In Touch
              </div>

              <h2 id="contact-heading">
                Let's work
                <br />
                <span>together.</span>
              </h2>

              <p className="connect-description">
                I'm currently looking for full-time
                Software Engineer and Full-Stack
                Developer roles. If you're building
                a product and think my experience
                could help your team, I'd love to
                hear from you.
              </p>

              {/* Availability */}

              <div className="connect-availability">
                <span className="connect-status-dot" />

                Available for full-time opportunities
              </div>

              {/* Location */}

              <div className="connect-meta">
                <div className="connect-meta-item">
                  <FiMapPin size={17} />

                  <span>Raipur, India</span>
                </div>

                <div className="connect-meta-item">
                  <FiBriefcase size={17} />

                  <span>Open to relocation</span>
                </div>
              </div>

              {/* Main actions */}

              <div className="connect-actions">
                <motion.a
                  href={`mailto:${email}`}
                  className="connect-primary"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                >
                  <FiMail size={18} />

                  Email Me

                  <FiArrowUpRight size={17} />
                </motion.a>

                <motion.a
                  href="/Samal-Kumar-Resume.pdf"
                  download
                  className="connect-secondary"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                >
                  <FiDownload size={17} />

                  Download Resume
                </motion.a>
              </div>
            </motion.div>

            {/* RIGHT CONTACT CARDS */}

            <motion.div
              className="connect-links"
              variants={staggerContainer}
            >
              {/* Email card */}

              <motion.div
                className="connect-link-card"
                variants={fadeUp}
              >
                <div className="connect-link-icon">
                  <FiMail size={23} />
                </div>

                <div className="connect-link-content">
                  <h3>Email Address</h3>

                  <a
                    href={`mailto:${email}`}
                    className="connect-email"
                  >
                    {email}
                  </a>

                  <span
                    className="connect-copy-status"
                    role="status"
                  >
                    {copyStatus}
                  </span>
                </div>

                <motion.button
                  type="button"
                  className="connect-copy-button"
                  onClick={copyEmail}
                  whileTap={buttonTap}
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  <AnimatePresence
                    mode="wait"
                    initial={false}
                  >
                    {copyStatus === "Copied!" ? (
                      <motion.span
                        key="copied"
                        initial={{
                          opacity: 0,
                          scale: 0.7,
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        exit={{ opacity: 0 }}
                      >
                        <FiCheck size={19} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <FiCopy size={18} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.div>

              {/* LinkedIn and GitHub */}

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="connect-link-card"
                    variants={fadeUp}
                    whileHover={
                      reduceMotion
                        ? undefined
                        : { y: -4 }
                    }
                  >
                    <div className="connect-link-icon">
                      <Icon size={23} />
                    </div>

                    <div className="connect-link-content">
                      <h3>{social.title}</h3>

                      <p>{social.description}</p>
                    </div>

                    <div className="connect-link-arrow">
                      <FiArrowUpRight size={21} />
                    </div>
                  </motion.a>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
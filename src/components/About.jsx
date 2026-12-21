import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  FiCode,
  FiServer,
  FiDatabase,
  FiBookOpen,
  FiArrowUpRight,
  FiMapPin,
  FiCheckCircle,
  FiLayers,
  FiCpu,
} from "react-icons/fi";

import {
  fadeUp,
  staggerContainer,
  buttonHover,
  buttonTap,
} from "../utils/animations";

import "../styles/about.css";

/* =========================================
   ENGINEERING HIGHLIGHTS
========================================= */

const highlights = [
  "Full-stack product development",
  "REST API design and integration",
  "Authentication and access control",
  "Database design and data persistence",
  "AI integration and real-time communication",
];

/* =========================================
   ABOUT CARDS
========================================= */

const engineeringCards = [
  {
    id: "frontend",
    icon: FiCode,
    title: "Frontend Engineering",
    description:
      "Building responsive interfaces with reusable components and thoughtful user interactions.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
  },

  {
    id: "backend",
    icon: FiServer,
    title: "Backend Engineering",
    description:
      "Developing REST APIs, authentication workflows and business logic for web applications.",
    technologies: [
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },

  {
    id: "database",
    icon: FiDatabase,
    title: "Data & Infrastructure",
    description:
      "Working with relational and document databases, data validation and cloud storage.",
    technologies: [
      "PostgreSQL",
      "Prisma",
      "MongoDB",
    ],
  },

  {
    id: "learning",
    icon: FiCpu,
    title: "Currently Exploring",
    description:
      "Deepening my understanding of backend architecture, system design and AI-integrated applications.",
    technologies: [
      "System Design",
      "Spring Boot",
      "AI Integration",
    ],
  },
];

/* =========================================
   ABOUT COMPONENT
========================================= */

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="container">

        {/* Section heading */}

        <motion.div
          className="about-heading"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="about-eyebrow">
            <span className="about-eyebrow-line" />

            About Me
          </div>

          <h2 id="about-heading">
            Beyond the
            <span> code.</span>
          </h2>

          <p>
            A little about my background, engineering
            interests and the work I enjoy doing.
          </p>
        </motion.div>

        {/* Main bento layout */}

        <div className="about-layout">

          {/* Personal introduction */}

          <motion.article
            className="about-profile-card"
            variants={fadeUp}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <div
              className="about-profile-glow"
              aria-hidden="true"
            />

            <div className="about-profile-top">
              <div className="about-main-icon">
                <FiLayers size={24} />
              </div>

              <span className="about-profile-label">
                Developer Profile
              </span>
            </div>

            <h3>
              Building products.
              <br />
              <span>Solving problems.</span>
            </h3>

            <div className="about-biography">
              <p>
                I'm <strong>Samal Kumar</strong>, a
                Full-Stack Developer and final-year
                Information Technology student based
                in Raipur, India.
              </p>

              <p>
                Currently, I'm working as a{" "}
                <strong>
                  Full-Stack Engineering Intern at Vastoco
                </strong>
                , contributing to a live architecture
                and interior design platform.
              </p>

              <p>
                My work spans authentication, API
                integration, data persistence and cloud
                storage. I particularly enjoy understanding
                how backend systems behave when requests
                fail, data changes or multiple users
                interact with the same application.
              </p>
            </div>

            {/* Engineering highlights */}

            <div className="about-highlights">
              {highlights.map((highlight) => (
                <div
                  className="about-highlight"
                  key={highlight}
                >
                  <FiCheckCircle
                    size={17}
                    aria-hidden="true"
                  />

                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            {/* Profile footer */}

            <div className="about-profile-footer">
              <motion.a
                href="#experience"
                className="about-experience-link"
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                Explore Experience

                <FiArrowUpRight size={18} />
              </motion.a>
            </div>
          </motion.article>

          {/* Engineering cards */}

          <motion.div
            className="about-engineering-grid"
            variants={staggerContainer}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {engineeringCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.article
                  key={card.id}
                  className="about-engineering-card"
                  variants={fadeUp}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -5 }
                  }
                >
                  <div className="about-card-top">
                    <div className="about-card-icon">
                      <Icon size={22} />
                    </div>

                    <span className="about-card-index">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>{card.title}</h3>

                  <p>{card.description}</p>

                  <div className="about-technologies">
                    {card.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="about-tech-tag"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Additional information */}

        <motion.div
          className="about-info-strip"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="about-info-item">
            <div className="about-info-icon">
              <FiBookOpen size={21} />
            </div>

            <div>
              <span className="about-info-label">
                Education
              </span>

              <p>B.Tech — Information Technology</p>
            </div>
          </div>

          <div className="about-info-item">
            <div className="about-info-icon">
              <FiMapPin size={21} />
            </div>

            <div>
              <span className="about-info-label">
                Location
              </span>

              <p>Raipur, India · Open to relocation</p>
            </div>
          </div>

          <div className="about-info-item">
            <div className="about-info-icon">
              <FiCheckCircle size={21} />
            </div>

            <div>
              <span className="about-info-label">
                Availability
              </span>

              <p>Full-time opportunities</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
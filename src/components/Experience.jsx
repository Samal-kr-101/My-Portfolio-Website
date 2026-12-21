import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  FiBriefcase,
  FiCalendar,
  FiMapPin,
  FiChevronDown,
  FiCheckCircle,
  FiBookOpen,
  FiCode,
  FiArrowUpRight,
} from "react-icons/fi";

import {
  fadeUp,
  smoothEase,
} from "../utils/animations";

import "../styles/experience.css";

/* =========================================
   PROFESSIONAL EXPERIENCE DATA
========================================= */

const experiences = [
  {
    id: "vastoco",

    company: "Vastoco Private Limited",

    role: "Full-Stack Engineering Intern",

    duration: "Sep 2026 — Present",

    location: "Remote",

    type: "Internship",

    current: true,

    icon: FiBriefcase,

    description:
      "Contributing to a live architecture and interior design platform, developing features across the frontend, backend and database layers within a TypeScript monorepo.",

    contributions: [
      {
        title: "Authentication & Session Management",

        description:
          "Improved WhatsApp OTP authentication, role-based redirection, session persistence and password recovery workflows.",
      },

      {
        title: "API Integration",

        description:
          "Integrated service-offering APIs to retrieve and update professional services through the profile editor.",
      },

      {
        title: "Data Persistence & Reliability",

        description:
          "Improved profile and project data persistence, added concurrency protection for availability updates and implemented partial-save recovery.",
      },

      {
        title: "Cloud Storage & Media Management",

        description:
          "Integrated Cloudflare R2 image uploads, improved image validation and implemented ownership-scoped media deletion.",
      },

      {
        title: "Engineering Quality",

        description:
          "Verified changes using automated tests, TypeScript checks, architecture boundary checks and formatting checks while collaborating through Git pull requests.",
      },
    ],

    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Cloudflare R2",
      "REST APIs",
      "Git",
    ],
  },

  {
    id: "iisppr",

    company: "IISPPR",

    fullName:
      "International Institute of SDGs and Public Policy Research",

    role: "Full Stack Developer Intern",

    duration: "Jun 2026 — Aug 2026",

    location: "Remote",

    type: "Internship",

    current: false,

    icon: FiCode,

    description:
      "Developed full-stack web application modules using the MERN stack, integrating frontend components with backend services and database operations.",

    contributions: [
      {
        title: "Frontend Development",

        description:
          "Developed reusable React components and responsive interfaces for web application modules.",
      },

      {
        title: "Backend Development",

        description:
          "Integrated Node.js and Express.js services with MongoDB and JWT-authenticated REST APIs.",
      },

      {
        title: "Debugging & Collaboration",

        description:
          "Resolved frontend and backend integration issues and collaborated on code reviews and deployment workflows using Git and GitHub.",
      },
    ],

    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "GitHub",
    ],
  },

  {
    id: "infynas",

    company: "Infynas Learning Solutions",

    role: "Full Stack Developer Trainee",

    duration: "Jul 2025",

    location: null,

    type: "Vocational Training",

    current: false,

    icon: FiBookOpen,

    description:
      "Completed structured full-stack web development training with hands-on experience building applications using the MERN stack.",

    contributions: [
      {
        title: "Application Development",

        description:
          "Built CRUD applications with authentication, database operations and API integration.",
      },

      {
        title: "Backend Fundamentals",

        description:
          "Practiced REST API design, MongoDB schema modeling and full-stack debugging workflows.",
      },

      {
        title: "Frontend Fundamentals",

        description:
          "Learned React component architecture and responsive web development through practical projects.",
      },
    ],

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
];

/* =========================================
   INDIVIDUAL EXPERIENCE CARD
========================================= */

function ExperienceCard({ experience }) {
  const [expanded, setExpanded] = useState(
    experience.current
  );

  const reduceMotion = useReducedMotion();

  const Icon = experience.icon;

  return (
    <motion.div
      className="exp-timeline-item"
      variants={fadeUp}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.1,
      }}
    >
      {/* Timeline indicator */}

      <div className="exp-timeline-marker">
        <div
          className={`exp-marker-icon ${
            experience.current ? "exp-marker-current" : ""
          }`}
        >
          <Icon size={21} />
        </div>
      </div>

      {/* Experience card */}

      <article
        className={`exp-card ${
          experience.current ? "exp-card-current" : ""
        }`}
      >
        {/* Background decoration */}

        {experience.current && (
          <div
            className="exp-card-glow"
            aria-hidden="true"
          />
        )}

        {/* Header */}

        <div className="exp-card-header">
          <div className="exp-card-heading">
            <div className="exp-company-row">
              <h3>{experience.company}</h3>

              {experience.current && (
                <span className="exp-current-badge">
                  <span className="exp-current-dot" />
                  Current
                </span>
              )}
            </div>

            {experience.fullName && (
              <p className="exp-full-name">
                {experience.fullName}
              </p>
            )}

            <h4 className="exp-role">
              {experience.role}
            </h4>
          </div>

          <div className="exp-duration">
            <FiCalendar size={15} />

            <span>{experience.duration}</span>
          </div>
        </div>

        {/* Meta information */}

        <div className="exp-meta">
          <span className="exp-meta-item">
            <FiBriefcase size={15} />
            {experience.type}
          </span>

          {experience.location && (
            <>
              <span className="exp-meta-divider" />

              <span className="exp-meta-item">
                <FiMapPin size={15} />

                {experience.location}
              </span>
            </>
          )}
        </div>

        {/* Summary */}

        <p className="exp-description">
          {experience.description}
        </p>

        {/* Expandable contributions */}

        <div className="exp-details">
          <button
            type="button"
            className="exp-toggle"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls={`details-${experience.id}`}
          >
            <span>
              Engineering Contributions

              <span className="exp-contribution-count">
                {experience.contributions.length}
              </span>
            </span>

            <motion.span
              className="exp-chevron"
              animate={{
                rotate: expanded ? 180 : 0,
              }}
              transition={{
                duration: 0.25,
              }}
            >
              <FiChevronDown size={19} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={`details-${experience.id}`}
                className="exp-details-content"
                initial={{
                  opacity: 0,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  height: "auto",
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  ease: smoothEase,
                }}
              >
                <ul className="exp-contribution-list">
                  {experience.contributions.map(
                    (contribution, index) => (
                      <motion.li
                        key={contribution.title}
                        className="exp-contribution"
                        initial={
                          reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 8,
                              }
                        }
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.3,
                          delay: reduceMotion
                            ? 0
                            : index * 0.045,
                        }}
                      >
                        <FiCheckCircle
                          className="exp-check-icon"
                          size={18}
                        />

                        <div>
                          <h5>{contribution.title}</h5>

                          <p>
                            {contribution.description}
                          </p>
                        </div>
                      </motion.li>
                    )
                  )}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Technologies */}

        <div className="exp-stack">
          <span className="exp-stack-label">
            Technologies
          </span>

          <div className="exp-tech-list">
            {experience.technologies.map((technology) => (
              <span
                key={technology}
                className="exp-tech-tag"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </article>
    </motion.div>
  );
}

/* =========================================
   EXPERIENCE SECTION
========================================= */

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-heading"
    >
      <div className="container">

        {/* Section header */}

        <motion.div
          className="exp-heading"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="exp-eyebrow">
            <span className="exp-eyebrow-line" />

            Experience
          </div>

          <h2 id="experience-heading">
            My engineering
            <span> journey.</span>
          </h2>

          <p>
            From hands-on development training to
            contributing features to a live product.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="exp-timeline">
          <div
            className="exp-timeline-line"
            aria-hidden="true"
          />

          {experiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
            />
          ))}
        </div>

        {/* Bottom action */}

        <motion.div
          className="exp-bottom-action"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p>
            Explore how I apply these skills in my projects.
          </p>

          <a href="#projects">
            Explore Projects
            <FiArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
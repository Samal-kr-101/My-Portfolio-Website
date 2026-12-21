import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  FiGithub,
  FiArrowUpRight,
  FiChevronDown,
  FiCheckCircle,
  FiExternalLink,
  FiStar,
  FiCode,
} from "react-icons/fi";

import {
  fadeUp,
  smoothEase,
  buttonTap,
} from "../utils/animations";

import "../styles/projects.css";

/* =========================================
   PROJECT FILTERS
========================================= */

const filters = [
  "All Projects",
  "Full Stack",
  "AI Applications",
  "Dashboard",
];

/* =========================================
   PROJECT INFORMATION
========================================= */

const projectData = [
  {
    id: "skillswap",

    title: "SkillSwap AI",

    subtitle: "Real-Time Skill Exchange Platform",

    category: "Full Stack",

    featured: true,

    image: "/projects/skillswap.webp",

    description:
      "A skill exchange platform that connects people through complementary skills, real-time messaging and scheduled learning sessions.",

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
    ],

    highlights: [
      "Built 21+ REST API endpoints across seven application modules.",
      "Implemented bidirectional skill matching based on complementary interests.",
      "Developed real-time messaging with Socket.IO and persistent chat history.",
      "Implemented exchange requests, session scheduling and participant authorization.",
    ],

    github:
      "https://github.com/Samal-kr-101/SkillSwap-AI",

    live:
      "https://skill-swap-ai-beta.vercel.app/",
  },

  {
    id: "mockmate",

    title: "MockMate AI",

    subtitle: "AI-Powered Interview Platform",

    category: "AI Applications",

    featured: true,

    image: "/projects/mockmate.webp",

    description:
      "An AI-powered interview preparation platform that generates role-specific questions, evaluates answers and provides personalized feedback.",

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OpenRouter",
      "DeepSeek",
    ],

    highlights: [
      "Integrated DeepSeek through OpenRouter for interview question generation.",
      "Implemented answer evaluation with scores, feedback and ideal responses.",
      "Built 11+ REST API endpoints with authentication and report ownership checks.",
      "Implemented AI response parsing, failure handling and interview progress persistence.",
    ],

    github:
      "https://github.com/Samal-kr-101/Mockmate-AI",

    live:
      "https://mockmate-ai-ruddy.vercel.app/",
  },

  {
    id: "stayo",

    title: "Stayo",

    subtitle: "Accommodation Listing Platform",

    category: "Full Stack",

    featured: false,

    image: "/projects/stayo.webp",

    description:
      "A full-stack accommodation platform for discovering properties, managing listings and submitting reviews.",

    technologies: [
      "Node.js",
      "Express.js",
      "EJS",
      "MongoDB",
      "Cloudinary",
    ],

    highlights: [
      "Developed a server-rendered application using MVC architecture.",
      "Implemented Passport.js authentication and MongoDB-backed sessions.",
      "Integrated Cloudinary and Multer for property image uploads.",
      "Implemented listing ownership checks and review management.",
    ],

    github:
      "https://github.com/Samal-kr-101/Stayo-Project",

    live:
      "https://stayo-project.onrender.com/listings",
  },

  {
    id: "thumblify",

    title: "Thumblify",

    subtitle: "AI Thumbnail Generator",

    category: "AI Applications",

    featured: false,

    image: "/projects/thumblify.png",

    description:
      "A creative AI application that generates YouTube thumbnail concepts from natural language and customizable visual preferences.",

    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Pollinations AI",
    ],

    highlights: [
      "Integrated prompt-based AI image generation.",
      "Developed customizable style and color preferences.",
      "Implemented session-based authentication.",
      "Built a personal thumbnail generation history.",
    ],

    github:
      "https://github.com/Samal-kr-101/Thumblify-AI-Thumbnail-Generator",

    live:
      "https://thumblify-ai-thumbnail-generator-2e.vercel.app/",
  },

  {
    id: "smartcrm",

    title: "Smart CRM",

    subtitle: "Customer Management Dashboard",

    category: "Dashboard",

    featured: false,

    image: "/projects/crm.png",

    description:
      "A customer relationship management application for monitoring leads, organizing customer information and visualizing business activity.",

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],

    highlights: [
      "Developed a centralized customer management dashboard.",
      "Implemented lead tracking and customer information management.",
      "Integrated business analytics and dashboard visualizations.",
    ],

    github:
      "https://github.com/Samal-kr-101/smart-lead-dashboard",

    live:
      "https://smart-lead-dashboard-bay.vercel.app/login",
  },
];

/* =========================================
   PROJECT CARD
========================================= */

function ProjectCard({ project, featuredLayout }) {
  const [expanded, setExpanded] = useState(false);

  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layout={!reduceMotion}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 25,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.45,
        ease: smoothEase,
      }}
      className={`work-card ${
        featuredLayout ? "work-featured" : ""
      }`}
    >
      {/* Browser preview */}

      <div className="work-browser">

        <div className="work-browser-header">
          <div
            className="work-browser-dots"
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </div>

          <span className="work-browser-title">
            {project.title}
          </span>

          <FiExternalLink size={13} />
        </div>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="work-preview"
          aria-label={`Open ${project.title} live demo`}
        >
          <img
            src={project.image}
            alt={`${project.title} application preview`}
            loading="lazy"
            decoding="async"
          />

          <div className="work-preview-overlay">
            <span>
              Live Preview
              <FiArrowUpRight size={18} />
            </span>
          </div>
        </a>
      </div>

      {/* Project content */}

      <div className="work-content">

        <div className="work-meta">
          <span className="work-category">
            {project.category}
          </span>

          {project.featured && (
            <span className="work-featured-badge">
              <FiStar size={13} />

              Featured
            </span>
          )}
        </div>

        <h3>{project.title}</h3>

        <h4>{project.subtitle}</h4>

        <p className="work-description">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="work-technologies">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="work-tech-tag"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Engineering details */}

        <div className="work-details">
          <button
            type="button"
            className="work-details-button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            <span>
              <FiCode size={17} />

              Engineering Highlights
            </span>

            <motion.span
              className="work-chevron"
              animate={{
                rotate: expanded ? 180 : 0,
              }}
              transition={{
                duration: 0.2,
              }}
            >
              <FiChevronDown size={17} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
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
                className="work-details-inner"
              >
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>
                      <FiCheckCircle size={16} />

                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}

        <div className="work-actions">
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="work-live-button"
            whileTap={buttonTap}
          >
            Live Demo

            <FiArrowUpRight size={17} />
          </motion.a>

          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="work-github-button"
            whileTap={buttonTap}
          >
            <FiGithub size={17} />

            Source Code
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

/* =========================================
   PROJECT SECTION
========================================= */

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState("All Projects");

  const reduceMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === "All Projects"
      ? projectData
      : projectData.filter(
          (project) =>
            project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="work-section"
      aria-labelledby="work-heading"
    >
      <div className="container">

        {/* Section heading */}

        <motion.div
          className="work-heading"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          <div className="work-eyebrow">
            <span />

            Featured Projects
          </div>

          <h2 id="work-heading">
            Selected <span>work.</span>
          </h2>

          <p>
            A collection of applications I've built across
            full-stack development, real-time communication
            and artificial intelligence.
          </p>
        </motion.div>

        {/* Filter buttons */}

        <div
          className="work-filters"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              className={`work-filter ${
                activeFilter === filter
                  ? "work-filter-active"
                  : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {activeFilter === filter && (
                <motion.span
                  layoutId="project-filter-indicator"
                  className="work-filter-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 32,
                  }}
                />
              )}

              <span className="work-filter-text">
                {filter}
              </span>
            </button>
          ))}
        </div>

        {/* Project grid */}

        <motion.div
          layout={!reduceMotion}
          className={`work-grid ${
            activeFilter !== "All Projects"
              ? "work-grid-filtered"
              : ""
          }`}
        >
          <AnimatePresence mode="sync">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featuredLayout={
                  project.featured &&
                  activeFilter === "All Projects"
                }
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub repositories */}

        <div className="work-bottom">
          <a
            href="https://github.com/Samal-kr-101?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub size={20} />

            Explore All Repositories

            <FiArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  FiMonitor,
  FiServer,
  FiDatabase,
  FiCloud,
  FiTool,
  FiCpu,
  FiCode,
  FiLayers,
  FiGrid,
  FiGitBranch,
  FiShield,
  FiZap,
  FiArrowUpRight,
} from "react-icons/fi";

import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiSocketdotio,
  SiJsonwebtokens,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiPrisma,
  SiCloudflare,
  SiCloudinary,
  SiVercel,
  SiRender,
  SiGit,
  SiGithub,
  SiPostman,
  SiVite,
  SiSpringboot,
} from "react-icons/si";

import {
  fadeUp,
  staggerContainer,
  smoothEase,
} from "../utils/animations";

import "../styles/skills.css";

/* =========================================
   TECHNOLOGY DATA
========================================= */

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    icon: FiMonitor,

    description:
      "Building responsive interfaces and reusable components.",

    skills: [
      {
        name: "React",
        icon: SiReact,
        color: "#61DAFB",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        color: "#4789D9",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "#F7DF1E",
      },
      {
        name: "HTML5",
        icon: FaHtml5,
        color: "#E86A45",
      },
      {
        name: "CSS3",
        icon: FaCss3Alt,
        color: "#3993ED",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#38BDF8",
      },
      {
        name: "Bootstrap",
        icon: SiBootstrap,
        color: "#A879FF",
      },
    ],
  },

  {
    id: "backend",
    title: "Backend",
    icon: FiServer,

    description:
      "Developing APIs, authentication and application logic.",

    skills: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
        color: "#68B954",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        color: "var(--text)",
      },
      {
        name: "Java",
        icon: FaJava,
        color: "#F89820",
      },
      {
        name: "Socket.IO",
        icon: SiSocketdotio,
        color: "var(--text)",
      },
      {
        name: "REST APIs",
        icon: FiCode,
        color: "var(--primary)",
      },
      {
        name: "JWT",
        icon: SiJsonwebtokens,
        color: "#E879F9",
      },
    ],
  },

  {
    id: "database",
    title: "Database & ORM",
    icon: FiDatabase,

    description:
      "Designing data models and managing persistent data.",

    skills: [
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        color: "#649BD4",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "#47A248",
      },
      {
        name: "MySQL",
        icon: SiMysql,
        color: "#4D9BC5",
      },
      {
        name: "Prisma",
        icon: SiPrisma,
        color: "var(--text)",
      },
      {
        name: "Mongoose",
        icon: FiDatabase,
        color: "#E45858",
      },
    ],
  },

  {
    id: "cloud",
    title: "Cloud & Deployment",
    icon: FiCloud,

    description:
      "Managing application deployments and cloud media storage.",

    skills: [
      {
        name: "Cloudflare R2",
        icon: SiCloudflare,
        color: "#F6821F",
      },
      {
        name: "Cloudinary",
        icon: SiCloudinary,
        color: "#6298FF",
      },
      {
        name: "Vercel",
        icon: SiVercel,
        color: "var(--text)",
      },
      {
        name: "Render",
        icon: SiRender,
        color: "var(--primary)",
      },
    ],
  },

  {
    id: "tools",
    title: "Developer Tools",
    icon: FiTool,

    description:
      "Version control, API testing and development workflows.",

    skills: [
      {
        name: "Git",
        icon: SiGit,
        color: "#F05032",
      },
      {
        name: "GitHub",
        icon: SiGithub,
        color: "var(--text)",
      },
      {
        name: "Postman",
        icon: SiPostman,
        color: "#FF6C37",
      },
      {
        name: "Vite",
        icon: SiVite,
        color: "#A78BFA",
      },
      {
        name: "API Testing",
        icon: FiShield,
        color: "var(--primary)",
      },
      {
        name: "Git Workflow",
        icon: FiGitBranch,
        color: "#F59E0B",
      },
    ],
  },

  {
    id: "engineering",
    title: "Engineering & Learning",
    icon: FiCpu,

    description:
      "Strengthening computer science fundamentals and exploring new technologies.",

    skills: [
      {
        name: "DSA",
        icon: FiGrid,
        color: "var(--primary)",
      },
      {
        name: "OOP",
        icon: FiLayers,
        color: "#A78BFA",
      },
      {
        name: "System Design",
        icon: FiServer,
        color: "#38BDF8",
      },
      {
        name: "Spring Boot",
        icon: SiSpringboot,
        color: "#6DB33F",
      },
      {
        name: "AI Integration",
        icon: FiZap,
        color: "#FBBF24",
      },
      {
        name: "MVC",
        icon: FiCode,
        color: "var(--primary)",
      },
    ],
  },
];

/* =========================================
   INDIVIDUAL TECHNOLOGY TILE
========================================= */

function SkillItem({ skill, index }) {
  const Icon = skill.icon;

  const reduceMotion = useReducedMotion();

  return (
    <motion.li
      className="tech-skill-item"
      style={{
        "--skill-color": skill.color,
      }}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 12,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.25,
      }}
      transition={{
        duration: 0.4,
        delay: reduceMotion ? 0 : index * 0.04,
        ease: smoothEase,
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -4,
            }
      }
    >
      <div className="tech-skill-icon">
        <Icon aria-hidden="true" />
      </div>

      <span className="tech-skill-name">
        {skill.name}
      </span>
    </motion.li>
  );
}

/* =========================================
   CATEGORY CARD
========================================= */

function SkillCategory({ category, index }) {
  const CategoryIcon = category.icon;

  return (
    <motion.article
      className="tech-category-card"
      variants={fadeUp}
    >
      <div
        className="tech-card-glow"
        aria-hidden="true"
      />

      {/* Category header */}

      <div className="tech-category-header">
        <div className="tech-category-icon">
          <CategoryIcon
            size={23}
            aria-hidden="true"
          />
        </div>

        <span className="tech-category-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3>{category.title}</h3>

      <p className="tech-category-description">
        {category.description}
      </p>

      {/* Technology tiles */}

      <ul className="tech-skill-grid">
        {category.skills.map((skill, skillIndex) => (
          <SkillItem
            key={skill.name}
            skill={skill}
            index={skillIndex}
          />
        ))}
      </ul>
    </motion.article>
  );
}

/* =========================================
   SKILLS SECTION
========================================= */

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="technology-section"
      aria-labelledby="skills-heading"
    >
      <div className="container">

        {/* Section heading */}

        <motion.div
          className="tech-heading"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          <div className="tech-eyebrow">
            <span className="tech-eyebrow-line" />

            Technology Stack
          </div>

          <h2 id="skills-heading">
            My engineering
            <span> toolkit.</span>
          </h2>

          <p>
            The languages, frameworks and tools I use
            to build applications, manage data and
            deliver software.
          </p>
        </motion.div>

        {/* Technology categories */}

        <motion.div
          className="tech-category-grid"
          variants={staggerContainer}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
        >
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </motion.div>

        {/* Bottom call to action */}

        <motion.div
          className="tech-bottom"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
        >
          <div className="tech-bottom-content">
            <div className="tech-bottom-icon">
              <FiCode size={23} />
            </div>

            <div>
              <h3>See these technologies in action.</h3>

              <p>
                Explore the applications I've built
                using these tools.
              </p>
            </div>
          </div>

          <motion.a
            href="#projects"
            className="tech-project-link"
            whileHover={
              reduceMotion ? undefined : { y: -3 }
            }
            whileTap={{ scale: 0.98 }}
          >
            View Projects

            <FiArrowUpRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
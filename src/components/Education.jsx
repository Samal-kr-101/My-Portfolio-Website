import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  FiBookOpen,
  FiCalendar,
  FiMapPin,
  FiAward,
  FiArrowUpRight,
  FiCheckCircle,
  FiCode,
  FiBriefcase,
  FiLayers,
} from "react-icons/fi";

import {
  fadeUp,
  staggerContainer,
  buttonTap,
} from "../utils/animations";

import "../styles/education.css";

/* =========================================
   ACADEMIC SUBJECTS
========================================= */

const subjects = [
  "Data Structures & Algorithms",
  "Database Management",
  "Object-Oriented Programming",
  "Web Development",
  "REST APIs",
  "System Design Fundamentals",
];

/* =========================================
   CERTIFICATE INFORMATION
========================================= */

const certificates = [
  {
    id: "vastoco",

    title: "Full-Stack Engineering Internship",

    organization: "Vastoco Private Limited",

    type: "Internship Certificate",

    date: "September 2026",

    icon: FiBriefcase,

    description:
      "Recognized for contributions to product development during a full-stack engineering internship.",

    skills: [
      "React",
      "TypeScript",
      "Backend Development",
    ],

    certificate: "/certificates/vastoco.pdf",
  },

  {
    id: "iisppr",

    title: "Full Stack Web Development",

    organization: "IISPPR",

    type: "Certificate of Appreciation",

    date: "August 2026",

    icon: FiCode,

    description:
      "Completed a full-stack web development internship at the International Institute of SDGs and Public Policy Research.",

    skills: [
      "MERN Stack",
      "REST APIs",
      "GitHub",
    ],

    certificate: "/certificates/iisppr.webp",
  },

  {
    id: "infynas",

    title: "Web Development Training",

    organization: "Infynas Learning Solutions",

    type: "Vocational Training",

    date: "August 2025",

    icon: FiLayers,

    description:
      "Completed four weeks of vocational training in web development with hands-on application development.",

    skills: [
      "JavaScript",
      "React",
      "Node.js",
    ],

    certificate: "/certificates/infynas.pdf",
  },
];

/* =========================================
   CERTIFICATE CARD
========================================= */

function CertificateCard({ certificate }) {
  const reduceMotion = useReducedMotion();

  const Icon = certificate.icon;

  return (
    <motion.article
      className="edu-certificate-card"
      variants={fadeUp}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -5 }
      }
    >
      <div
        className="edu-certificate-glow"
        aria-hidden="true"
      />

      <div className="edu-certificate-top">
        <div className="edu-certificate-icon">
          <Icon size={23} />
        </div>

        <div className="edu-certificate-date">
          <FiCalendar size={14} />

          {certificate.date}
        </div>
      </div>

      <span className="edu-certificate-type">
        {certificate.type}
      </span>

      <h4>{certificate.title}</h4>

      <div className="edu-organization">
        <FiAward size={16} />

        <span>{certificate.organization}</span>
      </div>

      <p className="edu-certificate-description">
        {certificate.description}
      </p>

      <div className="edu-certificate-skills">
        {certificate.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <motion.a
        href={certificate.certificate}
        target="_blank"
        rel="noopener noreferrer"
        className="edu-view-certificate"
        whileTap={buttonTap}
        aria-label={`View ${certificate.organization} certificate`}
      >
        <span>View Certificate</span>

        <FiArrowUpRight size={18} />
      </motion.a>
    </motion.article>
  );
}

/* =========================================
   EDUCATION SECTION
========================================= */

export default function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="academic-section"
      aria-labelledby="academic-heading"
    >
      <div className="container">

        {/* Section heading */}

        <motion.div
          className="edu-heading"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          <div className="edu-eyebrow">
            <span />

            Education & Certifications
          </div>

          <h2 id="academic-heading">
            Learning & <span>credentials.</span>
          </h2>

          <p>
            My academic background, practical training
            and professional development.
          </p>
        </motion.div>

        {/* Academic background */}

        <motion.article
          className="edu-degree-card"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >
          <div
            className="edu-degree-glow"
            aria-hidden="true"
          />

          <div className="edu-degree-header">
            <div className="edu-degree-icon">
              <FiBookOpen size={28} />
            </div>

            <div className="edu-degree-status">
              <span className="edu-status-dot" />

              Currently Pursuing
            </div>
          </div>

          <div className="edu-degree-layout">

            {/* Degree information */}

            <div className="edu-degree-content">
              <span className="edu-degree-label">
                Bachelor of Technology
              </span>

              <h3>Information Technology</h3>

              <h4>Raipur Institute of Technology</h4>

              <div className="edu-degree-meta">
                <span>
                  <FiCalendar size={16} />

                  2023 — May 2027 (Expected)
                </span>

                <span>
                  <FiMapPin size={16} />

                  Raipur, Chhattisgarh
                </span>
              </div>

              <p>
                Developing a foundation in software
                engineering, databases and computer
                science through academic coursework,
                internships and independent projects.
              </p>
            </div>

            {/* Academic performance */}

            <div className="edu-performance">
              <div className="edu-performance-icon">
                <FiAward size={25} />
              </div>

              <span className="edu-performance-label">
                Current CGPA
              </span>

              <div className="edu-score">
                7.8<span> / 10</span>
              </div>

              <div className="edu-progress-track">
                <motion.div
                  className="edu-progress-fill"
                  initial={{
                    width: reduceMotion ? "78%" : "0%",
                  }}
                  whileInView={{
                    width: "78%",
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 1.3,
                    ease: "easeOut",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Core subjects */}

          <div className="edu-subjects">
            <span className="edu-subject-label">
              Core Areas of Study
            </span>

            <div className="edu-subject-grid">
              {subjects.map((subject) => (
                <div
                  key={subject}
                  className="edu-subject"
                >
                  <FiCheckCircle size={15} />

                  <span>{subject}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.article>

        {/* Certification heading */}

        <motion.div
          className="edu-certificates-heading"
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <h3>
              Professional <span>certificates.</span>
            </h3>

            <p>
              Internship and training credentials from
              organizations I've worked with.
            </p>
          </div>

          <span className="edu-certificate-count">
            <FiAward size={17} />

            {certificates.length} Certificates
          </span>
        </motion.div>

        {/* Certification cards */}

        <motion.div
          className="edu-certificates-grid"
          variants={staggerContainer}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
        >
          {certificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
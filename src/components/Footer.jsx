import { motion, useReducedMotion } from "motion/react";

import { FiCode } from "react-icons/fi";

import "../styles/footer.css";

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <div className="container">

        <motion.div
          className="portfolio-footer-content"
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 15,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
          }}
        >
          {/* Brand */}

          <div className="footer-brand">
            <span className="footer-brand-logo">
              SK
            </span>

            <span className="footer-brand-name">
              Samal<span>.dev</span>
            </span>
          </div>

          {/* Copyright */}

          <p className="footer-copyright">
            © {currentYear} Samal Kumar Choudhary
          </p>

          {/* Technology */}

          <div className="footer-built">
            <FiCode size={16} />

            <span>
              Built with React & Motion
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
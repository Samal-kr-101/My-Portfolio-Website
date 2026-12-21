/* =========================================
   PORTFOLIO V2 — ANIMATION SYSTEM
========================================= */

export const smoothEase = [0.22, 1, 0.36, 1];

/* Fade up */

export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: smoothEase,
    },
  },
};

/* Fade in */

export const fadeIn = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: smoothEase,
    },
  },
};

/* Slide down — Navbar */

export const slideDown = {
  hidden: {
    opacity: 0,
    y: -24,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: smoothEase,
    },
  },
};

/* Slide from left */

export const slideFromLeft = {
  hidden: {
    opacity: 0,
    x: -32,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

/* Slide from right */

export const slideFromRight = {
  hidden: {
    opacity: 0,
    x: 32,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

/* Scale entrance */

export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.94,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

/* Staggered children */

export const staggerContainer = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

/* Hero entrance */

export const heroContainer = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

/* Section heading */

export const headingReveal = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: smoothEase,
    },
  },
};

/* Card interaction */

export const cardHover = {
  y: -5,

  transition: {
    duration: 0.25,
    ease: smoothEase,
  },
};

/* Button interaction */

export const buttonHover = {
  y: -2,
  scale: 1.02,

  transition: {
    duration: 0.2,
    ease: smoothEase,
  },
};

export const buttonTap = {
  scale: 0.97,
};

/* Scroll reveal settings */

export const viewportSettings = {
  once: true,
  amount: 0.15,
};

/* Mobile navigation */

export const mobileMenu = {
  hidden: {
    opacity: 0,
    height: 0,
  },

  visible: {
    opacity: 1,
    height: "auto",

    transition: {
      duration: 0.3,
      ease: smoothEase,
    },
  },

  exit: {
    opacity: 0,
    height: 0,

    transition: {
      duration: 0.22,
      ease: smoothEase,
    },
  },
};
import { Variants, Transition } from "framer-motion";

// Spring physics calibrated to smooth tactile interactions
export const springDefault: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 30,
  mass: 1,
};

export const springSnappy: Transition = {
  type: "spring",
  stiffness: 450,
  damping: 32,
  mass: 0.8,
};

export const springBouncy: Transition = {
  type: "spring",
  duration: 0.4,
  bounce: 0.18,
};

export const tweenSmooth: Transition = {
  type: "tween",
  ease: [0.22, 1, 0.36, 1],
  duration: 0.65,
};

export const tweenSlowFloat: Transition = {
  type: "tween",
  ease: [0.44, 0, 0.56, 1],
  duration: 1.4,
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: tweenSmooth,
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const megaMenuVariants: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springSnappy,
  },
  exit: {
    opacity: 0,
    y: 5,
    scale: 0.985,
    transition: { duration: 0.14, ease: "easeOut" },
  },
};

export const accordionVariants: Variants = {
  collapsed: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.22, ease: [0.04, 0.62, 0.23, 0.98] },
  },
  expanded: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] },
  },
};

export const marqueeAnimation = {
  animate: {
    x: ["0%", "-50%"],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop" as const,
        duration: 28,
        ease: "linear" as const,
      },
    },
  },
};

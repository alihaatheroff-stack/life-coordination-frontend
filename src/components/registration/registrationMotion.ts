import type { Transition, Variants } from "framer-motion";

export const CARD_TRANSITION: Transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
};

export const getCardVariants = (reduced: boolean): Variants => ({
  enter: (dir: number) =>
    reduced
      ? { opacity: 0 }
      : {
        x: dir > 0 ? 80 : -80,
        opacity: 0,
        scale: 0.96,
        filter: "blur(4px)",
      },
  center: reduced
    ? { opacity: 1, x: 0 }
    : { x: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: (dir: number) =>
    reduced
      ? { opacity: 0 }
      : {
        x: dir > 0 ? -80 : 80,
        opacity: 0,
        scale: 0.98,
        filter: "blur(4px)",
      },
});

export const getContentStagger = (reduced: boolean): Variants => ({
  hidden: {},
  show: {
    transition: reduced
      ? { staggerChildren: 0.04, delayChildren: 0.05 }
      : { staggerChildren: 0.08, delayChildren: 0.12 },
  },
});

export const getFadeUp = (reduced: boolean): Variants =>
  reduced
    ? {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.2 } },
    }
    : {
      hidden: { opacity: 0, y: 16 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      },
    };

export const optionItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  }),
};

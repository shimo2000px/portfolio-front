import { motion } from "framer-motion";

const TAPE_STYLES = {
  mint:     { base: "#8ecfbf", dark: "#5aab97" },
  pink:     { base: "#f0a8b8", dark: "#d47e95" },
  gold:     { base: "#d4b86a", dark: "#b8963e" },
  navy:     { base: "#7a9bc0", dark: "#5a7ca0" },
  lavender: { base: "#b8a8d4", dark: "#9880be" },
};

const TAPE_ROTATE = {
  mint: -1.8, pink: 1.2, gold: -0.6, navy: 2.1, lavender: -1.4,
};

function makeTapeVariants(baseRotate, delay = 0) {
  return {
    hidden: { scaleX: 0, opacity: 0, rotate: baseRotate },
    visible: {
      scaleX: 1,
      opacity: 0.9,
      rotate: baseRotate,
      transition: {
        scaleX: { type: "spring", stiffness: 500, damping: 22, delay },
        opacity: { duration: 0.1, delay },
        rotate: { duration: 0 },
      },
    },
    cardHovered: {
      rotate: [baseRotate, baseRotate - 4, baseRotate + 3, baseRotate - 2, baseRotate],
      scaleY: [1, 1.15, 0.95, 1.05, 1],
      transition: { duration: 0.45, ease: "easeInOut" },
    },
  };
}

export default function Tape({ color = "mint", delay = 0 }) {
  const t = TAPE_STYLES[color] ?? TAPE_STYLES.mint;
  const baseRotate = TAPE_ROTATE[color] ?? 0;
  const variants = makeTapeVariants(baseRotate, delay);

  return (
    <motion.div
      style={{
        position: "absolute",
        top: -10,
        left: "50%",
        marginLeft: -27,          // width(54)/2
        width: 54,
        height: 20,
        background: t.base,
        backgroundImage: `repeating-linear-gradient(
          90deg,
          transparent 0px, transparent 4px,
          rgba(255,255,255,0.22) 4px, rgba(255,255,255,0.22) 5px
        )`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.18)",
        borderRadius: 1,
        originX: 0.5,
        originY: 0.5,
      }}
      variants={variants}
      initial="hidden"
      animate="visible"
    />
  );
}

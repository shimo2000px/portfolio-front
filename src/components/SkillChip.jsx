import { motion, useReducedMotion } from "framer-motion";
import Tape from "./Tape";
import styles from "../styles/SkillChip.module.css";

const COLORS = ["#fef9c3", "#bfdbfe", "#bbf7d0", "#fce7f3", "#e0e7ff"];
const TAPES  = ["gold", "mint", "pink", "lavender", "navy"];
const TILTS  = [-2.0, 1.5, -1.0, 2.5, -1.8, 1.2, -2.3, 1.8];

function makeVariants(tilt, delay) {
  return {
    hidden: { opacity: 0, y: 30, rotate: tilt },
    visible: {
      opacity: 1, y: 0, rotate: tilt,
      transition: { type: "spring", stiffness: 180, damping: 18, delay },
    },
    cardHovered: {
      rotate: tilt * 0.4, y: -6,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
  };
}

export default function SkillChip({ skill, index, enterDelay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const tilt     = TILTS[index % TILTS.length];
  const color    = COLORS[index % COLORS.length];
  const tape     = TAPES[index % TAPES.length];
  const variants = makeVariants(tilt, enterDelay);

  return (
    <motion.div
      className={styles.chip}
      style={{ background: color }}
      variants={variants}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "cardHovered"}
    >
      <Tape color={tape} delay={enterDelay} />
      <p className={styles.name}>{skill.name}</p>
    </motion.div>
  );
}

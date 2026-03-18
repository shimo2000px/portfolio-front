import { motion, useReducedMotion } from "framer-motion";
import Tape from "./Tape";
import styles from "../styles/SkillCard.module.css";

const TILT = -1.4;

function makeCardVariants(tilt, enterDelay) {
  return {
    hidden: { opacity: 0, y: 40, rotate: tilt },
    visible: {
      opacity: 1, y: 0, rotate: tilt,
      transition: { type: "spring", stiffness: 180, damping: 18, delay: enterDelay },
    },
    cardHovered: {
      rotate: tilt * 0.4, y: -6,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
  };
}

const LEVEL_ORDER = { confident: 0, practicing: 1, learning: 2 };
const BAR = {
  learning:   { width: "30%",  bg: "#93c5fd", label: "入門中" },
  practicing: { width: "62%",  bg: "#2a3a5c", label: "実践中" },
  confident:  { width: "90%",  bg: "#1a2744", label: "自信あり" },
};

export default function SkillCard({ skills, enterDelay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const cardVariants = makeCardVariants(TILT, enterDelay);
  const sorted = [...skills].sort(
    (a, b) => (LEVEL_ORDER[a.level] ?? 3) - (LEVEL_ORDER[b.level] ?? 3)
  );

  return (
    <motion.div
      className={styles.card}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "cardHovered"}
    >
      <Tape color="gold" delay={enterDelay} />
      <p className={styles.sectionTitle}>skills</p>
      {sorted.map((skill) => {
        const bar = BAR[skill.level] ?? BAR.learning;
        return (
          <div key={skill.id} className={styles.row}>
            <span className={styles.name}>{skill.name}</span>
            <div className={styles.barWrap}>
              <div className={styles.bar} style={{ width: bar.width, background: bar.bg }} />
            </div>
            <span className={styles.levelLabel}>{bar.label}</span>
          </div>
        );
      })}
    </motion.div>
  );
}

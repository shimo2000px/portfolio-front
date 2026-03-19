import { motion } from "framer-motion";
import Tape from "./Tape";
import styles from "../styles/SectionLabel.module.css";

const BG = { yellow: "#fef9c3", blue: "#bfdbfe", green: "#bbf7d0" };
const TAPE = { yellow: "gold", blue: "mint", green: "mint" };

export default function SectionLabel({ text, color = "yellow", tilt = -1.5, delay = 0 }) {
  const bg   = BG[color]   ?? BG.yellow;
  const tape = TAPE[color] ?? "gold";
  return (
    <motion.div
      className={styles.label}
      style={{ background: bg }}
      initial={{ opacity: 0, y: 20, rotate: tilt }}
      animate={{
        opacity: 1, y: 0, rotate: tilt,
        transition: { type: "spring", stiffness: 180, damping: 18, delay },
      }}
    >
      <Tape color={tape} delay={delay} />
      <p className={styles.text}>{text}</p>
    </motion.div>
  );
}

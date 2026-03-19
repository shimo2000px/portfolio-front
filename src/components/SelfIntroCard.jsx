import { motion, useReducedMotion } from "framer-motion";
import Tape from "./Tape";
import styles from "../styles/SelfIntroCard.module.css";

const TILT = 1.2;

const variants = {
  hidden: { opacity: 0, y: 40, rotate: TILT },
  visible: {
    opacity: 1, y: 0, rotate: TILT,
    transition: { type: "spring", stiffness: 180, damping: 18, delay: 0.08 },
  },
  cardHovered: {
    rotate: TILT * 0.4, y: -6,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

export default function SelfIntroCard({ profile, enterDelay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      className={styles.card}
      variants={variants}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "cardHovered"}
    >
      <Tape color="lavender" delay={enterDelay} />
      <p className={styles.title}>✏ わたしのこと</p>
      {profile.tagline && <p className={styles.tagline}>💬 {profile.tagline}</p>}
      {profile.bio && <p className={styles.bio}>{profile.bio}</p>}
    </motion.div>
  );
}

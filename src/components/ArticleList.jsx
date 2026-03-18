import { motion, useReducedMotion } from "framer-motion";
import Tape from "./Tape";
import styles from "../styles/ArticleList.module.css";

const TILT = -0.6;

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

const SERVICE_DOT = { Qiita: "#cc2200", Zenn: "#1144cc", Note: "#333333" };

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function ArticleList({ articles, enterDelay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const cardVariants = makeCardVariants(TILT, enterDelay);

  return (
    <motion.div
      className={styles.card}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "cardHovered"}
    >
      <Tape color="pink" delay={enterDelay} />
      <p className={styles.sectionTitle}>articles</p>
      {articles.map((a) => (
        <a key={a.id} href={a.url} target="_blank" rel="noreferrer" className={styles.row}>
          <span className={styles.dot} style={{ background: SERVICE_DOT[a.service] ?? "#888" }} />
          <div className={styles.info}>
            <p className={styles.title}>{a.title}</p>
            {a.summary && <p className={styles.summary}>{a.summary}</p>}
          </div>
          <div className={styles.meta}>
            <span className={styles.service}>{a.service}</span>
            {a.published_at && <span className={styles.date}>{formatDate(a.published_at)}</span>}
          </div>
        </a>
      ))}
    </motion.div>
  );
}

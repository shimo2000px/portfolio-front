import { motion, useReducedMotion } from "framer-motion";
import Tape from "./Tape";
import styles from "../styles/ProjectCard.module.css";

const TILT_FEATURED = 1.9;
const TILT_NOTE = [-2.1, 0.8];
const NOTE_COLORS = ["#bfdbfe", "#bbf7d0"];
const NOTE_TAPES = ["mint", "lavender"];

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

export default function ProjectCard({ project, index, enterDelay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const tags = project.tech_stack
    ? project.tech_stack.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  if (project.is_featured) {
    const cardVariants = makeCardVariants(TILT_FEATURED, enterDelay);
    return (
      <motion.div
        className={styles.featured}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover={shouldReduceMotion ? {} : "cardHovered"}
      >
        <Tape color="navy" delay={enterDelay} />
        <p className={styles.sectionLabel}>featured project</p>
        {project.thumbnail_url && (
          <img src={project.thumbnail_url} alt={project.title} className={styles.thumbnail} />
        )}
        <p className={styles.title}>{project.title}</p>
        {project.description && <p className={styles.desc}>{project.description}</p>}
        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
          </div>
        )}
        <div className={styles.links}>
          {project.app_url && (
            <a href={project.app_url} target="_blank" rel="noreferrer" className={styles.link}>
              アプリを見る →
            </a>
          )}
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noreferrer" className={styles.link}>
              GitHub
            </a>
          )}
        </div>
      </motion.div>
    );
  }

  const tilt = TILT_NOTE[index % TILT_NOTE.length];
  const cardVariants = makeCardVariants(tilt, enterDelay);

  return (
    <motion.div
      className={styles.note}
      style={{ background: NOTE_COLORS[index % NOTE_COLORS.length] }}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "cardHovered"}
    >
      <Tape color={NOTE_TAPES[index % NOTE_TAPES.length]} delay={enterDelay} />
      <p className={styles.sectionLabel}>project</p>
      {project.thumbnail_url && (
        <img src={project.thumbnail_url} alt={project.title} className={styles.thumbnail} />
      )}
      <p className={styles.noteTitle}>{project.title}</p>
      {project.description && <p className={styles.desc}>{project.description}</p>}
      {tags.length > 0 && (
        <div className={styles.tags}>
          {tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
        </div>
      )}
      <div className={styles.links}>
        {project.app_url && (
          <a href={project.app_url} target="_blank" rel="noreferrer" className={styles.link}>
            アプリを見る →
          </a>
        )}
        {project.github_url && (
          <a href={project.github_url} target="_blank" rel="noreferrer" className={styles.link}>
            GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
}

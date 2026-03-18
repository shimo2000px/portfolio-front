import { motion, useReducedMotion } from "framer-motion";
import Tape from "./Tape";
import styles from "../styles/HeroCard.module.css";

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

export default function HeroCard({ profile, enterDelay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const cardVariants = makeCardVariants(TILT, enterDelay);
  const initials = profile.name ? profile.name.slice(0, 2).toUpperCase() : "??";

  return (
    <motion.div
      className={styles.card}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "cardHovered"}
    >
      <Tape color="mint" delay={enterDelay} />

      <div className={styles.inner}>
        {profile.avatar_url ? (
          <img src={profile.avatar_url} alt={profile.name} className={styles.avatar} />
        ) : (
          <div className={styles.initials}>{initials}</div>
        )}

        <div className={styles.body}>
          <p className={styles.name}>{profile.name}</p>
          {profile.tagline && <p className={styles.tagline}>{profile.tagline}</p>}
          {profile.bio && <p className={styles.bio}>{profile.bio}</p>}
          <div className={styles.chips}>
            {profile.github_url && (
              <a href={profile.github_url} target="_blank" rel="noreferrer" className={styles.chip}>
                GitHub
              </a>
            )}
            {profile.qiita_url && (
              <a href={profile.qiita_url} target="_blank" rel="noreferrer" className={styles.chip}>
                Qiita
              </a>
            )}
            {profile.main_app_url && (
              <a href={profile.main_app_url} target="_blank" rel="noreferrer" className={styles.chip}>
                制作アプリ
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

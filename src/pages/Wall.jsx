import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { api } from "../lib/api";
import LightsDecor from "../components/LightsDecor";
import HeroCard from "../components/HeroCard";
import SkillCard from "../components/SkillCard";
import ProjectCard from "../components/ProjectCard";
import ArticleList from "../components/ArticleList";
import Tape from "../components/Tape";
import styles from "../styles/Wall.module.css";

const MEMO_TILT = 2.0;

const memoVariants = {
  hidden: { opacity: 0, y: 40, rotate: MEMO_TILT },
  visible: {
    opacity: 1, y: 0, rotate: MEMO_TILT,
    transition: { type: "spring", stiffness: 180, damping: 18, delay: 0.12 },
  },
  cardHovered: {
    rotate: MEMO_TILT * 0.4, y: -6,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

function MemoCard({ profile }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      className={styles.memoCard}
      variants={memoVariants}
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "cardHovered"}
    >
      <Tape color="lavender" delay={0.12} />
      <p className={styles.memoTitle}>✏ わたしのこと</p>
      <div className={styles.memoLine}>
        {profile?.tagline && <p>💬 {profile.tagline}</p>}
        <p>🛠 React / Ruby on Rails</p>
        <p>📍 AI駆動開発に挑戦中</p>
      </div>
    </motion.div>
  );
}

export default function Wall() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    Promise.all([
      api.profile(),
      api.projects(),
      api.articles(),
      api.skills(),
    ])
      .then(([profile, projects, articles, skills]) => {
        setData({ profile, projects, articles, skills });
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const sortedProjects = data?.projects
    ? [...data.projects].sort((a, b) => a.sort_order - b.sort_order)
    : [];

  const featuredProjects = sortedProjects.filter((p) => p.is_featured);
  const normalProjects   = sortedProjects.filter((p) => !p.is_featured);

  return (
    <div className={styles.wall}>
      <LightsDecor />

      <div className={styles.cardsArea}>
        <div className={styles.cardsGrid}>

          {loading && (
            <>
              <div className={`${styles.skeleton} ${styles.span2}`} />
              <div className={styles.skeleton} />
              <div className={styles.skeleton} />
              <div className={`${styles.skeleton} ${styles.span2}`} />
              <div className={styles.skeleton} />
              <div className={styles.skeleton} />
              <div className={`${styles.skeleton} ${styles.span4}`} />
            </>
          )}

          {error && (
            <p className={styles.error}>データを取得できませんでした。</p>
          )}

          {data && (
            <>
              {/* Row1: HeroCard(2col) + MemoCard(1col) + SkillCard(1col) */}
              <div className={styles.span2}>
                <HeroCard profile={data.profile} enterDelay={0.0} />
              </div>

              <MemoCard profile={data.profile} />

              {data.skills.length > 0 && (
                <SkillCard skills={data.skills} enterDelay={0.24} />
              )}

              {/* Row2: Featured(2col) + Normal1(1col) + Normal2(1col) */}
              {featuredProjects.map((p, i) => (
                <div key={p.id} className={styles.span2}>
                  <ProjectCard project={p} index={i} enterDelay={0.36 + i * 0.12} />
                </div>
              ))}

              {normalProjects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} enterDelay={0.48 + i * 0.12} />
              ))}

              {/* Row3: ArticleList(4col) */}
              {data.articles.length > 0 && (
                <div className={styles.span4}>
                  <ArticleList articles={data.articles} enterDelay={0.72} />
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}

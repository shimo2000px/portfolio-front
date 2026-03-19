import { useEffect, useState } from "react";
import { api } from "../lib/api";
import LightsDecor from "../components/LightsDecor";
import HeroCard from "../components/HeroCard";
import SkillChip from "../components/SkillChip";
import ProjectCard from "../components/ProjectCard";
import ArticleList from "../components/ArticleList";
import styles from "../styles/Wall.module.css";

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
              <div className={`${styles.skeleton} ${styles.span2}`} />
              <div className={`${styles.skeleton} ${styles.span2}`} />
              <div className={`${styles.skeleton} ${styles.span2}`} />
              <div className={`${styles.skeleton} ${styles.span4}`} />
            </>
          )}

          {error && (
            <p className={styles.error}>データを取得できませんでした。</p>
          )}

          {data && (
            <>
              {/* Row1: HeroCard(全幅) */}
              <div className={styles.span4}>
                <HeroCard profile={data.profile} enterDelay={0.0} />
              </div>


              {/* Row2: 左=アプリ(2col) / 右=技術(2col) */}
              <div className={styles.twoColSection}>
                <p className={styles.wallHeading}>🖥 制作アプリ</p>
                {featuredProjects.map((p, i) => (
                  <div key={p.id} className={styles.fullWidth}>
                    <ProjectCard project={p} index={i} enterDelay={0.28 + i * 0.1} />
                  </div>
                ))}
                {normalProjects.map((p, i) => (
                  <ProjectCard key={p.id} project={p} index={i} enterDelay={0.36 + i * 0.1} />
                ))}
              </div>

              <div className={styles.twoColSection}>
                <p className={styles.wallHeading}>🛠 学習中の技術</p>
                {data.skills.map((skill, i) => (
                  <SkillChip key={skill.id} skill={skill} index={i} enterDelay={0.28 + i * 0.07} />
                ))}
              </div>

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

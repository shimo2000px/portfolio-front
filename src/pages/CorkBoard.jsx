import { useEffect, useState } from "react";
import { api } from "../lib/api";
import HeroCard from "../components/HeroCard";
import SkillCard from "../components/SkillCard";
import ProjectCard from "../components/ProjectCard";
import ArticleList from "../components/ArticleList";
import styles from "../styles/CorkBoard.module.css";

const STAGGER = 0.12;

export default function CorkBoard() {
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

  // enterDelay をカードの表示順に割り当てる
  let delayCounter = 0;
  const nextDelay = () => {
    const d = delayCounter * STAGGER;
    delayCounter++;
    return d;
  };

  return (
    <div className={styles.board}>
      <div className={styles.grid}>
        {loading && (
          <>
            <div className={`${styles.skeleton} ${styles.skeletonWide}`} />
            <div className={styles.skeleton} />
            <div className={styles.skeleton} />
            <div className={`${styles.skeleton} ${styles.skeletonWide}`} />
          </>
        )}

        {error && (
          <p className={styles.error}>データを取得できませんでした。しばらく後に再度お試しください。</p>
        )}

        {data && (
          <>
            <HeroCard profile={data.profile} enterDelay={nextDelay()} />

            {sortedProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                enterDelay={nextDelay()}
              />
            ))}

            {data.skills.length > 0 && (
              <SkillCard skills={data.skills} enterDelay={nextDelay()} />
            )}

            {data.articles.length > 0 && (
              <ArticleList articles={data.articles} enterDelay={nextDelay()} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

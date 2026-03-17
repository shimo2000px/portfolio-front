import Pin from "./Pin";
import TapeLabel from "./TapeLabel";
import styles from "../styles/ProjectCard.module.css";

const NOTE_COLORS = ["#bfdbfe", "#bbf7d0"];

export default function ProjectCard({ project, index }) {
  const tags = project.tech_stack
    ? project.tech_stack.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  if (project.is_featured) {
    return (
      <div className={styles.featured}>
        <div className={styles.pinWrap}>
          <Pin color="green" />
        </div>
        <div className={styles.label}>
          <TapeLabel>featured project</TapeLabel>
        </div>
        {project.thumbnail_url && (
          <img
            src={project.thumbnail_url}
            alt={project.title}
            className={styles.thumbnail}
          />
        )}
        <p className={styles.title}>{project.title}</p>
        {project.description && (
          <p className={styles.desc}>{project.description}</p>
        )}
        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map((t) => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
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
      </div>
    );
  }

  const bgColor = NOTE_COLORS[index % NOTE_COLORS.length];
  return (
    <div className={styles.note} style={{ background: bgColor }}>
      <div className={styles.pinWrap}>
        <Pin color="yellow" />
      </div>
      <div className={styles.label}>
        <TapeLabel>project</TapeLabel>
      </div>
      {project.thumbnail_url && (
        <img
          src={project.thumbnail_url}
          alt={project.title}
          className={styles.thumbnail}
        />
      )}
      <p className={styles.noteTitle}>{project.title}</p>
      {project.description && (
        <p className={styles.desc}>{project.description}</p>
      )}
      {tags.length > 0 && (
        <div className={styles.tags}>
          {tags.map((t) => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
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
    </div>
  );
}

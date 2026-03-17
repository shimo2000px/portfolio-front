import Pin from "./Pin";
import TapeLabel from "./TapeLabel";
import styles from "../styles/ArticleList.module.css";

const SERVICE_DOT = {
  Qiita: "#cc2200",
  Zenn:  "#1144cc",
  Note:  "#333333",
};

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function ArticleList({ articles }) {
  return (
    <div className={styles.card}>
      <div className={styles.pinWrap}>
        <Pin color="orange" />
      </div>
      <div className={styles.label}>
        <TapeLabel>articles</TapeLabel>
      </div>
      {articles.map((a) => (
        <a
          key={a.id}
          href={a.url}
          target="_blank"
          rel="noreferrer"
          className={styles.row}
        >
          <span
            className={styles.dot}
            style={{ background: SERVICE_DOT[a.service] ?? "#888" }}
          />
          <div className={styles.info}>
            <p className={styles.title}>{a.title}</p>
            {a.summary && <p className={styles.summary}>{a.summary}</p>}
          </div>
          <div className={styles.meta}>
            <span className={styles.service}>{a.service}</span>
            {a.published_at && (
              <span className={styles.date}>{formatDate(a.published_at)}</span>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}

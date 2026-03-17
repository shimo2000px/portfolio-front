import Pin from "./Pin";
import TapeLabel from "./TapeLabel";
import styles from "../styles/SkillCard.module.css";

const LEVEL_ORDER = { confident: 0, practicing: 1, learning: 2 };
const BAR = {
  learning:   { width: "30%",  bg: "#93c5fd", label: "入門中" },
  practicing: { width: "62%",  bg: "#2a3a5c", label: "実践中" },
  confident:  { width: "90%",  bg: "#1a2744", label: "自信あり" },
};

export default function SkillCard({ skills }) {
  const sorted = [...skills].sort(
    (a, b) => (LEVEL_ORDER[a.level] ?? 3) - (LEVEL_ORDER[b.level] ?? 3)
  );

  return (
    <div className={styles.card}>
      <div className={styles.pinWrap}>
        <Pin color="blue" />
      </div>
      <div className={styles.label}>
        <TapeLabel>skills</TapeLabel>
      </div>
      {sorted.map((skill) => {
        const bar = BAR[skill.level] ?? BAR.learning;
        return (
          <div key={skill.id} className={styles.row}>
            <span className={styles.name}>{skill.name}</span>
            <div className={styles.barWrap}>
              <div
                className={styles.bar}
                style={{ width: bar.width, background: bar.bg }}
              />
            </div>
            <span className={styles.levelLabel}>{bar.label}</span>
          </div>
        );
      })}
    </div>
  );
}

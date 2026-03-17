import Pin from "./Pin";
import styles from "../styles/HeroCard.module.css";

export default function HeroCard({ profile }) {
  const initials = profile.name
    ? profile.name.slice(0, 2).toUpperCase()
    : "??";

  return (
    <div className={styles.card}>
      <div className={styles.pinWrap}>
        <Pin color="red" />
      </div>

      <div className={styles.inner}>
        {profile.avatar_url ? (
          <img src={profile.avatar_url} alt={profile.name} className={styles.avatar} />
        ) : (
          <div className={styles.initials}>{initials}</div>
        )}

        <div className={styles.body}>
          <p className={styles.name}>{profile.name}</p>
          {profile.tagline && (
            <p className={styles.tagline}>{profile.tagline}</p>
          )}
          {profile.bio && (
            <p className={styles.bio}>{profile.bio}</p>
          )}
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
    </div>
  );
}

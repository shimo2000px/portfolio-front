import type { Profile } from "../lib/api";

export function ProfileSection({ profile }: { profile: Profile }) {
  return (
    <section style={{ textAlign: "center", padding: "60px 20px 40px" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "8px" }}>{profile.name}</h1>
      {profile.tagline && (
        <p style={{ fontSize: "1.2rem", color: "#888", marginBottom: "16px" }}>
          {profile.tagline}
        </p>
      )}
      {profile.bio && (
        <p style={{ maxWidth: "600px", margin: "0 auto 24px", lineHeight: 1.8 }}>
          {profile.bio}
        </p>
      )}
      <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
        {profile.github_url && (
          <a href={profile.github_url} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
        {profile.qiita_url && (
          <a href={profile.qiita_url} target="_blank" rel="noreferrer">
            Qiita
          </a>
        )}
        {profile.main_app_url && (
          <a href={profile.main_app_url} target="_blank" rel="noreferrer">
            代表作
          </a>
        )}
      </div>
    </section>
  );
}

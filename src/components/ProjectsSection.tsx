import type { Project } from "../lib/api";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section style={{ padding: "40px 20px" }}>
      <h2 style={{ fontSize: "1.8rem", marginBottom: "24px" }}>Projects</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "24px",
        }}
      >
        {projects.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #e0e0e0",
              borderRadius: "12px",
              padding: "20px",
              position: "relative",
            }}
          >
            {p.is_featured && (
              <span
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  background: "#646cff",
                  color: "#fff",
                  fontSize: "0.7rem",
                  padding: "2px 8px",
                  borderRadius: "99px",
                }}
              >
                Featured
              </span>
            )}
            <h3 style={{ marginTop: 0, marginBottom: "8px" }}>{p.title}</h3>
            {p.description && (
              <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "12px" }}>
                {p.description}
              </p>
            )}
            {p.tech_stack && (
              <p style={{ fontSize: "0.8rem", color: "#999", marginBottom: "16px" }}>
                {p.tech_stack}
              </p>
            )}
            <div style={{ display: "flex", gap: "12px" }}>
              {p.app_url && (
                <a href={p.app_url} target="_blank" rel="noreferrer" style={{ fontSize: "0.9rem" }}>
                  アプリを見る →
                </a>
              )}
              {p.github_url && (
                <a href={p.github_url} target="_blank" rel="noreferrer" style={{ fontSize: "0.9rem" }}>
                  GitHub
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

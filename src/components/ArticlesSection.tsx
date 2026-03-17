import type { Article } from "../lib/api";

export function ArticlesSection({ articles }: { articles: Article[] }) {
  return (
    <section style={{ padding: "40px 20px" }}>
      <h2 style={{ fontSize: "1.8rem", marginBottom: "24px" }}>Articles</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {articles.map((a) => (
          <a
            key={a.id}
            href={a.url}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #e0e0e0",
              borderRadius: "8px",
              padding: "16px 20px",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "0.75rem",
                  background: "#f0f0f0",
                  padding: "2px 8px",
                  borderRadius: "99px",
                  marginBottom: "6px",
                  display: "inline-block",
                }}
              >
                {a.service}
              </span>
              <p style={{ margin: 0, fontWeight: 500 }}>{a.title}</p>
              {a.summary && (
                <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "#888" }}>
                  {a.summary}
                </p>
              )}
            </div>
            {a.published_at && (
              <span style={{ fontSize: "0.8rem", color: "#aaa", whiteSpace: "nowrap", marginLeft: "16px" }}>
                {a.published_at}
              </span>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}

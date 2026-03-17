import type { Skill } from "../lib/api";

const LEVEL_LABEL: Record<string, string> = {
  learning: "学習中",
  practicing: "実践中",
  confident: "得意",
};

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const byCategory = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    const cat = s.category ?? "other";
    (acc[cat] ??= []).push(s);
    return acc;
  }, {});

  return (
    <section style={{ padding: "40px 20px" }}>
      <h2 style={{ fontSize: "1.8rem", marginBottom: "24px" }}>Skills</h2>
      {Object.entries(byCategory).map(([cat, items]) => (
        <div key={cat} style={{ marginBottom: "24px" }}>
          <h3 style={{ fontSize: "1rem", textTransform: "uppercase", color: "#888", marginBottom: "12px" }}>
            {cat}
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {items.map((s) => (
              <div
                key={s.id}
                title={s.description ?? ""}
                style={{
                  background: "#f5f5f5",
                  borderRadius: "8px",
                  padding: "8px 16px",
                  fontSize: "0.9rem",
                }}
              >
                {s.name}
                {s.level && (
                  <span style={{ marginLeft: "6px", fontSize: "0.75rem", color: "#999" }}>
                    {LEVEL_LABEL[s.level] ?? s.level}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

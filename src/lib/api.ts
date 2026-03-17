const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export type Profile = {
  id: string;
  name: string;
  tagline: string | null;
  bio: string | null;
  github_url: string | null;
  qiita_url: string | null;
  main_app_url: string | null;
};

export type Project = {
  id: string;
  title: string;
  description: string | null;
  app_url: string | null;
  github_url: string | null;
  tech_stack: string | null;
  thumbnail_url: string | null;
  is_featured: boolean;
  sort_order: number;
};

export type Article = {
  id: string;
  title: string;
  service: string;
  url: string;
  published_at: string | null;
  summary: string | null;
};

export type Skill = {
  id: string;
  name: string;
  category: string | null;
  level: string | null;
  description: string | null;
  sort_order: number;
};

export const api = {
  profile: () => get<Profile>("/api/profile"),
  projects: () => get<Project[]>("/api/projects"),
  articles: () => get<Article[]>("/api/articles"),
  skills: () => get<Skill[]>("/api/skills"),
};

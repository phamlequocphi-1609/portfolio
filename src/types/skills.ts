export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "DevOps & Cloud"
  | "Database"
  | "Testing & QA"
  | "UI & Design"
  | "Tools & Ecosystem";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: string;
  url: string;
}

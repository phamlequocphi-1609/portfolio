export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  logo: string;
  isCurrent?: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  period: string;
  location: string;
  logo: string;
  isCurrent?: boolean;
  description: string;
}

export interface PrincipleItem {
  title: string;
  description: string;
  iconName: "code" | "sparkles" | "layers" | "cpu";
}

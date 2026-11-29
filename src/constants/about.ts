import { ExperienceItem, EducationItem, PrincipleItem } from "@/types/about";

export const ABOUT_BIO_PARAGRAPHS = [
  "I'm a Frontend-focused Software Developer with 2 years of experience building and maintaining modern web applications. I work across enterprise apps, manufacturing portals, and real-time dashboards—from understanding requirements to delivering and optimizing features.",
  "I focus on scalable frontend architecture, rendering performance, and complex data flows, while collaborating closely with cross-functional teams to ship clean, user-friendly products.",
];

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: "estec",
    role: "Software Developer",
    company: "ESTEC",
    period: "Mar 2026 – Present",
    location: "Ho Chi Minh City, Vietnam",
    logo: "/estec.jpg",
    isCurrent: true,
    description:
      "Built enterprise manufacturing portals and real-time dashboards (VicemHT, LDA-DNA, Epoim) with React, NextJs and TypeScript. Cut load times by 30%, reduced redundant API calls by 90–95% via TanStack Query, and integrated OData/SignalR real-time telemetry.",
  },
  {
    id: "ncc",
    role: "Frontend Developer",
    company: "NCC+",
    period: "Apr 2025 – Mar 2026",
    location: "Ho Chi Minh City, Vietnam",
    logo: "/ncc.jpg",
    description:
      "Engineered Next.js analytics dashboards (ST-Automation) and real-time game management platforms (Mezon Virtual Hub). Reduced redundant API calls by 80% and post-release bugs by 80–90% via memoization, unit tests, and GitHub Actions CI/CD.",
  },
  {
    id: "voyager",
    role: "Frontend Developer",
    company: "Voyager IT INC",
    period: "Oct 2024 – Dec 2024",
    location: "Ho Chi Minh City, Vietnam",
    logo: "/voyager.jpg",
    description:
      "Collaborated with Japanese clients to build Delivery Box, an automated parcel locker system, using Next.js, TypeScript, and Tailwind CSS. Implemented frontend validation and secure parcel storage/retrieval workflows.",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "dut",
    degree: "Bachelor of Engineering in Information Technology",
    school: "Danang University of Science and Technology (DUT)",
    period: "2019 - 2023",
    location: "Da Nang, Vietnam",
    logo: "/dut.jpg",
    description:
      "Solid foundation in Computer Science, Data Structures & Algorithms, Software Engineering methodologies, and Web Technologies.",
  },
];
